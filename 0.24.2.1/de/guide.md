# Veil · 0.24.2.1

[Benutzerhandbuch](https://suteki.github.io/veil/0.24.2.1/de/) · [Für Mac laden](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Erste Schritte

- [Überblick](#overview)
- [Prüfe zuerst, welche Daten du weitergibst](#install)
- [Code zur Prüfung weitergeben](#cases)
- [Grenzen und Wiederherstellung](#limits)

### Beispielprojekt

- [Moonpost · Git](#moonpost-git)
- [Probiere eine Änderung an einer Kopie aus](#moonpost)
- [Vergleiche drei Vorschläge](#compare)

### Anleitungen

- [Demo · Maskierung und Wiederherstellung](#v-demo)
- [Datenschutzprüfung · Gründe für das Überspringen](#v-audit)
- [Branch und Dateien · Abhängigkeiten](#v-scope)
- [Maskierungsrichtlinie · Umgang mit Zahlen](#v-numbers)
- [Neue Aliasse · Tokenschätzung](#v-rotation)
- [Vor der Weitergabe · Datenschutzbericht](#v-export)
- [Pro Agent · Agenten vergleichen](#v-recipients)
- [Kopie für einen anderen Agenten · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Diese Sitzung mit Guard schützen](#v-guard)
- [Gast-macOS · Guard](#v-guest)
- [Änderungen zurückgeben · Rückgaberegeln](#v-return)
- [Leerraum anzeigen](#review-changes)
- [Projektplan prüfen · Widerrufen](#v-apply)
- [Sitzung fortsetzen · Verschlüsselter Tresor](#v-recovery)
- [Daten verwalten · Veil-Tresor](#v-vault)
- [Systemprüfung · Berichte](#v-diagnostics)
- [App-Integrität · Veil-Updates](#v-updates)
- [Schütze die Sitzung mit Guard](#connected)
- [Setze deine Arbeit fort](#recovery)

### Referenz

- [Tastenkürzel und Einstellungen](#shortcuts)
- [Bedienungshilfen](#accessibility)
- [Terminal und MCP](#terminal)
- [CLI-Referenz](#cli-reference)
- [MCP-Werkzeuge](#mcp-tools)
- [Offlinemodus](#offline)
- [Steuere laufende Aufgaben](#cancel)
- [Versionshinweise](#release)

<a id="overview"></a>

## Überblick

**Veil** ist eine macOS-App, mit der du interne Namen in deinem Code maskierst und nur die Dateien weitergibst, die ein KI-Agent für seine Aufgabe braucht.

Wähle Swift- oder TypeScript-Dateien aus einem einzelnen Git-Commit aus. Veil legt auf deinem Mac eine separate Kopie an und ersetzt Datei-, Funktions- und Variablennamen durch Aliase. Wenn du die Änderungen zurückbekommst, stellt Veil die ursprünglichen Namen für die Prüfung wieder her. Du entscheidest, was ins Repository kommt.

Veil funktioniert eigenständig. Mit [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/de/) kannst du zusätzlich die Sitzung überwachen, Schnappschüsse erstellen und Änderungen rückgängig machen.

[GateCheck](https://github.com/Suteki/gatecheck) prüft die Sicherheitseinstellungen von macOS, DNS und Git-Repositories, ohne Änderungen vorzunehmen.

![Eine Datei auswählen, Namen maskieren, Berechnung prüfen und Übergabe vorbereiten](../media/veil-flow-de.gif)

*Moonpost ist ein fiktiver Lieferdienst. Die Aufnahmen zeigen die echte Oberfläche von Veil. Die Dateien werden lokal bearbeitet, der Empfang durch Guard ist simuliert. Du kannst die Übung wiederholen, ohne Code an ein Modell zu senden.*

**Keine automatische Prüfung garantiert vollständigen Datenschutz.** Lies die Aufgabe und jede Datei vor der Weitergabe selbst durch. Ein lokaler Agent mit Zugriff auf den Originalordner kann dessen Inhalt weiterhin lesen.

<a id="install"></a>

## Prüfe zuerst, welche Daten du weitergibst

[Für Mac laden · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Wenn die alte Veil-Version kein Update findet, installiere die aktuelle Version einmal manuell. Sichere die Wörterbücher, beende Veil und ersetze es in „Programme“. Öffne die App und prüfe die Version.

Ein erneuter Start führt zum aktiven Fenster desselben macOS-Kontos. CLI und MCP können parallel laufen.

Öffne das signierte und notarisierte DMG auf einem Mac mit Apple-Chip und macOS 14 oder neuer. Ziehe **Veil** in den Ordner „Programme“ und öffne die App. Auf der [Startseite](../media/veil-home-de.png) kannst du die **Datenschutzprüfung** schon vor dem Erstellen einer Kopie ausführen. Wähle die Sprache über das Globussymbol in der Symbolleiste.

![Veil](../media/veil-home-de.png)

- Wähle einen Ordner, um auch versteckte Dateien und lokale Änderungen zu prüfen. Bei einem lokalen Git-Branch prüft Veil den Stand des Commits. Noch nicht eingecheckte Änderungen bleiben außen vor.
- Füge interne Begriffe wie den Produktnamen hinzu. Öffne die Treffer zur Prüfung auf deinem Mac. Prüfe auch bei einer leeren Trefferliste, welche Dateien übersprungen wurden und welche Grenzen für die Suche galten.
- Exportiere ausgewählte Abschnitte oder die Zusammenfassung als PDF oder TXT. Lies den Bericht vor der Weitergabe. Eine abgeschlossene Prüfung ist kein Sicherheitsnachweis.

![Datenschutzprüfung](../media/veil-scan-de.png) ![Datenschutzprüfung · Gründe für das Überspringen](../media/veil-audit-de.png)

<a id="cases"></a>

## Code zur Prüfung weitergeben

**Steht der Kundenname in meinen letzten Änderungen?** Starte die [Datenschutzprüfung](../media/veil-audit-de.png) im Ordner mit dem Kundennamen als Suchbegriff. Wiederhole sie für den Branch. Ein Treffer nur im Ordner kann auf eine lokale Änderung hindeuten. Prüfe beide Listen übersprungener Dateien.

![Datenschutzprüfung · Gründe für das Überspringen](../media/veil-audit-de.png)

**Die Rabattformel ist vertraulich.** Lies die [maskierte Kopie](../media/veil-compare-de.png). Verrät `0.17` noch den vereinbarten Satz, lass die Formel weg. Gib dem Agenten einen separaten Test mit erfundenen Werten und prüfe auch den Aufgabentext.

![Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

**Ich brauche zwei unabhängige Lösungsvorschläge.** Erstelle für [Codex und Claude Code](../media/veil-agents-de.png) getrennte Kopien desselben Commits. Bewahre das jeweilige Wörterbuch auf. Stelle die Namen wieder her und teste beide Vorschläge mit denselben Tests.

![Pro Agent · Agenten vergleichen](../media/veil-agents-de.png)

**Eine Kollegin hat die Datei inzwischen korrigiert.** [Prüfe die Änderungen](../media/veil-review-de.png) und speichere den Vorschlag separat. Vergleiche ihn mit der aktuellen Datei und übernimm nur die fehlende Änderung. So bleibt die Korrektur erhalten.

![Änderungen zurückgeben](../media/veil-review-de.png)

<a id="limits"></a>

## Grenzen und Wiederherstellung

- Die Kopie enthält ausgewählte Swift- und TypeScript-Dateien aus einem Commit. Git-Verlauf, andere Dateien und Medien bleiben außen vor. Gib niemals das Wörterbuch, den Vergleich mit dem Original, lokale Pfade oder ungeprüfte Anweisungen weiter.
- Struktur, Zahlen, Abhängigkeiten und Verhalten können trotz geänderter Namen Rückschlüsse auf das Projekt zulassen. Maskierter Code lässt sich möglicherweise nicht kompilieren. Prüfe und teste den wiederhergestellten Code lokal.
- Der maskierte Ordner isoliert einen Prozess nicht vom übrigen Mac. Ist eine Isolation nötig, verwende ein Gastsystem, das nur auf die geprüfte Kopie zugreifen kann.
- Ohne Wörterbuch lassen sich die ursprünglichen Namen unter Umständen nicht wiederherstellen.

![Maskierungsrichtlinie](../media/veil-policy-de.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Lade die sieben Dateien](../examples/moonpost.zip). Ein fiktiver Lieferdienst will die Treibstoffreserve für die Landung von 5 % auf 8 % erhöhen. Das ZIP enthält Swift- und TypeScript-Dateien, Konfiguration und Kontaktdaten mit reservierten Domains. Es enthält weder Zugangsdaten noch einen Git-Verlauf.

### Richte den Branch ein

Entpacke das ZIP in einem neuen Ordner außerhalb bestehender Repositorys. Du brauchst Git. Öffne den Ordner `Moonpost` im Terminal und führe dort die folgenden Befehle aus. Die Testidentität gilt nur für diesen Commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branch und Dateien](../media/veil-scope-de.png)

<a id="moonpost"></a>

## Probiere eine Änderung an einer Kopie aus

Die Treibstoffreserve eines Moonpost-Flugs soll von 5 % auf 8 % steigen. Dafür braucht der Agent nur `Reserve.swift`. Kontaktdaten und Adressen der Einsatzleitung können im Repository bleiben.

[Lade die sieben Beispieldateien](../examples/moonpost.zip) und [richte den lokalen Branch ein](#moonpost-git). Verwende einen neuen Ordner außerhalb bestehender Repositorys.

1. Prüfe `flight/reserve` mit `Moonpost` als zusätzlichem Suchbegriff. Vier der sieben Dateien sollten markiert sein.

   ![1 · Datenschutzprüfung · Gründe für das Überspringen](../media/veil-audit-de.png)

2. Öffne den Branch zum Maskieren. [Wähle nur `Reserve.swift` aus](../media/veil-scope-de.png), dann **Pro Agent → Antigravity** und **Ultra**. Die Auswahl startet keinen Agenten.

   ![2 · Branch und Dateien](../media/veil-scope-de.png)

3. [Vergleiche beide Versionen](../media/veil-compare-de.png). In der [maskierten Kopie](../media/veil-ultra-de.png) sollten `landingReserve`, `usableFuel` und `safetyMargin` nicht mehr vorkommen. Der Faktor bleibt sichtbar.

   ![3 · Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

4. Exportiere die Kopie in einen neuen Ordner außerhalb des Repositorys. Ersetze in der exportierten Swift-Datei mit einem Texteditor nur `0.05` durch `0.08`.

   ![4 · Ultra · Neue Aliasse · Tokenschätzung](../media/veil-ultra-de.png)

5. Wähle **Bearbeitungen prüfen**. Vergleiche die Änderungen mit den ursprünglichen Namen, wähle `Reserve.swift` und klicke auf **Separat sichern…**. Vergleiche den Entwurf mit dem Original. Im Repository sollte weiterhin `0.05` stehen.

   ![5 · Änderungen zurückgeben](../media/veil-review-de.png)

<a id="compare"></a>

## Vergleiche drei Vorschläge

Mit **Pro Sitzung** erhältst du jedes Mal neue Aliase. Mit **Pro Agent** bekommt jeder Empfänger eine eigene Kopie und ein eigenes Wörterbuch. Bewahre jeden Vorschlag zusammen mit seinem Wörterbuch auf. Sichere die Wörterbücher verschlüsselt, bevor du eine Sitzung schließt oder die Arbeit übergibst.

![Pro Agent · Agenten vergleichen](../media/veil-agents-de.png)

Im Beispiel sind für Codex 7 %, für Claude Code 9 % und für Antigravity 8 % vorgegeben. Vergleiche diese Testwerte mit demselben Ausgangscommit. Wähle die Änderung auf 8 % und führe vor dem Commit die Projekttests aus.

![Änderungen zurückgeben](../media/veil-review-de.png)

### Braucht Ultra weniger Tokens?

Öffne den [Tokenvergleich](../media/veil-tokens-de.png). Vergleiche Ultra mit der Standardmaskierung und dem Original. Kürzere Aliase können den Mehraufwand beim Maskieren verringern. Eine kleine Datei kann trotzdem mehr Tokens benötigen als das Original. Die Zahl hängt vom Tokenizer und den Aliasen ab. Sie sagt nichts über die Rechnung des Anbieters oder die Antwortqualität aus.

![Neue Aliasse · Tokenschätzung](../media/veil-tokens-de.png)

<a id="v-demo"></a>

## Demo · Maskierung und Wiederherstellung

Teste den gesamten Ablauf ohne Modell mit der integrierten Demo. Das Moonpost-Projekt zum Herunterladen enthält eine andere Aufgabe.

1. **Demo → Vorschau der Kopie** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-de.png) ![1 · Branch und Dateien](../media/veil-scope-de.png)

2. **Prüfen und erstellen… → Vergleichen → Kopie erstellen** · Bestätige die Vorschau, erstelle den Ordner und ersetze in der exportierten Swift-Datei nur `+` durch `-`.

   ![2 · Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

3. **Bearbeitungen prüfen → Separat sichern…** Wähle einen beschreibbaren Ordner außerhalb des Originals und der Agentenkopie.

   ![3 · Änderungen zurückgeben](../media/veil-review-de.png)

4. **Ergebnis öffnen** · Vergleiche beide Dateien. Im gespeicherten Vorschlag sollte sich nur das Rechenzeichen ändern. Im Übungsprojekt steht weiterhin `+`.

   ![4 · Ergebnis öffnen](../media/veil-saved-de.png)

<a id="v-audit"></a>

## Datenschutzprüfung · Gründe für das Überspringen

Prüfe zweimal mit denselben Begriffen. Ein Treffer nur im Ordner kann aus einer ignorierten Datei oder einer Änderung ohne Commit stammen.

1. **Werkzeuge → Datenschutzprüfung → Ordner** · Enthält versteckte Dateien, lokale Änderungen und von Git ignorierte Dateien. Metadaten aus .git werden übersprungen.

   ![1 · Veil](../media/veil-home-de.png)

2. **Git-Branch** · Prüft den letzten Commit eines lokalen Branches, ohne den Branch zu wechseln. Verlauf und lokale Änderungen sind ausgeschlossen.

3. **Weitere zu suchende Namen** · Marken, Kunden oder interne Namen, durch Kommas getrennt. `Moonpost, Skylark`. Verwende höchstens 128 Namen einschließlich der Begriffe aus der Richtlinie mit maximal 256 Byte pro Name.

   ![2–3 · Datenschutzprüfung](../media/veil-scan-de.png)

4. **Prüfen → Zuerst prüfen** · Prüfe zuerst mögliche Geheimnisse und Treffer für eigene Begriffe.

5. **Übersprungen** · Prüfe übersprungene Objekte separat. Prüft Dateinamen und UTF-8-Text bis 1 MiB pro Datei auf Schlüssel, Passwörter, Adressen, lokale Pfade, Metadaten und versteckte Zeichen. Bis zu 100.000 Elemente und 256 MiB Inhalt.

   ![4–5 · Datenschutzprüfung · Gründe für das Überspringen](../media/veil-audit-de.png)

**Bericht · PDF / TXT** · Listenfilter schränken den Bericht nicht ein. Berichte enthalten Codes und Zeilennummern ohne Pfade oder Dateiinhalte. Veil hält die Ergebnisse nur im Arbeitsspeicher.

![Bericht · PDF / TXT](../media/veil-audit-report-de.png)

**Ergebnis löschen** · Die Ergebnisse und Prüfeinstellungen werden gelöscht. Dateien und gesicherte Berichte bleiben auf dem Laufwerk.

Diese Prüfung bietet keine Garantie zu 100 %. Prüfe die Dateien vor der Weitergabe manuell.

<a id="v-scope"></a>

## Branch und Dateien · Abhängigkeiten

Ziehe einen Git-Ordner hierher oder drücke ⌘O. Wähle einen Branch und Dateien aus einem einzigen Commit aus. Die Kopie enthält keine lokalen Änderungen.

1. **Pfade durchsuchen** · `Reserve.swift`. Prüfe die Commit-ID. Die Suche hebt vorherige Markierungen nicht auf.

2. **Nur Auswahl** · Wähle bis zu 40 Dateien mit insgesamt maximal 1 MiB aus. Wähle bei komplexem Code weniger Dateien aus.

   ![1–2 · Pfade durchsuchen](../media/veil-scope-de.png)

3. **Werkzeuge → Abhängigkeiten → Ausgangsdatei → Abhängigkeiten suchen** · Markiere zuerst alle infrage kommenden Dateien. Wähle die Startdatei und prüfe die vorgeschlagene Teilmenge. Kläre fehlende Importe selbst.

4. **Auswahl ersetzen und prüfen** · Veil liest nur die ausgewählten Dateien des Commits. Die Vorschläge zu Abhängigkeiten sind Schätzungen. Prüfe sie und führe Tests aus.

   ![3–4 · Branch und Dateien · Abhängigkeiten](../media/veil-context-de.png)

**Keine Dateien entsprechen diesen Filtern** · **Alle Dateien anzeigen** · Prüfe bei einer nicht wählbaren Datei Endung und Größe. Leere Dateien und Dateien über 256 KiB sind ausgeschlossen. Hebe die Auswahl anderer Dateien auf, um Platz zu schaffen. Die Anzahl der Dateien und die Gesamtgröße sind begrenzt.

**Branches neu laden und Auswahl aufheben** · Der Branch hat sich geändert. Aktualisiere die Liste und wähle ihn erneut aus.

<a id="v-numbers"></a>

## Maskierungsrichtlinie · Umgang mit Zahlen

Lege die Richtlinie vor der Vorschau fest. Entscheide bei einem vertraulichen Satz wie `0.17`, ob der Agent den echten Wert braucht.

1. **Werkzeuge → Maskierungsrichtlinie** · Standard behält einfache Zahlen bei. Streng behält kurze Zahlen bei. Maximum ersetzt alle Zahlen. Prüfe nach der Wiederherstellung die Berechnungen erneut.

   ![1 · Werkzeuge → Maskierungsrichtlinie](../media/veil-policy-de.png)

2. **Benutzerdefiniert → Umgang mit Zahlen** · Begrenze die Dateizahl bei kleinen Aufgaben. Lass die Compilerprüfung aktiviert, sofern verfügbar.

   ![2 · Benutzerdefiniert → Umgang mit Zahlen](../media/veil-numbers-de.png)

3. **Gesperrte Begriffe, einer pro Zeile** · `Moonpost` ↵ `Skylark`.

4. **Richtlinie anwenden** · Die Administration kann strengere Grenzen festlegen. Diese Einstellungen gelten bis zum Schließen des Fensters.

   ![3–4 · Gesperrte Begriffe, einer pro Zeile](../media/veil-terms-de.png)

**Vorschau der Kopie → Datenschutzbericht → Vergleichen** · Codestruktur und Abhängigkeiten können das Projekt erkennbar machen. Dieser Bericht umfasst nur Dateien. Prüfe den Prompt separat.

![Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

<a id="v-rotation"></a>

## Neue Aliasse · Tokenschätzung

Probiere vor dem Erstellen des Ordners einen zweiten Namenssatz aus und vergleiche die Ergebnisse.

1. **Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz → Pro Sitzung** · Jede Sitzung erhält ein neues Wörterbuch. Bei der Übertragung an Veil oder Guard bleibt es erhalten.

   ![1 · Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz → Pro Sitzung](../media/veil-policy-de.png)

2. **Ultra · kurze Aliase** · Die häufigsten Namen erhalten die kürzesten Aliasse. Dateiauswahl, Einrückung und Datenschutzregeln bleiben gleich. Kurze Namen treten in unabhängigen Sitzungen häufiger mehrfach auf. Veil prüft die Kopien der Agenten in der geöffneten Sitzung auf Überschneidungen.

   ![2 · Ultra · kurze Aliase](../media/veil-scope-de.png)

3. **Vorschau der Kopie → Neue Aliasse → Kopien vergleichen** · Eine ähnliche Codestruktur kann das Projekt auch dann verraten, wenn alle Namen geändert wurden.

   ![3 · Vorschau der Kopie → Neue Aliasse → Kopien vergleichen](../media/veil-ultra-de.png)

4. **Datenschutzbericht → Zusammenfassung** · Vergleiche die Tokenzahlen des Originals, der Standardkopie und der aktuellen Kopie. Selbst die kürzere Kopie kann das Original übertreffen. Nur Dateiinhalte. Prompts, Antworten, Cache und wiederholte Lesevorgänge sind ausgeschlossen. Modelle können Tokens unterschiedlich zählen.

   ![4 · Neue Aliasse · Tokenschätzung](../media/veil-tokens-de.png)

<a id="v-export"></a>

## Vor der Weitergabe · Datenschutzbericht

Prüfe jede Datei lokal. Ein Import kann die Marke verraten, auch wenn sämtliche Funktionen umbenannt sind.

1. **Umkehrbarkeit bestätigt** · Das bestätigt die Wiederherstellbarkeit vor dem Bearbeiten. Was der Empfänger ableiten könnte, wird dabei nicht bewertet.

   ![1 · Ultra · Neue Aliasse · Tokenschätzung](../media/veil-ultra-de.png)

2. **Prüfen und erstellen… → Vergleichen → Original anzeigen** · Codestruktur und Abhängigkeiten können das Projekt erkennbar machen. Prüfe Kopie und Prompt getrennt. Dieser Bericht umfasst die für den Export vorbereiteten Dateien.

   ![2 · Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

3. **Kopie erstellen** · Prüfe jede Datei, setze das Häkchen zur Bestätigung und wähle einen leeren Zielordner außerhalb des Repositorys. Ein lokaler Agent kann das Original möglicherweise weiterhin lesen. Öffne zur Isolierung nur die Kopie in einem macOS-Gastsystem.

   ![3 · Kopie erstellen](../media/veil-confirmation-de.png)

4. **Werkzeuge → Wörterbuch sichern** · Um die ursprünglichen Namen wiederherzustellen, brauchst du ein Wörterbuch oder einen Wiederherstellungscode. Bewahre die Codes getrennt von den Arbeitsordnern auf.

   ![4 · Sitzung fortsetzen · Verschlüsselter Tresor](../media/veil-library-de.png)

**Kopie öffnen** · Gib nur den erstellten Ordner weiter. Behalte Dateinamen und Aliase bei. Prüfe die Änderungen und sichere vor dem Schließen das Wörterbuch.

Diese Prüfung bietet keine Garantie zu 100 %. Prüfe die Dateien vor der Weitergabe manuell.

<a id="v-recipients"></a>

## Pro Agent · Agenten vergleichen

Gib zwei Prüfern denselben Ausgangsstand mit getrennten Wörterbüchern. Wähle die Empfänger und erstelle jeweils einen eigenen Ordner.

1. **Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz → Pro Agent** · Jeder Agent hat eigene Aliasse und einen eigenen Ordner. Wechsle zum jeweiligen Agenten zurück, um seine Änderungen zu übernehmen.

   ![1 · Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz → Pro Agent](../media/veil-policy-de.png)

2. **Codex → Claude Code → Codex** · Die neue Kopie verwendet denselben Commit mit eigenen Namen und eigenem Wiederherstellungscode. Die Änderungen des ersten Agenten bleiben in der aktuellen Sitzung.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-de.png)

3. **Bearbeitungen prüfen** · Wiederhole den Vorgang für jeden Empfänger, sobald dessen Änderungen in der jeweiligen Kopie gespeichert sind.

   ![3 · Bearbeitungen prüfen](../media/veil-review-de.png)

4. **Werkzeuge → Agenten vergleichen** · Letzte Prüfung jeder Kopie. Prüfe sie nach Änderungen erneut.

   ![4 · Pro Agent · Agenten vergleichen](../media/veil-agents-de.png)

**Sitzung beenden** · Alle Wörterbücher der Agenten werden geschlossen. Sichere den Wiederherstellungscode oder das Wörterbuch für jede Kopie. Die Ordner bleiben auf dem Laufwerk.

<a id="v-zip"></a>

## Kopie für einen anderen Agenten · ZIP

Gehe für eine externe Prüfung von einem vorhandenen Arbeitsordner aus. Der Wiederherstellungscode gehört niemals ins versendete Archiv.

1. **Werkzeuge → Für einen anderen Agenten kopieren… → Agent** · Ein weiterer Agent erhält eine eigene Kopie.

   ![1 · Werkzeuge → Für einen anderen Agenten kopieren… → Agent](../media/veil-zip-de.png)

2. **Format → ZIP ohne Quellmetadaten** · Die ZIP-Datei enthält nur die Dateien aus der Vorschau. Originalzeitstempel und ausgeblendete Finder-Daten sind ausgeschlossen. Das Archiv ist unverschlüsselt.

3. **Ich habe die neue Kopie geprüft → Kopie erstellen** · Bei einem externen Start wird der Guard-Schutz nicht übernommen. Setze die Sitzung in Veil fort, um ihn zu aktivieren.

   ![2–3 · Format → ZIP ohne Quellmetadaten](../media/veil-format-de.png)

4. **Privater Wiederherstellungscode** · Bewahre diesen Code separat auf. Teile nur die Kopie mit dem Agenten. Wähle zum Prüfen der Änderungen denselben Branch, dieselben Dateien und dieselbe Richtlinie und klicke auf „Fortsetzen“. Entpacke zuerst das ZIP-Archiv.

   ![4 · Privater Wiederherstellungscode](../media/veil-receipt-de.png)

**Fortsetzen… → Kopie wählen → Bearbeitungen prüfen** · Prüfe den Rückgabecode, den Branch, den Commit, die Richtlinie und die ausgewählten Dateien.

<a id="v-codex"></a>

## Prompt · Codex CLI

Nutze für direkte Anfragen einen Codex-Arbeitsordner mit installiertem Codex CLI. Prüfe die Richtlinie vor dem Erstellen der Kopie.

1. **Werkzeuge → Maskierungsrichtlinie → Genehmigte Codex-Anfragen und Netzwerkzugriff des Gasts erlauben → Richtlinie anwenden** · Codex CLI läuft auf diesem Mac und sendet die Aufgabe und den Kontext des Arbeitsbereichs an den Anbieter. Vor dem Start wird geprüft, ob Befehle auf das Original zugreifen können. Dies ist keine virtuelle Maschine.

   ![1 · Prompt · Codex CLI](../media/veil-terms-de.png)

2. **Prompt → Aufgabe oder Compilermeldung → Genaue Anfrage in der Vorschau anzeigen** · Ersetze Kundennamen durch Rollen. Entferne Pfade aus Compilermeldungen und prüfe den ausgehenden Text Zeile für Zeile.

   ![2 · Prompt → Aufgabe oder Compilermeldung → Genaue Anfrage in der Vorschau anzeigen](../media/veil-draft-de.png)

3. **Ich habe die Anfrage und die Kopie geprüft → An Codex senden** · Bestätige nur, wenn sowohl die Kopie als auch die Nachricht den Mac verlassen dürfen.

   ![3 · Ich habe die Anfrage und die Kopie geprüft → An Codex senden](../media/veil-consent-de.png)

**Auf dem Mac umformulieren · Namen vorschlagen** · Lokale Vorschläge erfordern das geräteinterne Apple-Modell. Manuelles Einfügen und direkte Chats liegen außerhalb von Veil.

**Die Richtlinie dieser Sitzung deaktiviert Netzwerkanfragen.** Speichere das Wörterbuch und prüfe vor einer neuen Sitzung die Richtlinie. Umgehe keine administrativen Einschränkungen.

**Anfrage stoppen** · Anfrage gestoppt. Prüfe die bereits geschriebenen Änderungen.

<a id="v-guard"></a>

## Diese Sitzung mit Guard schützen

Starte Guard auf demselben Mac und erstelle den Ordner in Veil. Eine Verbindung allein belegt keinen Projektschnappschuss.

1. **Verbindung prüfen → Diese Sitzung mit Guard schützen** · Pulse empfängt Zählerstände. Guard erstellt vor dem Schreiben ins Projekt einen Schnappschuss.

2. **Sitzungsstatistik** · Gleiche die Sitzungs-ID in Pulse ab. Prüfe vor der Schreibfreigabe den Pfad und den freien Speicher.

   ![1–2 · Verbindung prüfen → Diese Sitzung mit Guard schützen](../media/veil-guard-de.png)

3. **An Guard übergeben** · Nur die aktive Kopie wird übertragen. Die Wörterbücher der anderen Agenten werden geschlossen. Sichere sie oder ihre Wiederherstellungscodes vorher.

4. **Sitzung übertragen** · Wörterbuch, Pfade des Arbeitsbereichs und Rückgaberegeln werden an die andere App auf diesem Mac übertragen. Die Kopie bleibt am selben Ort. Nach der Bestätigung gibt dieses Fenster die Sitzung frei. Prüfe die Änderungen erneut, bevor du sie anwendest.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-de.png)

**Sitzungsschutz durch Guard unbestätigt** · Schutz nicht bestätigt. Codex-Anfragen und Schreibzugriffe auf das Projekt sind pausiert.

Keine Bestätigung. Prüfe beide Fenster vor dem Schreiben.

<a id="v-guest"></a>

## Gast-macOS · Guard

Den Gast startest du in der Veil-Ansicht von Guard. Verwende einen kompatiblen Empfänger und einen exportierten Ordner.

1. **Guard · Veil → Werkzeuge → Gast-macOS** · Wähle ein vorbereitetes, sauberes APFS-Image von macOS ohne persönliche Daten. Veil erstellt einen Klon. Es wird kein Systemfilter aktiviert. Über NAT sind lokale Adressen erreichbar.

2. **Agent → Netzwerkzugriff des Gasts über NAT erlauben** · Lass für lokale Aufgaben das Netzwerk ausgeschaltet. Binde das Original-Repository niemals im Gast ein.

3. **Basis wählen und Klon starten** · Kopiere im Gastsystem die Dateien aus `Input` nach `Export/Project`. Öffne in `Export/Project` das Terminal und starte den Agenten. Fahre das Gastsystem nach der Bearbeitung herunter.

   ![1–3 · Gast-macOS · Guard](../media/veil-guest-de.png)

4. **Importergebnis** · Prüfe die zurückgegebenen Dateien und lehne unerwartete Ergänzungen ab.

   ![4 · Importergebnis](../media/veil-review-de.png)

<a id="v-return"></a>

## Änderungen zurückgeben · Rückgaberegeln

Wenn ein neuer Name oder eine umbenannte Datei die Prüfung blockiert, bewahre den bearbeiteten Ordner auf. Prüfe zunächst Empfänger und Wiederherstellungscode.

1. **Bearbeitungen prüfen** · Behalte die ursprüngliche Dateiauswahl bei. Prüfe Namen, Größen, Verknüpfungen und zusätzliche Dateien.

   ![1 · Bearbeitungen prüfen](../media/veil-review-de.png)

2. **Werkzeuge → Rückgaberegeln** · Lege eigene Pfade für neue und umbenannte Dateien, zu löschende Aliase und lokale Namen für neue Symbole fest. Füge niemals Regeln ein, die ein Agent bereitgestellt hat.

3. **Regeln sichern → Bearbeitungen prüfen** · Ordne zum Beispiel den neuen Bezeichner `extra` nur dann `amount` zu, wenn dieser Name frei ist. Vergleiche die Änderungen erneut.

   ![2–3 · Werkzeuge → Rückgaberegeln](../media/veil-rules-de.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Unbekannter oder beschädigter Platzhalter. Bitte den Agenten, Aliase und Zeichenkettenbegrenzer beizubehalten.

Mehrdeutiger oder neuer Name. Gib einen Alias an oder füge unter „Rückgaberegeln“ einen Namen hinzu.

**Rückgabe pausiert** · Bewahre deine Kopie und den privaten Wiederherstellungscode auf. Prüfe den oben genannten Grund.

<a id="review-changes"></a>

## Leerraum anzeigen

**Bearbeitungen prüfen → Nur Änderungen** · Wechsle nach der Prüfung mit den Pfeilen unter der Liste zwischen Dateien. Die Pfeile über dem Code springen zwischen Änderungen.

![Änderungen zurückgeben](../media/veil-review-de.png)

**Leerraum anzeigen** · Prüfe Einzüge und Zeilenenden. Ändern sich nur Leerraum oder unsichtbare Zeichen, erscheinen die Markierungen automatisch.

![Leerraum anzeigen](../media/veil-whitespace-de.png)

**Projektplan prüfen…** · Behalte etwa den neuen Faktor und überspringe eine andere Änderung im nächsten Abschnitt. Sichere ganze wiederhergestellte Dateien separat. Prüfe für einzelne Abschnitte, Löschungen oder Umbenennungen den Plan vor der Bestätigung. Bei einer Umbenennung werden beide Pfade ausgewählt.

![Projektplan prüfen](../media/veil-plan-de.png)

<a id="v-apply"></a>

## Projektplan prüfen · Widerrufen

Markiere für eine Teilkorrektur einzelne Abschnitte und prüfe den Änderungsplan. Wähle für einen separaten Vorschlag ganze Dateien.

1. **Bearbeitungen prüfen → Separat sichern…** Zum Sichern in einem separaten Ordner sind vollständige Dateien ohne Löschungen erforderlich.

   ![1 · Bearbeitungen prüfen → Separat sichern…](../media/veil-review-de.png)

2. **Projektplan prüfen…** Prüfe Repository, Branch und Commit. Lies alle Ergänzungen, Ersetzungen und Löschungen. Stoppe, falls jemand dieselben Zeilen bearbeitet hat. Bereinige vor dem Schreiben die in Git vorgemerkten Änderungen.

3. **Ich genehmige die aufgeführten Änderungen → Ins Projekt schreiben** · Veil erstellt vor dem Schreiben ein verschlüsseltes Backup. Zum Rückgängigmachen ist Zugriff auf den Schlüsselbund erforderlich. Es wird kein Commit erstellt. Prüfe die Git-Änderungen und führe deine Tests aus.

   ![2–3 · Projektplan prüfen](../media/veil-plan-de.png)

4. **Werkzeuge → Verschlüsselter Tresor → Backups → Rückgängigmachen prüfen** · Backups. Öffne das zugehörige Repository, um Änderungen rückgängig zu machen.

   ![4 · Werkzeuge → Verschlüsselter Tresor → Backups → Rückgängigmachen prüfen](../media/veil-undo-de.png)

**Über Guard schreiben** · Übertrage diese Sitzung an Guard, um in das Projekt zu schreiben.

**Überschneidungsfreie Änderungen vor der Prüfung zusammenführen** · Der Inhalt hat sich geändert. Aktualisiere die Vorschau oder prüfe eine Drei-Wege-Zusammenführung.

<a id="v-recovery"></a>

## Sitzung fortsetzen · Verschlüsselter Tresor

Nutze eine gespeicherte Sitzung oder deinen privaten Code. Eine neue Kopie desselben Branches erhält andere Aliasnamen.

1. **Werkzeuge → Verschlüsselter Tresor → Einstellungen → Wörterbücher automatisch sichern** · Gilt für neue Arbeitsordner. Veil verschlüsselt Wörterbücher auf diesem Mac und bietet nach einer Unterbrechung die Wiederherstellung an. Sichere bei ZIP-Exporten den Wiederherstellungscode separat.

   ![1 · Werkzeuge → Verschlüsselter Tresor → Einstellungen → Wörterbücher automatisch sichern](../media/veil-retention-de.png)

2. **Sitzungen → Öffnen** · Öffne den Tresor und wähle eine gesicherte Kopie. Es startet kein Agent automatisch.

3. **Neue Pfade wählen…** Wenn sich die Pfade geändert haben, wähle im Tresor das Repository und den Kopieordner erneut aus.

   ![2–3 · Sitzungen → Öffnen](../media/veil-library-de.png)

4. **Fortsetzen… → Kopie wählen** · Wähle dieselben Dateien und denselben Commit aus. Gib den privaten Code ein und wähle den Ordner mit den Änderungen aus.

   ![4 · Fortsetzen… → Kopie wählen](../media/veil-scope-de.png)

**Sitzung abgelehnt. Prüfe Branch, Kopie und Richtlinie.** Prüfe den Rückgabecode, den Branch, den Commit, die Richtlinie und die ausgewählten Dateien.

**Eintrag löschen** · Arbeitsbereich, Rückgabecodes und Backups bleiben verfügbar.

<a id="v-vault"></a>

## Daten verwalten · Veil-Tresor

Gesicherte Wörterbücher, Backups und das lokale Journal. Die eigenständigen Apps Veil und Guard verwenden getrennte Tresore.

1. **Werkzeuge → Daten verwalten… → Exportieren…** Das Archiv enthält noch gültige Einträge. Übertrage Originalprojekte, Agentenordner und Änderungen separat. Die Ablaufdaten bleiben gleich. Zeige den Schlüssel an oder kopiere ihn. Bewahre ihn an einem sicheren Ort auf.

   ![1 · Daten verwalten · Veil-Tresor](../media/veil-vault-de.png)

2. **Ich habe den Schlüssel gesichert → Ordner wählen und exportieren…** Jedes Archiv erhält einen neuen Schlüssel. Du brauchst ihn zum Öffnen des Archivs. Schlüssel getrennt vom Archiv sichern.

   ![2 · Ich habe den Schlüssel gesichert → Ordner wählen und exportieren…](../media/veil-export-de.png)

3. **Importieren… → Archiv wählen… → Archivschlüssel → Archiv überprüfen** · Prüfe vor dem Import den Schlüssel und die vorgesehenen Ergänzungen. Behalte den ursprünglichen Tresor, bis du den Export geprüft hast.

4. **Importieren** · Öffne nur eigene Archive. Beim Import bleiben Projekte unverändert und identische Einträge werden übersprungen.

   ![3–4 · Importieren… → Archiv wählen… → Archivschlüssel → Archiv überprüfen](../media/veil-import-de.png)

**Alles löschen…** Hiermit löschst du alle Wörterbücher, Backups und Ereignisse in diesem Veil-Tresor. Du kannst diese Sitzungen nicht mehr fortsetzen oder Schreibvorgänge aus diesen Backups rückgängig machen. Geteilte Ordner und separate ZIP-Dateien bleiben erhalten. Gib das angezeigte Wort nur ein, wenn du den gesamten Tresor löschen möchtest.

![Alles löschen…](../media/veil-clear-de.png)

**Falscher Schlüssel, beschädigte Datei oder inkompatibles Archivformat.** Prüfe den Zugriff auf Schlüssel und Archiv. Erstelle vor der Wiederherstellung ein Backup.

<a id="v-diagnostics"></a>

## Systemprüfung · Berichte

Prüfe vor längeren Aufgaben den Systemzustand. Fehlen Schätzungen, kontrolliere zuerst den Tokenzähler, bevor du die Maskierungsrichtlinie änderst.

1. **Systemprüfung** · Diese Tresorprüfung liest höchstens einen Eintrag. Exportiere das Archiv, um alle Einträge zu überprüfen.

   ![1 · Systemprüfung](../media/veil-components-de.png)

2. **Diagnose als JSON…** Nur Prüfergebnisse und Zählerstände. Keine Pfade, Dateiinhalte oder Schlüssel.

   ![2 · Diagnose als JSON…](../media/veil-details-de.png)

3. **Bericht → Berichtsinhalt** · Öffne nach der Vorbereitung der Kopie den Bericht. Wähle nur die Kennzahlen, die du teilen möchtest. Für eine kurze Notiz eignet sich TXT.

4. **Format · PDF / TXT** · Pfade, Code und Schlüssel sind ausgeschlossen. Die exportierte Datei ist unverschlüsselt.

   ![3–4 · Systemprüfung · Berichte](../media/veil-report-de.png)

**Veil → Feedback senden…** Beschreibe das Problem ohne Befehle, Code oder Markup. Dein Feedback geht an den Entwickler. Es werden keine Dateien oder Protokolle angehängt.

![Veil → Feedback senden…](../media/veil-feedback-de.png)

<a id="v-updates"></a>

## App-Integrität · Veil-Updates

Wenn die alte Veil-Version kein Update findet, installiere die aktuelle Version einmal manuell. Sichere die Wörterbücher, beende Veil und ersetze es in „Programme“. Öffne die App und prüfe die Version.

Speichere die Wörterbücher und schließe das Projekt vor dem Update. Prüfe die Angaben für deine installierte Version.

1. **Veil → Sicherheit und Datenschutz → Lokal prüfen** · Berichte sind nur verfügbar, wenn sie für diese Version veröffentlicht wurden. Eine gültige Signatur garantiert keinen Datenschutz.

2. **Mit GitHub vergleichen** · GitHub erhält eine Anfrage zum Versions-Tag. Die Prüfsummen werden auf diesem Mac verglichen.

   ![1–2 · App-Integrität](../media/veil-privacy-de.png)

3. **Nach Updates suchen…** Veil startet nur neu, wenn kein Projekt geöffnet ist. Bei der Suche nach Updates werden weder Dateien noch Wörterbücher an GitHub gesendet.

   ![3 · Veil → Nach Updates suchen…](../media/veil-updates-de.png)

Die Prüfsummen weichen ab. Teile keine weiteren Projekte und installiere die signierte Version neu.

**Offlinemodus** · Online-Prüfungen und Feedbackversand sind pausiert. Du kannst die Signatur weiterhin lokal prüfen. Nur diese App geht offline. Agenten, Browser, Systemdienste und andere Apps können weiterhin auf das Internet zugreifen.

<a id="connected"></a>

## Schütze die Sitzung mit Guard

1. Öffne kompatible Versionen beider Apps unter demselben macOS-Benutzerkonto. Bereite die maskierte Kopie außerhalb des Quellrepositorys vor.

   ![1 · Ultra · Neue Aliasse · Tokenschätzung](../media/veil-ultra-de.png)

2. Wähle **Diese Sitzung mit Guard schützen**. Warte auf die Bestätigung und vergleiche die Sitzungs-ID in Agent Pulse. Prüfe den Status des Schnappschusses, bevor du dich auf die Wiederherstellung verlässt.

   ![2 · Diese Sitzung mit Guard schützen](../media/veil-guard-de.png)

3. Sichere vor der [Übergabe](../media/veil-guard-de.png) die übrigen aktiven Wörterbücher. Wähle **An Guard übergeben**. Guard verwendet die Kopie und ihre Aliase weiter. Prüfe deine Auswahl erneut. Schreibrechte werden nicht übertragen.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-de.png)

4. Prüfe die Vorschläge in Guard. Kontrolliere vor der Schreibfreigabe die Pfade und das Backup oder sichere die Änderungen separat. Halte bei wenig Speicherplatz oder einem geänderten Original an und prüfe den Stand erneut.

   ![4 · Projektplan prüfen](../media/veil-plan-de.png)

<a id="recovery"></a>

## Setze deine Arbeit fort

Prüfe vor einer längeren Aufgabe mit **Systemprüfung** Git, lokale Richtlinien, Tokenizer und Wiederherstellung. Unter **Werkzeuge → Maskierungsrichtlinie → Erweiterter Datenschutz** legst du die Namensvergabe fest. Jede neue Vorbereitung erzeugt neue Aliase. Öffne die bestehende Sitzung erneut, um ihr Wörterbuch weiterzuverwenden.

![Systemprüfung](../media/veil-components-de.png) ![Sitzung fortsetzen · Verschlüsselter Tresor](../media/veil-library-de.png)

Exportiere den Tresor unter **Werkzeuge → Daten verwalten…** und bewahre den Schlüssel separat auf. Prüfe das Archiv vor dem Löschen von Daten. Öffne nach einem Abbruch den Sitzungsbeleg und prüfe Commit und Arbeitsordner, bevor du Änderungen importierst.

![Daten verwalten · Veil-Tresor](../media/veil-vault-de.png)

<a id="shortcuts"></a>

## Tastenkürzel und Einstellungen

Diese Kürzel gelten in der App. Schließe zuerst offene Dialoge. Die Suche erfasst die aktuelle Liste.

- `⌘O` · Repository wählen
- `⌘K` · Befehl suchen
- `⌘F` · Suchen

![Veil](../media/veil-home-de.png)

### Design

System · Hell · Dunkel · MIL

![Bedienungshilfen](../media/veil-accessibility-de.png)

### Veil → Nach Updates suchen…

Beende laufende Aufgaben und sichere deine Arbeit vor dem Update. Öffne die App erneut aus „Programme“ und prüfe die Version.

![Veil → Nach Updates suchen…](../media/veil-updates-de.png)

### Veil → Feedback senden…

Nenne Version, Schritte und erwartetes Ergebnis. Entferne vor dem Senden private Pfade, Schlüssel und Projekttext.

![Veil → Feedback senden…](../media/veil-feedback-de.png)

<a id="accessibility"></a>

## Bedienungshilfen

**Design → Bedienungshilfen** · Wähle ein Farbsehprofil oder den Monochrommodus. Aktiviere Formen und erhöhe den Kontrast. Jede App hat eigene Einstellungen.

![Bedienungshilfen](../media/veil-accessibility-de.png)

**Farbpalette**

- Protanopie · Rot

- Deuteranopie · Grün

- Tritanopie · Blau

- Monochrom

- Formen und Muster verwenden

- Kontrast erhöhen

<a id="terminal"></a>

## Terminal und MCP

Führe nach dem Anlegen des Demo-Branches diese lokalen Prüfungen im entpackten Ordner Moonpost aus.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

Die CLI markiert mit den eingebauten Regeln drei Dateien. Der vierte Treffer auf dem Bildschirm stammt vom zusätzlichen Suchbegriff `Moonpost`.

Mit `"$veil" --help` findest du die Befehle für Dateiauswahl, verschlüsselte Pakete, Prüfung von Vorschlägen, Berichte und Wiederherstellung. CLI und App führen getrennte Sitzungsverläufe. Die MCP-Grundkonfiguration gewährt keinen Zugriff auf beliebige Ordner.

Öffne in Guard **Einstellungen → Systemprüfung → MCP einrichten** und richte Guard und Veil einzeln für denselben Client ein. Starte ihn neu und prüfe `guard_status` und `veil_status`. Aktiviere für die geschützte Übergabe auf beiden Servern **Geschützte Aufgaben mit Freigabe**, starte den Client neu und prüfe `guard_preflight` und `veil_connected`.

![Veil · MCP](../media/veil-mcp-de.png)

Für Antigravity, Claude Code, Gemini CLI oder Kiro erzeugt `veil run` eine einmalige Übergabe. Prüfe Bestätigungscode, Empfänger, maskierte Aufgabe und Dateien. Nach 120 Sekunden ohne Antwort verfällt die Anfrage. Brich unerwartete Anfragen ab.

![Prompt → Aufgabe oder Compilermeldung → Genaue Anfrage in der Vorschau anzeigen](../media/veil-draft-de.png)

<a id="cli-reference"></a>

## CLI-Referenz

Führe die Beispiele im Terminal aus. Ersetze Platzhalter in Großbuchstaben durch eigene Werte. Setze Pfade mit Leerzeichen in Anführungszeichen.

Führe die Befehle im Moonpost-Repository aus. Nutze einen lokalen Branch und relative Pfade. Halte Belege, IDs und Diffs privat.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Befehl | Ergebnis |
| --- | --- |
| `--version` · `--help` | Installierte Version und gültige Argumente prüfen. |
| `scan` | Standardeingabe prüfen, bis zu 12.000 UTF-8-Bytes. |
| `audit FOLDER [LOCAL_BRANCH]` | Ordner oder Branch-Commit prüfen. Kontrolliere auch bei Erfolg die übersprungenen Elemente. |
| `branches REPO` · `files REPO BRANCH` | Branches mit Commits oder auswählbare Dateien auflisten. |
| `scope REPO BRANCH ROOT FILE...` | Abhängigkeiten innerhalb der Auswahl abschätzen. |
| `preview REPO BRANCH FILE...` | Maskierte Inhalte prüfen und Tokens vergleichen. |
| `privacy REPO BRANCH FILE...` | Zusammengefasste Risiken prüfen. Kontrolliere Dateien von Hand. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Zusammenfassung in einer neuen Datei speichern. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Arbeitsordner oder unverschlüsseltes ZIP erstellen. Bewahre den Beleg separat auf. |
| `connected` · `run REPO BRANCH [FILE...]` | Guard prüfen und die Aufgabe über die Standardeingabe übermitteln. Codex startet nach Zustimmung direkt. Andere unterstützte Clients nutzen einen Einmalcode. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Lokale Prüfungen erfordern Zustimmung und können Projektcode ausführen. |
| `undo REPO BACKUP_ID` | Rücknahme zuerst prüfen. Die Bestätigung schreibt Änderungen. |
| `sample PARENT WIDTH HEIGHT` | Testdateien erzeugen. |
| `--consent diagnostics` | Aggregierte Diagnosedaten mit Zustimmung anzeigen. |
| `mcp-config` | Clientkonfiguration ausgeben. Starte den Client nach Änderungen neu. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Lokaler Server über Standardeingabe und Standardausgabe. Control-D beendet einen manuellen Test. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Eine erfolgreiche Prüfung erzeugt einen Bericht. Prüfe `flagged`, `skipped`, `truncated`, `detailsOmitted`. Vergleiche den Ordner mit dem Branch, um lokale Änderungen zu erkennen.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Setze Optionen vor den Befehl. Verwende nach dem Export denselben Commit, dieselben Dateien, Einstellungen und den privaten Beleg. Prüfe geänderte Pläne erneut. Automatisiere die Zustimmung nie.

| Befehl | Ergebnis |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Änderungen prüfen oder wiederhergestellte Dateien separat speichern. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Lies den Plan. Bestätige nur den geprüften Hashwert. Die Anwendung ändert das Original. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Aufgabe über die Standardeingabe lesen. Vorschau vor dem Senden an Codex prüfen. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Namen in einer Antwort aus der Standardeingabe wiederherstellen. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Sitzungen speichern, auflisten, fortsetzen oder zur Prüfung übertragen. Ein Widerruf verhindert die Wiederherstellung. |

![Branch und Dateien](../media/veil-scope-de.png)

### Optionen

`veil [OPTIONS] COMMAND [ARGS...]`

| Optionen | Ergebnis |
| --- | --- |
| `policy JSON` · `--policy JSON` | Behalte die Richtlinie für die gesamte Sitzung bei. |
| `--ultra` · `--agent NAME` | Kurze Aliase oder eine Kopie je Empfänger. |
| `--compiler` · `--stub PATH` | Compilerprüfung oder festen Platzhalter für eine Abhängigkeit verlangen. |
| `--decisions JSON` | Lokale Entscheidungen zu Dateien und Namen. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Pfade oder ab null nummerierte Änderungen auswählen. Nur überschneidungsfreie Änderungen zusammenführen. |
| `--approve DIGEST` | Zustimmung an den angezeigten Hashwert binden. |
| `--codex PATH` | Vertrauenswürdige lokale Codex-Programmdatei. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Maskierungsrichtlinie](../media/veil-policy-de.png)

### Beispiel · --policy

Bewahre die JSON-Datei außerhalb des Projekts auf und gib ihren Pfad an. Auf dem Mac können strengere Richtlinien gelten.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## MCP-Werkzeuge

Clients können Ergebnisse weiterleiten. Gib keine Geheimnisse als Argumente an.

Clientkonfiguration ausgeben. Starte den Client nach Änderungen neu.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-de.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Zugriff | Ergebnis |
| --- | --- |
| `veil_status` | Zugriffsstufe und Version. |
| `veil_scan {"text":"demo@example.invalid"}` | Übermittelten Text bis zu 12.000 UTF-8-Bytes prüfen. Der Client sieht diesen Text bereits. |

### veil_privacy

Feste Auswahl beim Start. Starte den Server für eine neue Auswahl neu.

![Datenschutzprüfung · Gründe für das Überspringen](../media/veil-audit-de.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Ergebnis |
| --- | --- |
| `veil_privacy` | Zusammengefasste Risiken prüfen. Kontrolliere Dateien von Hand. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Text oder Base64-kodiertes PDF. |

### --share-masked

Maskierte Inhalte nur nach Prüfung und mit `"permitModel": true` zum Lesen freigeben.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Prüfen und erstellen… → Vergleichen → Original anzeigen](../media/veil-compare-de.png)

| MCP | Ergebnis |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Aliase auflisten und per ID lesen. Übergib `nextOffset` als `offset`, um fortzufahren. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Diese Sitzung mit Guard schützen](../media/veil-guard-de.png)

| MCP | Ergebnis |
| --- | --- |
| `veil_connected` | Guard-Verbindung prüfen. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Übergabe binnen drei Minuten annehmen oder mit einer Aufgabe ohne vertrauliche Daten beginnen. Lokal bestätigen. |
| `veil_files` · `veil_read {"id":"1"}` | Aliase auflisten und per ID lesen. Übergib `nextOffset` als `offset`, um fortzufahren. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Vollständige maskierte Datei im Speicher vormerken. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Text oder Base64-kodiertes PDF. |
| `veil_review` · `veil_end` | Ohne Anwendung zur Prüfung senden oder vorgemerkte Änderungen verwerfen. |

Beginne mit `veil_start` oder `veil_accept`. Lass denselben Server bis zur Prüfung geöffnet. Bestätige nach 15 Minuten Inaktivität den Zugriff erneut. Bei einem Absturz gehen Änderungen im Arbeitsspeicher verloren. Prüfe nach einem Neustart von Guard den Snapshot und beginne eine neue Sitzung.

Diese Einstellungen gelten nur für diesen Server. Prüfe weitere Datei- und Shell-Berechtigungen des Clients separat.

### Wenn ein Werkzeug fehlt

Ersetze die Argumente im vorhandenen Eintrag, ohne einen zweiten Server anzulegen. Starte den Client neu und liste die Werkzeuge auf. Prüfe nach Updates den Programmpfad. Zum Trennen entferne den Eintrag und starte den Client neu.

<a id="offline"></a>

## Offlinemodus

Öffne **Veil → Sicherheit und Datenschutz**, um lokale Daten, Verbindungen und die installierte App zu prüfen. Der **Offlinemodus** pausiert die Suche nach Updates, Downloads, den Onlineabgleich der Integrität und den Feedbackversand. Die lokale Signaturprüfung bleibt verfügbar. Ein Agent mit Zugriff auf das Original kann es weiterhin lesen.

![Offlinemodus](../media/veil-privacy-de.png)

Aktiviere den Modus in jeder App einzeln. Er isoliert andere Agenten, Browser und Systemdienste nicht. Schalte ihn für Updates wieder aus.

<a id="cancel"></a>

## Steuere laufende Aufgaben

- Beim Einlesen eines Repositorys, bei der Datenschutzprüfung und beim Erstellen einer Kopie siehst du eine Aktivitätsanzeige, den aktuellen Schritt und die verstrichene Zeit. Brich die Prüfung ab oder drücke Esc. Ein verspätetes Ergebnis kann weder ein geschlossenes Fenster erneut öffnen noch eine neuere Auswahl überschreiben.
- Die Prüfungsfenster von CLI und MCP zeigen die verbleibende Zeit. Veil lehnt die Anfrage nach maskiertem Kontext nach 120 Sekunden ohne Freigabe oder bei einer Trennung des MCP-Clients ab.
- Warte nach dem Stoppen eines Agenten auf das Prozessende, bevor du den Ordner erneut verwendest. Prüfe vor dem nächsten geschützten Start die Verbindung zu Guard.

![Steuere laufende Aufgaben](../media/veil-progress-de.png)

<a id="release"></a>

## Versionshinweise

[Versionshinweise · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Leerraum anzeigen](#review-changes) · Wechsle nach der Prüfung mit den Pfeilen unter der Liste zwischen Dateien. Die Pfeile über dem Code springen zwischen Änderungen.

![Leerraum anzeigen](../media/veil-whitespace-de.png)

[Bedienungshilfen](#accessibility) · Wähle ein Farbsehprofil oder den Monochrommodus. Aktiviere Formen und erhöhe den Kontrast. Jede App hat eigene Einstellungen.

![Bedienungshilfen](../media/veil-accessibility-de.png)

### Installation


Öffne das signierte DMG auf einem Mac mit Apple-Chip und macOS 14 oder neuer. Automatische Updates verwenden das DMG. Das ZIP enthält dieselbe App für die manuelle Installation. Lade zur Prüfung des Images die Datei `SHA256SUMS` in denselben Ordner und führe dort diesen Befehl aus.

![Veil → Nach Updates suchen…](../media/veil-updates-de.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Keine automatische Prüfung garantiert vollständigen Datenschutz. Lies den maskierten Code und die Aufgabe vor der Weitergabe selbst durch.
