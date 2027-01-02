# Veil · 0.25.1

[Guida utente](https://suteki.github.io/veil/0.25.1/it/) · [Scarica per Mac](https://github.com/Suteki/veil/releases/tag/v0.25.1)


### Primi passi

- [Panoramica](#overview)
- [Inizia con un controllo sulla privacy](#install)
- [Condividere il codice per una revisione](#cases)
- [Limiti e recupero](#limits)

### Progetto di esempio

- [Moonpost · Git](#moonpost-git)
- [Prova una modifica reversibile](#moonpost)
- [Confronta tre proposte](#compare)

### Guide pratiche

- [Demo · Mascheramento e ripristino](#v-demo)
- [Verifica della privacy · Motivi per il salto](#v-audit)
- [Branch e file · Dipendenze](#v-scope)
- [Regole di mascheramento · Gestione numeri](#v-numbers)
- [Nuovi alias · Stima dei token](#v-rotation)
- [Prima di condividere · Rapporto sulla privacy](#v-export)
- [Per agente · Confronta agenti](#v-recipients)
- [Copia per un altro agente · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Proteggi la sessione con Guard](#v-guard)
- [macOS guest · Guard](#v-guest)
- [Recupera modifiche · Regole di recupero](#v-return)
- [Mostra spazi bianchi](#review-changes)
- [Revisione del piano del progetto · Annulla azione](#v-apply)
- [Riprendi sessione · Archivio cifrato](#v-recovery)
- [Gestisci dati · Archivio di Veil](#v-vault)
- [Diagnostica · Reporti](#v-diagnostics)
- [Integrità app · Aggiornamenti Veil](#v-updates)
- [Proteggi la sessione con Guard](#connected)
- [Continuare dopo una pausa](#recovery)

### Riferimenti

- [Scorciatoie e preferenze](#shortcuts)
- [Accessibilità](#accessibility)
- [Terminal e MCP](#terminal)
- [Guida alla CLI](#cli-reference)
- [Strumenti MCP](#mcp-tools)
- [Modalità offline](#offline)
- [Controlla un compito in esecuzione](#cancel)
- [Note di rilascio](#release)

<a id="overview"></a>

## Panoramica

**Veil** per macOS ti aiuta a mascherare i nomi interni e a condividere solo il codice che serve all’agente IA.

Seleziona file Swift o TypeScript da un singolo commit Git. Veil crea una copia separata sul tuo Mac e sostituisce i nomi dei file, delle funzioni e delle variabili con alias. Quando l'agente restituisce le modifiche, Veil ripristina i nomi originali per la revisione. Tu decidi cosa va nel repository.

Veil funziona da solo. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.25.1/it/) aggiunge il monitoraggio delle sessioni, snapshot e ripristino.

[GateCheck](https://github.com/Suteki/gatecheck) verifica le impostazioni di sicurezza di macOS, il DNS e i repository Git senza apportare modifiche.

![Selezionare un file, mascherarlo, verificare il moltiplicatore e preparare la consegna](../media/veil-flow-it.gif)

*Moonpost è un servizio di consegna fantasioso. Schermate mostrate sono reali di Veil. L'esempio utilizza modifiche a file locali e un ricevitore simulato di Guard. Puoi ripeterlo senza inviare codice a nessun modello.* I dati di Moonpost sono fittizi, inclusi gli identificativi di sessioni e schede.

**Nessun controllo automatico garantisce la privacy al 100%.** Controlla personalmente ogni file e la richiesta prima dell’invio. Un agente locale con accesso alla cartella originale può ancora leggerne il contenuto.

<a id="install"></a>

## Inizia con un controllo sulla privacy

[Scarica per Mac · 0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1)

Se la vecchia versione di Veil non si aggiorna, installa una volta a mano la versione attuale. Salva i dizionari, esci da Veil e sostituisci l’app in Applicazioni. Riaprila e verifica la versione.

Un nuovo avvio riporta alla finestra attiva dello stesso account macOS. CLI e MCP possono funzionare in parallelo.

Su un Mac con chip Apple e macOS 14 o successivo, apri il DMG firmato e autenticato. Trascina **Veil** in Applicazioni e aprilo. Dalla [schermata iniziale](../media/veil-home-it.png) puoi eseguire un **controllo della privacy** prima di creare una copia. Per cambiare lingua, apri il menu con il globo nella barra degli strumenti.

- Seleziona una cartella per includere i file attuali, gli elementi nascosti e le modifiche locali. Seleziona un rami Git locale per esaminare i file commessi. L'opzione ramo esclude le modifiche non commessi.
- Aggiungi termini privati come il nome del prodotto. Apri un finding per esaminarlo localmente. Controlla i file saltati e imposta limiti anche se lo scan non ha trovato nulla.
- Esporta le sezioni selezionate o il riassunto come rapporto in formato PDF o TXT. Leggi il rapporto prima di condividerlo. Un controllo completato non certifica il progetto come sicuro.

![Quattro file contrassegnati dopo aver aggiunto Moonpost alla ricerca locale](../media/veil-audit-it.png)

<a id="cases"></a>

## Condividere il codice per una revisione

**Il nome del cliente compare nelle ultime modifiche?** Esegui il [controllo della privacy](../media/veil-audit-it.png) sulla cartella cercando il nome, poi ripeti sul branch. Una corrispondenza solo nella cartella può dipendere da modifiche locali. Controlla i file ignorati in entrambi i casi.

**La formula dello sconto è riservata.** Leggi la [copia mascherata](../media/veil-compare-it.png). Se `0.17` rivela il tasso concordato, escludi la formula. Fornisci all’agente un test separato con tassi fittizi e controlla anche il testo dell’incarico.

**Mi servono due proposte indipendenti.** Crea copie separate per [Codex e Claude Code](../media/veil-agents-it.png) dallo stesso commit. Conserva il dizionario di ogni copia. Ripristina i nomi ed esegui gli stessi test sulle due proposte prima di scegliere.

**Un collega ha corretto il file mentre l’agente lavorava.** [Esamina le modifiche](../media/veil-review-it.png) e salva la proposta a parte. Confrontala con il file attuale e integra solo ciò che manca per mantenere la correzione del collega.

![Prima di condividere · Rapporto sulla privacy](../media/veil-compare-it.png)

<a id="limits"></a>

## Limiti e recupero

- Questo workflow mira a file selezionati in Swift e TypeScript da un commit. Storia di Git, file non correlati e contenuti multimediali non vengono inclusi nella copia nascosta. Non inviare il dizionario, il confronto originale, i percorsi locali o istruzioni non revisionate con la copia.
- I nomi possono cambiare mentre la struttura, i numeri, le dipendenze e il comportamento rimangono identificabili. Il codice nascosto potrebbe non compilarsi. Verifica il codice ripristinato e provalo localmente.
- Una cartella nascosta non può isolare un processo dal resto del Mac. Usare un ambiente ospite separato con accesso soltanto alla copia esaminata quando l'isolamento è fondamentale.
- Un dizionario perduto può rendere impossibile il ripristino dei nomi originali.

![Regole di mascheramento · Gestione numeri](../media/veil-policy-it.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Scarica i sette file di esempio](../examples/moonpost.zip)

Una squadra di consegne lunari vuole aumentare la riserva di carburante per l’atterraggio dal 5% all’8%. Lo ZIP contiene codice Swift e TypeScript, configurazioni e contatti fittizi con domini riservati. Non contiene credenziali né cronologia Git.

Estrai lo ZIP in una nuova cartella esterna a tutti i repository. Con Git installato, apri la cartella `Moonpost` nel Terminale ed esegui i comandi seguenti. L’identità di prova vale solo per questo commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branch e file · Dipendenze](../media/veil-scope-it.png)

<a id="moonpost"></a>

## Prova una modifica reversibile

L'obiettivo è aumentare il livello di riserva di carburante per un volo Moonpost dal 5% al 8%. L'agente ha bisogno solo di `Reserve.swift`. I dettagli di contatto e gli indirizzi di dispatch possono essere omessi dal testo.

[Scarica i sette file di esempio](../examples/moonpost.zip) e segui [l'installazione locale di Git](#moonpost-git). Usa un nuovo directory esterno a repository esistenti.

1. Scansiona `flight/reserve` con `Moonpost` come termine personalizzato. Quattro dei sette file dovrebbero essere segnalati.
2. Apri il ramo per il mascheramento. [Seleziona solo `Reserve.swift`](../media/veil-scope-it.png), scegli **Per agente → Antigravity** e attiva **Ultra**. Questa scelta non avvia alcun agente.
3. [Confronta le due versioni](../media/veil-compare-it.png) in Veil. I nomi `landingReserve`, `usableFuel` e `safetyMargin` devono essere assenti dalla [copia mascherata](../media/veil-ultra-it.png). Il moltiplicatore deve restare visibile.
4. Esporta in una nuova cartella esterna al repository. Nel file Swift esportato, modifica soltanto `0.05` in `0.08` con un editor di testo.
5. Seleziona **Verifica modifiche**. Leggi il diff con i nomi originali, seleziona `Reserve.swift` e scegli **Salva separatamente…**. Confronta la proposta salvata con l'originale. Il repository dovrebbe ancora indicare `0.05`.

![Revisando la proposta di cambiamento con i nomi delle funzioni ripristinati](../media/veil-review-it.png)

<a id="compare"></a>

## Confronta tre proposte

Usa **Per Sessione** per avere un set fresco di alias ogni volta. Seleziona **Per Agente** per fornire a ciascun destinatario una copia e un dizionario separati. Conserva ogni proposta con il proprio dizionario. Salva copie criptate dei dizionari prima di chiudere una sessione o di trasferire il lavoro.

![Copie separate per Codex, Claude Code e Antigravity](../media/veil-agents-it.png)

L'esempio assegna il 7% a Codex, il 9% a Claude Code e il 8% a Antigravity. Si tratta di input di prova. Confronta le proposte rispetto al commit iniziale. Seleziona la modifica del 8% e esegui i test del progetto prima di committare.

### La modalità Ultra usa meno token?

Apri [il confronto dei token](../media/veil-tokens-it.png). Confronta Ultra con il masking standard **e** l'originale. Alias più corti possono ridurre il costo del masking, ma un file piccolo può ancora richiedere più token del suo originale. I valori variano a seconda del tokenizer e degli alias. Questi dati non misurano i costi dei provider né la qualità della risposta.

**Strumenti → Confronta agenti** · [Per agente · Confronta agenti](#v-recipients)

![Confronta agenti](../media/veil-proposals-it.png)

<a id="v-demo"></a>

## Demo · Mascheramento e ripristino

Prova l’intero ciclo senza un modello nella demo integrata. Il progetto Moonpost da scaricare prevede un altro esercizio.

1. **Demo → Anteprima copia** · `Reserve.swift`
2. **Revisione e creazione… → Confrontare → Crea copia** · Conferma l’anteprima, crea la cartella e sostituisci solo `+` con `-` nel file Swift esportato.
3. **Controlla le modifiche → Salvare separatamente…** Seleziona una cartella scrivibile esterna alla sorgente e alla copia dell'agente.
4. **Apri il risultato** · Confronta i file. Nella proposta salvata deve cambiare solo l’operatore. Il repository di esempio contiene ancora `+`.

![Veil](../media/veil-home-it.png)

<a id="v-audit"></a>

## Verifica della privacy · Motivi per il salto

**Categorie** · **Esclusioni progetto** → **Applica e analizza**

Una regola per riga. Le esclusioni vengono salvate su questo Mac per la cartella scelta e i suoi rami.

Nel rapporto un codice come F00001 sostituisce il percorso. Cercalo in questa scansione. I codici possono cambiare alla scansione successiva.

**Usa le regole di .gitignore** · Le regole valgono anche nelle sottocartelle e per i file tracciati da Git. Deseleziona l’opzione per controllare anche questi file.

![Esclusioni progetto](../media/veil-exclusions-it.png)

`veil --no-gitignore audit ./`

1. **Strumenti → Verifica della privacy → Cartella** · Controlla i file nascosti e le modifiche locali rispettando le esclusioni del progetto. Salta i metadati di .git.
2. **Branch Git** · Controlla il punto di un singolo rami locale senza cambiare ramo. Esclude storia e modifiche locali.
3. **Nomi aggiuntivi da cercare** · Marcine, clienti o nomi interni separati da virgole. `Moonpost, Skylark`. Utilizza fino a 128 nomi, compresi termini di politica, con fino a 256 byte per nome.
4. **Verifica → Controlla prima** · Esamina i possibili segreti e i match per termini personalizzati prima.
5. **Saltati** · Esamina gli elementi saltati separatamente. Controlla i nomi dei file e il testo UTF-8 fino a 1 MiB per file in cerca di chiavi, password, indirizzi, percorsi locali, metadati e caratteri nascosti. Fino a 100.000 elementi e 256 MiB di contenuto.

**Report · PDF / TXT** · I filtri dell’elenco non limitano il rapporto. I report utilizzano codici e numeri di riga senza percorsi o contenuti dei file. Veil conserva i risultati solo in memoria.

**Pulisci risultato** · Questa azione cancella i risultati e le impostazioni di controllo. I file e i report salvati rimangono sul disco.

Questa verifica non offre una garanzia al 100%. Controlla manualmente i file prima di condividerli.

![Verifica della privacy · Motivi per il salto](../media/veil-audit-it.png)

<a id="v-scope"></a>

## Branch e file · Dipendenze

Trascina una cartella Git o fai clic su ⌘O. Seleziona un ramo e file da un singolo commit. La copia esclude le modifiche locali.

1. **Percorsi di ricerca** · `Reserve.swift`. Controlla l’ID del commit. La ricerca di un file mantiene le selezioni precedenti.
2. **Solo selezione** · Seleziona fino a 40 file per un totale di 1 MiB. Per codice complesso, riduci la selezione.
3. **Strumenti → Dipendenze → File di avvio → Cerca dipendenze** · Seleziona prima i file candidati. Scegli il file iniziale e valuta il sottoinsieme suggerito. Risolvi a mano le importazioni mancanti.
4. **Sostituire selezione e revisione** · Veil legge solamente i file selezionati dal commit. Le suggerimenti relative alle dipendenze sono approssimative. Verifica e esegui i test.

**Nessun file corrisponde ai filtri** · **Mostra tutti i file** · Se non puoi selezionare un file controlla estensione e dimensioni. Sono esclusi i file vuoti e quelli oltre 256 KiB. Disattiva altri file per liberare spazio. Il numero e la dimensione totale dei file sono limitati.

**Ricarica i rami e cancella la selezione** · Il ramoso è stato modificato. Aggiorna l'elenco e seleziona nuovamente il ramoso.

![Branch e file · Dipendenze](../media/veil-scope-it.png)

![Per agente · Confronta agenti](../media/veil-agents-it.png)

<a id="v-numbers"></a>

## Regole di mascheramento · Gestione numeri

Imposta i criteri prima dell’anteprima. Per un’aliquota riservata come `0.17`, decidi se l’agente ha bisogno del valore effettivo.

1. **Strumenti → Regole di mascheramento** · Standard mantiene numeri semplici. Rigido usa numeri brevi. Massimo sostituisce tutti i numeri. Verifica nuovamente i calcoli dopo il ripristino.
2. **Personalizzato → Gestione numeri** · Per un compito circoscritto abbassa il limite di file. Mantieni attiva la verifica con il compilatore, se disponibile.
3. **Termini restrittivi, uno per riga** · `Moonpost` ↵ `Skylark`.
4. **Applica politica** · L'amministratore può impostare limiti più stringenti. Questi parametri restano validi fino alla chiusura della finestra.

**Anteprima copia → Rapporto sulla privacy → Confrontare** · La struttura e le dipendenze del codice possono identificare il progetto. Questo rapporto riguarda solo i file. Verifica la richiesta separatamente.

![Regole di mascheramento · Gestione numeri](../media/veil-compare-it.png)

![Regole di mascheramento · Gestione numeri](../media/veil-policy-it.png)

<a id="v-rotation"></a>

## Nuovi alias · Stima dei token

Prima di creare la cartella prova un secondo insieme di nomi e confronta i risultati.

1. **Strumenti → Regole di mascheramento → Privacy avanzata → Per sessione** · Ogni sessione ha un dizionario nuovo. Trasferire a Veil o Guard lo conserva.
2. **Ultra · alias brevi** · I nomi più comuni hanno alias più corti. La tua selezione dei file, l'indentazione e le regole di privacy rimangono invariate. I nomi corti sono più propensi a ripetersi in sessioni indipendenti. Veil controlla gli sovrapposizioni tra le copie degli agenti nella sessione aperta.
3. **Anteprima copia → Nuovi alias → Confronta copie** · Una struttura di codice simile può rivelare il progetto anche dopo cambiamenti dei nomi.
4. **Rapporto sulla privacy → Riassunto** · Confronta i token dell’originale, della copia standard e di quella attuale. Anche la copia ridotta può superare l’originale. Solo il contenuto dei file. Le richieste, le risposte, il cache e le letture ripetute sono esclusi. I modelli possono contare i token in modo diverso.

![Nuovi alias · Stima dei token](../media/veil-tokens-it.png)

![Ultra](../media/veil-ultra-it.png)

<a id="v-export"></a>

## Prima di condividere · Rapporto sulla privacy

Esamina ogni file in locale. Un’importazione può rivelare il marchio anche dopo la rinomina di tutte le funzioni.

1. **Verificato in round-trip** · Il test conferma che Veil può recuperare l’originale prima delle modifiche. Non valuta cosa potrebbe dedurne chi legge.
2. **Revisione e creazione… → Confrontare → Mostra originale** · La struttura del codice e le dipendenze possono identificare il progetto. Verifica il contenuto e il prompt separatamente. Questo rapporto riguarda i file preparati per l'esportazione.
3. **Crea copia** · Controlla ogni file, seleziona la casella di conferma e scegli una cartella vuota fuori dal repository. Un agente locale potrebbe ancora leggere l’originale. Per isolare il lavoro, apri solo la copia in una macchina virtuale macOS.
4. **Strumenti → Salva dizionario** · Per recuperare i nomi originali serve il dizionario o il codice di recupero. Conserva i codici fuori dalle cartelle di lavoro.

**Apri copia** · Condividi soltanto la cartella generata. Conserva i nomi dei file e gli alias. Verifica le modifiche e salva il dizionario prima di chiudere.

Questa verifica non offre una garanzia al 100%. Controlla manualmente i file prima di condividerli.

![Prima di condividere · Rapporto sulla privacy](../media/veil-compare-it.png)

![Nuovi alias · Stima dei token](../media/veil-tokens-it.png)

<a id="v-recipients"></a>

## Per agente · Confronta agenti

[Guarda la demo](../media/veil-choices-it.gif)

Dai a due revisori lo stesso punto di partenza con dizionari distinti. Seleziona ciascun destinatario e crea una cartella separata.

1. **Strumenti → Regole di mascheramento → Privacy avanzata → Per agente** · Ogni agente ha i propri alias e cartella. Cambia per recuperare le modifiche dell'agente.
2. **Codex → Claude Code → Codex** · La nuova copia utilizza lo stesso commit con nomi propri e codice di recupero. Le modifiche dal primo agente rimangono nella tua sessione attuale.
3. **Controlla le modifiche** · Ripeti la verifica per ogni destinatario dopo aver salvato le modifiche nella rispettiva copia.
4. **Strumenti → Confronta agenti** · Aggiorna entrambe le copie, scegli due agenti e filtra le modifiche diverse o i file modificati da uno solo. Verifica i nomi ripristinati e mostra gli spazi. Una copia mancante non dimostra l’assenza di modifiche. Il confronto è in sola lettura. Torna alla copia scelta, ricontrolla le modifiche e conferma quelle desiderate nel piano del progetto.

**Termina sessione** · Tutti i dizionari degli agenti verranno chiusi. Salva il codice di recupero o il dizionario di ogni copia. Le cartelle resteranno sul disco.

![Per agente · Confronta agenti](../media/veil-agents-it.png)

![Confronta agenti](../media/veil-proposals-it.png)

<a id="v-zip"></a>

## Copia per un altro agente · ZIP

Per una revisione esterna parti da una cartella di lavoro esistente. Non inserire mai il codice di recupero nell’archivio da inviare.

1. **Strumenti → Copia per un altro agente… → Agente** · Un altro agente riceve una copia separata.
2. **Formatta → ZIP senza metadati di origine** · Il ZIP contiene solamente i file visualizzati. Le timestamp originali e i dati nascosti di Finder sono esclusi. L'archivio non è criptato.
3. **Ho controllato la nuova copia → Crea copia** · Un'esecuzione esterna non eredita la protezione di Guard. Ripristina la sessione in Veil per attivarla.
4. **Codice di recupero privato** · Conserva questo codice separatamente. Condividilo soltanto con l'agente. Per revisionare le modifiche, seleziona lo stesso ramoso, file e politica, poi scegli Riprendi. Estrai prima il ZIP.

**Continua… → Scegli copia → Controlla le modifiche** · Verifica il codice di ritorno, ramo, commit, politica e file selezionati.

![Regole di mascheramento · Gestione numeri](../media/veil-policy-it.png)

<a id="v-codex"></a>

## Prompt · Codex CLI

Per una richiesta diretta usa una copia per Codex con Codex CLI installato. Controlla i criteri prima di creare la copia.

1. **Strumenti → Regole di mascheramento → Permetti richieste approvate di Codex e connessione ospite → Applica politica** · Codex CLI viene eseguito su questo Mac e invia al fornitore l’attività e il contesto di lavoro. Prima dell’avvio viene verificato l’accesso dei comandi all’originale. Non è una macchina virtuale.
2. **Prompt → Messaggio relativo a un compito o compilatore → Anteprima della richiesta esatta** · Sostituisci i nomi dei clienti con i ruoli. Rimuovi i percorsi dai messaggi del compilatore e verifica il testo in uscita riga per riga.
3. **Ho controllato la richiesta e la copia → Invia a Codex** · Approva solo se sia la copia sia il messaggio possono lasciare questo Mac.

**Riiscrivere su Mac · Proposta nomi** · Suggerimenti locali richiedono il modello su dispositivo di Apple. Incollaggio manuale e chat dirette sono esterni a Veil.

**Le richieste di rete sono disattivate dalla politica della sessione.** Salva il dizionario e verifica i criteri prima di preparare una nuova sessione. Rispetta le restrizioni dell’amministratore.

**Richiesta interrotta** · Richiesta interrotta. Verifica le modifiche già scritte.

![Prompt · Codex CLI](../media/veil-prompt-it.png)

<a id="v-guard"></a>

## Proteggi la sessione con Guard

Condividi con l’agente solo la copia verificata. Conferma la protezione di Guard per ogni singola sessione. Dopo l’aggiornamento, riavvia il client o riconnetti MCP.

Apri Guard sullo stesso Mac e crea la cartella in Veil. Il solo collegamento non conferma la presenza di un’istantanea del progetto.

1. **Verifica la connessione → Proteggi la sessione con Guard** · Pulse riceve i contatori. Guard ne prende una snapshot prima di scrivere nel progetto.
2. **Statistiche della sessione** · Confronta l’ID sessione in Pulse. Controlla il percorso e lo spazio libero prima di autorizzare la scrittura.
3. **Trasferimento a Guard** · Verrà trasferita solo la copia attiva. I dizionari degli altri agenti verranno chiusi. Prima salva i dizionari o i rispettivi codici di recupero.
4. **Trasferisci sessione** · Il dizionario, i percorsi di lavoro e le regole di recupero passano all’altra app su questo Mac. La copia rimane al suo posto. Dopo la conferma, questa finestra rilascia la sessione. Ricontrolla le modifiche prima di applicarle.

**Protezione della sessione con Guard non confermata** · Protezione non confermata. Codex e le scritture del progetto sono sospese.

Nessun riconoscimento. Verifica entrambi i finestre prima di scrivere.

![Proteggi la sessione con Guard](../media/veil-guard-it.png)

<a id="v-guest"></a>

## macOS guest · Guard

Il comando per avviare il sistema ospite si trova nella vista Veil di Guard. Usa un destinatario compatibile e una cartella esportata.

1. **Guard · Veil → Strumenti → macOS guest** · Scegli un'immagine pulita APFS macOS pronta senza dati personali. Veil ne crea una copia. Nessun filtro del sistema è attivato. NAT può raggiungere indirizzi locali.
2. **Agente → Permetti la rete per ospiti tramite NAT** · Per un compito locale lascia disattivata la rete. Non montare mai il repository originale nel sistema ospite.
3. **Seleziona base e avvia il clone** · Nel sistema ospite copia i file da `Input` a `Export/Project`. Apri Terminale in `Export/Project` e avvia l’agente. Dopo le modifiche spegni il sistema ospite.
4. **Risultato importazione** · Controlla i file restituiti e rifiuta le aggiunte inattese.

![macOS guest · Guard](../media/veil-guest-it.png)

<a id="v-return"></a>

## Recupera modifiche · Regole di recupero

Se un identificatore nuovo o un file rinominato blocca la revisione, conserva la cartella modificata. Verifica il destinatario e il codice di recupero.

1. **Controlla le modifiche** · Mantenere l'insieme di file originale. Verifica nomi, dimensioni, collegamenti e file aggiuntivi.
2. **Strumenti → Regole di recupero** · Imposta percorsi personali per nuovi file e rinominazioni, alias per eliminare e nomi locali per nuovi simboli. Mai incollare regole fornite da un agente.
3. **Salva le regole → Controlla le modifiche** · Per esempio, associa il nuovo identificatore `extra` ad `amount` solo se il nome è libero. Ricontrolla le differenze.

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Placeholder sconosciuto o danneggiato. Chiedi all'agente di conservare gli alias e i delimitatori delle stringhe.

Nome ambiguo o nuovo. Specifica un alias o aggiungi un nome nelle regole di ritorno.

**Recupero in pausa** · Mantieni la tua copia e il codice di recupero privato. Verifica il motivo sopra.

![Recupera modifiche · Regole di recupero](../media/veil-review-it.png)

![Recupera modifiche · Regole di recupero](../media/veil-rules-it.png)

<a id="review-changes"></a>

## Mostra spazi bianchi

**Controlla le modifiche → Solo modifiche** · Dopo la verifica usa le frecce sotto l’elenco per cambiare file e quelle sopra il codice per passare da una modifica all’altra.

**Mostra spazi bianchi** · Controlla i rientri e i fine riga. Gli indicatori appaiono automaticamente se sono cambiati solo spazi o caratteri nascosti.

**Revisione del piano del progetto…** · Per esempio, conserva il nuovo moltiplicatore e scarta una modifica estranea in un altro blocco. Salva separatamente i file interi ripristinati. Per singoli blocchi, eliminazioni o cambi di nome, verifica il piano prima di confermare. La ridenominazione seleziona entrambi i percorsi.

![Mostra spazi bianchi](../media/veil-review-it.png)

<a id="v-apply"></a>

## Revisione del piano del progetto · Annulla azione

Per provare parte di una correzione seleziona i frammenti e verifica il piano. Per una proposta separata scegli file interi.

1. **Controlla le modifiche → Salvare separatamente…** Salvare in una cartella separata richiede file interi senza eliminazioni.
2. **Revisione del piano del progetto…** Verifica repository, ramo e commit. Esamina ogni aggiunta, sostituzione ed eliminazione. Fermati se un collega ha modificato le stesse righe. Risolvi le modifiche Git in fase di staging prima di scrivere.
3. **Approvo le modifiche elencate → Scrivi nel progetto** · Veil salva un backup cifrato prima di scrivere. Per annullare serve l’accesso al portachiavi. Non viene creato alcun commit. Controlla le modifiche Git e esegui i test.
4. **Strumenti → Archivio cifrato → Backup → Verifica annullamento** · Backup. Apri il repository corrispondente per annullare.

**Scrittura tramite Guard** · Trasferisci questa sessione a Guard per scrivere nel progetto

**Fusiona modifiche non sovrapposte prima della revisione** · Contenuto modificato. Aggiorna la anteprima o esamina un merge a tre vie.

![Recupera modifiche · Regole di recupero](../media/veil-rules-it.png)

<a id="v-recovery"></a>

## Riprendi sessione · Archivio cifrato

Usa una sessione salvata o il codice privato. Una nuova copia dello stesso ramo avrà alias diversi.

1. **Strumenti → Archivio cifrato → Impostazioni → Salva i dizionari automaticamente** · Si applica ai nuovi cartelle di workspace. Veil crittografa i dizionari su questo Mac e offre la ripristinazione dopo un'interruzione. Per le esportazioni ZIP, salvare separatamente il codice di ritorno.
2. **Sessioni → Apri** · Apri il cofanetto e seleziona una copia salvata. Nessun agente verrà avviato automaticamente.
3. **Scegli nuovi percorsi…** Se i percorsi sono cambiati, seleziona il repository e copia la cartella nuovamente nel vault.
4. **Continua… → Scegli copia** · Seleziona i file e il commit stessi. Inserisci il codice privato e scegli la cartella contenente le modifiche.

**Sessione rifiutata. Verifica il ramoscello, la copia e la politica.** Verifica il codice di ritorno, ramo, commit, politica e file selezionati.

**Elimina registrazione** · L'ambiente di lavoro, i codici di ritorno e i backup restano disponibili.

![Gestisci dati · Archivio di Veil](../media/veil-vault-it.png)

<a id="v-vault"></a>

## Gestisci dati · Archivio di Veil

Dizionari salvati, backup e il journal locale. Veil e Guard in modalità standalone usano vault separati.

1. **Strumenti → Gestisci dati… → Esporta…** L'archivio include registri non scaduti. Sposta separatamente i progetti originali, le cartelle agente e le modifiche. Le date di scadenza rimangono invariate. Mostra o copia la chiave, poi salvarla in un posto sicuro.
2. **Ho salvato la chiave → Seleziona la cartella e esporta…** Ogni archivio ha una nuova chiave. La devi per aprire l'archivio. Salva la chiave separatamente dall'archivio.
3. **Importa… → Seleziona un archivio… → Chiave archivio → Verifica l'archivio** · Verifica la chiave e controlla quali record verranno aggiunti prima di importare. Conserva l’archivio originale fino alla verifica dell’esportazione.
4. **Importa** · Apri soltanto archivi propri. L'importazione lascia i progetti inalterati e salta i record identici.

**Pulisci tutto…** Questa operazione elimina tutti i dizionari, i backup e gli eventi in questo vault di Veil. Non potrai più riprendere queste sessioni né annullare le scritture con questi backup. Le cartelle condivise e i file ZIP separati resteranno al loro posto. Digita la parola indicata solo se intendi cancellare l’intero archivio protetto.

**Chiave errata, file danneggiato o formato archivio incompatibile.** Verifica l'accesso alla chiave e all'archivio. Fai una copia di sicurezza prima del recupero.

![Gestisci dati · Archivio di Veil](../media/veil-vault-it.png)

<a id="v-diagnostics"></a>

## Diagnostica · Reporti

Controlla lo stato del sistema prima di un’attività lunga. Se mancano le stime, verifica il contatore dei token prima di modificare i criteri di mascheramento.

1. **Diagnostica** · Questa verifica del vault analizza fino a un singolo record. Esporta l'archivio per verificare tutti i record.
2. **Diagnostica JSON…** Verifica solo risultati e conti. Nessun percorso, contenuti dei file o chiavi.
3. **Report → Dettagli del contenuto** · Apri il rapporto dopo aver preparato la copia. Scegli solo le cifre da condividere. Per una nota breve scegli TXT.
4. **Formatta · PDF / TXT** · Percorsi, codice e chiavi esclusi. Il file esportato non è criptato.

**Veil → Invia Feedback…** Descrivi il problema senza comandi, codice o markup. Il tuo feedback va al developer. Nessun file o log è allegato.

![Verifica della privacy · Motivi per il salto](../media/veil-audit-it.png)

<a id="v-updates"></a>

## Integrità app · Aggiornamenti Veil

Se la vecchia versione di Veil non si aggiorna, installa una volta a mano la versione attuale. Salva i dizionari, esci da Veil e sostituisci l’app in Applicazioni. Riaprila e verifica la versione.

Salva i dizionari e chiudi il progetto prima di aggiornare. Consulta le verifiche per la versione installata.

1. **Veil → Sicurezza e Privacy → Verifica localmente** · I reporti sono disponibili solo quando pubblicati per questa versione. Firma valida non garantisce la privacy.
2. **Confronta con GitHub** · GitHub riceve una richiesta per l'etichetta di versione. I checksum vengono confrontati su questo Mac.
3. **Controlla aggiornamenti…** Veil si avvia soltanto quando non è aperto un progetto. I controlli di aggiornamento non inviano file o dizionari a GitHub.

I checksum non coincidono. Ferma il condivisione dei progetti e reinstalla la versione firmata.

**Modalità offline** · I controlli di rete e la consegna dei feedback sono sospesi. Puoi comunque verificare il segno in maniera locale. Solo questo app è offline. Gli agenti, i browser, i servizi del sistema e gli altri applicativi possono ancora connettersi.

![Modalità offline](../media/veil-privacy-it.png)

<a id="connected"></a>

## Proteggi la sessione con Guard

1. Apri versioni compatibili dei due applicativi sotto lo stesso utente macOS. Prepara una copia nascosta esterna al repository originale.
2. Seleziona **Proteggi questa sessione con Guard**. Attendi la conferma e verifica l'ID sessione in Agent Pulse. Controlla lo stato effettivo del snapshot prima di dipendere dalla ripristinazione.
3. Per un [handoff](../media/veil-guard-it.png), salva prima gli altri dizionari attivi. Seleziona **Trasferisci a Guard**. L'app ricevente riutilizza la copia e gli alias. Verifica nuovamente la tua selezione. Il permesso di scrittura non viene trasmesso.
4. Verifica le modifiche proposte in Guard. Controlla i percorsi e effettua una copia di sicurezza prima di approvare un'operazione di scrittura, o salva separatamente. Se lo spazio disponibile è ridotto o il file originale è stato modificato, interrompi e valuta nuovamente la situazione.

![Proteggi la sessione con Guard](../media/veil-guard-it.png)

<a id="recovery"></a>

## Continuare dopo una pausa

Usa **Health Check** per verificare Git, le politiche locali, il tokenizer e il recupero prima di un compito lungo. In **Tools → Masking policy → Advanced privacy**, scegli come vengono assegnati i nomi. Una nuova preparazione genera alias freschi. Riapri una sessione esistente per mantenere il suo dizionario.

In **Strumenti → Amministra i dati…**, esporta il vault e conserva la chiave separatamente. Verifica l'archivio prima di eliminare i dati. Se una sessione è stata interrotta, riapri il ricevimento e controlla il commit e lo spazio di lavoro prima di importare le modifiche.

![Gestisci dati · Archivio di Veil](../media/veil-vault-it.png)

<a id="shortcuts"></a>

## Scorciatoie e preferenze

Usa queste scorciatoie nell’app. Prima chiudi le finestre di dialogo. La ricerca riguarda l’elenco attuale.

- `⌘O` · Scegli repository
- `⌘K` · Trova un comando
- `⌘F` · Cerca

### Tema

Sistema · Chiaro · Scuro · MIL

### Veil → Controlla aggiornamenti…

Termina le attività e salva il lavoro prima di aggiornare. Riapri l’app da Applicazioni e verifica la versione.

### Veil → Invia Feedback…

Indica versione, passaggi e risultato previsto. Rimuovi percorsi privati, chiavi e testo del progetto prima dell’invio.

![Veil](../media/veil-home-it.png)

<a id="accessibility"></a>

## Accessibilità

**Tema → Accessibilità** · Scegli un profilo per la visione dei colori o la modalità monocromatica. Attiva le forme e aumenta il contrasto. Ogni app ha impostazioni proprie.

**Tavolozza colori**

- Protanopia · rosso

- Deuteranopia · verde

- Tritanopia · blu

- Monocromatico

- Usa forme e motivi

- Aumenta contrasto

![Accessibilità](../media/veil-accessibility-it.png)

<a id="terminal"></a>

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

![Prompt · Codex CLI](../media/veil-prompt-it.png)

<a id="cli-reference"></a>

## Guida alla CLI

Esegui gli esempi nel Terminale. Sostituisci i segnaposto in maiuscolo con i tuoi valori. Racchiudi tra virgolette i percorsi con spazi.

Lavora nel repository Moonpost. Usa un ramo locale e percorsi relativi. Mantieni riservati ricevute, ID e differenze.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

| Comando | Risultato |
| --- | --- |
| `--version` · `--help` | Controlla la versione installata e gli argomenti accettati. |
| `scan` | Analizza fino a 12.000 byte UTF-8 dall’ingresso standard. |
| `audit FOLDER [LOCAL_BRANCH]` | Esamina una cartella o il commit di un ramo. Verifica gli elementi ignorati anche in caso di esito positivo. |
| `branches REPO` · `files REPO BRANCH` | Elenca i rami con i relativi commit o i file selezionabili. |
| `scope REPO BRANCH ROOT FILE...` | Stima le dipendenze entro la selezione. |
| `preview REPO BRANCH FILE...` | Controlla il contenuto mascherato e confronta i token. |
| `privacy REPO BRANCH FILE...` | Consulta il riepilogo dei rischi. Verifica manualmente i file. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Salva un riepilogo in un nuovo file. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Crea una cartella di lavoro o uno ZIP non cifrato. Conserva separatamente la ricevuta. |
| `connected` · `run REPO BRANCH [FILE...]` | Verifica Guard e passa l’attività tramite ingresso standard. Codex si avvia direttamente dopo l’approvazione. Gli altri client supportati usano un codice monouso. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Le verifiche locali richiedono l’approvazione e possono eseguire codice del progetto. |
| `undo REPO BACKUP_ID` | Controlla prima l’anteprima dell’annullamento. La conferma scrive le modifiche. |
| `sample PARENT WIDTH HEIGHT` | Genera file di prova. |
| `--consent diagnostics` | Mostra i dati diagnostici aggregati con il consenso dell’utente. |
| `mcp-config` | Mostra la configurazione del client. Riavvialo dopo le modifiche. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Server locale con ingresso e uscita standard. Control-D conclude una prova manuale. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Una verifica riuscita genera un rapporto. Controlla `flagged`, `skipped`, `truncated`, `detailsOmitted`. Confronta la cartella con il ramo per individuare modifiche locali.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Indica le opzioni prima del comando. Dopo l’esportazione riutilizza lo stesso commit, gli stessi file, le stesse impostazioni e la stessa ricevuta privata. Ricontrolla il piano se cambia. Non automatizzare mai l’approvazione.

| Comando | Risultato |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Esamina le modifiche o salva separatamente i file ripristinati. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Leggi il piano. Approva solo l’hash esatto che hai verificato. L’applicazione modifica l’originale. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Leggi l’attività dall’ingresso standard. Controlla l’anteprima prima di inviarla a Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Ripristina i nomi nella risposta letta dall’ingresso standard. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Salva, elenca, riprendi o trasferisci le sessioni per la revisione. La revoca impedisce il recupero della sessione. |

### Opzioni

`veil [OPTIONS] COMMAND [ARGS...]`

| Opzioni | Risultato |
| --- | --- |
| `policy JSON` · `--policy JSON` | Mantieni la stessa politica per tutta la sessione. |
| `--ultra` · `--agent NAME` | Alias brevi o una copia per destinatario. |
| `--compiler` · `--stub PATH` | Richiedi verifiche del compilatore o un sostituto fisso per una dipendenza. |
| `--decisions JSON` | Decisioni locali sui file e sui nomi. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Seleziona percorsi o modifiche numerate da zero. Unisci solo le modifiche che non si sovrappongono. |
| `--approve DIGEST` | Vincola l’approvazione all’hash visualizzato. |
| `--codex PATH` | Eseguibile Codex locale attendibile. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

### Esempio · --policy

Conserva il file JSON fuori dal progetto e indica il percorso. Le regole del computer possono imporre limiti più severi.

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

![veil --help](../media/cli.png)

<a id="mcp-tools"></a>

## Strumenti MCP

I client possono inoltrare i risultati. Non includere segreti negli argomenti.

Mostra la configurazione del client. Riavvialo dopo le modifiche.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Accesso | Risultato |
| --- | --- |
| `veil_status` | Livello di accesso e versione. |
| `veil_scan {"text":"demo@example.invalid"}` | Analizza il testo fornito, fino a 12.000 byte UTF-8. Il client vede già questo testo. |

### veil_privacy

Selezione fissa all’avvio. Riavvia il server per cambiare i file.

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Risultato |
| --- | --- |
| `veil_privacy` | Consulta il riepilogo dei rischi. Verifica manualmente i file. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Testo o PDF in base64. |

### --share-masked

Consenti la lettura del contenuto mascherato solo dopo la verifica e con `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

| MCP | Risultato |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Elenca gli alias e leggi tramite ID. Per continuare, passa `nextOffset` come `offset`. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

| MCP | Risultato |
| --- | --- |
| `veil_connected` | Verifica il collegamento a Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Accetta il trasferimento entro tre minuti o inizia con un’attività senza segreti. Conferma in locale. |
| `veil_files` · `veil_read {"id":"1"}` | Elenca gli alias e leggi tramite ID. Per continuare, passa `nextOffset` come `offset`. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Invia in memoria l’intero file mascherato. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Testo o PDF in base64. |
| `veil_review` · `veil_end` | Invia alla revisione senza applicare o scarta le modifiche in sospeso. |

Inizia con `veil_start` o `veil_accept`. Mantieni aperto lo stesso server fino alla revisione. Conferma di nuovo l’accesso dopo 15 minuti di inattività. Un arresto anomalo fa perdere le modifiche in memoria. Se Guard si riavvia, verifica l’istantanea e apri una nuova sessione.

Le impostazioni valgono solo per questo server. Controlla separatamente gli altri permessi del client per i file e la shell.

### Se manca uno strumento

Cambia gli argomenti nella voce esistente senza aggiungere altri server. Riavvia il client e verifica gli strumenti. Controlla il percorso dell’eseguibile dopo gli aggiornamenti. Per disconnetterti, elimina la voce e riavvia il client.

![Proteggi la sessione con Guard](../media/veil-guard-it.png)

<a id="offline"></a>

## Modalità offline

Apri **Veil → Sicurezza e Privacy** per vedere cosa rimane sul tuo Mac, quando l'app si connette e come controllare la versione installata. Attiva il **modalità offline** per sospendere i controlli aggiornamenti, i download, i controlli di integrità remota e il feedback. Puoi comunque verificare la firma locale. Un agente con accesso al tuo progetto originale può ancora leggerlo.

Attivarlo separatamente in ogni app. Non isola altri agenti, browser o servizi del sistema. Disattivarlo per ricevere nuovi aggiornamenti.

![Modalità offline](../media/veil-privacy-it.png)

<a id="cancel"></a>

## Controlla un compito in esecuzione

- Leggere un repository, scansione dei dettagli privati e preparazione di una copia mostra lo stato attuale, un spinner e il tempo trascorso. Premi Cancella o Invio per uscire da un'analisi in sospeso. Un risultato tardivo non può riaprire un panello disattivato né sovrascrivere una selezione più recente.
- Le finestre di revisione del CLI e dell'MCP mostrano il tempo residuo. Veil rifiuta una richiesta di contesto nascosto dopo 120 secondi senza approvazione o se il suo client MCP si disconnette.
- Dopo aver fermato un agente, attendi il termine del suo processo prima di riutilizzare la cartella. Verifica la connessione di Guard prima di avviare un altro run protetto.

![Gestisci dati · Archivio di Veil](../media/veil-vault-it.png)

<a id="release"></a>

## Note di rilascio

[Note di rilascio · v0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1)

[Per agente · Confronta agenti](#v-recipients) · Aggiorna entrambe le copie, scegli due agenti e filtra le modifiche diverse o i file modificati da uno solo. Verifica i nomi ripristinati e mostra gli spazi. Una copia mancante non dimostra l’assenza di modifiche. Il confronto è in sola lettura. Torna alla copia scelta, ricontrolla le modifiche e conferma quelle desiderate nel piano del progetto.

### Installa


Usa il DMG firmato su Apple Silicon con macOS 14 o successivo. L'app utilizza anche il DMG per gli aggiornamenti automatici. Il file ZIP contiene lo stesso programma per un'installazione manuale. Per verificare l'immagine del disco, scarica `SHA256SUMS` nello stesso cartella e esegui questo comando lì.

```sh
grep '  Veil-0.25.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Nessuna scansione garantisce la riservatezza al 100%. Prima di condividere il codice mascherato e le istruzioni, rileggili personalmente.

![Confronta agenti](../media/veil-proposals-it.png)
