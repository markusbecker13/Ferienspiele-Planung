# CLAUDE.md – Ferienspiele-Planung (AWO Jugendwerk Erftstadt)

Diese Datei wird von Claude Code bei jedem Start gelesen. Sie fasst die festen Regeln des Projekts zusammen.
Quelle: Projektwissen/Gedächtnis (Stand 14.11.2026). Bei Widerspruch zum tatsächlichen Code gilt der Code – und Markus bekommt einen Hinweis.

## Projekt

- Webapp „Ferienspiele-Planung" für den AWO Jugendwerk Erftstadt: Ferienspiele, Tagesfahrten, Wochenendfahrten, interne Events; Anmeldungen, Team, Verleih, Sitzungen, Newsletter, Fristen, Statistik, Dokumente, Spielekartei.
- Entwickler/Admin: Markus Becker (ehrenamtlicher Geschäftsführer). Ideen von ihm, Code mit KI. Urheberhinweis „© Markus Becker" in App und Quelltext-Kopfzeilen beibehalten. Keine Lizenzaussage in der App.
- Die App läuft **nicht** unter der Marke „zwischenkaffeeundchaos".
- Sprache: **Deutsch** für alles (App-Texte, Variablennamen, SQL-Kommentare, Doku, Antworten). Kompakt und entscheidungsfreudig antworten.
- Markus arbeitet ausschließlich unter Kubuntu Linux. Keine Windows-/Mac-only-Werkzeuge vorschlagen.

## Architektur

- Frontend: Vanilla JS/HTML (`index.html`, `app.js`, `app-basis.js`, `style.css`, `service-worker.js`, `manifest.json`, dazu `fonts/`, `vendor/`, Icons/Logos), gehostet auf GitHub Pages (Repo `markusbecker13/Ferienspiele-Planung`).
- Backend: Deno/TypeScript-Edge-Function `eltern-portal` auf Supabase (Projekt `qfgqmznpgnluocpxwrgh`), im Repo als `index.ts`.
  - `index.ts` und `deno.json` im Repo = Live-Quelle von `eltern-portal` (Code-Stand v168, ca. 10.11.2026), am 14.11.2026 per `supabase functions download eltern-portal --use-api` geholt. **Immer mit `--use-api` herunterladen** – ohne die Option liefert die CLI übersetzten Code ohne TypeScript-Typen. Vor jeder Änderung prüfen, ob live inzwischen eine neuere Fassung läuft.
- Datenbank: PostgreSQL (Supabase), fortlaufend nummerierte SQL-Migrationen (zuletzt im Versionsverlauf erwähnt: 82). Die Migrationsdateien liegen **nicht** im Repo.
- E-Mail: Resend, Domain `awo-jugendwerk-erftstadt-planung.org` (Cloudflare-DNS).
- Lokal eingebunden (kein Google Fonts/CDN): Bibliotheken in `vendor/` – jsPDF, SheetJS (`xlsx`), mammoth.js –, geladen bei Bedarf über `ladeBibliothek()` in `app-basis.js`; Schriften in `fonts/` (Inter, Fraunces, IBM Plex Mono). pptxgenjs ist im Repo nicht vorhanden.
- Rollen: Admin (persönliche Konten, Konten-Verwalter = Markus), Team (Gemeinschaftspasswort + persönliche PIN), Eltern (Gemeinschaftspasswort, Zugriffsschranke pro Aktion), Mitglieder (Gemeinschaftspasswort + PIN).
- Datenzugriff: Tabellen für anon/authenticated gesperrt (RLS an), **alle Zugriffe laufen über die Edge Function**. Zustand pro Aktion in `aktion_state` (JSONB) mit optimistischer Sperre über die Spalte `version` (409 bei Konflikt).

## Oberste Regel: Datenschutz

