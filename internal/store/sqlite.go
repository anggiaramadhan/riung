package store

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"math"
	"os"
	"path/filepath"
	"sort"
	"time"

	_ "modernc.org/sqlite"

	"riung/internal/model"
)

var ErrNotFound = errors.New("record not found")

type Store struct {
	db *sql.DB
}

func Open(dbPath string) (*Store, error) {
	if err := os.MkdirAll(filepath.Dir(dbPath), 0o755); err != nil {
		return nil, fmt.Errorf("create db directory: %w", err)
	}

	dsn := fmt.Sprintf("file:%s?_pragma=journal_mode(WAL)&_pragma=synchronous(NORMAL)&_pragma=busy_timeout(5000)&_pragma=foreign_keys(ON)", dbPath)
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, fmt.Errorf("open sqlite: %w", err)
	}

	// Single writer connection keeps SQLite WAL lock-free and predictable.
	db.SetMaxOpenConns(1)
	db.SetMaxIdleConns(1)

	if err := db.Ping(); err != nil {
		_ = db.Close()
		return nil, fmt.Errorf("ping sqlite: %w", err)
	}

	s := &Store{db: db}
	if err := s.migrate(context.Background()); err != nil {
		_ = db.Close()
		return nil, err
	}
	return s, nil
}

func (s *Store) Close() error {
	return s.db.Close()
}

func (s *Store) migrate(ctx context.Context) error {
	const schema = `
	CREATE TABLE IF NOT EXISTS pages (
		slug TEXT PRIMARY KEY,
		config_json TEXT NOT NULL,
		updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
	);

	CREATE TABLE IF NOT EXISTS click_events (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		slug TEXT NOT NULL,
		item_id TEXT NOT NULL,
		label TEXT NOT NULL,
		utm_source TEXT NOT NULL DEFAULT 'direct',
		referrer TEXT NOT NULL DEFAULT '',
		created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
		FOREIGN KEY (slug) REFERENCES pages(slug) ON DELETE CASCADE
	);

	CREATE INDEX IF NOT EXISTS idx_click_events_slug_item
		ON click_events (slug, item_id);

	CREATE INDEX IF NOT EXISTS idx_click_events_slug_created
		ON click_events (slug, created_at DESC);

	CREATE TABLE IF NOT EXISTS leads (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		slug TEXT NOT NULL,
		email TEXT NOT NULL,
		created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
		FOREIGN KEY (slug) REFERENCES pages(slug) ON DELETE CASCADE
	);

	CREATE INDEX IF NOT EXISTS idx_leads_slug_created
		ON leads (slug, created_at DESC);
	`
	if _, err := s.db.ExecContext(ctx, schema); err != nil {
		return fmt.Errorf("migrate sqlite schema: %w", err)
	}
	return nil
}

func (s *Store) GetPageBySlug(ctx context.Context, slug string) (*model.Page, error) {
	var raw string
	var updatedAt time.Time
	err := s.db.QueryRowContext(ctx, `SELECT config_json, updated_at FROM pages WHERE slug = ?`, slug).Scan(&raw, &updatedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, fmt.Errorf("query page %q: %w", slug, err)
	}

	var page model.Page
	if err := json.Unmarshal([]byte(raw), &page); err != nil {
		return nil, fmt.Errorf("unmarshal page %q: %w", slug, err)
	}
	page.Slug = slug
	page.UpdatedAt = updatedAt
	applyPageDefaults(&page)
	return &page, nil
}

func applyPageDefaults(page *model.Page) {
	if page.TrustMetrics == nil {
		page.TrustMetrics = []model.TrustMetric{}
	}
	if page.Channels == nil {
		page.Channels = []model.SocialChannel{}
	}
	if page.BentoTiles == nil {
		page.BentoTiles = []model.BentoTile{}
	}
	if page.Links == nil {
		page.Links = []model.ServiceLink{}
	}
	if page.SocialHeading == "" {
		page.SocialHeading = "Connect With Us"
	}
	if page.LinksHeading == "" {
		page.LinksHeading = "Explore Our Service"
	}
	if page.TopCtaLabel == "" {
		page.TopCtaLabel = "Book Call"
	}
	if page.Brochure.Title == "" && page.Brochure.Eyebrow == "" && page.Brochure.ButtonText == "" {
		page.Brochure = model.BrochureConfig{
			Eyebrow:     "Service Deck & Pricing PDF",
			Title:       "Get our 2026 Service Catalog",
			Description: "Receive our full capabilities overview, timelines, and package rates directly in your inbox.",
			Placeholder: "name@company.com",
			ButtonText:  "Send PDF",
		}
	}
}

func (s *Store) ListSlugs(ctx context.Context) ([]string, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT slug FROM pages ORDER BY slug ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var slugs []string
	for rows.Next() {
		var slug string
		if err := rows.Scan(&slug); err != nil {
			return nil, err
		}
		slugs = append(slugs, slug)
	}
	return slugs, rows.Err()
}

func (s *Store) UpsertPage(ctx context.Context, page *model.Page) error {
	now := time.Now().UTC()
	page.UpdatedAt = now

	raw, err := json.Marshal(page)
	if err != nil {
		return fmt.Errorf("marshal page: %w", err)
	}

	_, err = s.db.ExecContext(ctx, `
		INSERT INTO pages (slug, config_json, updated_at)
		VALUES (?, ?, ?)
		ON CONFLICT(slug) DO UPDATE SET
			config_json = excluded.config_json,
			updated_at = excluded.updated_at
	`, page.Slug, string(raw), now)
	if err != nil {
		return fmt.Errorf("upsert page %q: %w", page.Slug, err)
	}
	return nil
}

