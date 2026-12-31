package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	"riung"
	"riung/internal/analytics"
	"riung/internal/config"
	"riung/internal/render"
	"riung/internal/server"
	"riung/internal/store"
)

func main() {
	cfg := config.Load()

	st, err := store.Open(cfg.DBPath)
	if err != nil {
		log.Fatalf("open database: %v", err)
	}
	defer func() { _ = st.Close() }()

	if err := st.SeedIfEmpty(context.Background()); err != nil {
		log.Fatalf("seed database: %v", err)
	}

	tracker := analytics.NewTracker(st)
	defer tracker.Close()

	rnd, err := render.New()
	if err != nil {
		log.Fatalf("init templates: %v", err)
	}

	srv, err := server.New(cfg, st, tracker, rnd, riung.StaticFS(), riung.StudioFS())
	if err != nil {
		log.Fatalf("init server: %v", err)
	}

	addr := cfg.BindAddr + ":" + cfg.Port
	httpServer := &http.Server{
		Addr:              addr,
		Handler:           srv,
		ReadHeaderTimeout: 5 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	go func() {
		log.Printf("Riung Hybrid Go Monolith listening on http://%s", addr)
		log.Printf("  Public SSR page : http://%s/vervedigital", addr)
		log.Printf("  Creator Studio  : http://%s/studio/", addr)
		if err := httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("http server: %v", err)
		}
	}()

	<-ctx.Done()
	log.Println("Shutting down gracefully...")
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = httpServer.Shutdown(shutdownCtx)
}
