# Istruzioni per Codex — VITIS

## Progetto

VITIS è un progetto editoriale e software per spiegare il vino attraverso entità, misure, relazioni e fonti scientifiche. Leggi `vision.md`, `architecture.md`, `data-model.md` e `docs/development-guide.md` prima di cambiare direzione o introdurre nuovi concetti strutturali. Consulta `docs/decision-log.md` prima di modificare un comportamento già corretto.

## Principi permanenti

- Mantieni distinti vitigno, specie, territorio, denominazione, annata, pratica enologica, proprietà e percezione sensoriale.
- Preferisci spiegazioni causali e variabili misurabili a classificazioni ridondanti o aggettivi non definiti.
- Tratta il testo in etichetta come punto di accesso e come dichiarazione da registrare; collegalo a vitigno, denominazione, territorio o annata solo con risoluzione esplicita, mantenendo distinti i livelli.
- Collega le proprietà del vino a sito, altitudine, condizioni dell'annata, pratiche colturali e processi solo con fonti e contesto. Non dedurre pratiche o cause da un nome geografico; lascia i dati mancanti come ignoti.
- Nei confronti fra vini mostra variabili note, differenti e mancanti. Non attribuire differenze a una singola causa quando le variabili interagiscono o le evidenze non isolano l'effetto.
- Non inventare dati, fonti, DOI, risultati sperimentali o relazioni scientifiche. Marca gli esempi come illustrativi.
- Collega affermazioni e misurazioni a fonti e contesto; conserva unità, metodo e limiti disponibili.
- Usa identificatori stabili e riferimenti espliciti. Evita duplicati causati da sinonimi o varianti ortografiche.
- Mantieni separati contenuti editoriali, dati strutturati e logica dell'applicazione.
- Segui l'architettura Astro e GitHub Pages adottata per la V0; Cloudflare Workers Static Assets, Workbox, Cytoscape.js e Pagefind sono opzioni per fasi successive, da introdurre solo con una necessità concreta e documentata.
- Non servire mai pagine o contenuti dalla Cache API come fallback offline. I documenti e l'identificatore di build devono arrivare dalla rete; se la versione non si può verificare, l'interfaccia deve restare bloccata invece di mostrare contenuti forse obsoleti.
- Progetta interfacce accessibili, responsive e comprensibili anche senza grafo interattivo.
- Non inserire segreti, credenziali o dati personali nei file versionati.

## Metodo di lavoro

- Prima di modificare, ispeziona i file interessati e le istruzioni locali applicabili.
- Fai cambiamenti circoscritti alla richiesta e preserva il lavoro preesistente.
- Aggiorna la documentazione quando una decisione architetturale o del modello dati cambia.
- Quando correggi un problema, registra sintomo, causa, correzione e verifica in `docs/decision-log.md`; aggiungi una regola preventiva in questa guida se il problema potrebbe ripetersi.
- Mantieni le modifiche piccole e compatibili. Prima di sostituire una libreria, una strategia di cache o il flusso di deploy, descrivi il motivo e le conseguenze nella documentazione.
- Non ripristinare cache offline per HTML: è una scelta deliberata di freschezza. In assenza di rete l'interfaccia deve bloccare i contenuti.
- Prima di pubblicare, controlla il workflow Pages, la build, l'identificatore di versione e le annotazioni della run; dopo il deploy verifica il sito live.
- Non aggiungere dipendenze o infrastrutture senza una necessità concreta.
- Riporta con chiarezza cosa è stato cambiato e quali verifiche sono state eseguite.
