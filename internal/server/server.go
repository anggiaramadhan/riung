package server

import (
	"io/fs"
	"net/http"
	"os"
	"path"
	"strings"

	"riung/internal/analytics"
	"riung/internal/config"
	"riung/internal/render"
	"riung/internal/store"
)

type Server struct {
	cfg       config.Config
	store     *store.Store
	tracker   *analytics.Tracker
	renderer  *render.Renderer
	staticFS  fs.FS
	studioFS  fs.FS
	mux       *http.ServeMux
}

func New(
	cfg config.Config,
	st *store.Store,
	tr *analytics.Tracker,
	rnd *render.Renderer,
	staticFS fs.FS,
	studioFS fs.FS,
) (*Server, error) {
	if err := os.MkdirAll(cfg.UploadDir, 0o755); err != nil {
		return nil, err
	}

	s := &Server{
		cfg:      cfg,
		store:    st,
		tracker:  tr,
		renderer: rnd,
		staticFS: staticFS,
		studioFS: studioFS,
		mux:      http.NewServeMux(),
	}
	s.registerRoutes()
	return s, nil
}

func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	s.mux.ServeHTTP(w, r)
}

func (s *Server) registerRoutes() {
	// Health & Caddy on-demand TLS check
	s.mux.HandleFunc("GET /healthz", s.handleHealth)
	s.mux.HandleFunc("GET /internal/tls-check", s.handleTLSCheck)

	// Embedded shared static assets (/static/public.css, /static/assets/...)
	s.mux.Handle("GET /static/", http.StripPrefix("/static/", http.FileServer(http.FS(s.staticFS))))

	// Uploaded user hero images (/uploads/...)
	s.mux.Handle("GET /uploads/", http.StripPrefix("/uploads/", http.FileServer(http.Dir(s.cfg.UploadDir))))

	// JSON REST API for Creator Studio & Public Page Beacons
	s.mux.HandleFunc("GET /api/pages", s.handleListPages)
	s.mux.HandleFunc("GET /api/pages/{slug}", s.handleGetPage)
	s.mux.HandleFunc("PUT /api/pages/{slug}", s.handleSavePage)
	s.mux.HandleFunc("POST /api/pages/{slug}/hero", s.handleUploadHero)
	s.mux.HandleFunc("POST /api/pages/{slug}/clicks", s.handleRecordClick)
	s.mux.HandleFunc("GET /api/pages/{slug}/analytics", s.handleGetAnalytics)
	s.mux.HandleFunc("POST /api/pages/{slug}/analytics/reset", s.handleResetAnalytics)
	s.mux.HandleFunc("POST /api/pages/{slug}/leads", s.handleCreateLead)
	s.mux.HandleFunc("GET /api/pages/{slug}/leads", s.handleListLeads)

	// Embedded Vite + React Creator Studio SPA at /studio
	s.mux.HandleFunc("GET /studio", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/studio/", http.StatusMovedPermanently)
	})
	s.mux.HandleFunc("GET /studio/", s.handleStudioSPA)

	// Root redirects to the default public page
	s.mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/vervedigital", http.StatusFound)
	})

	// SSR Public Bio Page (/{slug})
	s.mux.HandleFunc("GET /{slug}", s.handlePublicPage)
}

func (s *Server) handleStudioSPA(w http.ResponseWriter, r *http.Request) {
	rel := strings.TrimPrefix(r.URL.Path, "/studio/")
	rel = path.Clean("/" + rel)
	rel = strings.TrimPrefix(rel, "/")
	if rel == "" {
		rel = "index.html"
	}

	// Serve exact file if present in embedded web/dist; otherwise fallback to index.html for SPA routes.
	if f, err := s.studioFS.Open(rel); err == nil {
		stat, statErr := f.Stat()
		_ = f.Close()
		if statErr == nil && !stat.IsDir() {
			http.StripPrefix("/studio/", http.FileServer(http.FS(s.studioFS))).ServeHTTP(w, r)
			return
		}
	}

	indexBytes, err := fs.ReadFile(s.studioFS, "index.html")
	if err != nil {
		http.Error(w, "Studio frontend not built yet. Run `make build-web`.", http.StatusServiceUnavailable)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	_, _ = w.Write(indexBytes)
}
