# VITIS — Guida di sviluppo

Questa guida è il punto di partenza per persone e agenti che modificano VITIS. Le regole qui descritte preservano le decisioni già verificate e riducono le regressioni.

## Documenti da consultare

1. `AGENTS.md` — vincoli permanenti per agenti di sviluppo.
2. `vision.md` — obiettivo, utenti e metodo scientifico.
3. `architecture.md` — architettura e distribuzione.
4. `data-model.md` — concetti, fonti, relazioni e misure.
5. `docs/decision-log.md` — motivazioni e problemi corretti nel tempo.

Se una modifica contraddice una decisione registrata, non applicarla in silenzio: spiega la necessità, valuta l'impatto e aggiorna il registro insieme alla modifica.

## Struttura corrente

```text
src/layouts/                 Layout e controlli globali, incluso il controllo versione
src/pages/                   Pagine Astro statiche
src/pages/manuale/           Capitoli del manuale e pagina indice
public/manifest.webmanifest   Metadati installazione PWA
public/illustrazioni/         Illustrazioni originali SVG
public/foto/                  Fotografie con attribuzione e licenza
public/service-worker.js      Cache degli asset immutabili e richieste di rete
public/version.json           Identificatore di sviluppo; il workflow lo sostituisce in build
.github/workflows/deploy.yml  Build e pubblicazione su GitHub Pages
vision.md                     Visione del prodotto
architecture.md               Decisioni architetturali correnti
data-model.md                 Modello della conoscenza scientifica
```

Astro genera il sito in `dist/`. `astro.config.mjs` ricava il `base` dal repository GitHub; i link interni devono usare `import.meta.env.BASE_URL` normalizzato con lo slash finale. Non codificare `/vitis/` nei componenti: il sito deve funzionare anche come sito utente `utente.github.io`.

## Sviluppo locale

Richiedi Node.js 22, quindi:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

La build pubblica usa lo SHA del commit come `PUBLIC_BUILD_ID` e lo scrive anche in `public/version.json`. In locale, entrambi usano `development`. Se cambi il processo di stamping, mantieni identici i due identificatori e prova la build con il percorso base di un project site.

## Invarianti di freschezza PWA

Queste regole sono requisiti, non semplici preferenze:

- Le navigazioni HTML e `version.json` devono arrivare dalla rete con `cache: 'no-store'`.
- Non aggiungere `caches.match()` come fallback per documenti, pagine o contenuti editoriali.
- Se la rete manca o la versione non si può verificare, mostra l'avviso e mantieni nascosto il contenuto.
- La Cache API può conservare solo asset Astro con hash nel nome (`/_astro/…hash…`). Questi URL identificano contenuti immutabili.
- Non riutilizzare cache con chiavi generiche per altri siti sullo stesso origin. Cancellare solo cache con prefisso `vitis-`.
- La cache name del service worker e `public/version.json` devono essere stampati con lo stesso `GITHUB_SHA` della build.
- La registrazione del service worker deve mantenere `updateViaCache: 'none'`; l'attivazione deve rimuovere le cache VITIS precedenti e aggiornare le finestre VITIS controllate.
- Modifiche al worker non sostituiscono il controllo della versione della pagina: entrambi sono necessari.
- La richiesta di verifica della versione deve avere un timeout e il pulsante Riprova deve poter sostituire una richiesta rimasta sospesa.

La scelta di bloccare i contenuti offline è intenzionale: offline non si può sapere se una copia locale è l'ultima. Non reintrodurre l'accesso offline senza una decisione esplicita che accetti e descriva il rischio di contenuti precedenti.

## Procedura prudente per ogni modifica

1. Controlla `git status` e i file pertinenti; conserva modifiche già presenti.
2. Cerca decisioni o correzioni simili in `docs/decision-log.md`.
3. Cambia il minor numero possibile di file e mantieni i riferimenti stabili.
4. Per modifiche software esegui `npm run build`; per modifiche alla pubblicazione controlla anche il workflow GitHub Actions.
5. Aggiorna README, guide o registro se cambia un comportamento, una decisione, una procedura o un limite.
6. Dopo un push, verifica il risultato della run e il sito pubblicato. Una build verde da sola non prova che Pages stia servendo l'artefatto atteso.

