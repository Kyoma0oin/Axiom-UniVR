//go:build !windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
)

func window() {
	home, _ := os.UserConfigDir()
	for _, bin := range []string{"google-chrome", "chromium", "chromium-browser", "brave-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"} {
		if _, e := exec.LookPath(bin); e == nil {
			if exec.Command(bin, "--user-data-dir="+filepath.Join(home, "Axiom", "profile"), "--no-first-run", "--disable-background-mode", "--app="+url).Run() == nil {
				return
			}
		}
	}
	fmt.Println("Axiom ·", url, "· Ctrl+C per uscire")
	bin := "xdg-open"
	if runtime.GOOS == "darwin" {
		bin = "open"
	}
	exec.Command(bin, url).Run()
	fallback()
}
