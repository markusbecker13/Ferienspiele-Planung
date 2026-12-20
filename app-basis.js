/* app-basis.js — kleine Grundbausteine, die vor der App laufen (Schritt 5b aus index.html ausgelagert):
   Hinweise statt alert(), Dialoge statt confirm()/prompt(), Bibliotheken bei Bedarf, Excel-Formelschutz. */
// Urheberhinweis: einzige Stelle für Name und Jahr (Fußzeile unter der Versionsnummer, „Über die App“ in der Verwaltung)
window.APP_URHEBER = { name: 'Markus Becker', jahr: '2026' };
window.APP_VERSIONEN = window.APP_VERSIONEN || {}; window.APP_VERSIONEN.basis = '2026-12-20-911';
/* Ferienspiele-Planung — Konzept und Entwicklung: Markus Becker, 2026 */
/* Sichtbare Versionsnummer (fortlaufend, MAJOR.MINOR.PATCH): siehe VERSIONIERUNG.md.
   PATCH (x.y.+1): Fehler behoben, Texte, kleine Optik.  MINOR (x.+1.0): neue Funktion oder Erweiterung.
   MAJOR (+1.0.0): grosser Umbau, nach dem sich Bedienung oder Anmeldung spuerbar aendern.
   Die lange Kennung (Build) bleibt fuer den Dateiabgleich erhalten. */
window.APP_VERSIONEN.anzeige = '4.1.0';
/* Versionsverlauf (nur fuer Konten-Verwalter sichtbar: Verwaltung -> Versionsverlauf).
   BEI JEDER NEUEN VERSION OBEN EINEN EINTRAG ERGAENZEN. Der Smoke-Test prueft, dass der oberste Eintrag zur Anzeige passt.
   Art: 'neu' (neue Funktion), 'geaendert' (Erweiterung/Aenderung), 'behoben' (Fehler behoben), 'text' (Texte/Anleitung). */
