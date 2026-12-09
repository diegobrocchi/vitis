# VITIS — Architettura

## Decisioni di base per VITIS 1.0

- **Applicazione:** Astro, con generazione statica delle pagine consultabili.
- **Contenuti editoriali:** Markdown o MDX per il manuale.
- **Conoscenza strutturata:** JSON o YAML validati da schemi versionati nel codice.
- **Versionamento:** GitHub, con modifiche e revisioni tracciate.
- **Qualità continua:** GitHub Actions per compilazione e controlli automatici.
- **Hosting V0:** GitHub Pages per il sito statico. Cloudflare Workers Static Assets resta un'opzione se serviranno funzioni dinamiche, controlli al bordo o un deployment non coperto da Pages.
- **Offline V0:** service worker con cache app shell e pagine statiche; valutare Workbox quando crescono contenuti e strategie di aggiornamento.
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

## Esperienza offline

Workbox deve rendere disponibili le rotte e gli asset essenziali già visitati o inclusi nel precache. Le pagine devono funzionare senza connessione per quanto consentito dai dati statici; le funzioni che richiedono rete devono indicarlo chiaramente. La strategia di aggiornamento della cache deve evitare di lasciare l'utente con contenuti obsoleti senza segnalazione.

## Ricerca e grafi

Pagefind indicizza le pagine generate e i metadati di ricerca esposti nel markup. I dati del grafo vengono validati in fase di build; Cytoscape.js carica soltanto il sottoinsieme necessario alla vista richiesta, con una rappresentazione testuale accessibile come alternativa.

## Vincoli

- Preferire generazione statica e dipendenze client minime.
- Non duplicare la fonte canonica degli stessi dati in contenuti generati a mano.
- Non esporre segreti o credenziali nel repository o negli asset pubblici.
- Rendere riproducibili build e controlli tramite comandi documentati.
- Considerare accessibilità, navigazione da tastiera e leggibilità come requisiti delle viste interattive.
