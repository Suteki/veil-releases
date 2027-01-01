# Veil 0.23.0.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Español](NOTES.es.md) · **Deutsch** · [Anleitung und Demo](README.de.md)

Veil erstellt eine Kopie ausgewählter Swift- und TypeScript-Dateien aus einem Git-Commit. Gib die maskierte Kopie an einen Agenten weiter und prüfe seine Änderungen mit den ursprünglichen Namen.

## Neu in 0.23.0.1

Unter **Veil → Sicherheit und Datenschutz** siehst du lokale Daten und Netzwerkaktivitäten. Der Offlinemodus pausiert Netzwerkprüfungen und Downloads der App. Andere Agenten bleiben davon unberührt. Schalte ihn für Updates aus.

## Sicherheit und Datenschutz

Dieses Installationspaket bestand alle acht Prüfungen des Entwicklers. In einer virtuellen Maschine mit macOS 26.6.2 wurden bei den lokalen CLI- und MCP-Aufgaben sowie beim Start im Offlinemodus keine ausgehenden Pakete beobachtet. Mit den Standardeinstellungen suchte die App nach Updates. Das einzige beobachtete Ziel entsprach `api.github.com`. Die Tests entschlüsselten keine TLS-Inhalte und deckten nur ausgewählte Abläufe ab. Sie sind keine unabhängige Zertifizierung.

Die gemeinsamen Ergebnisse stehen in `Audit-Summary-0.23.0.1.pdf`. Das Archiv `veil-privacy-0.23.0.1.zip` enthält signierte Berichte und das Prüfprogramm. Der Befehl steht in der Anleitung.

**Wiederherstellung.** In Guard scheiterten einmalig die Tests zur Wiederherstellung zweier Agentenwörterbücher nach einem Abbruch und zur Feedbacksperre. Bei Wiederholung bestanden beide Tests. Die Ursachen sind ungeklärt. Bewahre separate Sicherungskopien auf.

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

Die Oberfläche, Warnungen, Berichte und Moonpost-Demos sind auf Deutsch, Englisch, Spanisch und Ukrainisch verfügbar.

## Installation

Öffne das signierte DMG auf einem Mac mit Apple-Chip und macOS 14 oder neuer. Automatische Updates verwenden das DMG. Das ZIP enthält dieselbe App für die manuelle Installation. Lade zur Prüfung des Images die Datei `SHA256SUMS` in denselben Ordner und führe dort diesen Befehl aus.

```sh
grep '  Veil-0.23.0.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Keine automatische Prüfung garantiert vollständigen Datenschutz. Lies den maskierten Code und die Aufgabe vor der Weitergabe selbst durch.
