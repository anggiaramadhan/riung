package riung

import (
	"embed"
	"io/fs"
)

//go:embed all:static
var rawStaticFS embed.FS

//go:embed all:web/dist
var rawStudioFS embed.FS

func StaticFS() fs.FS {
	sub, err := fs.Sub(rawStaticFS, "static")
	if err != nil {
		panic(err)
	}
	return sub
}

func StudioFS() fs.FS {
	sub, err := fs.Sub(rawStudioFS, "web/dist")
	if err != nil {
		panic(err)
	}
	return sub
}
