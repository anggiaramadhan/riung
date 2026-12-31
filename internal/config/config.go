package config

import "os"

type Config struct {
	Port      string
	BindAddr  string
	DBPath    string
	UploadDir string
	BaseURL   string
}

func Load() Config {
	port := envOr("PORT", "8080")
	bind := envOr("BIND_ADDR", "127.0.0.1")
	return Config{
		Port:      port,
		BindAddr:  bind,
		DBPath:    envOr("DB_PATH", "data/riung.db"),
		UploadDir: envOr("UPLOAD_DIR", "data/uploads"),
		BaseURL:   envOr("BASE_URL", "http://"+bind+":"+port),
	}
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
