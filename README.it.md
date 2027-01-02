# Veil

[![Versione 0.25.1](badges/it/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Test 187/187](badges/it/total.svg)](#sicurezza-e-trasparenza) [![Test separati 5/5](badges/it/separate.svg)](#sicurezza-e-trasparenza) [![Sicurezza e privacy 8/8](badges/it/checks.svg)](#sicurezza-e-trasparenza) [![macOS Autenticata](badges/it/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Rapporti Firmati](badges/it/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Verifiche dello sviluppatore e cronologia delle versioni](#sicurezza-e-trasparenza)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · **Italiano** · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guida utente](https://suteki.github.io/veil/0.25.1/it/)** · [Scarica per Mac](https://github.com/Suteki/veil/releases) · [Note di rilascio · 0.25.1](NOTES.it.md)

**Veil** per macOS ti aiuta a mascherare i nomi interni e a condividere solo il codice che serve all’agente IA.

Seleziona file Swift o TypeScript da un singolo commit Git. Veil crea una copia separata sul tuo Mac e sostituisce i nomi dei file, delle funzioni e delle variabili con alias. Quando l'agente restituisce le modifiche, Veil ripristina i nomi originali per la revisione. Tu decidi cosa va nel repository.

Veil funziona da solo. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) aggiunge il monitoraggio delle sessioni, snapshot e ripristino.

