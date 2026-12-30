package main

import (
	"net/http/httptest"
	"testing"
	"time"
)

func TestCloseAndReload(t *testing.T) {
	c := new(clients)
	n := time.Now()
	c.presence("a", false, n)
	c.presence("b", false, n)
	c.presence("a", true, n)
	if c.expired(n.Add(3 * time.Second)) {
		t.Fatal("second tab still open")
	}
	c.presence("b", true, n)
	if c.expired(n.Add(time.Second)) {
		t.Fatal("no reload grace")
	}
	c.presence("c", false, n.Add(time.Second))
	if c.expired(n.Add(5 * time.Second)) {
		t.Fatal("reload lost")
	}
	c.presence("c", true, n.Add(6*time.Second))
	if !c.expired(n.Add(9 * time.Second)) {
		t.Fatal("stale server")
	}
}
func TestPresence(t *testing.T) {
	for _, origin := range []string{"", "https://example.org", "http://" + addr} {
		r := httptest.NewRequest("POST", url+"presence?id=tab", nil)
		r.Header.Set("Origin", origin)
		w := httptest.NewRecorder()
		presence(w, r)
		if (origin == "http://"+addr) != (w.Code == 204) {
			t.Fatal(origin, w.Code)
		}
	}
}
