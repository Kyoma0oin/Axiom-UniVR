package main

import (
	"net/http"
	"sync"
	"time"
)

// The fallback browser can outlive the launcher. Each tab sends a heartbeat,
// and pagehide signals an orderly close. Leave time to reconnect on reload.
type clients struct {
	mu         sync.Mutex
	tabs       map[string]time.Time
	emptySince time.Time
}

func (c *clients) presence(id string, closed bool, now time.Time) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.tabs == nil {
		c.tabs = make(map[string]time.Time)
	}
	if closed {
		if _, ok := c.tabs[id]; !ok {
			return
		}
		delete(c.tabs, id)
		if len(c.tabs) == 0 {
			c.emptySince = now
		}
	} else {
		c.tabs[id] = now
		c.emptySince = time.Time{}
	}
}
func (c *clients) expired(now time.Time) bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	for id, seen := range c.tabs {
		if now.Sub(seen) > 3*time.Minute {
			delete(c.tabs, id)
		}
	}
	return len(c.tabs) == 0 && !c.emptySince.IsZero() && now.Sub(c.emptySince) > 2*time.Second
}

var pages clients

func presence(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if r.Method != "POST" || r.Header.Get("Origin") != "http://"+addr || len(id) < 1 || len(id) > 80 {
		http.Error(w, "Forbidden", 403)
		return
	}
	pages.presence(id, r.URL.Query().Get("event") == "close", time.Now())
	last.Store(time.Now().Unix())
	w.WriteHeader(http.StatusNoContent)
}
