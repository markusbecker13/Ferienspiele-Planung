// Ferienspiele-Planung — Konzept und Entwicklung: Markus Becker, 2026
// Service Worker für die Ferienspiele-App.
//
// Ziel: App installierbar machen + App-Grundgerüst (Shell) auch bei
// wackliger Verbindung sofort anzeigen. Bewusst NICHT die Supabase-Daten
// cachen — Programm, Personal, Kinder-Anmeldungen etc. sollen immer aktuell
// vom Server kommen, nie aus einem alten Cache.
//
// Bei Änderungen an dieser Datei: CACHE_NAME hochzählen (z.B. v3, v4),
// sonst behalten Nutzer den alten Stand, bis der Browser von selbst
// aktualisiert (kann Stunden/Tage dauern).
const CACHE_NAME = "ferienspiele-shell-v67";

// Grundgerüst der App selbst. Schriften und Bibliotheken liegen seit
// 11/2026 lokal (DSGVO: keine Verbindung zu Google/CDN). Keine Supabase-URLs.
const SHELL_ASSETS = [
  "./index.html",
  "./style.css",
  "./app-basis.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./logo.png", // 2.8.0: Logo auch ohne Verbindung (Anmeldeseite, Notfall-Karte)
  "./fonts/fonts.css",
  "./fonts/inter-latin-400-normal.woff2",
  "./fonts/inter-latin-500-normal.woff2",
  "./fonts/inter-latin-600-normal.woff2",
  "./fonts/fraunces-latin-500-normal.woff2",
  "./fonts/fraunces-latin-700-normal.woff2",
  "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  "./fonts/ibm-plex-mono-latin-500-normal.woff2",
  // Bibliotheken (vendor/: Excel, PDF, Word-Vorschau, zusammen ca. 1,7 MB)
  // werden NICHT mehr vorab geladen, sondern erst beim ersten Bedarf geholt
  // und dann automatisch zwischengespeichert (siehe fetch-Handler unten).
];

// Handy-Benachrichtigungen (Web Push, Version 8z9): Der Server schickt eine verschlüsselte
// Nachricht {titel, text, tag, url}; hier wird sie angezeigt. Für iPhone/Safari MUSS jede
// Push-Nachricht eine sichtbare Benachrichtigung auslösen.
self.addEventListener("push", (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = {}; }
  const titel = String(d.titel || "Ferienspiele-Planung").slice(0, 100);
  event.waitUntil(
    self.registration.showNotification(titel, {
      body: String(d.text || "").slice(0, 300),
      tag: String(d.tag || "ferienspiele"),
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      data: { url: "./", ziel: /^[a-z]{3,12}$/.test(String(d.ziel || "")) ? String(d.ziel) : "" },
    })
  );
});

// Klick auf die Benachrichtigung (Version 8zf): Ist die App schon offen, wird sie nach vorn geholt und bekommt
// das Ziel per Nachricht; sonst wird sie mit ?ziel=... geöffnet. Das Ziel ist nur ein Kürzel (a-z, 3-12 Zeichen);
// welche Seite daraus wird, entscheidet die App nach der Anmeldung.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const d = event.notification.data || {};
  const ziel = /^[a-z]{3,12}$/.test(String(d.ziel || "")) ? String(d.ziel) : "";
  const adresse = new URL("./", self.registration.scope);
  if (ziel) adresse.searchParams.set("ziel", ziel);
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((liste) => {
      for (const c of liste) {
        if ("focus" in c) {
          if (ziel) { try { c.postMessage({ typ: "push-ziel", ziel }); } catch (e) {} }
          return c.focus();
        }
      }
      return self.clients.openWindow(adresse.href);
    })
  );
});

self.addEventListener("install", (event) => {
  // Jede Datei einzeln ablegen: fehlt eine (404), scheitert nicht die ganze
  // Installation (cache.addAll bricht bei EINEM Fehler komplett ab).
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        SHELL_ASSETS.map((url) =>
          cache.add(url).catch((e) => console.warn("SW: nicht gecacht:", url, e))
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // Alte Cache-Versionen aufräumen, sobald eine neue Version aktiv wird.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Nur eigene GET-Anfragen auf die App-Shell selbst behandeln.
  // Alles Fremde (Supabase-API, POST-Aufrufe an die Edge Function) läuft
  // ganz normal am Service Worker vorbei direkt ins Netz — sonst gäbe es
  // veraltete Daten oder kaputte Logins.
  const url = new URL(req.url);
  const istEigeneSeite = url.origin === self.location.origin;
  if (req.method !== "GET" || !istEigeneSeite) {
    return;
  }

  // Für die Haupt-HTML-Datei: zuerst Netz versuchen (immer aktuellste
  // Version), nur bei fehlender Verbindung auf den Cache zurückfallen.
  // Auch style.css, app-basis.js und app.js (die App selbst) zuerst aus dem Netz,
  // damit nach einem Upload nie ein alter Programmstand hängen bleibt.
  const istAppDatei = /\/(index\.html|style\.css|app-basis\.js|app\.js)$/.test(url.pathname);
  if (req.mode === "navigate" || istAppDatei) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const kopie = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, kopie));
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Für restliche eigene Dateien (Manifest, Icons, Schriften, Bibliotheken):
  // Cache zuerst, das reicht für diese statischen Dateien und ist schneller.
  // Dateien aus vendor/ werden beim ersten Abruf zusätzlich im Cache abgelegt.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok && url.pathname.includes("/vendor/")) {
          const kopie = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, kopie));
        }
        return res;
      });
    })
  );
});
