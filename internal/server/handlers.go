package server

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"time"

	"riung/internal/model"
	"riung/internal/store"
)

var (
	slugRegex  = regexp.MustCompile(`^[a-z0-9][a-z0-9-]{1,48}$`)
	emailRegex = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (s *Server) handleTLSCheck(w http.ResponseWriter, r *http.Request) {
	domain := strings.TrimSpace(r.URL.Query().Get("domain"))
	if domain == "" {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusOK)
}

func (s *Server) handlePublicPage(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	if !slugRegex.MatchString(slug) {
		http.NotFound(w, r)
		return
	}

	page, err := s.store.GetPageBySlug(r.Context(), slug)
	if errors.Is(err, store.ErrNotFound) {
		http.NotFound(w, r)
		return
	}
	if err != nil {
		http.Error(w, "internal server error", http.StatusInternalServerError)
		return
	}

	s.tracker.Flush()
	summary, _ := s.store.GetAnalytics(r.Context(), page)
	totalClicks := 0
	if summary != nil {
		totalClicks = summary.TotalClicks
	}

	htmlBytes, err := s.renderer.RenderPublicPage(page, s.cfg.BaseURL, totalClicks)
	if err != nil {
		http.Error(w, "failed to render page", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-cache")
	_, _ = w.Write(htmlBytes)
}

func (s *Server) handleListPages(w http.ResponseWriter, r *http.Request) {
	slugs, err := s.store.ListSlugs(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to list pages")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"slugs": slugs})
}

func (s *Server) handleGetPage(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	page, err := s.store.GetPageBySlug(r.Context(), slug)
	if errors.Is(err, store.ErrNotFound) {
		writeError(w, http.StatusNotFound, "page not found")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load page")
		return
	}
	writeJSON(w, http.StatusOK, page)
}

func (s *Server) handleSavePage(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	if !slugRegex.MatchString(slug) {
		writeError(w, http.StatusBadRequest, "invalid slug")
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // 1 MB JSON limit
	var page model.Page
	if err := json.NewDecoder(r.Body).Decode(&page); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON payload")
		return
	}

	page.Slug = slug
	if strings.TrimSpace(page.Name) == "" {
		writeError(w, http.StatusBadRequest, "page name is required")
		return
	}

	if err := s.store.UpsertPage(r.Context(), &page); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to save page")
		return
	}
	writeJSON(w, http.StatusOK, &page)
}

func (s *Server) handleUploadHero(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	if !slugRegex.MatchString(slug) {
		writeError(w, http.StatusBadRequest, "invalid slug")
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 8<<20) // 8 MB max image upload
	if err := r.ParseMultipartForm(8 << 20); err != nil {
		writeError(w, http.StatusBadRequest, "file too large or invalid multipart form")
		return
	}

	file, header, err := r.FormFile("file")
	if err != nil {
		writeError(w, http.StatusBadRequest, "missing file field")
		return
	}
	defer file.Close()

	buf := make([]byte, 512)
	n, err := file.Read(buf)
	if err != nil && !errors.Is(err, io.EOF) {
		writeError(w, http.StatusBadRequest, "failed to read image")
		return
	}
	contentType := http.DetectContentType(buf[:n])
	var ext string
	switch contentType {
	case "image/jpeg":
		ext = ".jpg"
	case "image/png":
		ext = ".png"
	case "image/webp":
		ext = ".webp"
	default:
		writeError(w, http.StatusBadRequest, "unsupported image format (use JPG, PNG, or WebP)")
		return
	}

	randBytes := make([]byte, 6)
	_, _ = rand.Read(randBytes)
	filename := fmt.Sprintf("%s-%d-%s%s", slug, time.Now().Unix(), hex.EncodeToString(randBytes), ext)
	dstPath := filepath.Join(s.cfg.UploadDir, filename)

	dst, err := os.Create(dstPath)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to store image")
		return
	}
	defer dst.Close()

	if _, err := dst.Write(buf[:n]); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to write image")
		return
	}
	if _, err := io.Copy(dst, file); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to save image")
		return
	}

	url := "/uploads/" + filename
	writeJSON(w, http.StatusOK, map[string]string{
		"url":      url,
		"filename": header.Filename,
	})
}

func (s *Server) handleRecordClick(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	if !slugRegex.MatchString(slug) {
		writeError(w, http.StatusBadRequest, "invalid slug")
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 16<<10)
	var req struct {
		ItemID    string `json:"itemId"`
		Label     string `json:"label"`
		UTMSource string `json:"utmSource"`
		Referrer  string `json:"referrer"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil || req.ItemID == "" {
		writeError(w, http.StatusBadRequest, "itemId is required")
		return
	}
	if req.Label == "" {
		req.Label = req.ItemID
	}

	s.tracker.Record(model.ClickEvent{
		Slug:      slug,
		ItemID:    req.ItemID,
		Label:     req.Label,
		UTMSource: req.UTMSource,
		Referrer:  req.Referrer,
		CreatedAt: time.Now().UTC(),
	})

	w.WriteHeader(http.StatusAccepted)
}

func (s *Server) handleGetAnalytics(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	page, err := s.store.GetPageBySlug(r.Context(), slug)
	if errors.Is(err, store.ErrNotFound) {
		writeError(w, http.StatusNotFound, "page not found")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load page")
		return
	}

	s.tracker.Flush()
	summary, err := s.store.GetAnalytics(r.Context(), page)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load analytics")
		return
	}
	writeJSON(w, http.StatusOK, summary)
}

func (s *Server) handleResetAnalytics(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	s.tracker.Flush()
	if err := s.store.ResetAnalytics(r.Context(), slug); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to reset analytics")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "reset"})
}

func (s *Server) handleCreateLead(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	if !slugRegex.MatchString(slug) {
		writeError(w, http.StatusBadRequest, "invalid slug")
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 16<<10)
	var req struct {
		Email string `json:"email"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON")
		return
	}
	email := strings.TrimSpace(strings.ToLower(req.Email))
	if !emailRegex.MatchString(email) {
		writeError(w, http.StatusBadRequest, "valid email address is required")
		return
	}

	lead, err := s.store.InsertLead(r.Context(), slug, email)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to save lead")
		return
	}
	writeJSON(w, http.StatusCreated, lead)
}

func (s *Server) handleListLeads(w http.ResponseWriter, r *http.Request) {
	slug := strings.ToLower(strings.TrimSpace(r.PathValue("slug")))
	leads, err := s.store.ListLeads(r.Context(), slug, 100)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load leads")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"leads": leads})
}
