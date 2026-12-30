//go:build !windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"time"
)

func window() {
	home, _ := os.UserConfigDir()
	for _, bin := range []string{"google-chrome", "chromium", "chromium-browser", "brave-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"} {
		if _, e := exec.LookPath(bin); e == nil {
			cmd := exec.Command(bin, "--user-data-dir="+filepath.Join(home, "Axiom", "profile"), "--no-first-run", "--disable-background-mode", "--app="+url)
			if cmd.Start() != nil {
				continue
			}
			done := make(chan error, 1)
			go func() { done <- cmd.Wait() }()
			ticker := time.NewTicker(250 * time.Millisecond)
			defer ticker.Stop()
			running := true
			for running {
				select {
				case err := <-done:
					if err == nil {
						return
					}
					running = false
				case <-ticker.C:
					if pages.expired(time.Now()) {
						return
					}
				}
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
