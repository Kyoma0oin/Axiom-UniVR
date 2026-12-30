package main

import (
	"embed"
	"io/fs"
	"log"
	"mime"
	"net"
	"net/http"
	"os"
	"sync/atomic"
	"time"
)

//go:embed all:www
var root embed.FS

const addr = "127.0.0.1:42681"
const url = "http://" + addr + "/"

var last atomic.Int64

func fallback() {
	last.Store(time.Now().Unix())
	for time.Now().Unix()-last.Load() < 180 {
		if pages.expired(time.Now()) {
			return
		}
		time.Sleep(250 * time.Millisecond)
	}
}
func main() {
	l, e := net.Listen("tcp4", addr)
	if e != nil {
		for i := 0; i < 14 && e != nil; i++ {
			time.Sleep(200 * time.Millisecond)
			l, e = net.Listen("tcp4", addr)
		}
		if e != nil {
			log.Fatal("Axiom già in esecuzione o porta 42681 occupata")
		}
	}
	mime.AddExtensionType(".mjs", "application/javascript")
	mime.AddExtensionType(".js", "application/javascript")
	mime.AddExtensionType(".gz", "application/octet-stream")
	mime.AddExtensionType(".wasm", "application/wasm")
	sub, _ := fs.Sub(root, "www")
	h := http.FileServer(http.FS(sub))
	srv := http.Server{ReadHeaderTimeout: 5 * time.Second, Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != addr {
			http.Error(w, "Forbidden", 403)
			return
		}
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Cache-Control", "no-cache")
		if r.URL.Path == "/presence" {
			presence(w, r)
			return
		}
		last.Store(time.Now().Unix())
		h.ServeHTTP(w, r)
	})}
	defer srv.Close()
	go srv.Serve(l)
	if os.Getenv("AXIOM_SERVER") == "1" {
		select {}
	}
	window()
}