func (s *Store) InsertClickBatch(ctx context.Context, events []model.ClickEvent) error {
	if len(events) == 0 {
		return nil
	}

	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer func() { _ = tx.Rollback() }()

	stmt, err := tx.PrepareContext(ctx, `
		INSERT INTO click_events (slug, item_id, label, utm_source, referrer, created_at)
		VALUES (?, ?, ?, ?, ?, ?)
	`)
	if err != nil {
		return err
	}
	defer stmt.Close()

	for _, ev := range events {
		ts := ev.CreatedAt
		if ts.IsZero() {
			ts = time.Now().UTC()
		}
		source := ev.UTMSource
		if source == "" {
			source = "direct"
		}
		if _, err := stmt.ExecContext(ctx, ev.Slug, ev.ItemID, ev.Label, source, ev.Referrer, ts); err != nil {
			return err
		}
	}

	return tx.Commit()
}

func (s *Store) GetAnalytics(ctx context.Context, page *model.Page) (*model.AnalyticsSummary, error) {
	rows, err := s.db.QueryContext(ctx, `
		SELECT item_id, MAX(label), COUNT(*)
		FROM click_events
		WHERE slug = ?
		GROUP BY item_id
	`, page.Slug)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	counts := make(map[string]int)
	labels := make(map[string]string)
	total := 0

	for rows.Next() {
		var itemID, label string
		var cnt int
		if err := rows.Scan(&itemID, &label, &cnt); err != nil {
			return nil, err
		}
		counts[itemID] = cnt
		labels[itemID] = label
		total += cnt
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}

	// Ensure all current trackable page items appear in the breakdown even at 0 clicks.
	known := []struct{ ID, Label string }{
		{page.Featured.ID, page.Featured.Title},
	}
	for _, t := range page.BentoTiles {
		known = append(known, struct{ ID, Label string }{t.ID, t.Title})
	}
	for _, l := range page.Links {
		known = append(known, struct{ ID, Label string }{l.ID, l.Title})
	}
	for _, c := range page.Channels {
		known = append(known, struct{ ID, Label string }{c.ID, c.Label})
	}
	known = append(known, struct{ ID, Label string }{"brochure-request", "Service Catalog Request"})

	seen := make(map[string]bool)
	var items []model.ClickBreakdownItem
	for _, k := range known {
		if k.ID == "" || seen[k.ID] {
			continue
		}
		seen[k.ID] = true
		c := counts[k.ID]
		pct := 0
		if total > 0 {
			pct = int(math.Round(float64(c) / float64(total) * 100))
		}
		items = append(items, model.ClickBreakdownItem{
			ItemID: k.ID,
			Label:  k.Label,
			Clicks: c,
			Pct:    pct,
		})
	}
	for id, c := range counts {
		if seen[id] {
			continue
		}
		pct := 0
		if total > 0 {
			pct = int(math.Round(float64(c) / float64(total) * 100))
		}
		items = append(items, model.ClickBreakdownItem{
			ItemID: id,
			Label:  labels[id],
			Clicks: c,
			Pct:    pct,
		})
	}

	sort.Slice(items, func(i, j int) bool {
		if items[i].Clicks != items[j].Clicks {
			return items[i].Clicks > items[j].Clicks
		}
		return items[i].Label < items[j].Label
	})

	topAction := "No clicks yet"
	if len(items) > 0 && items[0].Clicks > 0 {
		topAction = items[0].Label
	}

	topSource := "ig_bio"
	_ = s.db.QueryRowContext(ctx, `
		SELECT utm_source
		FROM click_events
		WHERE slug = ?
		GROUP BY utm_source
		ORDER BY COUNT(*) DESC
		LIMIT 1
	`, page.Slug).Scan(&topSource)

	return &model.AnalyticsSummary{
		Slug:        page.Slug,
		TotalClicks: total,
		TopAction:   topAction,
		TopSource:   topSource,
		Breakdown:   items,
	}, nil
}

func (s *Store) ResetAnalytics(ctx context.Context, slug string) error {
	_, err := s.db.ExecContext(ctx, `DELETE FROM click_events WHERE slug = ?`, slug)
	return err
}

func (s *Store) InsertLead(ctx context.Context, slug, email string) (*model.Lead, error) {
	now := time.Now().UTC()
	res, err := s.db.ExecContext(ctx, `
		INSERT INTO leads (slug, email, created_at)
		VALUES (?, ?, ?)
	`, slug, email, now)
	if err != nil {
		return nil, err
	}
	id, _ := res.LastInsertId()
	return &model.Lead{
		ID:        id,
		Slug:      slug,
		Email:     email,
		CreatedAt: now,
	}, nil
}

func (s *Store) ListLeads(ctx context.Context, slug string, limit int) ([]model.Lead, error) {
	if limit <= 0 {
		limit = 50
	}
	rows, err := s.db.QueryContext(ctx, `
		SELECT id, slug, email, created_at
		FROM leads
		WHERE slug = ?
		ORDER BY created_at DESC
		LIMIT ?
	`, slug, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	leads := make([]model.Lead, 0)
	for rows.Next() {
		var l model.Lead
		if err := rows.Scan(&l.ID, &l.Slug, &l.Email, &l.CreatedAt); err != nil {
			return nil, err
		}
		leads = append(leads, l)
	}
	return leads, rows.Err()
}
