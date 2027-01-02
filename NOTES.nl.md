# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · **Nederlands**

**[Gebruikershandleiding](https://suteki.github.io/veil/0.25.0/nl/)** · [README](README.nl.md)

Veil bereedt een kopie van geselecteerde Swift- en TypeScript-bestanden uit een Git-commit. Geef de agent de gecodeerde kopie, en bekijk daarna de bewerkingen met de oorspronkelijke namen hersteld.

## Nieuw in 0.25.0

- **Categorieën** · **Projectuitsluitingen** → **Toepassen en scannen** · Eén regel per regel tekst. Uitsluitingen worden op deze Mac bewaard voor de gekozen map en de bijbehorende branches. Een code zoals F00001 vervangt het bestandspad in het rapport. Zoek de code in deze scan. Codes kunnen bij een nieuwe scan veranderen.
- Deel alleen de gecontroleerde kopie met de agent. Bevestig de bescherming door Guard apart voor elke sessie. Herstart de client na de update of verbind MCP opnieuw.
- **Hulpmiddelen → Agenten vergelijken** · Vernieuw beide kopieën, kies twee agents en filter op verschillende bewerkingen of bestanden die slechts één agent heeft gewijzigd. Bekijk de herstelde namen en toon witruimte. Een ontbrekende kopie zegt niets over wijzigingen. De vergelijking is alleen-lezen. Ga terug naar de gekozen kopie, controleer de bewerkingen opnieuw en bevestig afzonderlijke wijzigingen in het projectplan.

Vindt een oudere versie deze update niet? Bewaar je woordenboeken en stop Veil. Download de DMG van deze versie, vervang Veil eenmalig in Apps en open de app opnieuw. Gebruik daarna de ingebouwde updater.

## Beveiligings- en privacycontroles

**Tests** · 179 geslaagd · 5 overgeslagen

**Beveiliging en privacy** · 8/8 · `veil-privacy-0.25.0.zip`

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
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Geen enkele scan garandeert 100% privacy. Controleer zelf de gemaskeerde code en de opdracht voordat je ze deelt.
