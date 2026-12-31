# Riung — Hybrid Go Monolith Service Hub & Link-in-Bio

A fast, low-memory **Hybrid Go Monolith** designed to run cleanly on a **\$5 VPS**:

- **Public Bio Pages (`GET /:slug`)** — Server-side rendered directly by Go (`html/template`) with inline CSS variables, OpenGraph metadata, deterministic server-generated QR SVGs, and non-blocking click telemetry.
- **Creator Studio (`GET /studio/`)** — Embedded **Vite + React + TypeScript** page builder compiled into the same single Go binary via `//go:embed`.
- **Database** — Pure-Go **SQLite (WAL mode)** (`modernc.org/sqlite`, zero CGo, zero extra DB container) with buffered goroutine click analytics and persisted catalog lead capture.
- **Production Deployment** — Multi-stage `Dockerfile` (~25 MB Alpine image) + `Caddyfile` for automatic HTTPS and custom domains.

## Quick Start

### 1. Build & Run Single Binary
```bash
make install-web
make run
```

Open:
- **Creator Studio**: `http://127.0.0.1:8080/studio/`
- **Live Public SSR Page**: `http://127.0.0.1:8080/vervedigital`
- **Health Check**: `http://127.0.0.1:8080/healthz`

### 2. Development Mode (Hot Reload)
Run Go API/SSR and Vite Studio side by side:
```bash
# Terminal 1 (Go backend on :8080)
make dev-go

# Terminal 2 (Vite dev server on :5173, proxied to :8080)
make dev-web
```

## Architecture & Routes

| Route | Handler | Description |
| --- | --- | --- |
| `GET /` | Go Redirect | Redirects to `/vervedigital` |
| `GET /{slug}` | Go SSR | Public link-in-bio page rendered from SQLite |
| `GET /studio/` | Embedded React SPA | Creator Studio (Design, Sections, Content, Insights) |
| `GET /api/pages/{slug}` | Go JSON API | Fetch page config from SQLite |
| `PUT /api/pages/{slug}` | Go JSON API | Save & publish page config to SQLite |
| `POST /api/pages/{slug}/hero` | Go Multipart API | Upload custom hero background photo (`JPG/PNG/WebP`) |
| `POST /api/pages/{slug}/clicks` | Buffered Tracker | Non-blocking click event beacon batched to SQLite |
| `GET /api/pages/{slug}/analytics` | Go JSON API | Aggregated click summary and per-link breakdown |
| `POST /api/pages/{slug}/leads` | Go JSON API | Persist Service Catalog PDF email leads |
| `GET /api/pages/{slug}/leads` | Go JSON API | List captured leads for the Creator Studio |
| `GET /internal/tls-check` | Caddy Hook | On-demand TLS check for custom domains |

## Project Structure

```text
.
├── cmd/riung/main.go               # Single binary entrypoint + graceful shutdown
├── internal/
│   ├── config/config.go            # Environment configuration
│   ├── model/page.go               # Page, Theme, Options, Analytics, and Lead models
│   ├── store/                      # SQLite WAL migrations, CRUD, and seed data
│   ├── analytics/tracker.go        # Buffered channel click batcher
│   ├── render/                     # Go SSR renderer, QR SVG, and custom palette math
│   └── server/                     # net/http router, REST handlers, and SPA fallback
├── web/                            # Vite + React + TypeScript Creator Studio (/studio)
├── static/                         # Embedded public CSS, lightweight JS, and hero assets
├── assets_embed.go                 # Root //go:embed for static/ and web/dist/
├── prototype/                      # Preserved original static HTML/CSS/JS prototypes
├── DESIGN_SYSTEM.md                # Full design system specification
├── design-tokens.json              # Machine-readable W3C-style design tokens
├── Dockerfile                      # Multi-stage static binary Docker build
├── Caddyfile                       # Multi-site & custom-domain HTTPS reverse proxy
└── Makefile                        # Build & dev commands
```

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `8080` | HTTP listen port |
| `BIND_ADDR` | `127.0.0.1` | Bind address (`0.0.0.0` in Docker/VPS) |
| `DB_PATH` | `data/riung.db` | SQLite WAL database file path |
| `UPLOAD_DIR` | `data/uploads` | Local uploaded hero image directory |
| `BASE_URL` | `http://127.0.0.1:8080` | Public canonical URL for OG tags & QR codes |
