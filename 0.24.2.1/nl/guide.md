# Veil · 0.24.2.1

[Gebruikershandleiding](https://suteki.github.io/veil/0.24.2.1/nl/) · [Download voor Mac](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Aan de slag

- [Overzicht](#overview)
- [Begin met een privacycontrole](#install)
- [Code delen voor beoordeling](#cases)
- [Limieten en herstel](#limits)

### Voorbeeldproject

- [Moonpost · Git](#moonpost-git)
- [Probeer een herstelbare bewerking](#moonpost)
- [Drie voorstellen vergelijken](#compare)

### Instructies

- [Demo · Maskeren en herstellen](#v-demo)
- [Privacycontrole · Oorzaken van overslaan](#v-audit)
- [Branch en bestanden · Afhankelijkheden](#v-scope)
- [Maskeerbeleid · Aantal verwerken](#v-numbers)
- [Nieuwe aliassen · Tokenschatting](#v-rotation)
- [Voor het delen · Privacyrapport](#v-export)
- [Per agent · Agenten vergelijken](#v-recipients)
- [Kopie voor een andere agent · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Deze sessie beveiligen met Guard](#v-guard)
- [macOS-gast · Guard](#v-guest)
- [Wijzigingen terughalen · Regels voor terughalen](#v-return)
- [Witruimte tonen](#review-changes)
- [Projectplan bekijken · Maak ongedaan](#v-apply)
- [Sessie hervatten · Versleutelde kluis](#v-recovery)
- [Data beheren · Veil-kluis](#v-vault)
- [Statuscontrole · Verslagen](#v-diagnostics)
- [App integriteit · Veil-updates](#v-updates)
- [De sessie beveiligen met Guard](#connected)
- [Doorgaan na een pauze](#recovery)

### Naslagwerk

- [Sneltoetsen en voorkeuren](#shortcuts)
- [Toegankelijkheid](#accessibility)
- [Terminal en MCP](#terminal)
- [CLI-naslaggids](#cli-reference)
- [MCP-hulpmiddelen](#mcp-tools)
- [Offline modus](#offline)
- [Een looptask beheren](#cancel)
- [Versie-informatie](#release)

<a id="overview"></a>

## Overzicht

Met **Veil** voor macOS maskeer je interne namen en deel je alleen de code die een AI-agent nodig heeft.

Kies Swift- of TypeScript-bestanden uit een enkele Git-commit. Veil maakt een aparte kop op uw Mac aan en vervangt naam van bestanden, functies en variabelen door alias. Wanneer de agent zijn wijzigingen terugstuurt, herstelt Veil de oorspronkelijke namen voor review. U bepaalt zelf wat in de repository komt.

Veil werkt op zijn eigen. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/nl/) voegt sessiecontrole, schermen en herstel toe.

[GateCheck](https://github.com/Suteki/gatecheck) controleert de beveiligingsinstellingen van macOS, DNS en Git-repositories zonder iets te wijzigen.

![Een bestand selecteren, het maskeren, de vermenigvuldiger controleren en een handover voorbereiden](../media/veil-flow-nl.gif)

*Moonpost is een fictieve leveringsdienst. Deze zijn echte Veil-schermen. Het voorbeeld gebruikt lokale bestandswijzigingen en een gesimuleerde Guard-ontvanger. U kunt het herhalen zonder code te sturen naar een model.*

**Geen enkele automatische controle garandeert 100% privacy.** Controleer elk bestand en de opdracht zelf voordat je ze deelt. Een lokale agent met toegang tot de oorspronkelijke map kan die nog steeds lezen.

<a id="install"></a>

## Begin met een privacycontrole

[Download voor Mac · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Als de oudere Veil-versie niet kan bijwerken, installeer dan eenmalig de huidige versie handmatig. Bewaar de woordenboeken, sluit Veil en vervang de app in Apps. Open de app en controleer de versie.

Opnieuw openen brengt je naar het actieve venster van dezelfde macOS-account. CLI en MCP kunnen tegelijk draaien.

Open het gesigneerde en ge-notariseerde DMG op een Mac met Apple silicon en macOS 14 of nieuwer. Sleep **Veil** naar de Applications map en open het. De [home screen](../media/veil-home-nl.png) biedt een aparte **Privacy Check** voordat je een kopie maakt. Om de taal te veranderen, open je het wereldkaartmenu in de balk.

![Veil](../media/veil-home-nl.png)

- Kies een map om huidige bestanden, verborgen items en lokale wijzigingen te inclusief te maken. Kies een lokale Git-branch om de gecommitted bestanden te inspecteren. De optie branch neemt ongecommitted wijzigingen niet op.
- Voeg privé-terms toe, zoals de productnaam. Open een finding om het lokaal te bekijken. Controleer geïgnoreerde bestanden en beperkingen, zelfs als de scan niets heeft opgevonden.
- Exporteer geselecteerde secties of de samenvatting als PDF- of TXT-bericht. Lees het rapport voordat u het deelt. Een afgeronde controle garandeert niet dat het project veilig is.

![Privacycontrole](../media/veil-scan-nl.png) ![Privacycontrole · Oorzaken van overslaan](../media/veil-audit-nl.png)

<a id="cases"></a>

## Code delen voor beoordeling

**Staat de klantnaam in mijn laatste wijzigingen?** Voer de [privacycontrole](../media/veil-audit-nl.png) op de map uit met de klantnaam als zoekterm. Herhaal dit voor de branch. Een treffer in alleen de map kan wijzen op een lokale wijziging. Controleer beide lijsten met overgeslagen bestanden.

![Privacycontrole · Oorzaken van overslaan](../media/veil-audit-nl.png)

**De kortingsformule is vertrouwelijk.** Lees de [gemaskeerde kopie](../media/veil-compare-nl.png). Als `0.17` het afgesproken tarief verraadt, laat de formule dan weg. Geef de agent een aparte test met fictieve tarieven en controleer ook de opdrachttekst.

![Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

**Ik wil twee onafhankelijke voorstellen.** Maak vanuit dezelfde commit aparte kopieën voor [Codex en Claude Code](../media/veil-agents-nl.png). Bewaar het woordenboek bij elke kopie. Herstel de namen en voer op beide voorstellen dezelfde tests uit voordat je kiest.

![Per agent · Agenten vergelijken](../media/veil-agents-nl.png)

**Een collega heeft het bestand intussen gecorrigeerd.** [Bekijk de wijzigingen](../media/veil-review-nl.png) en sla het voorstel apart op. Vergelijk het met het huidige bestand en neem alleen de ontbrekende wijziging over. Zo blijft de correctie van je collega behouden.

![Wijzigingen terughalen](../media/veil-review-nl.png)

<a id="limits"></a>

## Limieten en herstel

- Dit workflow richt zich op geselecteerde Swift- en TypeScript-bestanden uit één commit. Git-geschiedenis, ongerelateerde bestanden en media worden buiten de gemaskerde kopie gehouden. De dictionary, de oorspronkelijke vergelijking, lokale paden of ongecontroleerde instructies worden nooit meegezonden met de kopie.
- Naamverandering kan plaatsvinden terwijl de structuur, getallen, afhankelijkheden en gedragingspatronen herkenbaar blijven. Geïmplementeerde code kan niet compileren. Controleer de herstelde code en test deze lokaal.
- Een gevoelige map kan een proces niet isoleren van de rest van de Mac. Gebruik een aparte gast met toegang alleen tot de gecontroleerde kopie wanneer isolatie belangrijk is.
- Een verloren woordenboek kan het onmogelijk maken om de oorspronkelijke namen te herstellen.

![Maskeerbeleid](../media/veil-policy-nl.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Download de zeven voorbeeldbestanden](../examples/moonpost.zip)

Een bezorgteam op de maan wil de brandstofreserve voor de landing verhogen van 5% naar 8%. De ZIP bevat voorbeeldcode in Swift en TypeScript, instellingen en fictieve contactgegevens met gereserveerde domeinen. Er staan geen inloggegevens of Git-geschiedenis in.

Pak de ZIP uit in een nieuwe map buiten bestaande repository’s. Controleer of Git is geïnstalleerd, open de map `Moonpost` in Terminal en voer de volgende opdrachten uit. De voorbeeldnaam en het e-mailadres gelden alleen voor deze commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branch en bestanden](../media/veil-scope-nl.png)

<a id="moonpost"></a>

## Probeer een herstelbare bewerking

De taak bestaat erin de brandstofreservering voor een Moonpost-vlucht van 5% op 8% te verhogen. De agent heeft alleen `Reserve.swift` nodig. Contactgegevens en dispatchadressen kunnen uit de kopie blijven.

[Download de zeven voorbeeldbestanden](../examples/moonpost.zip) en volg [de lokale Git-instelling](#moonpost-git). Gebruik een nieuw mapje buiten bestaande repositories.

1. Scan `flight/reserve` met `Moonpost` als aangepaste term. Vier van de zeven bestanden moeten worden gemarkeerd.

   ![1 · Privacycontrole · Oorzaken van overslaan](../media/veil-audit-nl.png)

2. Open die branch voor maskering. [Selecteer alleen `Reserve.swift`](../media/veil-scope-nl.png), kies **Per Agent → Antigravity** en schakel **Ultra** in. Geen agent wordt gestart met deze keuze.

   ![2 · Branch en bestanden](../media/veil-scope-nl.png)

3. [Vergeet beide versies](../media/veil-compare-nl.png) in Veil. De namen `landingReserve`, `usableFuel` en `safetyMargin` moeten ontbreken in de [verbergen kopie](../media/veil-ultra-nl.png). De vermenigvuldiger moet nog steeds zichtbaar zijn.

   ![3 · Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

4. Exporteer naar een nieuwe map buiten de repository. In de geëxporteerde Swift-bestand pas alleen `0.05` wijziging naar `0.08` met een teksteditor.

   ![4 · Ultra · Nieuwe aliassen · Tokenschatting](../media/veil-ultra-nl.png)

5. Kies **Bewerkingen controleren**. Lees de diff met de oorspronkelijke namen, selecteer `Reserve.swift` en kies **Afwijzen en opslaan…**. Vergelijk de opgeslagen voorstel met de oorspronkelijke versie. De repository moet nog steeds `0.05` tonen.

   ![5 · Wijzigingen terughalen](../media/veil-review-nl.png)

<a id="compare"></a>

## Drie voorstellen vergelijken

Gebruik **Per sessie** voor een nieuw set alias per keer. Kies **Per agent** om elke ontvanger een aparte kopie en woordenboek te geven. Zorg dat elke voorstel een eigen woordenboek heeft. Sla versleutelde kopieën van de woordenboeken op voordat u de sessie sluit of het werk overdraagt.

![Per agent · Agenten vergelijken](../media/veil-agents-nl.png)

De voorbeeldinstelling toewijst 7% aan Codex, 9% aan Claude Code en 8% aan Antigravity. Deze zijn testinvoer. Vergelijk de voorstellen tegenover hetzelfde startcommit. Kies de 8% verandering en voer de tests van het project uit voordat je het committ.

![Wijzigingen terughalen](../media/veil-review-nl.png)

### Gebruikt Ultra minder tokens?

Open [de tokencomparisie](../media/veil-tokens-nl.png). Vergelijk Ultra met standaard masking **en** de originele versie. Korte aliasnamen kunnen de kosten van masking verminderen, maar een klein bestand kan nog steeds meer tokens bevatten dan de originele versie. De tellingen variëren per tokenizer en aliasnamen. Ze meten geen providerkosten of antwoordkwaliteit.

![Nieuwe aliassen · Tokenschatting](../media/veil-tokens-nl.png)

<a id="v-demo"></a>

## Demo · Maskeren en herstellen

Doorloop het hele proces zonder model met de ingebouwde demo. Het downloadbare Moonpost-project bevat een andere opdracht.

1. **Demo → Voorvertoning kopie** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-nl.png) ![1 · Branch en bestanden](../media/veil-scope-nl.png)

2. **Bekijken en aanmaken… → Vergelijken → Kopie maken** · Bevestig de voorvertoning, maak de map aan en vervang in het geëxporteerde Swift-bestand alleen `+` door `-`.

   ![2 · Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

3. **Wijzigingen controleren → Aanmaken apart…** Kies een schrijfbare map buiten de bron en het agentkopie.

   ![3 · Wijzigingen terughalen](../media/veil-review-nl.png)

4. **Resultaat openen** · Vergelijk de twee bestanden. In het opgeslagen voorstel hoort alleen de operator te veranderen. In de voorbeeldrepository staat nog `+`.

   ![4 · Resultaat openen](../media/veil-saved-nl.png)

<a id="v-audit"></a>

## Privacycontrole · Oorzaken van overslaan

Controleer twee keer met dezelfde termen. Een treffer die alleen in de map voorkomt, kan uit een genegeerd bestand of een nog niet vastgelegde wijziging komen.

1. **Hulpmiddelen → Privacycontrole → Map** · Bevat verborgen bestanden, lokale wijzigingen en bestanden die worden genegeerd door Git. Springt .git metadata over.

   ![1 · Veil](../media/veil-home-nl.png)

2. **Git-branch** · Controleert de top van één lokale branch zonder branches te wijzigen. Onderdrukt historie en lokale wijzigingen.

3. **Extra namen om te vinden** · Merken, klanten of interne namen, gescheiden door komma's. `Moonpost, Skylark`. Gebruik tot 128 namen, inclusief beleidswoorden, met tot 256 bytes per naam.

   ![2–3 · Privacycontrole](../media/veil-scan-nl.png)

4. **Controleer → Bekijk eerst** · Bekijk eventuele geheime gegevens en matches voor aangepaste termen eerst.

5. **Overgeslagen** · Onderzoek overgeslagen items apart. Controleert bestandsnamen en UTF-8 tekst tot 1 MiB per bestand op sleutels, wachtwoorden, adressen, lokale paden, metadata en verborgen tekens. Tot 100.000 items en 256 MiB inhoud.

   ![4–5 · Privacycontrole · Oorzaken van overslaan](../media/veil-audit-nl.png)

**Rapport · PDF / TXT** · De lijstfilters beperken het rapport niet. Verslagen gebruiken codes en regelnummers zonder paden of bestandsinhoud. Veil houdt resultaten alleen in geheugen op.

![Rapport · PDF / TXT](../media/veil-audit-report-nl.png)

**Resultaat wissen** · Deze optie verwijdert de resultaten en instellingen. Bestanden en opgeslagen rapporten blijven op schijf.

Deze controle biedt geen 100% garantie. Controleer de bestanden handmatig voor je ze deelt.

<a id="v-scope"></a>

## Branch en bestanden · Afhankelijkheden

Een Git map neerzetten of ⌘O drukken. Selecteer een branch en bestanden uit een enkele commit. De kopiëring exclusief lokale wijzigingen.

1. **Zoekpaden** · `Reserve.swift`. Controleer de commit-ID. Zoeken naar een bestand wist eerdere selecties niet.

2. **Alleen selectie** · Kies tot 40 bestanden met totaal 1 MiB. Voor complexe code verklein de selectie.

   ![1–2 · Zoekpaden](../media/veil-scope-nl.png)

3. **Hulpmiddelen → Afhankelijkheden → Startbestand → Afhankelijkheden vinden** · Vink eerst de mogelijke bestanden aan. Kies het startbestand en controleer de voorgestelde selectie. Los ontbrekende imports zelf op.

4. **Selectie vervangen en bekijken** · Veil leest alleen geselecteerde bestanden uit de commit. Aanbevolen afhankheden zijn onnauwkeurig. Bekijk ze en voer tests uit.

   ![3–4 · Branch en bestanden · Afhankelijkheden](../media/veil-context-nl.png)

**Geen bestanden passen aan deze filters** · **Alle bestanden tonen** · Kun je een bestand niet selecteren, controleer dan de extensie en de grootte. Lege bestanden en bestanden groter dan 256 KiB vallen af. Kies andere bestanden om ruimte vrij te maken. Zowel het aantal bestanden als de totale grootte zijn beperkt.

**Branchen herladen en selectie wissen** · De branch is gewijzigd. Vernieu de lijst en selecteer de branch opnieuw.

<a id="v-numbers"></a>

## Maskeerbeleid · Aantal verwerken

Stel het beleid in vóór de voorvertoning. Bepaal bij een vertrouwelijk tarief zoals `0.17` of de agent het echte getal nodig heeft.

1. **Hulpmiddelen → Maskeerbeleid** · Standaard behoudt eenvoudige getallen. Strikt behoudt korte getallen. Maximum vervangt alle getallen. Controleer de berekeningen opnieuw na herstel.

   ![1 · Hulpmiddelen → Maskeerbeleid](../media/veil-policy-nl.png)

2. **Aangepast → Aantal verwerken** · Verlaag het maximumaantal bestanden voor een kleine taak. Houd de compilercontrole ingeschakeld als die beschikbaar is.

   ![2 · Aangepast → Aantal verwerken](../media/veil-numbers-nl.png)

3. **Beperkte termen, één per regel** · `Moonpost` ↵ `Skylark`.

4. **Policy toepassen** · De beheerder kan striktere limieten instellen. Deze instellingen blijven gelden tot het venster wordt gesloten.

   ![3–4 · Beperkte termen, één per regel](../media/veil-terms-nl.png)

**Voorvertoning kopie → Privacyrapport → Vergelijken** · De codestructuur en afhankelijkheden kunnen het project identificeren. Deze rapportage bevat alleen bestanden. Bekijk de prompt apart.

![Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

<a id="v-rotation"></a>

## Nieuwe aliassen · Tokenschatting

Probeer voor het aanmaken van de map een tweede reeks namen en vergelijk de resultaten.

1. **Hulpmiddelen → Maskeerbeleid → Geavanceerde privacy → Per sessie** · Elke sessie krijgt een nieuw woordenboek. Overdragen naar Veil of Guard houdt het behouden.

   ![1 · Hulpmiddelen → Maskeerbeleid → Geavanceerde privacy → Per sessie](../media/veil-policy-nl.png)

2. **Ultra · korte aliassen** · De meest voorkomende namen krijgen de kortste alias. Je bestandskeuze, indentering en privacyregels blijven hetzelfde. Korte namen worden vaak herhaling in onafhankelijke sessies. Veil controleert op overeenkomsten tussen de agenten in de openstaande sessie.

   ![2 · Ultra · korte aliassen](../media/veil-scope-nl.png)

3. **Voorvertoning kopie → Nieuwe aliassen → Kopieën vergelijken** · Een gelijk codestructuur kan het project ondanks naamveranderingen onthullen.

   ![3 · Voorvertoning kopie → Nieuwe aliassen → Kopieën vergelijken](../media/veil-ultra-nl.png)

4. **Privacyrapport → Samenvatting** · Vergelijk het aantal tokens van het origineel, de standaardkopie en de huidige kopie. Ook een kortere kopie kan het origineel overtreffen. Alleen bestandsinhoud. Prompten, antwoorden, cache en herhalingen van lezen zijn uitgesloten. Modellen kunnen token-aantallen verschillend berekenen.

   ![4 · Nieuwe aliassen · Tokenschatting](../media/veil-tokens-nl.png)

<a id="v-export"></a>

## Voor het delen · Privacyrapport

Controleer elk bestand lokaal. Een import kan het merk verraden, zelfs als alle functies een andere naam hebben.

1. **Rondreis gecontroleerd** · Dit bevestigt dat Veil het origineel vóór het bewerken kan herstellen. Wat een lezer zou kunnen afleiden, wordt niet beoordeeld.

   ![1 · Ultra · Nieuwe aliassen · Tokenschatting](../media/veil-ultra-nl.png)

2. **Bekijken en aanmaken… → Vergelijken → Origineel tonen** · Codestructuur en afhankelijkheden kunnen het project identificeren. Controleer de kopie en de prompt apart. Deze rapportage bevat de bestanden die zijn voorbereid voor export.

   ![2 · Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

3. **Kopie maken** · Bekijk elk bestand, vink de bevestiging aan en kies een lege map buiten de repository. Een lokale agent kan het origineel mogelijk nog lezen. Open voor isolatie alleen de kopie in een virtuele machine met macOS.

   ![3 · Kopie maken](../media/veil-confirmation-nl.png)

4. **Hulpmiddelen → Woordenboek bewaren** · Je hebt een woordenboek of herstelcode nodig om de oorspronkelijke namen te herstellen. Bewaar de codes buiten de werkmappen.

   ![4 · Sessie hervatten · Versleutelde kluis](../media/veil-library-nl.png)

**Kopie openen** · Deel alleen de gegenereerde map. Behoud bestandsnamen en aliasnamen. Controleer bewerkingen en sla de woordenboek voor sluiten op.

Deze controle biedt geen 100% garantie. Controleer de bestanden handmatig voor je ze deelt.

<a id="v-recipients"></a>

## Per agent · Agenten vergelijken

Geef twee beoordelaars dezelfde beginversie met aparte woordenboeken. Kies elke ontvanger en maak voor ieder een eigen map.

1. **Hulpmiddelen → Maskeerbeleid → Geavanceerde privacy → Per agent** · Elke agent heeft eigen aliasen en map. Schakel terug om de bewerkingen van die agent op te halen.

   ![1 · Hulpmiddelen → Maskeerbeleid → Geavanceerde privacy → Per agent](../media/veil-policy-nl.png)

2. **Codex → Claude Code → Codex** · De nieuwe kopie gebruikt dezelfde commit met eigen namen en herstelcode. Bewerkingen van de eerste agent blijven in je huidige sessie.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-nl.png)

3. **Wijzigingen controleren** · Herhaal de controle voor elke ontvanger nadat de wijzigingen in de bijbehorende kopie zijn opgeslagen.

   ![3 · Wijzigingen controleren](../media/veil-review-nl.png)

4. **Hulpmiddelen → Agenten vergelijken** · Laatste controle van elke kopie. Controleer opnieuw na bewerkingen.

   ![4 · Per agent · Agenten vergelijken](../media/veil-agents-nl.png)

**Sessie beëindigen** · Alle woordenboeken van agenten worden gesloten. Bewaar de herstelcode of het woordenboek van elke kopie. De mappen blijven op de schijf staan.

<a id="v-zip"></a>

## Kopie voor een andere agent · ZIP

Begin voor een externe beoordeling met een bestaande werkmap. Stop de herstelcode nooit in het archief dat je verstuurt.

1. **Hulpmiddelen → Kopie voor een andere agent… → Agent** · Een andere agent krijgt een aparte kopie.

   ![1 · Hulpmiddelen → Kopie voor een andere agent… → Agent](../media/veil-zip-nl.png)

2. **Formateren → ZIP zonder bronmeta gegevens** · De ZIP bevat alleen de weergegeven bestanden. Oorspronkelijke tijdstempels en verborgen Finder-gegevens zijn uitgezonderd. De archief is onversleuteld.

3. **Ik heb de nieuwe kopie gecontroleerd → Kopie maken** · Een externe uitvoering heeft geen erfgoed van de Guard-beveiliging. Voer de sessie opnieuw uit in Veil om deze te activeren.

   ![2–3 · Formateren → ZIP zonder bronmeta gegevens](../media/veil-format-nl.png)

4. **Persoonlijke herstelcode** · Sla deze code apart op. Deel alleen de kopie met de agent. Om wijzigingen te bekijken, selecteer dezelfde branch, bestanden en beleid, kies dan Herstellen. Trek de ZIP eerst uit.

   ![4 · Persoonlijke herstelcode](../media/veil-receipt-nl.png)

**Doorgaan… → Kopie kiezen → Wijzigingen controleren** · Controleer de retourcode, branch, commit, beleid en geselecteerde bestanden.

<a id="v-codex"></a>

## Prompt · Codex CLI

Installeer Codex CLI en gebruik een Codex-kopie voor een rechtstreeks verzoek. Controleer het beleid voordat je de kopie maakt.

1. **Hulpmiddelen → Maskeerbeleid → Goedkeuring van Codex-aanvragen en gastnetwerken toestaan → Policy toepassen** · Codex CLI draait op deze Mac en stuurt de taak en de context van de werkruimte naar de aanbieder. Voor het starten wordt gecontroleerd of commando’s het origineel kunnen benaderen. Dit is geen virtuele machine.

   ![1 · Hulpmiddelen → Maskeerbeleid → Goedkeuring van Codex-aanvragen en gastnetwerken toestaan → Policy toepassen](../media/veil-terms-nl.png)

2. **Prompt → Taak of compiler bericht → Exacte aanvraag voorbeeld tonen** · Vervang klantnamen door rollen. Haal paden uit compilerberichten en controleer de uitgaande tekst regel voor regel.

   ![2 · Prompt → Taak of compiler bericht → Exacte aanvraag voorbeeld tonen](../media/veil-draft-nl.png)

3. **Ik heb het verzoek en de kopie gecontroleerd → Sturen naar Codex** · Geef alleen toestemming als zowel de kopie als het bericht deze Mac mogen verlaten.

   ![3 · Ik heb het verzoek en de kopie gecontroleerd → Sturen naar Codex](../media/veil-consent-nl.png)

**Herformuleer op Mac · Voorgestelde namen** · Lokale suggesties vereisen het Apple-apparaatmodel. Handmatige plakken en directe chats zijn buiten Veil.

**Netwerkrequests zijn uitgeschakeld door deze sessiebeleid.** Bewaar het woordenboek en bekijk het beleid voordat je een nieuwe sessie voorbereidt. Omzeil geen beheerdersbeperkingen.

**Aanvraag beëindigen** · Aanvraag gestopt. Controleer eventueel aanpassingen die al zijn gemaakt.

<a id="v-guard"></a>

## Deze sessie beveiligen met Guard

Open Guard op dezelfde Mac en maak de map aan in Veil. Een verbinding alleen bewijst niet dat er een momentopname van het project is.

1. **Controleer verbinding → Deze sessie beveiligen met Guard** · Pulse ontvangt tellers. Guard neemt een momentopname op voorafgaand aan het schrijven naar het project.

2. **Sessiestatistieken** · Vergelijk de sessie-ID in Pulse. Controleer het pad en de vrije ruimte voordat je toestemming geeft om te schrijven.

   ![1–2 · Controleer verbinding → Deze sessie beveiligen met Guard](../media/veil-guard-nl.png)

3. **Overdragen naar Guard** · Alleen de actieve kopie wordt overgedragen. De woordenboeken van andere agenten worden gesloten. Bewaar eerst die woordenboeken of hun herstelcodes.

4. **Sessie overdragen** · Het woordenboek, de werkmappaden en de regels voor terughalen gaan naar de andere app op deze Mac. De kopie blijft staan. Na bevestiging geeft dit venster de sessie vrij. Controleer de wijzigingen opnieuw voordat je ze toepast.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-nl.png)

**Sessiebeveiliging door Guard niet bevestigd** · Bescherming onbevestigd. Codex-aanvragen en projectschrijven worden opgeschort.

Geen bevestiging. Controleer beide schermen voordat je schrijft.

<a id="v-guest"></a>

## macOS-gast · Guard

Start het gastsysteem vanuit de Veil-weergave van Guard. Gebruik een ondersteunde ontvanger en een geëxporteerde map.

1. **Guard · Veil → Hulpmiddelen → macOS-gast** · Kies een voorbereide, nette APFS-macOS-afbeelding zonder persoonlijke gegevens. Veil maakt een kloon. Geen systeemfilter is geactiveerd. NAT kan lokale adressen bereiken.

2. **Agent → Toegang tot gastnetwerken via NAT toestaan** · Laat het netwerk uit voor een lokale taak. Koppel de oorspronkelijke repository nooit aan het gastsysteem.

3. **Basis en kopie starten selecteren** · Kopieer in de gast de bestanden uit `Input` naar `Export/Project`. Open Terminal in `Export/Project` en start de agent. Zet het gastsysteem uit na het bewerken.

   ![1–3 · macOS-gast · Guard](../media/veil-guest-nl.png)

4. **Importresultaat** · Bekijk de teruggestuurde bestanden en weiger onverwachte toevoegingen.

   ![4 · Importresultaat](../media/veil-review-nl.png)

<a id="v-return"></a>

## Wijzigingen terughalen · Regels voor terughalen

Als een nieuwe identifier of een hernoemd bestand de controle blokkeert, bewaar dan de bewerkte map. Controleer eerst de ontvanger en de herstelcode.

1. **Wijzigingen controleren** · Houd de oorspronkelijke bestandsset behouden. Controleer namen, grootte, koppelingen en extra bestanden.

   ![1 · Wijzigingen controleren](../media/veil-review-nl.png)

2. **Hulpmiddelen → Regels voor terughalen** · Stel zelf paden in voor nieuwe bestanden en hernoemingen, aliasen om te verwijderen en lokale namen voor nieuwe symbolen. Plak nooit regels die door een agent worden geleverd.

3. **Regels opslaan → Wijzigingen controleren** · Koppel bijvoorbeeld de nieuwe identifier `extra` alleen aan `amount` als die naam vrij is. Bekijk de verschillen opnieuw.

   ![2–3 · Hulpmiddelen → Regels voor terughalen](../media/veil-rules-nl.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Onbekende of beschadigde placeholder. Vraag de agent om aliasen en string-delimiters te behouden.

Vague of nieuw naam. Voeg een alias toe of voeg een naam toe in de Return-regels.

**Terughalen gepauzeerd** · Houd je kopie en privéherstelcode vast. Controleer de reden hierboven.

<a id="review-changes"></a>

## Witruimte tonen

**Wijzigingen controleren → Alleen wijzigingen** · Gebruik na de controle de pijlen onder de lijst om tussen bestanden te wisselen en de pijlen boven de code om naar wijzigingen te springen.

![Wijzigingen terughalen](../media/veil-review-nl.png)

**Witruimte tonen** · Controleer inspringingen en regeleinden. Markeringen verschijnen automatisch als alleen witruimte of verborgen tekens veranderden.

![Witruimte tonen](../media/veil-whitespace-nl.png)

**Projectplan bekijken…** · Behoud bijvoorbeeld de nieuwe vermenigvuldigingsfactor en sla een andere wijziging in een apart blok over. Bewaar volledige herstelde bestanden apart. Controleer bij losse blokken, verwijderingen of naamswijzigingen het plan voordat je bevestigt. Bij hernoemen worden beide paden geselecteerd.

![Projectplan bekijken](../media/veil-plan-nl.png)

<a id="v-apply"></a>

## Projectplan bekijken · Maak ongedaan

Selecteer de gewenste fragmenten en bekijk het plan om een deel van een correctie te proberen. Kies voor een apart voorstel hele bestanden.

1. **Wijzigingen controleren → Aanmaken apart…** Opslaan in een aparte map vereist gehele bestanden zonder deleties.

   ![1 · Wijzigingen controleren → Aanmaken apart…](../media/veil-review-nl.png)

2. **Projectplan bekijken…** Controleer de repository, branch en commit. Bekijk alle toevoegingen, vervangingen en verwijderingen. Stop als iemand dezelfde regels heeft bewerkt. Staged Git-veranderingen moeten worden opgelost voordat ze worden opgeslagen.

3. **Ik stem toe voor de opgegeven wijzigingen → Naar project schrijven** · Veil bewaart een versleutelde reservekopie vóór het schrijven. Voor ongedaan maken is toegang tot de sleutelhanger nodig. Er wordt geen commit gemaakt. Controleer de Git wijzigingen en draai je tests uit.

   ![2–3 · Projectplan bekijken](../media/veil-plan-nl.png)

4. **Hulpmiddelen → Versleutelde kluis → Reservekopieën → Ongedaan maken beoordelen** · Back-ups. Open de bijbehorende repository om te ondernemen.

   ![4 · Hulpmiddelen → Versleutelde kluis → Reservekopieën → Ongedaan maken beoordelen](../media/veil-undo-nl.png)

**Schrijf door Guard** · Verstuur deze sessie naar Guard om te schrijven naar het project.

**Samenvoegen niet-overlappende bewerkingen voordat gecontroleerd** · Inhoud is gewijzigd. Vernieu de voorbeeldweergave of bekijk een drie-richtingseenheid.

<a id="v-recovery"></a>

## Sessie hervatten · Versleutelde kluis

Gebruik een opgeslagen sessie of je privécode. Een nieuwe kopie van dezelfde branch krijgt andere aliassen.

1. **Hulpmiddelen → Versleutelde kluis → Instellingen → Woordenboeken automatisch opslaan** · Geldt voor nieuwe workspace-map. Veil versleutelt dictionaries op dit Mac en biedt herstel na een onderbreking. Voor ZIP-exports, sla de retourcode apart op.

   ![1 · Hulpmiddelen → Versleutelde kluis → Instellingen → Woordenboeken automatisch opslaan](../media/veil-retention-nl.png)

2. **Sessies → Open** · Open de kluis en kies een opgeslagen kopie. Geen agent start automatisch.

3. **Nieuwe paden kiezen…** Als paden gewijzigd zijn, kies voor de repository en kopieer de map opnieuw in de vault.

   ![2–3 · Sessies → Open](../media/veil-library-nl.png)

4. **Doorgaan… → Kopie kiezen** · Kies dezelfde bestanden en commit. Voer het privécode in en kies de map met wijzigingen.

   ![4 · Doorgaan… → Kopie kiezen](../media/veil-scope-nl.png)

**Sessie geweigerd. Controleer de branch, kopie en beleid.** Controleer de retourcode, branch, commit, beleid en geselecteerde bestanden.

**Regeling verwijderen** · De workspace, retourcodes en back-ups blijven beschikbaar.

<a id="v-vault"></a>

## Data beheren · Veil-kluis

Geopende woordenboeken, back-ups en de lokale journal. Standalone Veil en Guard gebruiken aparte vaults.

1. **Hulpmiddelen → Data beheren… → Exporteer…** De archief bevat onverlopen records. Verplaatst originele projecten, agentmap en bewerkingen apart. Verloopdatum blijft hetzelfde. Toon of kopieer de sleutel, dan sla het op veilig.

   ![1 · Data beheren · Veil-kluis](../media/veil-vault-nl.png)

2. **Ik heb de sleutel opgeslagen → Kies map en exporteer…** Elke archief krijgt een nieuwe sleutel. Je hebt die nodig om het archief te openen. Sla de sleutel apart van de archief op.

   ![2 · Ik heb de sleutel opgeslagen → Kies map en exporteer…](../media/veil-export-nl.png)

3. **Importeer… → Archief kiezen… → Archief sleutel → Archief verifiëren** · Controleer de sleutel en de voorgestelde toevoegingen vóór het importeren. Bewaar de oorspronkelijke kluis tot je de export hebt gecontroleerd.

4. **Importeren** · Open alleen je eigen archieven. Importeren laat projecten onveranderd en springt over identieke records over.

   ![3–4 · Importeer… → Archief kiezen… → Archief sleutel → Archief verifiëren](../media/veil-import-nl.png)

**Alles wissen…** Dit verwijdert alle woordenboeken, back-ups en gebeurtenissen in dit Veil vault. Je kunt deze sessies niet meer hervatten of met deze reservekopieën schrijfacties ongedaan maken. Gedeelde mappen en afzonderlijke ZIP-bestanden blijven staan. Voer het getoonde woord alleen in als je de hele kluis wilt wissen.

![Alles wissen…](../media/veil-clear-nl.png)

**Verkeerde sleutel, beschadigde bestand of onverwachte archiefindeling.** Controleer toegang tot de sleutel en archief. Maak een backup voor herstel.

<a id="v-diagnostics"></a>

## Statuscontrole · Verslagen

Controleer voor lange taken de systeemstatus. Ontbreken schattingen, controleer dan de tokenteller voordat je het maskeringsbeleid wijzigt.

1. **Statuscontrole** · Deze vaultcontrole leest maximaal één record. Exporteer de archief om alle records te controleren.

   ![1 · Statuscontrole](../media/veil-components-nl.png)

2. **Diagnostiek als JSON…** Alleen resultaten en tellingen controleren. Geen paden, bestandsinhoud of sleutels.

   ![2 · Diagnostiek als JSON…](../media/veil-details-nl.png)

3. **Rapport → Inhoud rapporteren** · Open het rapport na het voorbereiden van de kopie. Selecteer alleen de cijfers die je wilt delen. Kies TXT voor een korte notitie.

4. **Formateren · PDF / TXT** · Pad, code en sleutels zijn uitgezonderd. De geëxporteerde bestand is niet versleuteld.

   ![3–4 · Statuscontrole · Verslagen](../media/veil-report-nl.png)

**Veil → Feedback sturen…** Beschrijf het probleem zonder commando's, code of markup. Uw feedback gaat naar de ontwikkelaar. Geen bestanden of logbestanden zijn bijgevoegd.

![Veil → Feedback sturen…](../media/veil-feedback-nl.png)

<a id="v-updates"></a>

## App integriteit · Veil-updates

Als de oudere Veil-versie niet kan bijwerken, installeer dan eenmalig de huidige versie handmatig. Bewaar de woordenboeken, sluit Veil en vervang de app in Apps. Open de app en controleer de versie.

Bewaar je woordenboeken en sluit het project vóór de update. Gebruik de controles voor je geïnstalleerde versie.

1. **Veil → Beveiliging & Privaciteit → Lokaal verifiëren** · Versies worden alleen beschikbaar gemaakt wanneer gepubliceerd voor deze versie. Een geldige signature certificeert niet de privacy.

2. **Vergelijken met GitHub** · GitHub ontvangt een aanvraag naar de versie-tag. Controles worden op dit Mac vergeleken.

   ![1–2 · App integriteit](../media/veil-privacy-nl.png)

3. **Controleer op updates…** Veil herstart alleen wanneer geen project is geopend. Updatecontroles sturen geen bestanden of dictionaries naar GitHub.

   ![3 · Veil → Controleer op updates…](../media/veil-updates-nl.png)

Controleer de checksums. Stopt met delen van projecten en installeer de gesigneerde build opnieuw.

**Offlinemodus** · Netwerkcontroles en feedbackverzending worden gedaan. U kunt de signature nog steeds lokaal controleren. Alleen dit appje is offline. Agents, browsers, systeemdiensten en andere apps kunnen nog altijd verbinden.

<a id="connected"></a>

## De sessie beveiligen met Guard

1. Open compatibele versies van beide apps onder dezelfde macOS gebruiker. Voer de gedeceleerde kop buiten de bronrepository voor.

   ![1 · Ultra · Nieuwe aliassen · Tokenschatting](../media/veil-ultra-nl.png)

2. Kies **Deze sessie beschermen met Guard**. Wacht op bevestiging en match de sessie-ID in Agent Pulse. Controleer de daadwerkelijke snapshot-status voordat je op recovery kunt vertrouwen.

   ![2 · Deze sessie beveiligen met Guard](../media/veil-guard-nl.png)

3. Voor een [handoff](../media/veil-guard-nl.png), sla andere actieve woordenboeken eerst op. Kies **Overdragen naar Guard**. De ontvangende app gebruikt de kopie en de aliasen. Controleer je keuze opnieuw. Toestemming om te schrijven wordt niet overgedragen.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-nl.png)

4. Controleer de voorgestelde wijzigingen in Guard. Controleer de paden en maak een backup vooraf bij goedkeuring van een schrijfactie, of sla apart op. Als ruimte beperkt is of de oorspronkelijke bestand is gewijzigd, stop en heroverweeg.

   ![4 · Projectplan bekijken](../media/veil-plan-nl.png)

<a id="recovery"></a>

## Doorgaan na een pauze

Gebruik **Health Check** om Git, lokale beleidsregels, de tokenizer en herstel te controleren voordat een langere taak wordt uitgevoerd. In **Tools → Masking policy → Advanced privacy** kies je hoe namen worden toegewezen. Een nieuwe voorbereiding genereert frisse aliasnamen. Open een bestaande sessie opnieuw om de dictionary te behouden.

![Statuscontrole](../media/veil-components-nl.png) ![Sessie hervatten · Versleutelde kluis](../media/veil-library-nl.png)

In **Tools → Manage data…**, exporteer de vault en houd de sleutel apart. Controleer de archief vooraf bij het wissen van gegevens. Als een sessie is onderbroken, open de ontvangst van de sessie opnieuw en controleer de commit en workspace voordat je bewerkingen importeert.

![Data beheren · Veil-kluis](../media/veil-vault-nl.png)

<a id="shortcuts"></a>

## Sneltoetsen en voorkeuren

Deze sneltoetsen werken in de app. Sluit eerst de dialoogvensters. De zoekfunctie doorzoekt de huidige lijst.

- `⌘O` · Repository kiezen
- `⌘K` · Commando vinden
- `⌘F` · Zoek

![Veil](../media/veil-home-nl.png)

### Thema

Systeem · Licht · Donker · MIL

![Toegankelijkheid](../media/veil-accessibility-nl.png)

### Veil → Controleer op updates…

Rond taken af en bewaar je werk voor de update. Open de app opnieuw vanuit Apps en controleer de versie.

![Veil → Controleer op updates…](../media/veil-updates-nl.png)

### Veil → Feedback sturen…

Vermeld de versie, de stappen en het verwachte resultaat. Verwijder privépaden, sleutels en projecttekst voordat je het bericht verstuurt.

![Veil → Feedback sturen…](../media/veil-feedback-nl.png)

<a id="accessibility"></a>

## Toegankelijkheid

**Thema → Toegankelijkheid** · Kies een kleurwaarnemingsprofiel of monochrome weergave. Schakel vormen in en verhoog het contrast. Elke app heeft eigen instellingen.

![Toegankelijkheid](../media/veil-accessibility-nl.png)

**Kleurenpalet**

- Protanopie · rood

- Deuteranopie · groen

- Tritanopie · blauw

- Monochroom

- Vormen en patronen gebruiken

- Verhoog contrast

<a id="terminal"></a>

## Terminal en MCP

Van de geëxtraheerde Moonpost map, na het maken van de demo-branch, voer deze lokale controles uit.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

De CLI-voorbeeld gebruikt de ingebouwde regels en flags drie bestanden. De vierde match in het scherm komt voort uit het toevoegen van de naam `Moonpost`.

Gebruik `"$veil" --help` voor het kiezen van de scope, geëncrypteerde pakketten, het bekijken van voorstellen, rapporteren en herstel. De CLI houdt aparte sessiegegevens op van de app. Een basisconfiguratie van MCP biedt geen toegang tot willekeurige mappen.

Open **Instellingen → Statuscontrole → MCP instellen** in Guard en configureer Guard en Veil afzonderlijk voor dezelfde client. Herstart de client en controleer `guard_status` en `veil_status`. Schakel voor de beveiligde overdracht **Beveiligde taken met goedkeuring** op beide servers in, herstart de client en controleer `guard_preflight` en `veil_connected`.

![Veil · MCP](../media/veil-mcp-nl.png)

Voor Antigravity, Claude Code, Gemini CLI of Kiro, `veil run` maakt een éénmalige overdracht. Controleer de code, ontvanger, geïmplementeerde taak en bestanden voordat je goedgekeurd. Een onbeantwoorde prompt verloopt na 120 seconden. Annuleer een onverwachte aanvraag.

![Prompt → Taak of compiler bericht → Exacte aanvraag voorbeeld tonen](../media/veil-draft-nl.png)

<a id="cli-reference"></a>

## CLI-naslaggids

Voer de voorbeelden uit in Terminal. Vervang de aanduidingen in hoofdletters door je eigen waarden. Zet paden met spaties tussen aanhalingstekens.

Werk vanuit de Moonpost-repository. Gebruik een lokale branch en relatieve paden. Houd ontvangstbewijzen, ID’s en verschillen privé.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Opdracht | Resultaat |
| --- | --- |
| `--version` · `--help` | Controleer de geïnstalleerde versie en geldige argumenten. |
| `scan` | Scan maximaal 12.000 UTF-8-bytes uit de standaardinvoer. |
| `audit FOLDER [LOCAL_BRANCH]` | Controleer de map of een branchcommit. Bekijk ook na een geslaagde controle de overgeslagen onderdelen. |
| `branches REPO` · `files REPO BRANCH` | Toon branches met commits of de selecteerbare bestanden. |
| `scope REPO BRANCH ROOT FILE...` | Schat afhankelijkheden binnen de selectie. |
| `preview REPO BRANCH FILE...` | Controleer de gemaskeerde inhoud en vergelijk de tokens. |
| `privacy REPO BRANCH FILE...` | Bekijk het risico-overzicht. Controleer de bestanden handmatig. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Bewaar een overzicht in een nieuw bestand. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Maak een werkmap of een onversleuteld ZIP-bestand. Bewaar het ontvangstbewijs apart. |
| `connected` · `run REPO BRANCH [FILE...]` | Controleer Guard en dien de taak via de standaardinvoer in. Na goedkeuring start Codex direct. Andere ondersteunde clients gebruiken een eenmalige code. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Lokale controles vereisen toestemming en kunnen projectcode uitvoeren. |
| `undo REPO BACKUP_ID` | Bekijk eerst welke wijzigingen worden teruggedraaid. Bevestigen schrijft de wijzigingen weg. |
| `sample PARENT WIDTH HEIGHT` | Genereer testbestanden. |
| `--consent diagnostics` | Toon met toestemming samengevoegde diagnosegegevens. |
| `mcp-config` | Toon de clientconfiguratie. Herstart de client na een wijziging. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Lokale server via standaardinvoer en standaarduitvoer. Control-D sluit een handmatige test af. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Een geslaagde controle levert een rapport op. Bekijk `flagged`, `skipped`, `truncated`, `detailsOmitted`. Vergelijk de map met de branch om lokale wijzigingen te vinden.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Plaats opties vóór de opdracht. Gebruik na de export dezelfde commit, bestanden, instellingen en hetzelfde privéontvangstbewijs. Bekijk een gewijzigd plan opnieuw. Automatiseer de goedkeuring nooit.

| Opdracht | Resultaat |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Bekijk wijzigingen of bewaar herstelde bestanden apart. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Lees het plan. Keur uitsluitend de gecontroleerde hash goed. Toepassen wijzigt het origineel. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Lees de taak uit de standaardinvoer. Controleer de voorvertoning voor verzending naar Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Herstel namen in een antwoord uit de standaardinvoer. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Bewaar sessies, toon een lijst, hervat een sessie of draag deze over voor beoordeling. Intrekken maakt herstel onmogelijk. |

![Branch en bestanden](../media/veil-scope-nl.png)

### Opties

`veil [OPTIONS] COMMAND [ARGS...]`

| Opties | Resultaat |
| --- | --- |
| `policy JSON` · `--policy JSON` | Gebruik voor de hele sessie hetzelfde beleid. |
| `--ultra` · `--agent NAME` | Korte aliassen of een kopie per ontvanger. |
| `--compiler` · `--stub PATH` | Vereis compilercontroles of een vaste vervanging voor een afhankelijkheid. |
| `--decisions JSON` | Lokale beslissingen over bestanden en namen. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Kies paden of wijzigingen met nummers vanaf nul. Voeg alleen wijzigingen samen die elkaar niet overlappen. |
| `--approve DIGEST` | Koppel de goedkeuring aan de getoonde hash. |
| `--codex PATH` | Vertrouwd lokaal uitvoerbaar bestand voor Codex. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Maskeerbeleid](../media/veil-policy-nl.png)

### Voorbeeld · --policy

Bewaar het JSON-bestand buiten het project en geef het pad op. Het apparaatbeleid kan strengere eisen stellen.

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

## MCP-hulpmiddelen

Clients kunnen resultaten doorsturen. Zet geen geheimen in argumenten.

Toon de clientconfiguratie. Herstart de client na een wijziging.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-nl.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Toegang | Resultaat |
| --- | --- |
| `veil_status` | Toegangsniveau en versie. |
| `veil_scan {"text":"demo@example.invalid"}` | Scan de aangeleverde tekst tot 12.000 UTF-8-bytes. De client kan deze tekst al zien. |

### veil_privacy

De selectie ligt vast bij het starten. Herstart de server om andere bestanden te kiezen.

![Privacycontrole · Oorzaken van overslaan](../media/veil-audit-nl.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Resultaat |
| --- | --- |
| `veil_privacy` | Bekijk het risico-overzicht. Controleer de bestanden handmatig. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Tekst of PDF in base64. |

### --share-masked

Sta het lezen van gemaskeerde inhoud alleen toe na controle en met `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Bekijken en aanmaken… → Vergelijken → Origineel tonen](../media/veil-compare-nl.png)

| MCP | Resultaat |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Toon aliassen en lees op ID. Geef `nextOffset` als `offset` door om verder te lezen. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Deze sessie beveiligen met Guard](../media/veil-guard-nl.png)

| MCP | Resultaat |
| --- | --- |
| `veil_connected` | Controleer de verbinding met Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Accepteer de overdracht binnen drie minuten of begin met een taak zonder geheimen. Bevestig lokaal. |
| `veil_files` · `veil_read {"id":"1"}` | Toon aliassen en lees op ID. Geef `nextOffset` als `offset` door om verder te lezen. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Dien het hele gemaskeerde bestand in het geheugen in. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Tekst of PDF in base64. |
| `veil_review` · `veil_end` | Stuur de wijzigingen ter beoordeling zonder ze toe te passen of verwerp de openstaande wijzigingen. |

Begin met `veil_start` of `veil_accept`. Houd dezelfde server actief tot de beoordeling. Bevestig de toegang opnieuw na 15 minuten inactiviteit. Bij een crash gaan de wijzigingen in het geheugen verloren. Als Guard herstart, controleer je de momentopname en open je een nieuwe sessie.

Deze instellingen gelden alleen voor deze server. Controleer de overige bestands- en shellrechten van de client afzonderlijk.

### Als er een hulpmiddel ontbreekt

Vervang de argumenten in de bestaande vermelding zonder een tweede server toe te voegen. Herstart de client en bekijk de lijst met hulpmiddelen. Controleer na een update het pad naar het uitvoerbare bestand. Verwijder de vermelding en herstart de client om te ontkoppelen.

<a id="offline"></a>

## Offline modus

Open **Veil → Beveiliging & Privésfeer** om te zien wat op je Mac blijft, wanneer de app verbinding maakt en hoe je de geïnstalleerde versie kunt controleren. Schakel **Offline modus** in om controles op updates, downloads, externe integriteitscontroles en feedback te pauzeren. Je kunt de lokale signature nog steeds controleren. Een agent met toegang tot je oorspronkelijke project kan het nog steeds lezen.

![Offline modus](../media/veil-privacy-nl.png)

Schakel het per app apart in. Het isolateert andere agents, browsers of systeemdiensten niet. Schakel het uit om updates te ontvangen.

<a id="cancel"></a>

## Een looptask beheren

- Een repository lezen, scannen naar geheime details en een kopie voorbereiden toont de huidige stap, een spinner en de verlopen tijd. Cancel of druk op Esc om een openstaande review te beëindigen. Een late result kan een afgesloten paneel niet heropenen of een nieuwere selectie niet overschrijven.
- De CLI- en MCP-herzieningsvensters tonen de overgebleven tijd. Veil weigert een verbergt contextverzoek na 120 seconden zonder goedkeuring of als het MCP-client verbrekt.
- Na een agent te stoppen, wacht tot het proces is afgerond voordat je de map hergebruikt. Controleer de connectie van Guard voordat je een andere beveiligde run start.

![Een looptask beheren](../media/veil-progress-nl.png)

<a id="release"></a>

## Versie-informatie

[Versie-informatie · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Witruimte tonen](#review-changes) · Gebruik na de controle de pijlen onder de lijst om tussen bestanden te wisselen en de pijlen boven de code om naar wijzigingen te springen.

![Witruimte tonen](../media/veil-whitespace-nl.png)

[Toegankelijkheid](#accessibility) · Kies een kleurwaarnemingsprofiel of monochrome weergave. Schakel vormen in en verhoog het contrast. Elke app heeft eigen instellingen.

![Toegankelijkheid](../media/veil-accessibility-nl.png)

### Installeer


Gebruik de gesigneerde DMG op Apple silicon met macOS 14 of nieuwer. De app gebruikt de DMG ook voor automatische updates. De ZIP bevat dezelfde app voor handmatige installatie. Om de disk image te controleren, download `SHA256SUMS` in dezelfde map en voer dan deze opdracht uit in die map.

![Veil → Controleer op updates…](../media/veil-updates-nl.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Geen enkele scan garandeert 100% privacy. Controleer zelf de gemaskeerde code en de opdracht voordat je ze deelt.
