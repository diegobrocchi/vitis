# VITIS — Architettura

## Decisioni di base per VITIS 1.0

- **Applicazione:** Astro, con generazione statica delle pagine consultabili.
- **Contenuti editoriali:** Markdown o MDX per il manuale.
- **Conoscenza strutturata:** JSON o YAML validati da schemi versionati nel codice.
- **Versionamento:** GitHub, con modifiche e revisioni tracciate.
- **Qualità continua:** GitHub Actions per compilazione e controlli automatici.
- **Hosting V0:** GitHub Pages per il sito statico. Cloudflare Workers Static Assets resta un'opzione se serviranno funzioni dinamiche, controlli al bordo o un deployment non coperto da Pages.
- **Freschezza V0:** pagine e versione sono network-only; si mettono in cache soltanto asset Astro content-hash. Se la rete manca, l'app non mostra contenuti salvati.
- **Grafi:** Cytoscape.js per visualizzazioni interattive delle relazioni.
- **Ricerca:** Pagefind per l'indice del contenuto pubblicato.

Le scelte di hosting e PWA sopra sono implementate nella V0. Le versioni delle dipendenze sono registrate nel lockfile; le strategie di cache possono evolvere con la quantità di contenuti.

## Struttura logica

```text
src/
  content/              Manuale e contenuti editoriali
  data/                 Entità, relazioni, misurazioni e fonti
  components/           Componenti riusabili
  layouts/              Strutture di pagina
  pages/                Rotte Astro
  lib/                  Validazione, ricerca e trasformazioni
public/                 Asset statici e risorse pubbliche
```

La struttura è indicativa e può essere adeguata allo starter Astro scelto, mantenendo separati contenuti, dati e interfaccia.

## Flusso di pubblicazione

1. Un contributo aggiorna contenuti o dati in un ramo Git.
2. La revisione controlla significato, fonti e coerenza strutturale.
3. GitHub Actions esegue validazione e build.
4. Una modifica approvata sul ramo `main` attiva il deployment su GitHub Pages tramite GitHub Actions.

## Aggiornamenti e cache

Le navigazioni HTML e `version.json` passano direttamente alla rete con `cache: no-store`; non esiste un fallback HTML nella Cache API. Gli asset sotto `/_astro/` sono riutilizzabili solo quando il nome contiene l'hash del contenuto. A ogni pubblicazione il workflow incorpora lo SHA del commit nel service worker e in `version.json`. La registrazione usa `updateViaCache: none`, richiede un controllo all'avvio e al ritorno in primo piano e aggiorna le pagine aperte quando rileva una nuova versione.

Se la rete non è disponibile o non è possibile verificare `version.json`, l'app nasconde i contenuti e chiede di riconnettersi. L'accesso offline ai contenuti non è supportato: servire una copia offline implicherebbe accettare che possa essere precedente alla versione pubblicata.

## Ricerca e grafi

Pagefind indicizza le pagine generate e i metadati di ricerca esposti nel markup. I dati del grafo vengono validati in fase di build; Cytoscape.js carica soltanto il sottoinsieme necessario alla vista richiesta, con una rappresentazione testuale accessibile come alternativa.

## Esplorazione a partire dall'etichetta

Il percorso di consultazione futuro parte dal testo di un'etichetta e risolve i termini dichiarati in entità del modello (cultivar, denominazione, territorio, annata, produttore). Da lì permette di seguire collegamenti documentati a sito/appezzamento, altitudine misurata, condizioni della stagione, pratiche di coltivazione, composizione dell'uva, vinificazione e proprietà del vino. Il testo in etichetta, la descrizione del sito e le affermazioni causali sono oggetti distinti, con provenienze diverse.

Il confronto fra due vini evidenzia dati comuni, differenze e campi ignoti. Non attribuisce una differenza a quota, zona o tecnica sulla sola base di una correlazione o di una descrizione d'etichetta; le misure si confrontano solo con unità, matrice, metodo e contesto compatibili. Il data model è definito in `data-model.md`.

## Vincoli

- Preferire generazione statica e dipendenze client minime.
- Non duplicare la fonte canonica degli stessi dati in contenuti generati a mano.
- Non esporre segreti o credenziali nel repository o negli asset pubblici.
- Rendere riproducibili build e controlli tramite comandi documentati.
- Considerare accessibilità, navigazione da tastiera e leggibilità come requisiti delle viste interattive.
