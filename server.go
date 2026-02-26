package main

import (
	"net/http"
	"path/filepath"
	"runtime"
)

func main() {
	root := "."
	_, filename, _, ok := runtime.Caller(0)
	if ok {
		root = filepath.Dir(filename)
	}

	fs := http.FileServer(http.Dir(root))
	http.Handle("/", fs)
	println("Serveur démarré sur http://localhost:8080")
	http.ListenAndServe(":8080", nil)
}
