# VITIS — Registro tecnico e delle attività

Registro sintetico delle scelte e dei problemi già affrontati. Le date sono quelle delle modifiche pubblicate.

## 2026-12-09 — Primo capitolo: biologia della vite

**Contenuto.** Creato il capitolo didattico “La vite” e collegato dall'indice del manuale. Il percorso distingue genere, specie e cultivar, descrive l'architettura perenne, i germogli e le gemme, poi spiega la successione fenologica e il ciclo riproduttivo che integra due stagioni.

**Fonti e limiti.** Le affermazioni sono richiamate nel testo e ricondotte a Kew, OIV, University of Minnesota Extension, New Mexico State University e Cornell. I dati climatici locali della guida del New Mexico sono esplicitamente marcati come non generalizzabili. Il capitolo resta introduttivo e non fornisce indicazioni agronomiche quantitative.

**Verifica.** `npm run build` riuscito con la rotta statica `/manuale/la-vite/`; `git diff --check` senza errori.

## 2026-12-09 — Illustrazioni per la biologia della vite

**Implementazione.** Aggiunta al capitolo una tavola vettoriale originale per collegare visivamente radici, legno permanente, germogli, foglie, viticci e grappolo. Il ciclo riproduttivo biennale è sintetizzato in tre fasi illustrate con un movimento lieve.

**Accessibilità e limiti.** L'immagine ha testo alternativo e didascalia; la sequenza è descritta anche in testo. Il movimento rispetta `prefers-reduced-motion`. La tavola è dichiarata schematica e non in scala, per non confonderla con una tavola botanica o una misura. Nessun video è stato incorporato perché in questo capitolo non è stato selezionato un filmato didattico necessario e verificato; ogni media futuro deve aggiungere comprensione, fonti e alternative accessibili.

## 2026-12-09 — Etichetta come punto d'ingresso, non come spiegazione

**Direzione di prodotto.** Il lettore parte dal testo dell'etichetta e lo segue fino ai fenomeni che possono contribuire alle caratteristiche del vino. La home ora rende esplicita questa direzione; il capitolo sulla vite collega cultivar e dichiarazioni geografiche al sito, all'altitudine, all'annata e alle pratiche colturali documentate.

**Modello.** `LabelObservation` conserva la dicitura letterale e lo stato di risoluzione; `WineLot`, `VineyardSite`, misure di altitudine, pratiche, uva, annata, processi e proprietà rimangono concetti distinti con relazioni e fonti. I confronti A/B rendono visibili dati comuni, differenze e informazioni mancanti.

**Limite causale.** L'etichetta non prova da sola la parcella, la quota o le pratiche adottate. Gli effetti di altitudine e gestione dipendono da cultivar, annata, suolo, clima e altre variabili; non dedurre una causa singola da correlazioni o descrizioni d'etichetta. Vedere `data-model.md` per la forma dei record e le relazioni.

## 2026-12-09 — Fotografie per confrontare contesti e pratiche

**Implementazione.** Aggiunte tre fotografie al capitolo “La vite”: vigneto terrazzato in Valtellina, lavoro manuale tra filari e potatura su tralci sostenuti da fili. Le immagini interrompono la spiegazione testuale e accompagnano i concetti di sito e gestione della vite.

**Attribuzione.** Autori e licenze Creative Commons sono riportati nelle didascalie e in `docs/media-credits.md`. Le foto illustrano esempi localizzati; non dimostrano da sole effetti sul vino e non sostituiscono misure di quota, clima o pratiche specifiche.

**Verifica.** File immagini ispezionati localmente; build Astro riuscita con base `/vitis/`; controllati i tre tag immagine, testi alternativi, attribuzioni, licenze e copia degli asset nella build statica.

## 2026-12-09 — Prima versione statica su GitHub Pages

**Decisione.** Usare Astro statico e GitHub Pages, con GitHub Actions. Cloudflare non serve alla V0: non ci sono API server o funzioni dinamiche che giustifichino un secondo hosting. Il repository è `diegobrocchi/vitis`, branch `main`.

**Problema corretto: percorso base dei project site.** La prima build usava `BASE_URL` senza normalizzare lo slash finale; alcuni link diventavano `/vitismanuale/` e il manifest veniva referenziato come `/vitismanifest.webmanifest`.

**Correzione e prevenzione.** I componenti normalizzano `BASE_URL` con uno slash finale. La build va controllata sia sul root path sia simulando il base `/vitis/`. Non introdurre link interni con il nome del repository codificato a mano.

