# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · **Deutsch** · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Benutzerhandbuch](https://suteki.github.io/veil/0.25.0/de/)** · [README](README.de.md)

Veil erstellt eine Kopie ausgewählter Swift- und TypeScript-Dateien aus einem Git-Commit. Gib die maskierte Kopie an einen Agenten weiter und prüfe seine Änderungen mit den ursprünglichen Namen.

## Neu in 0.25.0

- **Kategorien** · **Projektausschlüsse** → **Anwenden und prüfen** · Eine Regel pro Zeile. Ausnahmen werden auf diesem Mac für den gewählten Ordner und seine Branches gespeichert. Ein Code wie F00001 ersetzt den Dateipfad im Bericht. Suche in dieser Prüfung danach. Bei der nächsten Prüfung können sich die Codes ändern.
- Gib dem Agenten nur eine geprüfte Kopie. Bestätige den Schutz durch Guard für jede Sitzung einzeln. Starte nach dem Update den Client neu oder verbinde MCP erneut.
- **Werkzeuge → Agenten vergleichen** · Aktualisiere beide Kopien, wähle zwei Agenten und filtere nach unterschiedlichen Änderungen oder Dateien, die nur einer bearbeitet hat. Prüfe die wiederhergestellten Namen und blende Leerzeichen ein. Eine fehlende Kopie lässt keinen Rückschluss auf Änderungen zu. Der Vergleich liest nur. Kehre zur gewählten Kopie zurück, prüfe die Änderungen erneut und bestätige einzelne Änderungen im Projektplan.

Falls eine ältere Version dieses Update nicht findet, sichere die Wörterbücher und beende Veil. Lade das DMG dieser Version, ersetze Veil einmalig unter „Programme“ und öffne es erneut. Nutze danach die integrierte Aktualisierung.

## Sicherheit und Datenschutz

**Tests** · 179 bestanden · 5 übersprungen

**Sicherheit & Datenschutz** · 8/8 · `veil-privacy-0.25.0.zip`

## Entscheide, was du weitergibst

- Durchsuche einen Ordner oder einen lokalen Branch nach sensiblen Angaben. Ergänze eigene Suchbegriffe und exportiere einen PDF- oder TXT-Bericht.
- Wähle nur die benötigten Dateien. Erstelle neue Aliase pro Sitzung oder ein eigenes Wörterbuch pro Agent. Vergleiche die geschätzten Tokenzahlen für Ultra mit dem Original und der Standardmaskierung.
- Lies den Code und die Aufgabe vor der Weitergabe. Prüfe die Vorschläge lokal und sichere sie separat, bevor du über den Commit entscheidest.
- Nutze Veil eigenständig oder verbinde AI Integrity Guard für Schnappschüsse und Wiederherstellung.

## Steuere laufende Aufgaben

- Beim Einlesen eines Repositorys, bei der Datenschutzprüfung und beim Erstellen einer Kopie siehst du eine Aktivitätsanzeige, den aktuellen Schritt und die verstrichene Zeit. Brich die Prüfung ab oder drücke Esc. Ein verspätetes Ergebnis kann weder ein geschlossenes Fenster erneut öffnen noch eine neuere Auswahl überschreiben.
- Die Prüfungsfenster von CLI und MCP zeigen die verbleibende Zeit. Veil lehnt die Anfrage nach maskiertem Kontext nach 120 Sekunden ohne Freigabe oder bei einer Trennung des MCP-Clients ab.
- Warte nach dem Stoppen eines Agenten auf das Prozessende, bevor du den Ordner erneut verwendest. Prüfe vor dem nächsten geschützten Start die Verbindung zu Guard.

## Probiere Veil aus

Prüfe mit den [sieben Moonpost-Dateien](examples/moonpost.zip) einen Branch, maskiere eine Berechnung und vergleiche drei Vorschläge. Die Anleitung erklärt, wie du das Wörterbuch behältst, eine Sitzung übergibst und einen Vorschlag separat sicherst, ohne die Quelle zu ändern.

## Sprachen

Oberfläche, Warnungen, Berichte, Anleitungen und Moonpost-Demos sind in allen 15 Sprachen verfügbar. Die Links oben wechseln die Sprache dieser Seite.

## Installation

Öffne das signierte DMG auf einem Mac mit Apple-Chip und macOS 14 oder neuer. Automatische Updates verwenden das DMG. Das ZIP enthält dieselbe App für die manuelle Installation. Lade zur Prüfung des Images die Datei `SHA256SUMS` in denselben Ordner und führe dort diesen Befehl aus.

```sh
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Keine automatische Prüfung garantiert vollständigen Datenschutz. Lies den maskierten Code und die Aufgabe vor der Weitergabe selbst durch.
