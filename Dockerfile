# Stage 1: Build Creator Studio SPA (Vite + React)
FROM oven/bun:1-alpine AS web-builder
WORKDIR /src/web
COPY web/package.json ./
RUN bun install
COPY static/public.css /src/static/public.css
COPY web/ ./
RUN bun run build

# Stage 2: Build single static Go binary with embedded web/dist & static assets
FROM golang:1.24-alpine AS go-builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY cmd/ ./cmd/
COPY internal/ ./internal/
COPY static/ ./static/
COPY assets_embed.go ./
COPY --from=web-builder /src/web/dist ./web/dist
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /riung ./cmd/riung

# Stage 3: Tiny runtime container (~25 MB)
FROM alpine:3.21
RUN apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=go-builder /riung /app/riung
ENV PORT=8080 BIND_ADDR=0.0.0.0 DB_PATH=/app/data/riung.db UPLOAD_DIR=/app/data/uploads
VOLUME ["/app/data"]
EXPOSE 8080
ENTRYPOINT ["/app/riung"]