**Problema corretto: Pages non ancora attivo.** La prima run fallì nello step `Setup Pages` con `Get Pages site failed / Not Found`, perché Pages non era ancora stato abilitato/configurato per GitHub Actions al momento della run. Dopo aver selezionato GitHub Actions nelle impostazioni e rilanciato la run, build e deploy riuscirono.

**Procedura.** Se il primo deploy fallisce con quell'errore, verificare `Settings → Pages → Build and deployment → Source: GitHub Actions`, poi rilanciare la run. Non modificare la build per aggirare un'impostazione di repository mancante.

**Riferimento.** Commit `4bc6e4b`.

## 2026-12-09 — Rimozione avvisi Node 20

**Problema.** Le annotazioni della run segnalavano che checkout, configure-pages, setup-node e upload artifact usavano Node 20, ormai deprecato sui runner.

**Correzione.** Aggiornate le action a `checkout@v7`, `configure-pages@v6`, `setup-node@v7`, `upload-pages-artifact@v5` e `deploy-pages@v5`. La nuova run è riuscita senza annotazioni di deprecazione.

**Prevenzione.** Prima di aggiornare le action, consultare le release ufficiali e controllare il runtime Node dichiarato, incluse le action composite che possono incorporare upload-artifact. Dopo l'aggiornamento verificare le annotazioni della run, non solo il codice di uscita.

**Riferimento.** Commit `fdc0154`.

## 2026-12-09 — Installazione PWA

**Implementazione.** Aggiunto il pulsante che apre il prompt nativo dove disponibile e istruzioni per aggiungere VITIS alla schermata Home su iOS. Aggiunte icone PNG 180, 192 e 512 px, un'icona maskable e metadati Apple.

**Verifica.** Build Astro e deploy Pages riusciti; il pulsante è stato verificato sulla pagina pubblicata.

**Riferimento.** Commit `1ce7296`.

## 2026-12-09 — Blocco contenuti obsoleti

**Problema.** Il vecchio service worker faceva fetch della rete, ma se falliva restituiva `caches.match(request)` o la home in cache. Il network-first riduceva la probabilità di stale, ma non impediva di mostrare contenuti vecchi durante un'interruzione o un errore temporaneo.

**Correzione.** Le pagine e `version.json` passano alla rete con `cache: 'no-store'`; non c'è fallback HTML nella Cache API. Se non si può verificare la versione, l'interfaccia nasconde i contenuti e chiede una connessione. Si memorizzano soltanto asset Astro content-hash. Il workflow stampa il commit SHA nel service worker e in `version.json`; il client confronta i due identificatori all'avvio, al ritorno in primo piano e ogni 30 secondi. Il service worker usa `updateViaCache: 'none'`, rimuove le vecchie cache `vitis-*` e riapre i client VITIS quando si attiva.

**Verifica.** `npm run build` riuscito. La run GitHub Actions per il commit `5578a73` ha completato build e deploy; il `vitis-build-id` della pagina online coincide con `version.json`.

**Rischio residuo esplicito.** Nessun sito può conoscere una nuova versione quando il dispositivo è offline o non ha ancora recuperato il nuovo service worker; inoltre la propagazione della pubblicazione può richiedere tempo. Perciò il contenuto offline è stato sacrificato: il comportamento applicativo è fail-closed, non un'affermazione di garanzia matematica. Dopo questo cambiamento, i dispositivi installati devono riaprire VITIS almeno una volta con rete per aggiornare il worker e rimuovere le cache VITIS precedenti.

**Prevenzione.** Non ripristinare il fallback stale. Prima di modificare il service worker, consultare gli invarianti in `docs/development-guide.md` e provare almeno una navigazione online, la corrispondenza degli SHA e il messaggio di blocco senza rete.

**Riferimento.** Commit `5578a73`.

## 2026-12-09 — Richiesta versione sospesa nel gate PWA

**Sintomo.** Un'installazione mobile restava su “Verifico la versione”; premere “Riprova” non avviava un nuovo controllo.

**Causa.** Il fetch di `version.json` non aveva un timeout. Finché restava pendente, `versionCheckRunning` bloccava le verifiche successive, compreso il clic sul pulsante.

**Correzione.** Il fetch viene interrotto dopo 10 secondi. Riprova annulla una richiesta ancora pendente e accoda un nuovo controllo dopo la sua chiusura. Se la connessione non permette la verifica, il gate rimane chiuso per non mostrare una versione potenzialmente obsoleta.