window.APP_VERSIONSVERLAUF = [
  { version: '4.1.0', kennung: '911', datum: '2026-12-20', punkte: [
    ['ge\u00e4ndert', 'NEU-Markierungen (gelb hinterlegt) verschwinden beim Antippen des Eintrags; das gelbe Banner z\u00e4hlt mit und verschwindet, wenn alles gesehen ist. Eigene \u00c4nderungen werden nicht mehr als NEU markiert.'],
    ['neu', 'Einkaufsliste: Steht derselbe Artikel schon offen auf der Liste, fragt die App vor dem Hinzuf\u00fcgen nach (Gro\u00df-/Kleinschreibung und Leerzeichen egal).'],
    ['ge\u00e4ndert', 'R\u00fcckg\u00e4ngig-Hinweis hat ein \u2715 zum sofortigen Schlie\u00dfen.'],
  ] },
  { version: '4.0.0', kennung: '910', datum: '2026-12-19', punkte: [
    ['ge\u00e4ndert', 'Eltern-Zugang neu: Jedes Kind hat einen eigenen Zugangscode. Eltern melden sich \u00fcber den Eltern-Link mit Code und Geburtsdatum an. Das gemeinsame Eltern-Passwort und die Suche nach Nachname + Geburtsdatum gibt es nicht mehr. Wer schon angemeldet war, muss sich einmal mit dem Code neu anmelden.'],
    ['neu', 'Kinder (nur Admins): Karte \u201eEltern-Zugangscodes\u201c und Spalte \u201eEltern-Code\u201c. Codes f\u00fcr alle Kinder ohne Code erzeugen oder f\u00fcr angehakte Kinder neu vergeben (der alte gilt dann sofort nicht mehr). Die Codes werden nur einmal angezeigt: als PDF (ein Zettel pro Kind) oder Excel (f\u00fcr die Serienmail).'],
    ['sicherheit', 'Fremde k\u00f6nnen Kinder nicht mehr \u00fcber geratene Nachnamen und Geburtsdaten finden. Gespeichert wird nur ein Pr\u00fcfwert des Codes; falsche Geburtsdaten werden pro Kind gebremst.'],
  ] },
  { version: '3.10.1', kennung: '90f', datum: '2026-12-19', punkte: [
    ['behoben', 'Sitzung l\u00f6schen entfernt jetzt auch ihre PDFs (Tagesordnung, Protokoll). Bisher blieben sie im Speicher liegen.'],
  ] },
  { version: '3.10.0', kennung: '90e', datum: '2026-12-19', punkte: [
    ['neu', 'Verwaltung \u2192 E-Mail: \u201eE-Mail an Personen schreiben\u201c. Teamende (mit Adresse und H\u00e4kchen \u201eBenachrichtigungen\u201c) und Mitglieder ausw\u00e4hlen, Text aus einer Vorlage \u00fcbernehmen, bis zu 3 Anh\u00e4nge (zusammen 8 MB). Anh\u00e4nge werden nur verschickt, nicht gespeichert. Im Protokoll steht nur die Zahl der Empf\u00e4nger.'],
    ['neu', 'Sitzungen: Beim Versand von Einladung bzw. Protokoll kann das schon hochgeladene PDF (Tagesordnung bzw. Protokoll) angeh\u00e4ngt werden.'],
  ] },
  { version: '3.9.0', kennung: '90d', datum: '2026-12-17', punkte: [
    ['geaendert', 'Startseite einer Aktion: Die Kachel hei\u00dft jetzt \u201eAngemeldete Kinder heute\u201c und z\u00e4hlt je Gruppe nur die Kinder, die heute nicht abgemeldet sind; Abgemeldete stehen daneben.'],
    ['neu', 'Tipp auf die Kachel \u00f6ffnet die Wochen\u00fcbersicht: Tage \u00d7 Gruppen mit angemeldeten und abgemeldeten Kindern, Wochen bl\u00e4tterbar. Nur Zahlen, keine Namen; f\u00fcr Leitung und Team.'],
    ['behoben', 'Konnten die Kinderdaten nicht geladen werden (z. B. Reiter \u201eKinder\u201c aus), fragte die Startseite sie immer wieder neu ab.'],
  ] },
  { version: '3.8.0', kennung: '90c', datum: '2026-12-17', punkte: [
    ['geaendert', 'Ampel: Bei Aktionen \u201enur f\u00fcr ausgew\u00e4hlte Personen\u201c stehen in der Anwesenheitsliste nur diese Personen. Alle anderen z\u00e4hlen f\u00fcr diesen Termin nicht, au\u00dfer sie werden als anwesend angehakt.'],
    ['geaendert', 'Wird jemand aus der Auswahl einer Aktion genommen, f\u00e4llt seine Fehlzeit bei diesem Termin weg (\u201eanwesend\u201c bleibt).'],
    ['behoben', 'Anwesenheit: Mit \u201eAlle Personen der Kartei anzeigen\u201c bekam bisher jede nicht angehakte Person der Kartei eine Fehlzeit. Jetzt z\u00e4hlen nur die Personen der Liste und alle Angehakten.'],
    ['behoben', 'Falsche Fehlzeiten bei den Treffen nur f\u00fcr ausgew\u00e4hlte Personen entfernt (66 Eintr\u00e4ge).'],
  ] },
  { version: '3.7.1', kennung: '90b', datum: '2026-12-17', punkte: [
    ['geaendert', 'Schalter \u201eE-Mail- und Handy-Benachrichtigungen f\u00fcr diese Aktion\u201c gilt jetzt immer: Ist er aus, geht zu dieser Aktion keine Mail und kein Handy-Hinweis, auch nicht die Ank\u00fcndigung \u201eNeue Aktion\u201c an alle Teamenden. Bisher wirkte er nur bei Aktionen f\u00fcr ausgew\u00e4hlte Teamende. Die Glocke in der App bleibt.'],
  ] },
  { version: '3.7.0', kennung: '90a', datum: '2026-12-17', punkte: [
    ['neu', 'Vorschau \u201eSo sieht es das Team\u201c an vier weiteren Stellen: Infos von der Leitung (Allgemein), Sitzung (Einladung und Protokoll, wie Team und Mitglieder sie sehen), Spiel im Katalog, E-Mail \u201eNeue Aktion\u201c mit Betreff, Text, Gru\u00df und Fu\u00dfzeile.'],
    ['neu', 'Die Mail-Vorschau nennt, an wie viele Personen die Mail ginge und wann sie verschickt wird. Sie verschickt nichts.'],
  ] },
  { version: '3.6.0', kennung: '8zz', datum: '2026-12-17', punkte: [
    ['neu', 'Vorschau \u201eSo sieht es das Team\u201c an f\u00fcnf Stellen: Seite in Sicherheit & Notfall, Krisenmodus-Banner, R\u00fcckmeldung \u201eDas haben wir verbessert\u201c, Antwort auf eine Meldung, Info f\u00fcr Teamende einer Aktion. Die Vorschau zeigt auch noch nicht Gespeichertes und speichert oder sendet nichts.'],
  ] },
  { version: '3.5.0', kennung: '8zy', datum: '2026-12-17', punkte: [
    ['neu', 'Entwicklung APP: Beim \u201e\u2713 Erledigt\u201c kann eine kurze R\u00fcckmeldung geschrieben werden. Die Person, die das Thema eingetragen hat, sieht \u201eNeue R\u00fcckmeldung\u201c an der Kachel und bekommt einen Hinweis aufs Handy.'],
  ] },
  { version: '3.4.0', kennung: '8zx', datum: '2026-12-17', punkte: [
    ['neu', 'Kalender: Filter nach Art (Aktionen, Sitzungen, Verleih, Fristen) zum Ein- und Ausblenden; die Auswahl merkt sich das Ger\u00e4t.'],
    ['neu', 'Kalender: Eintr\u00e4ge in der Tagesansicht sind antippbar \u2013 Aktion \u00f6ffnet die Aktion, Sitzung und Frist \u00f6ffnen das Bearbeiten-Formular, \ud83d\udce6 springt zur Ausleihe im Verleih.'],
  ] },
  { version: '3.3.0', kennung: '8zw', datum: '2026-12-17', punkte: [
    ['neu', 'Verleih: zentrale JW-Adresse. Jeder vollst\u00e4ndig unterschriebene Leihvertrag geht automatisch als Kopie dorthin (unsichtbar f\u00fcr die ausleihende Person). \u00c4ndern d\u00fcrfen nur Konten-Verwalter, mit Passwort-R\u00fcckfrage, Protokoll und Mail an alle Admins.'],
    ['neu', 'Kalender: Ausleihen erscheinen mit \ud83d\udce6 in Gr\u00fcn \u00fcber alle Tage (au\u00dfer stornierte), mit Artikeln und Namen. Nicht in der Kalenderdatei.'],
  ] },
  { version: '3.2.0', kennung: '8zv', datum: '2026-12-17', punkte: [
    ['neu', 'Verwaltung \u2192 Meldungen: \u201eSelbst etwas melden\u201c. Admins nutzen dieselbe Maske wie die Teamenden (anonym oder mit Namen, mit \u201eMeine Meldungen\u201c).'],
    ['neu', 'Meldungen haben eine Priorit\u00e4t (hoch, mittel, niedrig, nicht eingestuft), die nur die Leitung setzt und sieht: Kennzeichen, Sortierung, Filter und Hinweis im Banner.'],
    ['behoben', 'Teamende mit pers\u00f6nlichem Zugang konnten nur anonym melden; \u201eMit meinem Namen\u201c, \u201eMeine Meldungen\u201c und die Markierung \u201eNeue Antwort\u201c fehlten.'],
  ] },
  { version: '3.1.2', kennung: '8zu', datum: '2026-12-16', punkte: [
    ['text', 'Kachel \u201eBenachrichtigungen\u201c: Die Texte erw\u00e4hnen keine PIN-Wiederherstellung mehr. Die E-Mail-Adresse dient f\u00fcr Benachrichtigungen und f\u00fcr Sicherheitshinweise zum Zugang; ein vergessenes Passwort setzt die Leitung zur\u00fcck.'],
  ] },
  { version: '3.1.1', kennung: '8zt', datum: '2026-12-16', punkte: [
    ['behoben', 'Eltern-Zugang: Abgeschlossene Aktionen sind f\u00fcr Eltern immer gesperrt; beim Abschlie\u00dfen schaltet die App den Eltern-Zugang automatisch ab, und er l\u00e4sst sich f\u00fcr abgeschlossene Aktionen nicht mehr einschalten.'],
    ['geaendert', 'Anmeldeseite: Der Knopf f\u00fcr das gemeinsame Passwort hei\u00dft jetzt \u201eEltern: mit dem Passwort vom Jugendwerk anmelden\u201c (Team und Mitglieder nur noch mit eigenem Zugang).'],
    ['neu', 'Protokoll: Abgelehnte gemeinsame Team-/Mitglieder-Passw\u00f6rter erscheinen als eigener Eintrag.'],
  ] },
  { version: '3.1.0', kennung: '8zs', datum: '2026-12-16', punkte: [
    ['neu', 'Startmen\u00fc \u2192 \u201eEntwicklung APP\u201c: Alle Admins tragen Themen f\u00fcr die Weiterentwicklung ein (Titel und Beschreibung). Ansicht Alle, Offen und Erledigt; offene Themen lassen sich abhaken und wieder \u00f6ffnen. L\u00f6schen nur von Hand mit R\u00fcckfrage, nie automatisch.'],
  ] },
  { version: '3.0.1', kennung: '8zr', datum: '2026-12-16', punkte: [
    ['behoben', 'Anmeldeseite: Auf Ger\u00e4ten, die sich eine Aktion gemerkt haben, erschien zuerst das gemeinsame Passwort statt Anmeldename und Passwort.'],
  ] },
  { version: '3.0.0', kennung: '8zq', datum: '2026-12-16', punkte: [
    ['neu', 'Ein Zugang pro Person: Leitung, Teamende und Mitglieder melden sich mit Anmeldename und eigenem Passwort an. Die erste Anmeldung erfolgt mit einem Einmalpasswort der Leitung.'],
    ['neu', 'Wer mehrere Rollen hat, wechselt oben rechts zwischen Leitung, Team und Mitglieder, ohne sich neu anzumelden.'],
    ['neu', 'Verwaltung \u2192 Personen: Zugang einrichten, Passwort zur\u00fccksetzen, sperren und l\u00f6schen (alle Admins). Anmeldenamen ohne Umlaute, z. B. lisa.mueller.'],
    ['neu', '\u201eMein Konto\u201c auch f\u00fcr Teamende und Mitglieder: Passwort \u00e4ndern, andere Ger\u00e4te abmelden.'],
    ['geaendert', 'Nach mehreren falschen Passw\u00f6rtern w\u00e4chst die Wartezeit (15 Min., 1 Std., 4 Std., 24 Std.); es gibt keine Dauersperre mehr.'],
    ['behoben', 'Speichern durch Teamende kann Personal, Gruppen, Dienste und Krankmeldungen nicht mehr \u00fcberschreiben (auch nicht versehentlich bei abgeschalteten Reitern).'],
    ['geaendert', 'Dienste legt nur noch die Leitung an; Teamende sehen sie.'],
  ] },
  { version: '2.9.0', kennung: '8zp', datum: '2026-12-16', punkte: [
    ['geaendert', 'Das gemeinsame Admin-Passwort funktioniert auf der normalen Anmeldeseite nicht mehr. Es ist nur noch der Notweg \u00fcber die App-Adresse mit \u201e?notweg\u201c am Ende. Im Alltag melden sich Admins mit ihrem pers\u00f6nlichen Konto an.'],
    ['neu', 'Jede Anmeldung \u00fcber den Notweg schickt eine Mail an alle Admins (Zeit, Ger\u00e4t grob) und steht im Protokoll.'],
    ['geaendert', 'Der Notweg sperrt sich schon nach 5 falschen Passw\u00f6rtern f\u00fcr bis zu eine Stunde (vorher erst nach 200). Bei der Sperre bekommen alle Admins eine Mail.'],
  ] },
  { version: '2.8.0', kennung: '8zo', datum: '2026-12-10', punkte: [
    ['geaendert', 'E-Mail-Adresse und Handy-Benachrichtigungen haben jetzt eine eigene Kachel \u201eBenachrichtigungen\u201c auf der Startseite der Teamenden. Bisher waren sie nur im Bereich \u201eAllgemein\u201c erreichbar, also nur mit dessen Freischaltung. Ohne Adresse gab es weder \u201ePIN vergessen?\u201c per E-Mail noch Erinnerungen.'],
    ['neu', 'Notfall-Karte ohne Verbindung auch vor der Anmeldung: Auf der Anmeldeseite und bei \u201eWer bist du?\u201c erscheint ohne Netz ein roter Knopf \u201eNotfall-Karte (gespeicherter Stand)\u201c, solange auf dem Ger\u00e4t noch eine Anmeldung gilt. Bisher kam die Leitung ohne Netz gar nicht in die App, und Teamende ohne gemerkten Namen kamen nicht an die Notfall-Karte.'],
    ['geaendert', 'Die Notfall-Karte wird jetzt auch f\u00fcr die Leitung auf dem Ger\u00e4t gespeichert (nur freigegebene Seiten, ohne pers\u00f6nliche Angaben). Beim Abmelden wird der gespeicherte Stand gel\u00f6scht.'],
    ['behoben', 'Ohne Verbindung fehlte das Logo.'],
    ['behoben', 'Das H\u00e4kchen \u201eErinnerungen zus\u00e4tzlich per E-Mail\u201c stand verrutscht in der Mitte der Karte.'],
  ] },
  { version: '2.7.1', kennung: '8zn', datum: '2026-12-09', punkte: [
    ['geaendert', 'Mehr Schutz im Browser: Die App darf nur noch eigene Programmdateien ausf\u00fchren und nur noch mit dem eigenen Server und dem Wetterdienst sprechen. Fremde Seiten erfahren beim Aufruf nicht mehr, von welcher Seite man kommt.'],
  ] },
  { version: '2.7.0', kennung: '8zm', datum: '2026-12-09', punkte: [
    ['geaendert', 'Anmeldung mit einem gemeinsamen Passwort (Team, Mitglieder, Eltern, Notweg Admin): Im Browser liegt nur noch eine befristete Anmeldung, nicht mehr das Passwort. Team, Mitglieder und Eltern bleiben 14 Tage nach der letzten Nutzung angemeldet, h\u00f6chstens 90 Tage. Mit dem gemeinsamen Admin-Passwort gilt die Anmeldung nur bis zum Schlie\u00dfen des Browsers, h\u00f6chstens 12 Stunden.'],
    ['geaendert', 'Wird ein gemeinsames Passwort ge\u00e4ndert, sind alle Anmeldungen mit dem alten Passwort sofort beendet.'],
    ['behoben', 'Beim Abmelden auf der Eltern-Seite blieb das Passwort im Browser gespeichert.'],
  ] },
  { version: '2.6.0', kennung: '8zl', datum: '2026-12-09', punkte: [
    ['neu', 'Die erste PIN f\u00fcr Teamende und Mitglieder gibt es nur noch mit einem Startcode, den die Leitung unter Verwaltung \u2192 Personen bzw. Sitzungen \u2192 Mitglieder erzeugt und pers\u00f6nlich weitergibt (7 Tage g\u00fcltig, einmal nutzbar).'],
    ['geaendert', 'Neue PINs haben genau 6 Ziffern. Bestehende PINs mit 4 oder 5 Ziffern gelten weiter.'],
    ['neu', 'Nach drei 15-Minuten-Sperren hintereinander bleibt eine PIN gesperrt, bis die Leitung sie zur\u00fccksetzt. Die Leitung bekommt dazu eine E-Mail.'],
    ['behoben', 'Sicherheitspaket vom 08.12.2026 (Server): Sperren nach Fehlversuchen nicht mehr umgehbar, gemeinsame Passw\u00f6rter sperren nicht mehr alle, Geh\u00e4lter werden nur in der gew\u00e4hlten Aktion gel\u00f6scht, deutsches Datum, Mails von der eigenen Domain.'],
  ] },
  { version: '2.5.3', kennung: '8zk', datum: '2026-11-15', punkte: [
    ['behoben', 'Bei ung\u00fcltiger oder abgelaufener Anmeldung (Antwort 401) halten Datenabgleich und Benachrichtigungsabfrage an, statt weiter alle paar Sekunden erfolglos beim Server anzuklopfen. Sie laufen von selbst weiter, sobald man sich neu anmeldet oder identifiziert.'],
    ['geaendert', 'Die Benachrichtigungsabfrage (Glocke) wird bei l\u00e4ngerer Nichtbenutzung seltener (alle 3 Minuten statt alle 45 Sekunden), wie der Datenabgleich.'],
  ] },
  { version: '2.5.2', kennung: '8zj', datum: '2026-11-11', punkte: [
    ['geaendert', 'Handy: In der oberen Leiste steht jetzt \u201e\u2190 Aktionen\u201c (Aktion wechseln). Die Leiste bleibt beim Scrollen stehen, das Men\u00fc muss nicht mehr ge\u00f6ffnet werden.'],
    ['geaendert', 'Eltern-Seite: \u201e\u2190 Zur\u00fcck zu meinen Kindern\u201c steht jetzt auch oben (nur sichtbar, wenn schon ein Kind gefunden wurde).'],
  ] },
  { version: '2.5.1', kennung: '8zi', datum: '2026-11-10', punkte: [
    ['neu', 'Urheberhinweis: \u201e\u00a9 2026 Markus Becker\u201c unter der Versionsnummer, \u201e\u00dcber die App\u201c unten in der Verwaltung, Kopfzeile in allen Quelldateien.'],
  ] },
  { version: '2.5.0', kennung: '8zh', datum: '2026-11-10', punkte: [
    ['neu', 'Zur\u00fcck-Kn\u00f6pfe auch oben: Auf langen Seiten (Verwaltung, Fristen, Sitzungen, Meldungen, Anleitung u. a.) steht oben ein kleiner Zur\u00fcck-Knopf, der beim Scrollen am oberen Rand kleben bleibt. Der Knopf unten bleibt unver\u00e4ndert.'],
  ] },
  { version: '2.4.0', kennung: '8zg', datum: '2026-11-10', punkte: [
    ['neu', 'Warnung im Hinweisbanner der Leitung, wenn die t\u00e4glichen Erinnerungen (Zeitplan) l\u00e4nger als 36 Stunden nicht gelaufen sind.'],
    ['neu', 'Der Server merkt sich dazu den Zeitpunkt des letzten Zeitplan-Laufs (neue kleine Tabelle, keine Inhalte). \u201eErinnerungen jetzt pr\u00fcfen\u201c von Hand z\u00e4hlt dabei nicht.'],
  ] },
  { version: '2.3.0', kennung: '8zf', datum: '2026-11-10', punkte: [
    ['neu', 'Klick auf eine Handy-Benachrichtigung \u00f6ffnet die passende Stelle in der App (Frist, Sitzung, Einladung, Aktion, Meldung, Antwort). Ist die App noch nicht angemeldet, geht es nach der Anmeldung dorthin.'],
    ['geaendert', 'Gemischte Erinnerungen (mehrere Arten in einer Nachricht) und Glocken-Hinweise \u00f6ffnen nur die App, ohne bestimmte Seite.'],
  ] },
  { version: '2.2.0', kennung: '8ze', datum: '2026-11-10', punkte: [
    ['neu', 'Versionsverlauf: Konten-Verwalter sehen unter Verwaltung \u2192 Versionsverlauf, was sich in jeder Version ge\u00e4ndert hat.'],
  ] },
  { version: '2.1.0', kennung: '8zd', datum: '2026-11-10', punkte: [
    ['neu', 'Sichtbare Versionsnummer (Seitenleiste, Startmen\u00fc, Team-Bildschirme), Z\u00e4hlweise MAJOR.MINOR.PATCH.'],
  ] },
  { version: '2.0.0', kennung: '8z8 bis 8zc', datum: '2026-11-10', punkte: [
    ['neu', 'Fristen (nur Admins): Frist mit Datum, Wiederholung, mehreren Vorwarnungen, Zust\u00e4ndigen, Notiz und Link; Erledigt-Haken mit Verlauf.'],
    ['neu', 'Handy-Benachrichtigungen (Push) pro Ger\u00e4t einschaltbar, mit Testnachricht; E-Mail als R\u00fcckfall.'],
    ['neu', 'T\u00e4gliche Erinnerungen gegen 7:30 Uhr: Fristen, Sitzungen (Vortag und Sitzungstag), Aktionen (eine Woche und ein Tag vorher), geb\u00fcndelt zu einer Nachricht pro Person.'],
    ['neu', 'Hinweise aufs Handy bei neuen Glocken-Eintr\u00e4gen, neuen Meldungen (Leitung) und Antworten auf Meldungen (neutral, ohne Inhalt).'],
    ['neu', 'Schalter \u201eErinnerungen zus\u00e4tzlich per E-Mail\u201c pro Person.'],
    ['neu', 'Monatskalender f\u00fcr Admins mit Aktionen, Sitzungen und Fristen; Klick auf einen Tag zeigt die Termine darunter.'],
    ['geaendert', 'Fristen ohne g\u00fcltigen Zust\u00e4ndigen (zum Beispiel nach neu angelegtem Konto) gehen an alle Admins.'],
  ] },
  { version: 'Fr\u00fcherer Verlauf: Sicherheit & Notfall, Zugeh\u00f6rigkeiten', kennung: 'bis 8z7', datum: '2026-11', punkte: [
    ['text', 'Nachtr\u00e4glich rekonstruiert aus den Datenbank-Dateien und Sitzungsnotizen; Datum und Reihenfolge sind Anhaltspunkte, keine Buchf\u00fchrung.'],
    ['neu', 'Pers\u00f6nliche Admin-Konten (Migration 77) mit Ger\u00e4teverwaltung, Konten-Verwalter, Protokoll; Datenschutzhinweis mit Kenntnisnahme (78).'],
    ['neu', 'Zugeh\u00f6rigkeiten (79), Oberaktionen (80), PIN-Zur\u00fccksetzen (81), Namenssuche in der Kartei.'],
    ['neu', 'Kinder: Foto-/Video-Zwecke einzeln (82).'],
    ['neu', 'Sicherheit & Notfall: Seiten f\u00fcr das Team, Meldungen (anonym oder mit Namen), Ma\u00dfnahmenplan, Krisenmodus, Risiko-/Potenzialanalyse, L\u00f6schfristen.'],
    ['geaendert', 'Stabilit\u00e4t und Bedienung \u00fcberarbeitet (Schritte 1\u20133, Nov. 2026), Smoke-Test f\u00fcr die Oberfl\u00e4che eingef\u00fchrt; Schriften und Bibliotheken lokal statt \u00fcber CDN.'],
  ] },
  { version: 'Fr\u00fcherer Verlauf: Herbst 2026', kennung: 'Sep\u2013Okt', datum: '2026-09', punkte: [
    ['text', 'Nachtr\u00e4glich rekonstruiert (siehe oben).'],
    ['neu', 'Spiele (69), Quittung mit Unterschrift und E-Mail (70), Geburtsdatum (71) und Vertragsdokumente (72) beim Personal, E-Mail bei Admin-Benachrichtigung (73).'],
    ['neu', 'Dokumente (67/68), offizieller Aktionszeitraum mit Uhrzeit (65/66), Verleih: Vertrags-E-Mail und Artikelgeb\u00fchren (63/64), R\u00fcckgabezustand (75).'],
    ['neu', 'Abrechnung f\u00fcr die Stadt (Generator und Handreichung, Okt.), Kalender-Auswahl und Export (Okt.).'],
    ['geaendert', 'Sicherheitspr\u00fcfung (Audit 13.09.) und Rechte f\u00fcr Dokumente/Spiele (74); Entwurf f\u00fcr eine generische Vereinsversion (76).'],
  ] },
  { version: 'Fr\u00fcherer Verlauf: Ende August 2026', kennung: 'Aug', datum: '2026-08', punkte: [
    ['text', 'Nachtr\u00e4glich rekonstruiert (siehe oben).'],
    ['neu', 'Verleih (52\u201354, 59\u201362), Sitzungen mit Tagesordnung, Anhang und Protokoll (55\u201357), Service Worker und Manifest (App installierbar).'],
    ['neu', 'Newsletter (50/51), Elternzugang pro Aktion (49), Dashboard-Kacheln (46), Aufgabenlisten (44/45), Stundenlohn (47), L\u00f6schfristen in Monaten (48).'],
    ['neu', 'PIN f\u00fcr Personen (28) mit Pepper (42), Personalbedarf (29), Terminanfragen (30/31), globale Einstellungen (32), Feedback (33\u201335), Glocke (36/37), E-Mail-Vorlagen (38/39), Foto-/Video-Einwilligung (41).'],
    ['neu', 'Grundstock (19.08.): Kinder, Gruppen pro Woche, Umfragen, L\u00e4usekontrolle, Hinweise, Personal mit Gehalt und Nachweisen, Fehlversuch-Sperren, Aktionsprotokoll (01\u201327), Mehrfach-Aktionen.'],
  ] },
];
(function(){
  function setzeVersion(){
    try{
      var v = window.APP_VERSIONEN || {};
      document.querySelectorAll('[data-app-version]').forEach(function(el){ el.textContent = 'Version ' + v.anzeige; el.title = 'Build ' + v.basis;
        var u = window.APP_URHEBER || {};
        if(u.name && !(el.nextElementSibling && el.nextElementSibling.classList.contains('app-urheber'))){
          var z = document.createElement('div'); z.className = 'app-urheber'; z.textContent = '\u00a9 ' + u.jahr + ' ' + u.name;
          el.parentNode.insertBefore(z, el.nextSibling);
        }
      });
      document.querySelectorAll('[data-app-ueber]').forEach(function(el){
        var u = window.APP_URHEBER || {};
        if(u.name) el.textContent = '\u00dcber die App: Konzept und Entwicklung: ' + u.name + '. Technische Umsetzung mit KI-Unterst\u00fctzung (Claude, Anthropic).';
      });
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setzeVersion); else setzeVersion();
})();

/* Nicht blockierende Hinweise statt alert()-Popups (Schritt 3d, Etappe 1).
   alert() bleibt als Name erhalten, zeigt aber eine Einblendung unten:
   Klick schliesst sie, Fehlermeldungen bleiben laenger. */
(function(){
  var nativ = window.alert ? window.alert.bind(window) : null;
  var box = null, letzte = {t:'', zeit:0};
  var FEHLER = /fehl|konnte nicht|nicht gespeichert|NICHT|ung\u00fcltig|abgebrochen|unterschiedlich/i;
  function holeBox(){
    if(box && box.isConnected) return box;
    if(!document.body) return null;
    box = document.createElement('div'); box.id = 'hinweisBox';
    box.setAttribute('role','status'); box.setAttribute('aria-live','polite');
    document.body.appendChild(box); return box;
  }
  window.alert = function(msg){
    var text = String(msg === undefined ? '' : msg);
    var b = holeBox();
    if(!b){ if(nativ) nativ(text); return; }
    var jetzt = Date.now();
    if(text === letzte.t && jetzt - letzte.zeit < 1500) return;
    letzte = {t:text, zeit:jetzt};
    var istFehler = FEHLER.test(text);
    var el = document.createElement('div');
    el.className = 'hinweis' + (istFehler ? ' fehler' : '');
    if(istFehler) el.setAttribute('role','alert');
    el.textContent = text;
    var x = document.createElement('span'); x.className='hinweis-x'; x.textContent='\u00d7'; x.setAttribute('aria-label','Schlie\u00dfen');
    el.appendChild(x);
    var weg = function(){ if(el.parentNode) el.parentNode.removeChild(el); };
    el.addEventListener('click', weg);
    while(b.children.length >= 4) b.removeChild(b.firstChild);
    b.appendChild(el);
    var dauer = Math.min(25000, Math.max(istFehler ? 10000 : 5000, 3000 + text.length * 60));
    setTimeout(weg, dauer);
  };
})();

/* Eigene Dialoge statt confirm()/prompt() (Schritt 3d, Etappe 2).
   bestaetigen(text, {ok, abbrechen, gefahr}) -> Promise<boolean>
   eingabe(text, vorgabe)                     -> Promise<string|null>  (null = abgebrochen)
   Escape / Klick daneben = Abbrechen. Bei Loesch-Fragen hat "Abbrechen" den Fokus. */
(function(){
  var offen = null;
  function bauen(text, mitFeld, vorgabe, opt){
    return new Promise(function(fertig){
      var vorher = document.activeElement;
      var ov = document.createElement('div'); ov.id='dlgOverlay';
      var d = document.createElement('div'); d.className='dlg'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal','true');
      var p = document.createElement('p'); p.className='dlg-text'; p.textContent = String(text); d.appendChild(p);
      var feld = null;
      if(mitFeld){ feld = document.createElement('input'); feld.type='text'; feld.value = vorgabe || ''; d.appendChild(feld); }
      var kn = document.createElement('div'); kn.className='dlg-knoepfe';
      var abbr = document.createElement('button'); abbr.type='button'; abbr.className='btn ghost'; abbr.textContent = opt.abbrechen;
      var ok = document.createElement('button'); ok.type='button'; ok.className='btn' + (opt.gefahr ? ' gefahr' : ''); ok.textContent = opt.ok;
      kn.appendChild(abbr); kn.appendChild(ok); d.appendChild(kn); ov.appendChild(d);
      function zu(wert){
        document.removeEventListener('keydown', taste, true);
        if(ov.parentNode) ov.parentNode.removeChild(ov);
        offen = null;
        try{ if(vorher && vorher.focus) vorher.focus(); }catch(e){}
        fertig(wert);
      }
      function taste(e){
        if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); zu(mitFeld ? null : false); }
        else if(e.key === 'Enter' && mitFeld && document.activeElement === feld){ e.preventDefault(); zu(feld.value); }
        else if(e.key === 'Tab'){
          var f = Array.prototype.slice.call(d.querySelectorAll('input,button'));
          var i = f.indexOf(document.activeElement);
          if(e.shiftKey && i <= 0){ e.preventDefault(); f[f.length-1].focus(); }
          else if(!e.shiftKey && i === f.length-1){ e.preventDefault(); f[0].focus(); }
        }
      }
      abbr.addEventListener('click', function(){ zu(mitFeld ? null : false); });
      ok.addEventListener('click', function(){ zu(mitFeld ? feld.value : true); });
      ov.addEventListener('mousedown', function(e){ if(e.target === ov) zu(mitFeld ? null : false); });
      document.addEventListener('keydown', taste, true);
      document.body.appendChild(ov); offen = ov;
      (feld || (opt.gefahr ? abbr : ok)).focus();
      if(feld) feld.select();
    });
  }
  function standardTexte(text, opt){
    opt = opt || {};
    var t = String(text);
    var gefahr = opt.gefahr !== undefined ? opt.gefahr : /l\u00f6sch|unwiderruflich|entfern/i.test(t);
    var okText = opt.ok || (/zur\u00fccksetzen/i.test(t) ? 'Zur\u00fccksetzen' : /widerruf/i.test(t) ? 'Widerrufen' : /l\u00f6sch/i.test(t) ? 'L\u00f6schen' : /entfern/i.test(t) ? 'Entfernen' : /verschick|senden|Mail/i.test(t) ? 'Senden' : 'OK');
    return {ok: okText, abbrechen: opt.abbrechen || 'Abbrechen', gefahr: gefahr};
  }
  window.bestaetigen = function(text, opt){ return bauen(text, false, '', standardTexte(text, opt)); };
  window.eingabe = function(text, vorgabe){ return bauen(text, true, vorgabe, {ok:'OK', abbrechen:'Abbrechen', gefahr:false}); };
})();

