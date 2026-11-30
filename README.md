# Tekk

Private Web-App (PWA) für das tägliche Fussball-Techniktraining im Keller: 30-Tage-Plan, Übungsbibliothek und Trainingsprotokoll. Alle Daten bleiben lokal auf dem Gerät (localStorage), die App funktioniert nach dem ersten Laden offline.

## Dateien

- `index.html` – App-Hülle mit iOS-Meta-Tags
- `styles.css` – Design
- `app.js` – App-Logik
- `data.js` – Übungen und Plan
- `sw.js` – Service Worker (Cache-first)
- `manifest.webmanifest`, `icons/` – Installation

Kein Build-Schritt, keine Abhängigkeiten.

## Lokal testen

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000/` öffnen.

## Auf GitHub Pages veröffentlichen

1. Im Repository auf GitHub: **Settings → Pages**.
2. Bei «Build and deployment» die Quelle **Deploy from a branch** wählen.
3. Branch (z. B. `main`) und Ordner **/ (root)** wählen, dann **Save**.
4. Nach ein bis zwei Minuten läuft die App unter `https://<name>.github.io/tekk/`.

## Auf dem iPhone installieren

1. Die Adresse in **Safari** öffnen.
2. Auf **Teilen** tippen, dann auf **Zum Home-Bildschirm**.
3. Tekk immer vom Home-Bildschirm aus öffnen. Safari und die Home-Bildschirm-App speichern ihre Daten getrennt.

## Update ausliefern

Bei jeder Änderung in `sw.js` die Cache-Version erhöhen (`tekk-v1` → `tekk-v2`). Alte Caches werden automatisch gelöscht.