**Prevenzione.** Ogni futura verifica versione deve avere timeout e retry operativo; una richiesta pendente non deve rendere il controllo irrecuperabile.

## Limite di promessa

La politica impedisce al service worker corrente di restituire HTML dalla propria cache e blocca l'interfaccia se il controllo versione non riesce. Non può aggiornare un telefono scollegato né forzare un browser che non ha ancora eseguito un controllo del service worker. Descrivere sempre questo limite; non usare la parola “infallibile” per aggiornamenti web distribuiti tramite rete/CDN.

## 2026-12-09 — Vitigni nel capitolo La vite

**Decisione editoriale.** La vite tratta l'identità della cultivar e i caratteri della pianta; il capitolo L'uva tratterà composizione e proprietà dell'acino. Il nome varietale è un punto di collegamento utile per leggere un'etichetta, ma non basta a predire il vino: maturazione, ambiente, annata e pratiche colturali contribuiscono al risultato.

**Implementazione.** Aggiunto un riquadro a tre livelli (identità, riconoscimento ampelografico, comportamento) con una transizione esplicita al capitolo successivo. Si conserva il nome dichiarato e si risolvono sinonimi/omonimi solo quando fonti adeguate lo consentono. I descrittori rimandano allo standard OIV già bibliografato.

**Prevenzione delle regressioni.** Non appiattire cultivar, clone, sito o denominazione in un'unica categoria; evitare profili sensoriali deterministici associati al solo vitigno. Mantenere il blocco mobile impilato e la distinzione tra caratteristiche della pianta e composizione dell'uva.

## 2026-12-09 — Repertorio fotografico progressivo dei vitigni

**Decisione editoriale.** La richiesta di completezza è stata tradotta in un catalogo incrementale: il VIVC documenta circa 23.500 varietà, specie selvatiche e linee di selezione; il registro italiano comprende centinaia di voci e cambia nel tempo. La pagina dichiara apertamente che la selezione iniziale non è esaustiva e rinvia ai registri ufficiali. Ogni voce pubblicata ha una fotografia identificata dalla fonte e una scheda con autore, licenza e provenienza.

**Implementazione.** Aggiunta la pagina `manuale/vitigni/` con 12 grappoli fotografati, alt text, didascalia e credito, collegata dal capitolo La vite. Le immagini con licenza Creative Commons sono mantenute localmente per rendere stabile la pubblicazione; i dettagli di attribuzione sono in `docs/media-credits.md`.

**Prevenzione delle regressioni.** Non descrivere questa selezione come esaustiva. Prima di aggiungere varietà, verificare sia che la foto mostri la cultivar nominata sia la relativa licenza e attribuzione. Una foto di un vitigno coltivato in un altro territorio non è prova della sua origine o di una caratteristica enologica.

## 2026-12-09 — CTA per il repertorio dei vitigni

**Aggiornamento.** Il collegamento testuale al repertorio fotografico nel capitolo La vite è stato reso un pulsante a tutta larghezza con etichetta esplicita, contrasto elevato, focus da tastiera visibile e descrizione del contenuto. Rimane un normale link HTML, quindi funziona con tastiera, lettori di schermo e apertura in nuova scheda.

## 2026-12-10 — Home orientata alla consultazione al tavolo

**Sintomo.** La home e le pagine del manuale apparivano come pagine editoriali dense, con caratteri troppo piccoli per consultarle rapidamente da telefono.

**Decisione e correzione.** La home diventa un orientamento pratico per chi ha un'etichetta davanti: campo di ricerca evidente, tre indizi sensoriali da osservare, spiegazione causale e collegamenti a vitigno, uva, vigneto e cantina. Le fonti sono consultabili dalla stessa pagina. La risposta chiarisce che il solo nome non verifica il profilo della specifica bottiglia e suggerisce domande utili al ristorante. L'interfaccia adotta immagini, titoli grandi, testo con dimensione minima leggibile, schede e comandi adatti al tocco; le pagine del manuale ricevono la stessa base tipografica.

**Limite.** In V0 il campo non interroga un catalogo di etichette: offre un orientamento generale e non inventa un profilo specifico. Le affermazioni generali rimandano alle fonti mostrate in pagina.

**Prevenzione delle regressioni.** Conservare il flusso al tavolo come ingresso principale; non riportare il testo essenziale sotto 18 px (metadati 16 px), non presentare una causa come certa senza evidenza e contesto, e mantenere etichetta, cultivar, sito e pratiche come dimensioni distinte. Consultare `docs/development-guide.md` prima di ridurre tipografia o modificare la home.