/* Bibliotheken erst bei Bedarf laden (Schritt 4): SheetJS (Excel), jsPDF (PDF), mammoth (Word-Vorschau).
   ladeBibliothek('xlsx'|'jspdf'|'mammoth') -> Promise; mehrfach aufrufbar, laedt jede Datei nur einmal. */
(function(){
  var DATEI = {xlsx:'vendor/xlsx.full.min.js', jspdf:'vendor/jspdf.umd.min.js', mammoth:'vendor/mammoth.browser.min.js'};
  var PRUEF = {xlsx:function(){return !!window.XLSX;}, jspdf:function(){return !!(window.jspdf && window.jspdf.jsPDF);}, mammoth:function(){return !!window.mammoth;}};
  var laufend = {};
  window.ladeBibliothek = function(name){
    if(!DATEI[name]) return Promise.reject(new Error('Unbekannte Bibliothek: '+name));
    if(PRUEF[name]()){ if(name==='xlsx' && window.xlsxSchutzAktivieren) window.xlsxSchutzAktivieren(); return Promise.resolve(); }
    if(laufend[name]) return laufend[name];
    laufend[name] = new Promise(function(ok, fehler){
      var sk = document.createElement('script');
      sk.src = DATEI[name];
      sk.onload = function(){
        if(name==='xlsx' && window.xlsxSchutzAktivieren) window.xlsxSchutzAktivieren();
        ok();
      };
      sk.onerror = function(){
        delete laufend[name]; if(sk.parentNode) sk.parentNode.removeChild(sk);
        fehler(new Error('Eine benötigte Programmdatei konnte nicht geladen werden. Bitte Internetverbindung prüfen und erneut versuchen.'));
      };
      document.head.appendChild(sk);
    });
    return laufend[name];
  };
})();

