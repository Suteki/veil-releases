# Veil

[![Version 0.25.1](badges/de/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Tests 187/187](badges/de/total.svg)](#sicherheit-und-transparenz) [![Separat geprüft 5/5](badges/de/separate.svg)](#sicherheit-und-transparenz) [![Sicherheit & Datenschutz 8/8](badges/de/checks.svg)](#sicherheit-und-transparenz) [![macOS Notarisiert](badges/de/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Berichte Signiert](badges/de/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Entwicklertests und Versionsverlauf](#sicherheit-und-transparenz)

[English](README.md) · [Українська](README.uk.md) · **Deutsch** · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Benutzerhandbuch](https://suteki.github.io/veil/0.25.1/de/)** · [Für Mac laden](https://github.com/Suteki/veil/releases) · [Versionshinweise zu 0.25.1](NOTES.de.md)

**Veil** ist eine macOS-App, mit der du interne Namen in deinem Code maskierst und nur die Dateien weitergibst, die ein KI-Agent für seine Aufgabe braucht.

Wähle Swift- oder TypeScript-Dateien aus einem einzelnen Git-Commit aus. Veil legt auf deinem Mac eine separate Kopie an und ersetzt Datei-, Funktions- und Variablennamen durch Aliase. Wenn du die Änderungen zurückbekommst, stellt Veil die ursprünglichen Namen für die Prüfung wieder her. Du entscheidest, was ins Repository kommt.

Veil funktioniert eigenständig. Mit [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) kannst du zusätzlich die Sitzung überwachen, Schnappschüsse erstellen und Änderungen rückgängig machen.

[GateCheck](https://github.com/Suteki/gatecheck) prüft die Sicherheitseinstellungen von macOS, DNS und Git-Repositories, ohne Änderungen vorzunehmen.

[Erster Start](#prüfe-zuerst-welche-daten-du-weitergibst) · [Praxisbeispiele](#code-zur-prüfung-weitergeben) · [Moonpost ausprobieren](#probiere-eine-änderung-an-einer-kopie-aus) · [Veil + Guard](#schütze-die-sitzung-mit-guard) · [CLI / MCP](#terminal-und-mcp)

![Eine Datei auswählen, Namen maskieren, Berechnung prüfen und Übergabe vorbereiten](media/veil-flow-de.gif)

*Moonpost ist ein fiktiver Lieferdienst. Die Aufnahmen zeigen die echte Oberfläche von Veil. Die Dateien werden lokal bearbeitet, der Empfang durch Guard ist simuliert. Du kannst die Übung wiederholen, ohne Code an ein Modell zu senden.*

**Keine automatische Prüfung garantiert vollständigen Datenschutz.** Lies die Aufgabe und jede Datei vor der Weitergabe selbst durch. Ein lokaler Agent mit Zugriff auf den Originalordner kann dessen Inhalt weiterhin lesen.

Die Daten von Moonpost sind fiktiv, einschließlich der Sitzungs- und Karten-IDs.

## Prüfe zuerst, welche Daten du weitergibst

Öffne das signierte und notarisierte DMG auf einem Mac mit Apple-Chip und macOS 14 oder neuer. Ziehe **Veil** in den Ordner „Programme“ und öffne die App. Auf der [Startseite](media/veil-home-de.png) kannst du die **Datenschutzprüfung** schon vor dem Erstellen einer Kopie ausführen. Wähle die Sprache über das Globussymbol in der Symbolleiste.

Falls eine ältere Version dieses Update nicht findet, sichere die Wörterbücher und beende Veil. Lade das DMG dieser Version, ersetze Veil einmalig unter „Programme“ und öffne es erneut. Nutze danach die integrierte Aktualisierung.

- Wähle einen Ordner, um auch versteckte Dateien und lokale Änderungen zu prüfen. Bei einem lokalen Git-Branch prüft Veil den Stand des Commits. Noch nicht eingecheckte Änderungen bleiben außen vor.
- Füge interne Begriffe wie den Produktnamen hinzu. Öffne die Treffer zur Prüfung auf deinem Mac. Prüfe auch bei einer leeren Trefferliste, welche Dateien übersprungen wurden und welche Grenzen für die Suche galten.
- Exportiere ausgewählte Abschnitte oder die Zusammenfassung als PDF oder TXT. Lies den Bericht vor der Weitergabe. Eine abgeschlossene Prüfung ist kein Sicherheitsnachweis.

**Datenschutzprüfung → Projektausschlüsse → .gitignore berücksichtigen**

Die Regeln gelten auch in Unterordnern und für versionierte Dateien. Deaktiviere die Option, um diese Dateien ebenfalls zu prüfen.

![Projektausschlüsse](media/veil-exclusions-de.png)

`veil --no-gitignore audit ./`

![Vier markierte Dateien nach der Suche nach Moonpost](media/veil-audit-de.png)

## Code zur Prüfung weitergeben

**Steht der Kundenname in meinen letzten Änderungen?** Starte die [Datenschutzprüfung](media/veil-audit-de.png) im Ordner mit dem Kundennamen als Suchbegriff. Wiederhole sie für den Branch. Ein Treffer nur im Ordner kann auf eine lokale Änderung hindeuten. Prüfe beide Listen übersprungener Dateien.

**Die Rabattformel ist vertraulich.** Lies die [maskierte Kopie](media/veil-compare-de.png). Verrät `0.17` noch den vereinbarten Satz, lass die Formel weg. Gib dem Agenten einen separaten Test mit erfundenen Werten und prüfe auch den Aufgabentext.

**Ich brauche zwei unabhängige Lösungsvorschläge.** Erstelle für [Codex und Claude Code](media/veil-agents-de.png) getrennte Kopien desselben Commits. Bewahre das jeweilige Wörterbuch auf. Stelle die Namen wieder her und teste beide Vorschläge mit denselben Tests.

**Eine Kollegin hat die Datei inzwischen korrigiert.** [Prüfe die Änderungen](media/veil-review-de.png) und speichere den Vorschlag separat. Vergleiche ihn mit der aktuellen Datei und übernimm nur die fehlende Änderung. So bleibt die Korrektur erhalten.

**Die Zeilen sehen gleich aus. Was hat sich geändert?** Aktiviere **Leerraum anzeigen** in der Prüfung. Ein Punkt steht für ein Leerzeichen, ⇥ für einen Tabulator und ↵ für einen Zeilenumbruch. Prüfe vor der Übernahme die Unicode-Codes. Die Markierungen erscheinen nur in der Vorschau.

![Vor der Weitergabe · Datenschutzbericht](media/veil-compare-de.png)

[Maskierungsrichtlinie · Umgang mit Zahlen](media/veil-policy-de.png)

## Sicherheit und Transparenz

**0.25.1 · 2027-01-02** · Alle 187 Tests bestanden. Die 5 zunächst übersprungenen Tests wurden separat ausgeführt und bestanden. Die Tabelle zeigt die ursprünglichen Ergebnisse aus den signierten Berichten.

Der Entwickler signiert eine Zusammenfassung der Tests, Lasttests sowie Sicherheits- und Datenschutzprüfungen für dieses Installationspaket. Übersprungene Tests werden separat gezählt.

Die Entwicklertests gelten für die aufgeführten Builds und Szenarien. Sie prüfen keine verschlüsselten Inhalte und schließen Datenübertragungen in anderen Abläufen nicht aus. Eine unabhängige Zertifizierung liegt damit nicht vor.

| Version | Build | Tests · bestanden | Übersprungen | Sicherheit & Datenschutz | Berichte |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Offlinemodus

Öffne **Veil → Sicherheit und Datenschutz**, um lokale Daten, Verbindungen und die installierte App zu prüfen. Der **Offlinemodus** pausiert die Suche nach Updates, Downloads, den Onlineabgleich der Integrität und den Feedbackversand. Die lokale Signaturprüfung bleibt verfügbar. Ein Agent mit Zugriff auf das Original kann es weiterhin lesen.

Aktiviere den Modus in jeder App einzeln. Er isoliert andere Agenten, Browser und Systemdienste nicht. Schalte ihn für Updates wieder aus.

![Offlinemodus](media/veil-privacy-de.png)

### Installationsdatei prüfen

Lade DMG und `veil-privacy-0.25.1.zip` derselben Version herunter. Entpacke die ZIP-Datei in einen leeren Ordner und lege die DMG-Datei dort ab. Prüfe den Fingerabdruck des öffentlichen Schlüssels über einen zweiten vertrauenswürdigen Kanal. Führe die Befehle in diesem Ordner im Terminal aus. Brich bei einem Fehler ab.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Bedienungshilfen](media/veil-accessibility-de.png)

## Probiere eine Änderung an einer Kopie aus

Die Treibstoffreserve eines Moonpost-Flugs soll von 5 % auf 8 % steigen. Dafür braucht der Agent nur `Reserve.swift`. Kontaktdaten und Adressen der Einsatzleitung können im Repository bleiben.

[Lade die sieben Beispieldateien](examples/moonpost.zip) und [richte den lokalen Branch ein](examples/README.md#deutsch). Verwende einen neuen Ordner außerhalb bestehender Repositorys.

1. Prüfe `flight/reserve` mit `Moonpost` als zusätzlichem Suchbegriff. Vier der sieben Dateien sollten markiert sein.
2. Öffne den Branch zum Maskieren. [Wähle nur `Reserve.swift` aus](media/veil-scope-de.png), dann **Pro Agent → Antigravity** und **Ultra**. Die Auswahl startet keinen Agenten.
3. [Vergleiche beide Versionen](media/veil-compare-de.png). In der [maskierten Kopie](media/veil-ultra-de.png) sollten `landingReserve`, `usableFuel` und `safetyMargin` nicht mehr vorkommen. Der Faktor bleibt sichtbar.
4. Exportiere die Kopie in einen neuen Ordner außerhalb des Repositorys. Ersetze in der exportierten Swift-Datei mit einem Texteditor nur `0.05` durch `0.08`.
5. Wähle **Bearbeitungen prüfen**. Vergleiche die Änderungen mit den ursprünglichen Namen, wähle `Reserve.swift` und klicke auf **Separat sichern…**. Vergleiche den Entwurf mit dem Original. Im Repository sollte weiterhin `0.05` stehen.

![Vorgeschlagene Änderung mit wiederhergestellten Funktionsnamen](media/veil-review-de.png)

## Vergleiche drei Vorschläge

Mit **Pro Sitzung** erhältst du jedes Mal neue Aliase. Mit **Pro Agent** bekommt jeder Empfänger eine eigene Kopie und ein eigenes Wörterbuch. Bewahre jeden Vorschlag zusammen mit seinem Wörterbuch auf. Sichere die Wörterbücher verschlüsselt, bevor du eine Sitzung schließt oder die Arbeit übergibst.

![Getrennte Kopien für Codex, Claude Code und Antigravity](media/veil-agents-de.png)

Im Beispiel sind für Codex 7 %, für Claude Code 9 % und für Antigravity 8 % vorgegeben. Vergleiche diese Testwerte mit demselben Ausgangscommit. Wähle die Änderung auf 8 % und führe vor dem Commit die Projekttests aus.

**Werkzeuge → Agenten vergleichen** · Aktualisiere beide Kopien, wähle zwei Agenten und filtere nach unterschiedlichen Änderungen oder Dateien, die nur einer bearbeitet hat. Prüfe die wiederhergestellten Namen und blende Leerzeichen ein. Eine fehlende Kopie lässt keinen Rückschluss auf Änderungen zu. Der Vergleich liest nur. Kehre zur gewählten Kopie zurück, prüfe die Änderungen erneut und bestätige einzelne Änderungen im Projektplan.

![Agenten vergleichen](media/veil-choices-de.gif)

### Braucht Ultra weniger Tokens?

Öffne den [Tokenvergleich](media/veil-tokens-de.png). Vergleiche Ultra mit der Standardmaskierung und dem Original. Kürzere Aliase können den Mehraufwand beim Maskieren verringern. Eine kleine Datei kann trotzdem mehr Tokens benötigen als das Original. Die Zahl hängt vom Tokenizer und den Aliasen ab. Sie sagt nichts über die Rechnung des Anbieters oder die Antwortqualität aus.

![Neue Aliasse · Tokenschätzung](media/veil-tokens-de.png)

[Agenten vergleichen](media/veil-proposals-de.png)

## Schütze die Sitzung mit Guard

1. Öffne kompatible Versionen beider Apps unter demselben macOS-Benutzerkonto. Bereite die maskierte Kopie außerhalb des Quellrepositorys vor.
2. Wähle **Diese Sitzung mit Guard schützen**. Warte auf die Bestätigung und vergleiche die Sitzungs-ID in Agent Pulse. Prüfe den Status des Schnappschusses, bevor du dich auf die Wiederherstellung verlässt.
3. Sichere vor der [Übergabe](media/veil-guard-de.png) die übrigen aktiven Wörterbücher. Wähle **An Guard übergeben**. Guard verwendet die Kopie und ihre Aliase weiter. Prüfe deine Auswahl erneut. Schreibrechte werden nicht übertragen.
4. Prüfe die Vorschläge in Guard. Kontrolliere vor der Schreibfreigabe die Pfade und das Backup oder sichere die Änderungen separat. Halte bei wenig Speicherplatz oder einem geänderten Original an und prüfe den Stand erneut.

![Schütze die Sitzung mit Guard](media/veil-guard-de.png)

[Gast-macOS · Guard](media/veil-guest-de.png)

## Terminal und MCP

Führe nach dem Anlegen des Demo-Branches diese lokalen Prüfungen im entpackten Ordner Moonpost aus.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

Die CLI markiert mit den eingebauten Regeln drei Dateien. Der vierte Treffer auf dem Bildschirm stammt vom zusätzlichen Suchbegriff `Moonpost`.

Mit `"$veil" --help` findest du die Befehle für Dateiauswahl, verschlüsselte Pakete, Prüfung von Vorschlägen, Berichte und Wiederherstellung. CLI und App führen getrennte Sitzungsverläufe. Die MCP-Grundkonfiguration gewährt keinen Zugriff auf beliebige Ordner.

Öffne in Guard **Einstellungen → Systemprüfung → MCP einrichten** und richte Guard und Veil einzeln für denselben Client ein. Starte ihn neu und prüfe `guard_status` und `veil_status`. Aktiviere für die geschützte Übergabe auf beiden Servern **Geschützte Aufgaben mit Freigabe**, starte den Client neu und prüfe `guard_preflight` und `veil_connected`.

Für Antigravity, Claude Code, Gemini CLI oder Kiro erzeugt `veil run` eine einmalige Übergabe. Prüfe Bestätigungscode, Empfänger, maskierte Aufgabe und Dateien. Nach 120 Sekunden ohne Antwort verfällt die Anfrage. Brich unerwartete Anfragen ab.

![Prompt · Codex CLI](media/veil-prompt-de.png)

![veil --help](media/cli.png)

## Setze deine Arbeit fort

Prüfe vor einer längeren Aufgabe mit **Systemprüfung** Git, lokale Richtlinien, Tokenizer und Wiederherstellung. Unter **Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz** legst du die Namensvergabe fest. Jede neue Vorbereitung erzeugt neue Aliase. Öffne die bestehende Sitzung erneut, um ihr Wörterbuch weiterzuverwenden.

Exportiere den Tresor unter **Werkzeuge → Daten verwalten…** und bewahre den Schlüssel separat auf. Prüfe das Archiv vor dem Löschen von Daten. Öffne nach einem Abbruch den Sitzungsbeleg und prüfe Commit und Arbeitsordner, bevor du Änderungen importierst.

![Daten verwalten · Veil-Tresor](media/veil-vault-de.png)

## Grenzen und Wiederherstellung

- Die Kopie enthält ausgewählte Swift- und TypeScript-Dateien aus einem Commit. Git-Verlauf, andere Dateien und Medien bleiben außen vor. Gib niemals das Wörterbuch, den Vergleich mit dem Original, lokale Pfade oder ungeprüfte Anweisungen weiter.
- Struktur, Zahlen, Abhängigkeiten und Verhalten können trotz geänderter Namen Rückschlüsse auf das Projekt zulassen. Maskierter Code lässt sich möglicherweise nicht kompilieren. Prüfe und teste den wiederhergestellten Code lokal.
- Der maskierte Ordner isoliert einen Prozess nicht vom übrigen Mac. Ist eine Isolation nötig, verwende ein Gastsystem, das nur auf die geprüfte Kopie zugreifen kann.
- Ohne Wörterbuch lassen sich die ursprünglichen Namen unter Umständen nicht wiederherstellen.

![Änderungen zurückgeben · Rückgaberegeln](media/veil-rules-de.png)
