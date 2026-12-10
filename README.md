# VITIS

VITIS è una guida visuale al vino, in costruzione. La V0 è una PWA statica in italiano, realizzata con Astro e pubblicata su GitHub Pages.

## Uso al tavolo

Inserisci il nome letto sulla bottiglia o sulla carta. VITIS propone tre indizi sensoriali da osservare e spiega perché potrebbero contare, collegandoli a vitigno, uva, vigneto e vinificazione. Se non esiste ancora una scheda verificata per quella bottiglia, la pagina lo dichiara: il suggerimento resta una guida generale e non una previsione del gusto.

## Avvio locale

Richiede Node.js 22.

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

La build statica viene generata in `dist/`.

## Pubblicazione su GitHub Pages

1. Crea un repository GitHub e collega questo repository locale come `origin`.
2. Pubblica il ramo `main` su GitHub.
3. Nel repository GitHub apri **Settings → Pages** e scegli **GitHub Actions** come fonte di pubblicazione.
4. Il workflow `.github/workflows/deploy.yml` compila e pubblica il sito a ogni push su `main`.

La configurazione Astro ricava automaticamente il percorso base dal nome del repository, quindi funziona sia per un sito `utente.github.io` sia per un progetto `utente.github.io/nome-repository/`.

## PWA e aggiornamenti

Il manifest e il service worker sono in `public/`. Le pagine HTML e il file `version.json` vengono sempre richiesti alla rete; il service worker non restituisce pagine salvate come fallback. In assenza di rete, VITIS mostra un messaggio e non visualizza contenuti potenzialmente vecchi. Solo gli asset Astro con nome content-hash vengono conservati in cache.

Ogni build pubblicata porta l'identificatore del commit. L'app lo confronta con `version.json` all'avvio, al ritorno in primo piano e ogni 30 secondi mentre è aperta; se trova una build più recente, la ricarica. Il service worker verifica gli aggiornamenti senza usare la cache HTTP e riapre i client VITIS quando si attiva una nuova build.

Il pulsante **Installa app** avvia il prompt nativo nei browser compatibili. Su iPhone e iPad mostra i passaggi per usare **Condividi → Aggiungi alla schermata Home**, perché Safari non espone un prompt di installazione richiamabile dal sito.

## Ambito della V0

L'orientamento iniziale è generale e non interroga ancora un catalogo di vini o bottiglie. La pagina “Vitigni” offre un repertorio visivo iniziale; manuale scientifico, ricerca con dati strutturati, confronto fra etichette, archivio bibliografico completo e backoffice sono fasi successive. I contenuti attuali non presentano dati sperimentali specifici senza fonti.

## Documentazione del progetto

- [Guida di sviluppo](docs/development-guide.md): struttura, flusso di lavoro, regole anti-regressione e accessibilità.
- [Registro tecnico](docs/decision-log.md): decisioni, problemi risolti e verifiche delle versioni pubblicate.
- [Istruzioni per gli agenti](AGENTS.md): vincoli permanenti e ordine di lettura.