// SICHERHEITS-FIX (Audit 08/2026, Finding 4): Schutz gegen CSV/Excel-
// Formel-Injection. Freitextfelder (Kindernamen, Notizen, Team-Hinweise,
// Feedback-Antworten, ...) landen unverändert in Excel-Exporten. Beginnt
// so ein Wert mit =, +, - oder @ (bzw. Tab/CR), interpretieren Excel/
// LibreOffice ihn beim Öffnen als Formel — potenziell mit Codeausführung
// (z.B. DDE/HYPERLINK-Angriffe). Zentral hier an EINER Stelle behoben,
// statt an jeder einzelnen aoa_to_sheet()-Aufrufstelle im Code: das
// SheetJS-Original wird einmalig umschlossen (Wrapper), sodass jede
// bestehende und künftige Export-Funktion automatisch geschützt ist.
window.xlsxSchutzAktivieren = function () {
  if (!window.XLSX || !XLSX.utils || typeof XLSX.utils.aoa_to_sheet !== 'function') return;
  if (XLSX.utils.aoa_to_sheet.__geschuetzt) return; // nur einmal umschliessen
  const originalAoaToSheet = XLSX.utils.aoa_to_sheet;
  function entschaerfeZelle(wert) {
    if (typeof wert !== 'string') return wert;
    if (/^[=+\-@\t\r]/.test(wert)) return "'" + wert; // führendes Apostroph erzwingt Text statt Formel
    return wert;
  }
  XLSX.utils.aoa_to_sheet = function (rows, opts) {
    const entschaerfteRows = Array.isArray(rows)
      ? rows.map(row => Array.isArray(row) ? row.map(entschaerfeZelle) : row)
      : rows;
    return originalAoaToSheet.call(XLSX.utils, entschaerfteRows, opts);
  };
  XLSX.utils.aoa_to_sheet.__geschuetzt = true;
};

// PWA: Service Worker registrieren (App-Grundgeruest + Installierbarkeit).
// Seit 2.7.1 (F12) hier statt als Inline-Skript in index.html, weil die
// Sicherheitsregeln (CSP) keine Inline-Skripte mehr erlauben.
// Absichtlich erst nach dem Laden der Seite und mit Fehler-Abfang, damit
// ein Registrierungsfehler (z.B. alter Browser) die App nie blockiert.
if('serviceWorker' in navigator){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('service-worker.js').catch(function(err){
      console.warn('Service Worker konnte nicht registriert werden:', err);
    });
  });
}
