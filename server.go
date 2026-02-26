package main

import (
	"html/template"
	"net/http"
)

func MainHandler(w http.ResponseWriter, r *http.Request) {
	tmpl, err := template.ParseFiles("index.html")
	if err != nil {
		return
	}
	tmpl.Execute(w, nil)
}

func main() {
	http.Handle("/src/", http.StripPrefix("/src/", http.FileServer(http.Dir("src"))))
	http.HandleFunc("/", MainHandler)
	println("Serveur démarré sur http://localhost:8080")
	http.ListenAndServe(":8080", nil)
}
