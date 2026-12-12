# BlockWerk — Minecraft Community Website (Vorlage)

Eine statische, moderne Website-Vorlage für eine Minecraft Gaming Community mit **Normal/Plugin-Servern** und **Modded-Servern** – direkt bereit für **GitHub** und **GitHub Pages**.

## Enthaltene Seiten

- `index.html` — Startseite mit Hero, Server-IP zum Kopieren, Spielmodi-Übersicht und News/Events
- `server.html` — Filterbare Server-Übersicht (`Alle`, `Normal / Plugins`, `Modded`)
- `guides.html` — Modpack-Installationsanleitung, Plugin-Befehle und FAQ-Accordion
- `regeln.html` — Server- & Community-Regeln, Team-Vorstellung und Platzhalter für Kontakt/Impressum

## Anpassen

1. Ersetze `BlockWerk`, `play.blockwerk.de` und `https://discord.gg/dein-invite` in den HTML-Dateien durch deine eigenen Daten.
2. Passe die Serverkarten in `server.html` (Versionen, Modpacks, RAM-Empfehlungen, IPs) an deine Server an.

## Auf GitHub hochladen & mit GitHub Pages veröffentlichen

1. Erstelle ein neues Repository auf GitHub (z. B. `minecraft-community-website`).
2. Verbinde dein lokales Repo und pushe den Code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/DEIN-NAME/minecraft-community-website.git
   git push -u origin main
   ```
3. Aktiviere in GitHub unter **Settings → Pages** als Source **Deploy from a branch** (`main`, Ordner `/ (root)`). Nach ca. 1 Minute ist deine Seite online.
