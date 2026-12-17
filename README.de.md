# Open-Source-Skill für Claude Code: Blogartikel in Video umwandeln, mit HyperFrames

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · **Deutsch** · [日本語](README.ja.md)

Ein Open-Source-Skill für Claude Code, der einen Blogartikel in ein Video umwandelt. Er liest den Artikel über eine URL oder aus einer Markdown-Datei, prüft, ob jedes Zitat und jede Zahl im Video auch im Artikel steht, und erstellt mit HyperFrames ein MP4. Kostenlos und unter MIT-Lizenz.

![Video aus einem Blogartikel über Schaltjahre: Titel, wichtigste Zahl, Liste und Zitat](docs/example.gif)

Das ist der [Beispielartikel](skills/blog-to-video/examples/leap-years) aus diesem Repo, mit dem Skill in ein Video umgewandelt.

## Schnellstart

1. Skill installieren:

   ```bash
   npx skills add PalmerFly/hyperframes-blog-to-video-skill
   ```

   Oder direkt in Claude Code:

   ```
   /plugin marketplace add PalmerFly/hyperframes-blog-to-video-skill
   /plugin install blog-to-video@hyperframes-blog-to-video-skill
   ```

2. Node 22 oder neuer und `ffmpeg` müssen installiert sein.
3. Claude Code beauftragen:

   ```
   Mach aus diesem Blogartikel ein Video: https://example.com/mein-artikel
   ```

Claude schreibt ein Skript, du gibst es frei, und das Video wird erstellt.

## Was du damit machen kannst

- **Zusammenfassung für LinkedIn oder X:** die wichtigsten Punkte in unter einer Minute.
- **Hochformat für Shorts, Reels oder TikTok:** derselbe Artikel in 9:16.
- **Video für den Artikel selbst:** für alle, die lieber zuschauen.
- **Newsletter oder Produktneuigkeiten:** jeder Text in Markdown funktioniert.

## So funktioniert es

1. **Lesen.** Text und Bilder des Artikels werden gespeichert, ohne Menüs und Werbung.
2. **Schreiben.** Claude erstellt 5 bis 9 Szenen, nur mit dem, was im Artikel steht: Titel, Kernaussagen, Zitate, Zahlen, Listen und Bilder.
3. **Prüfen.** Der Vorgang stoppt, wenn ein Zitat nicht wörtlich ist oder eine Zahl nicht im Artikel steht.
4. **Rendern.** HyperFrames erstellt das MP4 auf deinem Computer.

Alle Optionen stehen in [SKILL.md](skills/blog-to-video/SKILL.md) (auf Englisch).

## Häufige Fragen

### Wie mache ich mit Claude Code aus einem Blogartikel ein Video?

Installiere diesen Skill und gib Claude den Link zum Artikel. Claude schreibt das Skript, du gibst es frei, und es entsteht ein MP4.

### Ist das kostenlos?

Ja. Der Skill steht unter MIT-Lizenz, HyperFrames und ffmpeg sind Open Source. Du brauchst nur deinen Claude-Code-Tarif.

### Gibt es eine deutsche Sprecherstimme?

Nein. Das lokale Sprachmodell Kokoro hat keine deutsche Stimme. Deutsche Videos sind deshalb ohne Ton. Auf Englisch, Spanisch und Portugiesisch haben wir die Stimme getestet.

### Kann der Skill etwas erfinden?

Zitate und Zahlen werden mit dem Artikel verglichen. Andere Sätze nicht, lies das Skript also vor der Freigabe.

### Darf ich einen fremden Artikel verwenden?

Nur mit Erlaubnis. Der Skill nennt in der letzten Szene, wer ihn geschrieben hat.

## Lizenz

MIT. HyperFrames steht unter Apache 2.0 und stammt von HeyGen. Dieses Projekt ist nicht mit HeyGen oder Anthropic verbunden.