Non dichiarare una verifica non eseguita. Se la verifica remota non è disponibile, indica il limite e lascia istruzioni riproducibili.

## Contributi al manuale

- Mantieni la progressione causale del percorso: organismo e ambiente, uva, trasformazioni, vino e percezione.
- Collega le affermazioni verificabili a riferimenti bibliografici vicini nel testo e descrivi le fonti in fondo al capitolo.
- Preferisci fonti primarie, istituzionali o universitarie; indica quando una fonte tratta un contesto locale e non generalizzarne i valori.
- Distingui fatti, spiegazioni introduttive e limiti. Non inserire misure o intervalli senza matrice, metodo, condizioni e fonte.
- Parti dal nome effettivamente riportato in etichetta; conserva il testo originale e lo stato di risoluzione prima di collegarlo a entità del modello.
- Tieni distinte dichiarazione d'etichetta, geografia della denominazione, sito/appezzamento, quota misurata, condizioni dell'annata e pratiche colturali. Non trasformare un dato mancante in un'inferenza.
- Quando confronti vini A e B, mostra variabili comuni, differenze documentate e informazioni assenti; non attribuire causalità a una sola variabile senza evidenza che ne isoli l'effetto.
- Usa elementi HTML semantici, titoli gerarchici, collegamenti descrittivi e testi comprensibili senza elementi grafici o interattivi.
- Aggiungi immagini e animazioni solo quando chiariscono un concetto; fornisci testo alternativo, didascalia e una spiegazione testuale equivalente. Rispetta `prefers-reduced-motion`; ogni video deve avere sottotitoli o trascrizione e indicare la fonte.
- Il capitolo iniziale è `src/pages/manuale/la-vite.astro`; aggiungendo un capitolo, collegalo anche all'indice `src/pages/manuale/index.astro`.
- Le illustrazioni locali vivono in `public/illustrazioni/`; trattale come schemi didattici se non rappresentano misure o morfologia in scala.
- Le foto riusate devono avere licenza verificata, attribuzione visibile vicino all'immagine e voce in `docs/media-credits.md`; usale per mostrare contesti e pratiche, non come prova di effetti sul vino.

## Pubblicazione

- Branch di pubblicazione: `main`.
- Hosting: GitHub Pages, fonte configurata come **GitHub Actions**.
- Workflow: `.github/workflows/deploy.yml`.
- Versione pubblicata: commit SHA, esposto in `version.json` e nel meta `vitis-build-id`.
- Dopo il deploy verifica commit, stato build/deploy, annotazioni e pagina live.

Le GitHub Actions sono fissate alle release Node 24 verificate nel registro tecnico. Aggiornare una major richiede una build e un nuovo controllo delle annotazioni.

## Accessibilità e leggibilità per agenti

- Usa HTML semantico, titoli gerarchici, label esplicite e navigazione da tastiera.
- Progetta prima per la consultazione rapida da telefono: corpo testo almeno 18 px, metadati almeno 16 px, controlli ampi e azioni principali evidenti. Non ridurre testo essenziale per farlo rientrare in una scheda.
- La home deve aiutare a leggere un'etichetta e orientarsi al tavolo: distingui ciò che il nome permette di sapere da ciò che richiede dati verificati sulla bottiglia.
- Mostra le immagini quando aiutano a riconoscere o confrontare un fenomeno; usa didascalie e testo alternativo informativi, senza usare immagini come prova di un'affermazione.
- I grafi e le visualizzazioni devono avere una rappresentazione testuale accessibile.
- Scrivi la documentazione in italiano semplice, definisci gli acronimi al primo uso e collega i file con percorsi relativi.
- Preferisci decisioni esplicite, invarianti e comandi riproducibili a conoscenze implicite nella cronologia della chat.
- Quando chiudi un problema, registra il sintomo osservato, la causa concreta, la soluzione applicata, la prova eseguita e ciò che resta impossibile garantire.