[GateCheck](https://github.com/Suteki/gatecheck) verifica le impostazioni di sicurezza di macOS, il DNS e i repository Git senza apportare modifiche.

[Primo avvio](#inizia-con-un-controllo-sulla-privacy) · [Casi pratici](#condividere-il-codice-per-una-revisione) · [Prova Moonpost](#prova-una-modifica-reversibile) · [Veil + Guard](#proteggi-la-sessione-con-guard) · [CLI / MCP](#terminal-e-mcp)

![Selezionare un file, mascherarlo, verificare il moltiplicatore e preparare la consegna](media/veil-flow-it.gif)

*Moonpost è un servizio di consegna fantasioso. Schermate mostrate sono reali di Veil. L'esempio utilizza modifiche a file locali e un ricevitore simulato di Guard. Puoi ripeterlo senza inviare codice a nessun modello.*

**Nessun controllo automatico garantisce la privacy al 100%.** Controlla personalmente ogni file e la richiesta prima dell’invio. Un agente locale con accesso alla cartella originale può ancora leggerne il contenuto.

I dati di Moonpost sono fittizi, inclusi gli identificativi di sessioni e schede.

## Inizia con un controllo sulla privacy

Su un Mac con chip Apple e macOS 14 o successivo, apri il DMG firmato e autenticato. Trascina **Veil** in Applicazioni e aprilo. Dalla [schermata iniziale](media/veil-home-it.png) puoi eseguire un **controllo della privacy** prima di creare una copia. Per cambiare lingua, apri il menu con il globo nella barra degli strumenti.

Se una versione precedente non trova questo aggiornamento, salva i dizionari ed esci da Veil. Scarica il DMG di questa versione, sostituisci Veil in Applicazioni e riaprilo. Per gli aggiornamenti successivi usa la funzione integrata.

- Seleziona una cartella per includere i file attuali, gli elementi nascosti e le modifiche locali. Seleziona un rami Git locale per esaminare i file commessi. L'opzione ramo esclude le modifiche non commessi.
- Aggiungi termini privati come il nome del prodotto. Apri un finding per esaminarlo localmente. Controlla i file saltati e imposta limiti anche se lo scan non ha trovato nulla.
- Esporta le sezioni selezionate o il riassunto come rapporto in formato PDF o TXT. Leggi il rapporto prima di condividerlo. Un controllo completato non certifica il progetto come sicuro.

**Verifica della privacy → Esclusioni progetto → Usa le regole di .gitignore**

Le regole valgono anche nelle sottocartelle e per i file tracciati da Git. Deseleziona l’opzione per controllare anche questi file.

![Esclusioni progetto](media/veil-exclusions-it.png)

`veil --no-gitignore audit ./`

![Quattro file contrassegnati dopo aver aggiunto Moonpost alla ricerca locale](media/veil-audit-it.png)

## Condividere il codice per una revisione

**Il nome del cliente compare nelle ultime modifiche?** Esegui il [controllo della privacy](media/veil-audit-it.png) sulla cartella cercando il nome, poi ripeti sul branch. Una corrispondenza solo nella cartella può dipendere da modifiche locali. Controlla i file ignorati in entrambi i casi.

**La formula dello sconto è riservata.** Leggi la [copia mascherata](media/veil-compare-it.png). Se `0.17` rivela il tasso concordato, escludi la formula. Fornisci all’agente un test separato con tassi fittizi e controlla anche il testo dell’incarico.

**Mi servono due proposte indipendenti.** Crea copie separate per [Codex e Claude Code](media/veil-agents-it.png) dallo stesso commit. Conserva il dizionario di ogni copia. Ripristina i nomi ed esegui gli stessi test sulle due proposte prima di scegliere.

**Un collega ha corretto il file mentre l’agente lavorava.** [Esamina le modifiche](media/veil-review-it.png) e salva la proposta a parte. Confrontala con il file attuale e integra solo ciò che manca per mantenere la correzione del collega.

**Le righe sembrano identiche. Che cosa è cambiato?** Durante la revisione attiva **Mostra spazi bianchi**. Un punto indica uno spazio, ⇥ una tabulazione e ↵ un ritorno a capo. Controlla i codici Unicode prima di accettare la modifica. I segni compaiono solo nell’anteprima.

![Prima di condividere · Rapporto sulla privacy](media/veil-compare-it.png)

[Regole di mascheramento · Gestione numeri](media/veil-policy-it.png)

## Sicurezza e trasparenza

**0.25.1 · 2027-01-02** · Tutti i 187 test sono stati superati. I 5 test saltati inizialmente sono stati eseguiti e superati separatamente. La tabella riporta i risultati originali dei rapporti firmati.

Lo sviluppatore firma un riepilogo dei test, delle prove di carico e dei controlli di sicurezza e privacy di questo programma di installazione. I test saltati vengono conteggiati a parte.

Le verifiche dello sviluppatore riguardano solo le build e gli scenari elencati. Non esaminano il contenuto cifrato e non escludono trasferimenti in altri flussi. Non costituiscono una certificazione indipendente.

| Versione | Build | Test · superati | Saltati | Sicurezza e privacy | Rapporti |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Modalità offline

Apri **Veil → Sicurezza e Privacy** per vedere cosa rimane sul tuo Mac, quando l'app si connette e come controllare la versione installata. Attiva il **modalità offline** per sospendere i controlli aggiornamenti, i download, i controlli di integrità remota e il feedback. Puoi comunque verificare la firma locale. Un agente con accesso al tuo progetto originale può ancora leggerlo.

Attivarlo separatamente in ogni app. Non isola altri agenti, browser o servizi del sistema. Disattivarlo per ricevere nuovi aggiornamenti.

![Modalità offline](media/veil-privacy-it.png)

### Verifica l'installer

Scarica il DMG e lo `veil-privacy-0.25.1.zip` della stessa versione. Estrai lo ZIP in una cartella vuota e copia il DMG nella stessa cartella. Verifica l’impronta della chiave pubblica tramite un altro canale affidabile. Esegui i comandi in questa cartella dal Terminale. Interrompi la procedura se un controllo fallisce.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Accessibilità](media/veil-accessibility-it.png)

## Prova una modifica reversibile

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

**Strumenti → Confronta agenti** · Aggiorna entrambe le copie, scegli due agenti e filtra le modifiche diverse o i file modificati da uno solo. Verifica i nomi ripristinati e mostra gli spazi. Una copia mancante non dimostra l’assenza di modifiche. Il confronto è in sola lettura. Torna alla copia scelta, ricontrolla le modifiche e conferma quelle desiderate nel piano del progetto.

![Confronta agenti](media/veil-choices-it.gif)

### La modalità Ultra usa meno token?

Apri [il confronto dei token](media/veil-tokens-it.png). Confronta Ultra con il masking standard **e** l'originale. Alias più corti possono ridurre il costo del masking, ma un file piccolo può ancora richiedere più token del suo originale. I valori variano a seconda del tokenizer e degli alias. Questi dati non misurano i costi dei provider né la qualità della risposta.

![Nuovi alias · Stima dei token](media/veil-tokens-it.png)

[Confronta agenti](media/veil-proposals-it.png)

## Proteggi la sessione con Guard

1. Apri versioni compatibili dei due applicativi sotto lo stesso utente macOS. Prepara una copia nascosta esterna al repository originale.
2. Seleziona **Proteggi questa sessione con Guard**. Attendi la conferma e verifica l'ID sessione in Agent Pulse. Controlla lo stato effettivo del snapshot prima di dipendere dalla ripristinazione.
3. Per un [handoff](media/veil-guard-it.png), salva prima gli altri dizionari attivi. Seleziona **Trasferisci a Guard**. L'app ricevente riutilizza la copia e gli alias. Verifica nuovamente la tua selezione. Il permesso di scrittura non viene trasmesso.
4. Verifica le modifiche proposte in Guard. Controlla i percorsi e effettua una copia di sicurezza prima di approvare un'operazione di scrittura, o salva separatamente. Se lo spazio disponibile è ridotto o il file originale è stato modificato, interrompi e valuta nuovamente la situazione.

![Proteggi la sessione con Guard](media/veil-guard-it.png)

[macOS guest · Guard](media/veil-guest-it.png)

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

In Guard apri **Impostazioni → Diagnostica → Configura MCP** e configura separatamente Guard e Veil per lo stesso client. Riavvialo e verifica `guard_status` e `veil_status`. Per il trasferimento protetto, attiva **Compiti protetti con approvazione** su entrambi i server, riavvia il client e verifica `guard_preflight` e `veil_connected`.

Per Antigravity, Claude Code, Gemini CLI o Kiro, il comando `veil run` crea un handoff univoco. Verificare il codice, il destinatario, il compito nascosto e i file prima di approvare. Un prompt non risposto scade dopo 120 secondi. Annullare una richiesta imprevista.

![Prompt · Codex CLI](media/veil-prompt-it.png)

![veil --help](media/cli.png)

## Continuare dopo una pausa

Usa **Health Check** per verificare Git, le politiche locali, il tokenizer e il recupero prima di un compito lungo. In **Tools → Masking policy → Advanced privacy**, scegli come vengono assegnati i nomi. Una nuova preparazione genera alias freschi. Riapri una sessione esistente per mantenere il suo dizionario.

In **Strumenti → Amministra i dati…**, esporta il vault e conserva la chiave separatamente. Verifica l'archivio prima di eliminare i dati. Se una sessione è stata interrotta, riapri il ricevimento e controlla il commit e lo spazio di lavoro prima di importare le modifiche.

![Gestisci dati · Archivio di Veil](media/veil-vault-it.png)

## Limiti e recupero

- Questo workflow mira a file selezionati in Swift e TypeScript da un commit. Storia di Git, file non correlati e contenuti multimediali non vengono inclusi nella copia nascosta. Non inviare il dizionario, il confronto originale, i percorsi locali o istruzioni non revisionate con la copia.
- I nomi possono cambiare mentre la struttura, i numeri, le dipendenze e il comportamento rimangono identificabili. Il codice nascosto potrebbe non compilarsi. Verifica il codice ripristinato e provalo localmente.
- Una cartella nascosta non può isolare un processo dal resto del Mac. Usare un ambiente ospite separato con accesso soltanto alla copia esaminata quando l'isolamento è fondamentale.
- Un dizionario perduto può rendere impossibile il ripristino dei nomi originali.

![Recupera modifiche · Regole di recupero](media/veil-rules-it.png)
