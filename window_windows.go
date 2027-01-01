package main

import (
	"github.com/jchv/go-webview2"
	"os/exec"
)

func window() {
	w := webview2.NewWithOptions(webview2.WebViewOptions{AutoFocus: true, WindowOptions: webview2.WindowOptions{IconId: 1, Title: "Axiom · Wu Xuan", Width: 1370, Height: 920, Center: true}})
	if w == nil {
		exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
		fallback()
		return
	}
	defer w.Destroy()
	w.Navigate(url)
	w.Run()
}
