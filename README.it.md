# Veil

[![Versione 0.23.1.1](badges/it/release.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Test Swift 139 superati](badges/it/swift.svg)](#sicurezza-e-trasparenza) [![Saltati 5](badges/it/skips.svg)](#sicurezza-e-trasparenza) [![Sicurezza e privacy 8/8](badges/it/checks.svg)](#sicurezza-e-trasparenza) [![macOS Autenticata](badges/it/apple.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Rapporti Firmati](badges/it/reports.svg)](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip)

[Verifiche dello sviluppatore e cronologia delle versioni](#sicurezza-e-trasparenza)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · **Italiano** · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guida utente](https://suteki.github.io/veil-releases/0.23.1.1/it/)** · [Scarica per Mac](https://github.com/Suteki/veil-releases/releases) · [Note di rilascio · 0.23.1.1](NOTES.it.md)

**Veil** per macOS ti aiuta a mascherare i nomi interni e a condividere solo il codice che serve all’agente IA.

Seleziona file Swift o TypeScript da un singolo commit Git. Veil crea una copia separata sul tuo Mac e sostituisce i nomi dei file, delle funzioni e delle variabili con alias. Quando l'agente restituisce le modifiche, Veil ripristina i nomi originali per la revisione. Tu decidi cosa va nel repository.

Veil funziona da solo. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) aggiunge il monitoraggio delle sessioni, snapshot e ripristino.

![Selezionare un file, mascherarlo, verificare il moltiplicatore e preparare la consegna](media/veil-flow-it.gif)

*Moonpost è un servizio di consegna fantasioso. Schermate mostrate sono reali di Veil. L'esempio utilizza modifiche a file locali e un ricevitore simulato di Guard. Puoi ripeterlo senza inviare codice a nessun modello.*

**Nessun controllo automatico garantisce la privacy al 100%.** Controlla personalmente ogni file e la richiesta prima dell’invio. Un agente locale con accesso alla cartella originale può ancora leggerne il contenuto.

## Inizia con un controllo sulla privacy

Su un Mac con chip Apple e macOS 14 o successivo, apri il DMG firmato e autenticato. Trascina **Veil** in Applicazioni e aprilo. Dalla [schermata iniziale](media/veil-home-it.png) puoi eseguire un **controllo della privacy** prima di creare una copia. Per cambiare lingua, apri il menu con il globo nella barra degli strumenti.

- Seleziona una cartella per includere i file attuali, gli elementi nascosti e le modifiche locali. Seleziona un rami Git locale per esaminare i file commessi. L'opzione ramo esclude le modifiche non commessi.
- Aggiungi termini privati come il nome del prodotto. Apri un finding per esaminarlo localmente. Controlla i file saltati e imposta limiti anche se lo scan non ha trovato nulla.
- Esporta le sezioni selezionate o il riassunto come rapporto in formato PDF o TXT. Leggi il rapporto prima di condividerlo. Un controllo completato non certifica il progetto come sicuro.

![Quattro file contrassegnati dopo aver aggiunto Moonpost alla ricerca locale](media/veil-audit-it.png)

## Modalità offline

Apri **Veil → Sicurezza e Privacy** per vedere cosa rimane sul tuo Mac, quando l'app si connette e come controllare la versione installata. Attiva il **modalità offline** per sospendere i controlli aggiornamenti, i download, i controlli di integrità remota e il feedback. Puoi comunque verificare la firma locale. Un agente con accesso al tuo progetto originale può ancora leggerlo.

Attivarlo separatamente in ogni app. Non isola altri agenti, browser o servizi del sistema. Disattivarlo per ricevere nuovi aggiornamenti.

## Sicurezza e trasparenza

Lo sviluppatore esegue i test Swift e indica separatamente quelli saltati. Le otto verifiche riguardano il codice Swift, i segreti nei file e nella cronologia Git, le vulnerabilità note delle dipendenze, le modifiche alle chiamate sensibili, il manifesto della privacy, il comportamento di CLI e MCP in un ambiente isolato, la firma e l’autenticazione Apple.

Le verifiche dello sviluppatore riguardano solo le build e gli scenari elencati. Non esaminano il contenuto cifrato e non escludono trasferimenti in altri flussi. Non costituiscono una certificazione indipendente.

| Versione | Build | Test Swift · superati | Saltati | Sicurezza e privacy | Rapporti |
|---|---:|---:|---:|---:|---|
| [0.23.1.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) | 42 | 139 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/Audit-Summary-0.23.1.1.pdf) |
| [0.23.0.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.0.1) | 38 | 133 | 4 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/veil-privacy-0.23.0.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/Audit-Summary-0.23.0.1.pdf) |
| [0.22.1](https://github.com/Suteki/veil-releases/releases/tag/v0.22.1) | 36 | · | · | · | Nessun rapporto pubblicato |

Il PDF riassume entrambe le app. Lo ZIP contiene i rapporti firmati per questa app.

Per la versione 0.23.0.1 i totali Swift provengono dai registri dei test finali. Il PDF riassume entrambe le app. Lo ZIP contiene i rapporti firmati delle otto verifiche.

### Verifica l'installer

Scarica il DMG e `veil-privacy-0.23.1.1.zip` dalla stessa release. Estrai il ZIP accanto al DMG. La cartella contiene report firmati in PDF e JSON, un inventario del software e un verificatore autonomo. Conferma il fingerprint della chiave pubblica attraverso un canale affidabile separato. In Terminal, apri la cartella che contiene `verify.py` e esegui questo comando con Python 3.10 o successivo.

```sh
python3 -B verify.py ../Veil-0.23.1.1-macOS-arm64.dmg . --trusted-key-sha256 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5
```

## Prova un'edizione reversibile

L'obiettivo è aumentare il livello di riserva di carburante per un volo Moonpost dal 5% al 8%. L'agente ha bisogno solo di `Reserve.swift`. I dettagli di contatto e gli indirizzi di dispatch possono essere omessi dal testo.

[Scarica i sette file di esempio](examples/moonpost.zip) e segui [l'installazione locale di Git](examples/README.md#italiano). Usa un nuovo directory esterno a repository esistenti.

1. Scansiona `flight/reserve` con `Moonpost` come termine personalizzato. Quattro dei sette file dovrebbero essere segnalati.
2. Apri il ramo per il mascheramento. [Seleziona solo `Reserve.swift`](media/veil-scope-it.png), scegli **Per agente → Antigravity** e attiva **Ultra**. Questa scelta non avvia alcun agente.
3. [Confronta le due versioni](media/veil-compare-it.png) in Veil. I nomi `landingReserve`, `usableFuel` e `safetyMargin` devono essere assenti dalla [copia mascherata](media/veil-ultra-it.png). Il moltiplicatore deve restare visibile.
4. Esporta in una nuova cartella esterna al repository. Nel file Swift esportato, modifica soltanto `0.05` in `0.08` con un editor di testo.
5. Seleziona **Verifica modifiche**. Leggi il diff con i nomi originali, seleziona `Reserve.swift` e scegli **Salva separatamente…**. Confronta la proposta salvata con l'originale. Il repository dovrebbe ancora indicare `0.05`.

![Revisando la proposta di cambiamento con i nomi delle funzioni ripristinati](media/veil-review-it.png)

## Confronta tre proposte

Usa **Per Sessione** per avere un set fresco di alias ogni volta. Seleziona **Per Agente** per fornire a ciascun destinatario una copia e un dizionario separati. Conserva ogni proposta con il proprio dizionario. Salva copie criptate dei dizionari prima di chiudere una sessione o di trasferire il lavoro.

![Copie separate per Codex, Claude Code e Antigravity](media/veil-agents-it.png)

L'esempio assegna il 7% a Codex, il 9% a Claude Code e il 8% a Antigravity. Si tratta di input di prova. Confronta le proposte rispetto al commit iniziale. Seleziona la modifica del 8% e esegui i test del progetto prima di committare.

### La modalità Ultra usa meno token?

Apri [il confronto dei token](media/veil-tokens-it.png). Confronta Ultra con il masking standard **e** l'originale. Alias più corti possono ridurre il costo del masking, ma un file piccolo può ancora richiedere più token del suo originale. I valori variano a seconda del tokenizer e degli alias. Questi dati non misurano i costi dei provider né la qualità della risposta.

## Proteggi la sessione con Guard

1. Apri versioni compatibili dei due applicativi sotto lo stesso utente macOS. Prepara una copia nascosta esterna al repository originale.
2. Seleziona **Proteggi questa sessione con Guard**. Attendi la conferma e verifica l'ID sessione in Agent Pulse. Controlla lo stato effettivo del snapshot prima di dipendere dalla ripristinazione.
3. Per un [handoff](media/veil-guard-it.png), salva prima gli altri dizionari attivi. Seleziona **Trasferisci a Guard**. L'app ricevente riutilizza la copia e gli alias. Verifica nuovamente la tua selezione. Il permesso di scrittura non viene trasmesso.
4. Verifica le modifiche proposte in Guard. Controlla i percorsi e effettua una copia di sicurezza prima di approvare un'operazione di scrittura, o salva separatamente. Se lo spazio disponibile è ridotto o il file originale è stato modificato, interrompi e valuta nuovamente la situazione.

## Terminal e MCP

Dal cartella estratto Moonpost, dopo aver creato il ramoscello demo, esegui questi controlli locali.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

Esempio CLI utilizza le regole integrate e i flag per tre file. Il quarto match nell'immagine deriva dall'aggiunta del nome `Moonpost`.

Usa `"$veil" --help` per scegliere i file, gestire pacchetti cifrati, esaminare proposte, creare rapporti e recuperare il lavoro. La CLI e l’app conservano registri delle sessioni separati. La configurazione MCP di base non concede accesso a cartelle arbitrarie.

Per un compito protetto, connettersi al client tramite **Guard → Health Check → Set up MCP**, riavviare il client e verificare `guard_preflight` e `veil_connected`. Il workflow mode supporta un finestra di approvazione locale. Per Antigravity, Claude Code, Gemini CLI o Kiro, il comando `veil run` crea un handoff univoco. Verificare il codice, il destinatario, il compito nascosto e i file prima di approvare. Un prompt non risposto scade dopo 120 secondi. Annullare una richiesta imprevista.

## Continuare dopo una pausa

Usa **Health Check** per verificare Git, le politiche locali, il tokenizer e il recupero prima di un compito lungo. In **Tools → Masking policy → Advanced privacy**, scegli come vengono assegnati i nomi. Una nuova preparazione genera alias freschi. Riapri una sessione esistente per mantenere il suo dizionario.

In **Strumenti → Amministra i dati…**, esporta il vault e conserva la chiave separatamente. Verifica l'archivio prima di eliminare i dati. Se una sessione è stata interrotta, riapri il ricevimento e controlla il commit e lo spazio di lavoro prima di importare le modifiche.

## Limiti e recupero

- Questo workflow mira a file selezionati in Swift e TypeScript da un commit. Storia di Git, file non correlati e contenuti multimediali non vengono inclusi nella copia nascosta. Non inviare il dizionario, il confronto originale, i percorsi locali o istruzioni non revisionate con la copia.
- I nomi possono cambiare mentre la struttura, i numeri, le dipendenze e il comportamento rimangono identificabili. Il codice nascosto potrebbe non compilarsi. Verifica il codice ripristinato e provalo localmente.
- Una cartella nascosta non può isolare un processo dal resto del Mac. Usare un ambiente ospite separato con accesso soltanto alla copia esaminata quando l'isolamento è fondamentale.
- Un dizionario perduto può rendere impossibile il ripristino dei nomi originali.