- Alles mit DSGVO im Hintergrund. Datenschutz und Datensicherheit haben oberste Priorität.
- **Keine Gesundheits- und Notfalldaten** (Allergien, Medikamente, Notfallkontakte) erfassen. Solche Felder nie vorschlagen.
- Keine echten Personen-/Kinderdaten, Exporte, Datenbank-Dumps oder Schlüssel ins Repo. `.gitignore` enthält derzeit nur `.env`, `*.key`, `*.pem`, `node_modules/` – Service-Role-Key, VAPID-Schlüssel u. ä. daher nur in `.env` bzw. als Supabase-Secret führen, nie als eigene Datei.
- Secrets von `eltern-portal` (laut `index.ts`): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `TEAM_PASSWORD`, `ELTERN_PASSWORD`, `MITGLIEDER_PASSWORT`, `RESEND_API_KEY`, `RESEND_FROM`, `CRON_SECRET`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`. `quick-worker` nutzt zusätzlich `TODO_HOOK_SECRET`.
- Sicherheitsmerkmale nicht abschwächen: zeitkonstanter Passwortvergleich, allgemeine Fehlermeldungen an Clients, HMAC-PIN-Hashing mit Pepper, signierter `personToken` (16 h), 8-MB-PDF-Limit (Client und Server).
- Offene Datenschutzthemen liegen beim Datenschutzbeauftragten (Fragenliste `claude/Fragenliste_Datenschutzbeauftragter_KOMPLETT.md` – liegt nicht im Repo). Nichts als „datenschutzrechtlich geklärt" darstellen.

## Deployment (Reihenfolge ist unveränderlich)

1. SQL-Migration
2. Edge Function (komplett ersetzen, nicht teilweise)
3. Frontend (`index.html` und zugehörige Dateien)

Nie überspringen oder umdrehen.

- Migrationsnummern sind fortlaufend und werden **nie wiederverwendet**. Ist eine Migration schon eingespielt, kommt für Folgeänderungen eine neue Nummer.
- Edge Function wird derzeit über das Supabase-Dashboard eingespielt (nicht per CLI), Frontend über GitHub (bisher Web-Upload). Umstellung auf CLI/Git-Push nur nach Absprache mit Markus.
- Vor dem Test prüfen, dass die eingespielten Dateien zur beabsichtigten Version passen (bisher per MD5 gegen die Raw-GitHub-URL; Dateiverwechslungen sind schon mehrfach vorgekommen).
- Frontend-Pakete für Markus **nur als ZIP** liefern, nicht zusätzlich die Einzeldateien.
- Zu größeren Ausgaben (Recherche, Auswertungen) immer zusätzlich eine `.md`-Datei zum Herunterladen.

## Prüfung vor jeder Lieferung

- TypeScript: `tsc --noEmit` (Deno-spezifische Fehlalarme herausfiltern).
- Frontend-JS: `node --check` auf jeder JS-Datei bzw. auf dem extrahierten `<script>`-Block.
- Smoke-Test: `smoke-test-ui.js` (und `smoke-test.js`, falls vorhanden) ausführen. Er prüft u. a., dass der oberste Versionsverlauf-Eintrag zur sichtbaren Nummer passt. **Die Smoke-Tests liegen nicht im Repo** – bei Markus anfordern.
- Markus testet auf Samsung-Handybrowser und Firefox Desktop und bestätigt jede Funktion kurz („super", „funktioniert", „erledigt"), bevor es weitergeht.

## Versionierung (Details: `VERSIONIERUNG.md` – liegt nicht im Repo)

- Sichtbare Version MAJOR.MINOR.PATCH steht in `app-basis.js` (`window.APP_VERSIONEN.anzeige`).
- Bei jeder Änderung: neuen Eintrag oben in `window.APP_VERSIONSVERLAUF` (`app-basis.js`, mit `version`, `kennung`, `datum`) und Tabelle in `VERSIONIERUNG.md` ergänzen.
- Lange Build-Kennung (Form `2026-11-11-8zj`) an 3 Stellen: `index.html` (`<meta name="app-version">`), `app.js` (`APP_VERSIONEN.app`), `app-basis.js` (`APP_VERSIONEN.basis`).
- `service-worker.js` hat einen eigenen Zähler `CACHE_NAME = "ferienspiele-shell-vNN"` (derzeit v53): bei jeder Frontend-Änderung um 1 hochzählen.
- PATCH = Fehler/Texte/Optik, MINOR = neue Funktion, MAJOR = großer Umbau mit spürbarer Änderung für alle.
- Versionsverlauf in der App ist nur für Konten-Verwalter sichtbar.

## Bekannte technische Stolperfallen

- **z-index:** Neue Overlays/Dialoge brauchen `z-index: 1000+`, sonst liegen sie unter `.lockscreen` (999) und sind unsichtbar.
- **Lockscreen-Elemente** immer mit `display: 'grid'` einblenden, nie `'flex'`.
- **personId/teamPersonId:** Team-Aktionen dürfen `personId` nicht als Feld für aktionsinterne IDs nutzen (überschreibt das automatisch gesetzte `teamPersonId` für `requireAktionZugriff`). Eigene Feldnamen verwenden (`vfPersonId`, `antwortPersonId` …).
- **TDZ:** Variablen, die beim Start über `unlockApp()` (Auto-Login/localStorage) gelesen werden, ganz oben im Skript deklarieren.
- E-Mail-Versand der App läuft direkt in der `eltern-portal`-Edge-Function. Die zweite Function `quick-worker` ist eine Altlast (wird noch per Trigger auf `aktion_state` aufgerufen) und ist zum Entfernen vorgesehen – nicht weiter nutzen.

## Arbeitsweise

- Funktionen werden **erst besprochen und geklärt, dann gebaut**. Rückfragen vorab stellen.
- Nach jeder Session pflegen, ohne Aufforderung (Dateien liegen nicht im Repo, bei Markus anfordern): `Bedienungsanleitung_App.md`, Planungsliste (`Planungsliste_Ferienspiele-Planung.md`), `App_Architektur_Uebersicht.md` (bei Architekturänderung) und eine Session-Zusammenfassung als `.md` für die Projektübergabe.
- Unsicheres klar benennen statt raten. Rechtliche, steuerliche und datenschutzrechtliche Aussagen als Faktenlage zur eigenen Entscheidung formulieren und auf fachliche Absicherung (Datenschutzbeauftragter) hinweisen.

## Aktueller Stand (bitte beim Start gegen den Code prüfen)

Geprüft am 14.11.2026 gegen den Code:

- Version im Code: **2.5.2**, Kennung `2026-11-11-8zj` (11.11.2026) – passt in `app-basis.js`, `app.js`, `index.html` und `LIESMICH.txt`.
- Im Frontend vorhanden (laut Code und Versionsverlauf): persönliche Admin-Konten mit Protokoll (Migration 77), Fristen-Modul, Handy-Benachrichtigungen (Web Push, E-Mail als Rückfall), Foto-/Video-Erlaubnis pro Zweck (82), Versionsverlauf (nur Konten-Verwalter).
- **Bereich „Sicherheit & Notfall" ist im Frontend bereits gebaut:** Meldungen (anonym oder mit Namen; Kategorien u. a. Beschwerde, Risiko/Beinahe-Unfall, Sicherheit/Gefährdung), Maßnahmenplan, Krisenmodus mit Banner fürs Team, Risiko-/Potenzialanalyse, Löschfristen. Ob weitere Teile (z. B. Feedback) noch offen sind, mit Markus klären.
- Offen/geplant: Auslöser für Benachrichtigungen (Paket 3 – im Code nicht eindeutig prüfbar); Abschalten des alten Admin-Gemeinschaftspassworts (Schritt E, nach Test auf Android/iPhone) – `ADMIN_PASSWORD` wird in `index.ts` noch gelesen, also noch nicht erledigt.
- Zu klären mit Datenschutzbeauftragtem: Löschfristen, E-Mail-Speicherung Team, Resend-AV-Vertrag/Region, Umzug der Konten (Supabase/Resend/GitHub) in die Organisation des Jugendwerks.
