# Veil

[![Versie 0.25.1](badges/nl/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Tests 187/187](badges/nl/total.svg)](#beveiliging-en-transparantie) [![Apart getest 5/5](badges/nl/separate.svg)](#beveiliging-en-transparantie) [![Beveiliging en privacy 8/8](badges/nl/checks.svg)](#beveiliging-en-transparantie) [![macOS Genotariseerd](badges/nl/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Rapporten Ondertekend](badges/nl/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Controles door de ontwikkelaar en versiegeschiedenis](#beveiliging-en-transparantie)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · **Nederlands**

**[Gebruikershandleiding](https://suteki.github.io/veil/0.25.1/nl/)** · [Download voor Mac](https://github.com/Suteki/veil/releases) · [Versienotities · 0.25.1](NOTES.nl.md)

Met **Veil** voor macOS maskeer je interne namen en deel je alleen de code die een AI-agent nodig heeft.

Kies Swift- of TypeScript-bestanden uit een enkele Git-commit. Veil maakt een aparte kop op uw Mac aan en vervangt naam van bestanden, functies en variabelen door alias. Wanneer de agent zijn wijzigingen terugstuurt, herstelt Veil de oorspronkelijke namen voor review. U bepaalt zelf wat in de repository komt.

Veil werkt op zijn eigen. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) voegt sessiecontrole, schermen en herstel toe.

[GateCheck](https://github.com/Suteki/gatecheck) controleert de beveiligingsinstellingen van macOS, DNS en Git-repositories zonder iets te wijzigen.

[Eerste gebruik](#begin-met-een-privacycontrole) · [Praktijkvoorbeelden](#code-delen-voor-beoordeling) · [Moonpost proberen](#probeer-een-herstelbare-bewerking) · [Veil + Guard](#de-sessie-beveiligen-met-guard) · [CLI / MCP](#terminal-en-mcp)

![Een bestand selecteren, het maskeren, de vermenigvuldiger controleren en een handover voorbereiden](media/veil-flow-nl.gif)

*Moonpost is een fictieve leveringsdienst. Deze zijn echte Veil-schermen. Het voorbeeld gebruikt lokale bestandswijzigingen en een gesimuleerde Guard-ontvanger. U kunt het herhalen zonder code te sturen naar een model.*

**Geen enkele automatische controle garandeert 100% privacy.** Controleer elk bestand en de opdracht zelf voordat je ze deelt. Een lokale agent met toegang tot de oorspronkelijke map kan die nog steeds lezen.

Alle gegevens van Moonpost zijn fictief, inclusief de sessie- en kaart-ID’s.

## Begin met een privacycontrole

Open het gesigneerde en ge-notariseerde DMG op een Mac met Apple silicon en macOS 14 of nieuwer. Sleep **Veil** naar de Applications map en open het. De [home screen](media/veil-home-nl.png) biedt een aparte **Privacy Check** voordat je een kopie maakt. Om de taal te veranderen, open je het wereldkaartmenu in de balk.

Vindt een oudere versie deze update niet? Bewaar je woordenboeken en stop Veil. Download de DMG van deze versie, vervang Veil eenmalig in Apps en open de app opnieuw. Gebruik daarna de ingebouwde updater.

- Kies een map om huidige bestanden, verborgen items en lokale wijzigingen te inclusief te maken. Kies een lokale Git-branch om de gecommitted bestanden te inspecteren. De optie branch neemt ongecommitted wijzigingen niet op.
- Voeg privé-terms toe, zoals de productnaam. Open een finding om het lokaal te bekijken. Controleer geïgnoreerde bestanden en beperkingen, zelfs als de scan niets heeft opgevonden.
- Exporteer geselecteerde secties of de samenvatting als PDF- of TXT-bericht. Lees het rapport voordat u het deelt. Een afgeronde controle garandeert niet dat het project veilig is.

**Privacycontrole → Projectuitsluitingen → .gitignore-regels gebruiken**

De regels gelden ook voor submappen en bestanden die Git bijhoudt. Schakel deze optie uit om ook die bestanden te controleren.

![Projectuitsluitingen](media/veil-exclusions-nl.png)

`veil --no-gitignore audit ./`

![Vier bestanden gemarkeerd na het toevoegen van Moonpost aan de lokale zoekfunctie](media/veil-audit-nl.png)

## Code delen voor beoordeling

**Staat de klantnaam in mijn laatste wijzigingen?** Voer de [privacycontrole](media/veil-audit-nl.png) op de map uit met de klantnaam als zoekterm. Herhaal dit voor de branch. Een treffer in alleen de map kan wijzen op een lokale wijziging. Controleer beide lijsten met overgeslagen bestanden.

**De kortingsformule is vertrouwelijk.** Lees de [gemaskeerde kopie](media/veil-compare-nl.png). Als `0.17` het afgesproken tarief verraadt, laat de formule dan weg. Geef de agent een aparte test met fictieve tarieven en controleer ook de opdrachttekst.

**Ik wil twee onafhankelijke voorstellen.** Maak vanuit dezelfde commit aparte kopieën voor [Codex en Claude Code](media/veil-agents-nl.png). Bewaar het woordenboek bij elke kopie. Herstel de namen en voer op beide voorstellen dezelfde tests uit voordat je kiest.

**Een collega heeft het bestand intussen gecorrigeerd.** [Bekijk de wijzigingen](media/veil-review-nl.png) en sla het voorstel apart op. Vergelijk het met het huidige bestand en neem alleen de ontbrekende wijziging over. Zo blijft de correctie van je collega behouden.

**De regels lijken gelijk. Wat is er veranderd?** Zet bij de controle **Witruimte tonen** aan. Een punt geeft een spatie aan, ⇥ een tab en ↵ een regeleinde. Bekijk de Unicode-codes voordat je de wijziging accepteert. De tekens verschijnen alleen in de voorvertoning.

![Voor het delen · Privacyrapport](media/veil-compare-nl.png)

[Maskeerbeleid · Aantal verwerken](media/veil-policy-nl.png)

## Beveiliging en transparantie

**0.25.1 · 2027-01-02** · Alle 187 tests zijn geslaagd. De 5 aanvankelijk overgeslagen tests zijn apart uitgevoerd en ook geslaagd. De tabel toont de oorspronkelijke resultaten uit de ondertekende rapporten.

De ontwikkelaar ondertekent een samenvatting van de tests, belastingstests en beveiligings- en privacycontroles voor dit installatiebestand. Overgeslagen tests worden apart geteld.

Deze controles van de ontwikkelaar gelden alleen voor de genoemde builds en scenario’s. De inhoud van versleuteld verkeer is niet onderzocht. Gegevensoverdracht in andere situaties blijft mogelijk. De resultaten vormen geen onafhankelijke certificering.

| Versie | Build | Tests · geslaagd | Overgeslagen | Beveiliging en privacy | Rapporten |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Offline modus

Open **Veil → Beveiliging & Privésfeer** om te zien wat op je Mac blijft, wanneer de app verbinding maakt en hoe je de geïnstalleerde versie kunt controleren. Schakel **Offline modus** in om controles op updates, downloads, externe integriteitscontroles en feedback te pauzeren. Je kunt de lokale signature nog steeds controleren. Een agent met toegang tot je oorspronkelijke project kan het nog steeds lezen.

Schakel het per app apart in. Het isolateert andere agents, browsers of systeemdiensten niet. Schakel het uit om updates te ontvangen.

![Offline modus](media/veil-privacy-nl.png)

### Installeer de installer

Download de DMG en de `veil-privacy-0.25.1.zip` van dezelfde versie. Pak de ZIP uit in een lege map en zet de DMG in die map. Controleer de vingerafdruk van de openbare sleutel via een ander vertrouwd kanaal. Voer de opdrachten in die map uit in Terminal. Stop als een controle mislukt.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Toegankelijkheid](media/veil-accessibility-nl.png)

## Probeer een herstelbare bewerking

De taak bestaat erin de brandstofreservering voor een Moonpost-vlucht van 5% op 8% te verhogen. De agent heeft alleen `Reserve.swift` nodig. Contactgegevens en dispatchadressen kunnen uit de kopie blijven.

[Download de zeven voorbeeldbestanden](examples/moonpost.zip) en volg [de lokale Git-instelling](examples/README.md#nederlands). Gebruik een nieuw mapje buiten bestaande repositories.

1. Scan `flight/reserve` met `Moonpost` als aangepaste term. Vier van de zeven bestanden moeten worden gemarkeerd.
2. Open die branch voor maskering. [Selecteer alleen `Reserve.swift`](media/veil-scope-nl.png), kies **Per Agent → Antigravity** en schakel **Ultra** in. Geen agent wordt gestart met deze keuze.
3. [Vergeet beide versies](media/veil-compare-nl.png) in Veil. De namen `landingReserve`, `usableFuel` en `safetyMargin` moeten ontbreken in de [verbergen kopie](media/veil-ultra-nl.png). De vermenigvuldiger moet nog steeds zichtbaar zijn.
4. Exporteer naar een nieuwe map buiten de repository. In de geëxporteerde Swift-bestand pas alleen `0.05` wijziging naar `0.08` met een teksteditor.
5. Kies **Bewerkingen controleren**. Lees de diff met de oorspronkelijke namen, selecteer `Reserve.swift` en kies **Afwijzen en opslaan…**. Vergelijk de opgeslagen voorstel met de oorspronkelijke versie. De repository moet nog steeds `0.05` tonen.

![De voorgestelde wijziging bekijken met de functie namen hersteld](media/veil-review-nl.png)

## Drie voorstellen vergelijken

Gebruik **Per sessie** voor een nieuw set alias per keer. Kies **Per agent** om elke ontvanger een aparte kopie en woordenboek te geven. Zorg dat elke voorstel een eigen woordenboek heeft. Sla versleutelde kopieën van de woordenboeken op voordat u de sessie sluit of het werk overdraagt.

![Afhankelijke kopieën voor Codex, Claude Code en Antigravity](media/veil-agents-nl.png)

De voorbeeldinstelling toewijst 7% aan Codex, 9% aan Claude Code en 8% aan Antigravity. Deze zijn testinvoer. Vergelijk de voorstellen tegenover hetzelfde startcommit. Kies de 8% verandering en voer de tests van het project uit voordat je het committ.

**Hulpmiddelen → Agenten vergelijken** · Vernieuw beide kopieën, kies twee agents en filter op verschillende bewerkingen of bestanden die slechts één agent heeft gewijzigd. Bekijk de herstelde namen en toon witruimte. Een ontbrekende kopie zegt niets over wijzigingen. De vergelijking is alleen-lezen. Ga terug naar de gekozen kopie, controleer de bewerkingen opnieuw en bevestig afzonderlijke wijzigingen in het projectplan.

![Agenten vergelijken](media/veil-choices-nl.gif)

### Gebruikt Ultra minder tokens?

Open [de tokencomparisie](media/veil-tokens-nl.png). Vergelijk Ultra met standaard masking **en** de originele versie. Korte aliasnamen kunnen de kosten van masking verminderen, maar een klein bestand kan nog steeds meer tokens bevatten dan de originele versie. De tellingen variëren per tokenizer en aliasnamen. Ze meten geen providerkosten of antwoordkwaliteit.

![Nieuwe aliassen · Tokenschatting](media/veil-tokens-nl.png)

[Agenten vergelijken](media/veil-proposals-nl.png)

## De sessie beveiligen met Guard

1. Open compatibele versies van beide apps onder dezelfde macOS gebruiker. Voer de gedeceleerde kop buiten de bronrepository voor.
2. Kies **Deze sessie beschermen met Guard**. Wacht op bevestiging en match de sessie-ID in Agent Pulse. Controleer de daadwerkelijke snapshot-status voordat je op recovery kunt vertrouwen.
3. Voor een [handoff](media/veil-guard-nl.png), sla andere actieve woordenboeken eerst op. Kies **Overdragen naar Guard**. De ontvangende app gebruikt de kopie en de aliasen. Controleer je keuze opnieuw. Toestemming om te schrijven wordt niet overgedragen.
4. Controleer de voorgestelde wijzigingen in Guard. Controleer de paden en maak een backup vooraf bij goedkeuring van een schrijfactie, of sla apart op. Als ruimte beperkt is of de oorspronkelijke bestand is gewijzigd, stop en heroverweeg.

![De sessie beveiligen met Guard](media/veil-guard-nl.png)

[macOS-gast · Guard](media/veil-guest-nl.png)

## Terminal en MCP

Van de geëxtraheerde Moonpost map, na het maken van de demo-branch, voer deze lokale controles uit.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

De CLI-voorbeeld gebruikt de ingebouwde regels en flags drie bestanden. De vierde match in het scherm komt voort uit het toevoegen van de naam `Moonpost`.

Gebruik `"$veil" --help` voor het kiezen van de scope, geëncrypteerde pakketten, het bekijken van voorstellen, rapporteren en herstel. De CLI houdt aparte sessiegegevens op van de app. Een basisconfiguratie van MCP biedt geen toegang tot willekeurige mappen.

Open **Instellingen → Statuscontrole → MCP instellen** in Guard en configureer Guard en Veil afzonderlijk voor dezelfde client. Herstart de client en controleer `guard_status` en `veil_status`. Schakel voor de beveiligde overdracht **Beveiligde taken met goedkeuring** op beide servers in, herstart de client en controleer `guard_preflight` en `veil_connected`.

Voor Antigravity, Claude Code, Gemini CLI of Kiro, `veil run` maakt een éénmalige overdracht. Controleer de code, ontvanger, geïmplementeerde taak en bestanden voordat je goedgekeurd. Een onbeantwoorde prompt verloopt na 120 seconden. Annuleer een onverwachte aanvraag.

![Prompt · Codex CLI](media/veil-prompt-nl.png)

![veil --help](media/cli.png)

## Doorgaan na een pauze

Gebruik **Health Check** om Git, lokale beleidsregels, de tokenizer en herstel te controleren voordat een langere taak wordt uitgevoerd. In **Tools → Masking policy → Advanced privacy** kies je hoe namen worden toegewezen. Een nieuwe voorbereiding genereert frisse aliasnamen. Open een bestaande sessie opnieuw om de dictionary te behouden.

In **Tools → Manage data…**, exporteer de vault en houd de sleutel apart. Controleer de archief vooraf bij het wissen van gegevens. Als een sessie is onderbroken, open de ontvangst van de sessie opnieuw en controleer de commit en workspace voordat je bewerkingen importeert.

![Data beheren · Veil-kluis](media/veil-vault-nl.png)

## Limieten en herstel

- Dit workflow richt zich op geselecteerde Swift- en TypeScript-bestanden uit één commit. Git-geschiedenis, ongerelateerde bestanden en media worden buiten de gemaskerde kopie gehouden. De dictionary, de oorspronkelijke vergelijking, lokale paden of ongecontroleerde instructies worden nooit meegezonden met de kopie.
- Naamverandering kan plaatsvinden terwijl de structuur, getallen, afhankelijkheden en gedragingspatronen herkenbaar blijven. Geïmplementeerde code kan niet compileren. Controleer de herstelde code en test deze lokaal.
- Een gevoelige map kan een proces niet isoleren van de rest van de Mac. Gebruik een aparte gast met toegang alleen tot de gecontroleerde kopie wanneer isolatie belangrijk is.
- Een verloren woordenboek kan het onmogelijk maken om de oorspronkelijke namen te herstellen.

![Wijzigingen terughalen · Regels voor terughalen](media/veil-rules-nl.png)
