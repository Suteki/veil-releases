# Veil 0.25.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · **Italiano** · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Guida utente](https://suteki.github.io/veil/0.25.1/it/)** · [README](README.it.md)

Veil prepara una copia mascherata dei file Swift e TypeScript selezionati da un singolo commit Git. Fornisci all'agente la copia mascherata, poi verifica le modifiche con i nomi originali ripristinati.

## Novità della versione 0.25.1

- **Verifica della privacy → Esclusioni progetto → Usa le regole di .gitignore** · Le regole valgono anche nelle sottocartelle e per i file tracciati da Git. Deseleziona l’opzione per controllare anche questi file.
- CLI · `veil --no-gitignore audit ./`

Se una versione precedente non trova questo aggiornamento, salva i dizionari ed esci da Veil. Scarica il DMG di questa versione, sostituisci Veil in Applicazioni e riaprilo. Per gli aggiornamenti successivi usa la funzione integrata.

## Controlli di sicurezza e privacy

**Test** · 182 superati · 5 saltati

**Sicurezza e privacy** · 8/8 · `veil-privacy-0.25.1.zip`

## Scegli cosa condividere

- Analizza una cartella o un ramos locale in cerca di dettagli sensibili. Aggiungi termini proiettali e esporta un rapporto in formato PDF o TXT.
- Seleziona solo i file necessari per una task. Genera alias freschi per sessione o dizionari separati per ogni agente. Confronta le stime dei token Ultra con quelli originali e standard di masking.
- Esamina la task di uscita e il codice. Verifica le modifiche proposte localmente e salvalle separatamente prima di decidere cosa committere.
- Usa Veil da solo o connettilo a AI Integrity Guard per snapshot e rollback.

## Controlla un compito in esecuzione

- Leggere un repository, scansione dei dettagli privati e preparazione di una copia mostra lo stato attuale, un spinner e il tempo trascorso. Premi Cancella o Invio per uscire da un'analisi in sospeso. Un risultato tardivo non può riaprire un panello disattivato né sovrascrivere una selezione più recente.
- Le finestre di revisione del CLI e dell'MCP mostrano il tempo residuo. Veil rifiuta una richiesta di contesto nascosto dopo 120 secondi senza approvazione o se il suo client MCP si disconnette.
- Dopo aver fermato un agente, attendi il termine del suo processo prima di riutilizzare la cartella. Verifica la connessione di Guard prima di avviare un altro run protetto.

## Provalo

Usa i [sette file di Moonpost](examples/moonpost.zip) per verificare un ramo, mascherare un calcolo e confrontare tre proposte. La guida spiega come conservare il dizionario, trasferire una sessione e salvare una proposta senza modificare il codice originale.

## Lingue

L'interfaccia, gli avvisi, i report, le guide e i demo di Moonpost sono disponibili in tutti i 15 linguaggi. Usa i collegamenti nella parte superiore di questa pagina per cambiare lingua.

## Installa

Usa il DMG firmato su Apple Silicon con macOS 14 o successivo. L'app utilizza anche il DMG per gli aggiornamenti automatici. Il file ZIP contiene lo stesso programma per un'installazione manuale. Per verificare l'immagine del disco, scarica `SHA256SUMS` nello stesso cartella e esegui questo comando lì.

```sh
grep '  Veil-0.25.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Nessuna scansione garantisce la riservatezza al 100%. Prima di condividere il codice mascherato e le istruzioni, rileggili personalmente.
