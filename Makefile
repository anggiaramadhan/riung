.PHONY: install-web build-web build-go build run dev-go dev-web clean

install-web:
	cd web && bun install

build-web:
	cd web && bun run build

build-go:
	CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o bin/riung ./cmd/riung

build: build-web build-go

run: build
	./bin/riung

dev-go:
	go run ./cmd/riung

dev-web:
	cd web && bun run dev

clean:
	rm -rf bin web/dist
