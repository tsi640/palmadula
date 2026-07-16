SARDINIEN 2026 – INSTALLATION AUF DEM IPHONE
=============================================

Die App ist eine Progressive Web App (PWA). Damit sie auf dem iPhone installierbar ist und der Offline-Modus funktioniert, muss sie über HTTPS erreichbar sein. Ein direktes Öffnen der index.html aus der Dateien-App reicht dafür nicht aus.

EINFACHSTE KOSTENLOSE VARIANTE: GITHUB PAGES
--------------------------------------------
1. Kostenloses Konto auf github.com erstellen bzw. anmelden.
2. Neues öffentliches Repository anlegen, z. B. "sardinien-2026".
3. Den GESAMTEN INHALT dieses Ordners hochladen:
   - index.html
   - styles.css
   - app.js
   - manifest.webmanifest
   - sw.js
   - den kompletten Ordner assets
4. Im Repository zu Settings > Pages gehen.
5. Unter "Build and deployment" auswählen:
   Source: Deploy from a branch
   Branch: main / (root)
6. Speichern und kurz warten. GitHub zeigt danach die Web-Adresse an.
7. Diese Adresse auf dem iPhone in SAFARI öffnen.
8. In Safari unten auf "Teilen" tippen.
9. "Zum Home-Bildschirm" auswählen und "Hinzufügen" tippen.

WICHTIG
-------
- Die App funktioniert nach dem ersten vollständigen Laden größtenteils offline.
- Neue Kartenbereiche benötigen zunächst Internet; bereits geladene Kartenkacheln können zwischengespeichert werden.
- Wetterdaten benötigen Internet.
- Favoriten, Checkliste und Dark Mode werden lokal auf dem jeweiligen Gerät gespeichert.
- Nach Dateiänderungen kann es wegen des Offline-Caches nötig sein, die App neu zu laden oder kurz zu löschen und erneut zum Home-Bildschirm hinzuzufügen.

LOKAL TESTEN AM PC
------------------
Nicht per Doppelklick öffnen, wenn Service Worker getestet werden sollen. Im Ordner einen lokalen Webserver starten, zum Beispiel mit Python:

python -m http.server 8080

Danach im Browser öffnen:
http://localhost:8080
