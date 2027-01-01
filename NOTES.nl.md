# Veil 0.23.1.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · **Nederlands**

**[Gebruikershandleiding](https://suteki.github.io/veil-releases/0.23.1.1/nl/)** · [README](README.nl.md)

Veil bereedt een kopie van geselecteerde Swift- en TypeScript-bestanden uit een Git-commit. Geef de agent de gecodeerde kopie, en bekijk daarna de bewerkingen met de oorspronkelijke namen hersteld.

## Nieuw in 0.23.1.1

Kies uit 15 talen in het wereldmenu. Deze update voegt Frans, Japanse, Braziliaanse Portugees, vereenvoudigd Chinees, Koreaans, Italiaans, Pools, traditioneel Chinees, Turkse, Arabische en Nederlands toe. Arabisch gebruikt een rechts-naar-links layout. Opdrachten en code behouden hun oorspronkelijke richting.

## Beveiligings- en privacycontroles

**Swift-tests** · 139 geslaagd · 5 overgeslagen

**Beveiliging en privacy** · 8/8 · `veil-privacy-0.23.1.1.zip`

De ondertekende rapporten bevatten de Swift-testresultaten. De handleiding beschrijft de reikwijdte en de verificatie.

## Kies wat je deelt

- Een map of een lokale branch scannen voor gevoelige gegevens. Projecttermen toevoegen en een PDF- of TXT-rapport exporteren.
- Selecteer alleen de bestanden die nodig zijn voor een taak. Genereer per sessie nieuwe aliasen of gebruik aparte woordenboeken per agent. Vergelijk Ultra-token schattingen met de oorspronkelijke en standaard masking.
- Controleer de uitgaande taak en code. Bekijk de voorgestelde wijzigingen lokaal en sla ze apart op voordat u bepaalt wat u commiteert.
- Gebruik Veil apart of verbind het met AI Integrity Guard voor snapshots en rollback.

## Een looptask beheren

- Een repository lezen, scannen naar geheime details en een kopie voorbereiden toont de huidige stap, een spinner en de verlopen tijd. Cancel of druk op Esc om een openstaande review te beëindigen. Een late result kan een afgesloten paneel niet heropenen of een nieuwere selectie niet overschrijven.
- De CLI- en MCP-herzieningsvensters tonen de overgebleven tijd. Veil weigert een verbergt contextverzoek na 120 seconden zonder goedkeuring of als het MCP-client verbrekt.
- Na een agent te stoppen, wacht tot het proces is afgerond voordat je de map hergebruikt. Controleer de connectie van Guard voordat je een andere beveiligde run start.

## Probeer het

Gebruik de [zeven Moonpost-bestanden](examples/moonpost.zip) om een branch te controleren, één berekening te verbergen en drie voorstellen te vergelijken. De handleiding legt uit hoe je de dictionary kunt behouden, een sessie kunt overdragen en een voorstel kunt opslaan zonder de bron te wijzigen.

## Talen

De interface, waarschuwingen, rapportages, gidsen en Moonpost-demos zijn beschikbaar in alle 15 talen. Gebruik de links bovenaan deze pagina om de taal te wijzigen.

## Installeer

Gebruik de gesigneerde DMG op Apple silicon met macOS 14 of nieuwer. De app gebruikt de DMG ook voor automatische updates. De ZIP bevat dezelfde app voor handmatige installatie. Om de disk image te controleren, download `SHA256SUMS` in dezelfde map en voer dan deze opdracht uit in die map.

```sh
grep '  Veil-0.23.1.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Geen enkele scan garandeert 100% privacy. Controleer zelf de gemaskeerde code en de opdracht voordat je ze deelt.
