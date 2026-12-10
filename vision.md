# VITIS — Visione

## Scopo

VITIS è un ambiente di studio e consultazione scientifica del vino. Aiuta a capire come le proprietà dell'uva e del vino emergono dall'interazione fra biologia, ambiente, composizione chimica, trasformazioni enologiche e percezione sensoriale.

Il punto di partenza è il nome che il lettore incontra sull'etichetta. VITIS lo collega alle entità che quel nome dichiara o identifica e alle variabili che possono contribuire alle caratteristiche del vino: sito e ambiente, altitudine, cultivar, annata, pratiche di coltivazione, trasformazioni e misure del prodotto.

## Primo uso: al tavolo

L'interfaccia deve aiutare una persona che ha davanti una carta dei vini o una bottiglia. Il primo gesto è inserire il nome; la risposta separa tre cose: ciò che si può osservare nel bicchiere, i meccanismi che potrebbero spiegarlo e i dati ancora da chiedere (vitigno, uva, vendemmia, sito e vinificazione). Una caratteristica sensoriale non si attribuisce al solo nome del vino, al vitigno o alla quota senza informazioni e fonti specifiche sulla bottiglia.

Finché VITIS non dispone di una scheda verificata per il vino inserito, l'applicazione offre domande e indizi generali, dichiarando chiaramente il limite. Deve restare utile senza fingere una ricerca o una previsione personalizzata.

Il progetto privilegia modelli esplicativi: descrivere i fenomeni con il minor numero ragionevole di variabili indipendenti, rendendo visibili meccanismi, evidenze, dati mancanti e limiti. L'obiettivo è permettere al lettore di formulare ipotesi motivate e confrontare due vini senza imparare a memoria schede isolate.

## Destinatari

- Studenti e appassionati che vogliono costruire una comprensione progressiva del vino.
- Professionisti che cercano riferimenti strutturati e verificabili.
- Curatori scientifici che contribuiscono contenuti e dati con fonti tracciabili.

## Principio di organizzazione

VITIS non tratta come categorie equivalenti vitigno, territorio, denominazione, annata, pratica enologica e caratteristica sensoriale. Li rappresenta come dimensioni distinte che possono interagire.

L'etichetta è un indice di ricerca, non una spiegazione causale. Il sistema conserva separatamente il testo dichiarato in etichetta, la sua risoluzione a un'entità controllata e le affermazioni documentate sul vino. Un nome geografico, per esempio, non basta da solo a stabilire la parcella, l'altitudine o le pratiche adottate. Le informazioni non disponibili restano esplicitamente ignote; non si completano per supposizione.

Il percorso esplicativo è: **nome in etichetta → identità dichiarate → sito e condizioni di coltivazione → uva e sua composizione → processi enologici → proprietà misurate e percepite**. La relazione è condizionale e multilivello: altitudine, clima, cultivar, annata, suolo, gestione della chioma e vinificazione interagiscono. Non si attribuisce il risultato a una singola variabile senza evidenza adeguata.

Il percorso concettuale va dalle basi ai fenomeni osservabili:

1. specie, genetica, ampelografia e fisiologia della vite;
2. maturazione dell'uva e composizione biochimica;
3. trasformazioni enologiche;
4. composizione e proprietà del vino;
5. percezione sensoriale e descrizione.

## Aree funzionali

1. **Knowledge graph** — entità e relazioni fra organismi, vitigni, molecole, processi, proprietà e territori.
2. **Manuale scientifico** — percorsi didattici e capitoli collegati alle entità del grafo.
3. **Archivio bibliografico** — pubblicazioni, autori, identificatori persistenti e citazioni.
4. **Dati scientifici** — misurazioni, intervalli, unità e condizioni sperimentali.
5. **Esploratore delle relazioni** — grafi, genealogie e percorsi fra concetti.
6. **Ricerca e consultazione** — ricerca per nome, sinonimo, categoria, proprietà, relazione e fonte.
7. **Backoffice editoriale** — inserimento, revisione scientifica e pubblicazione dei contenuti.

## Criteri di qualità

- Ogni affermazione scientifica importante deve poter rimandare a una o più fonti.
- Dati e affermazioni devono conservare unità, contesto, provenienza e incertezza quando disponibili.
- Sinonimi e nomi locali non devono creare duplicati concettuali.
- Le differenze fra entità devono essere spiegabili attraverso proprietà e relazioni esplicite.
- Il confronto fra vini deve mostrare quali variabili sono uguali, quali differiscono, quali sono documentate e quali mancano; non deve dedurre caratteristiche del vino da una sola voce in etichetta.
- L'interfaccia deve distinguere fatti documentati, interpretazioni e informazioni mancanti.

## Fuori ambito iniziale

La prima versione non presume un sistema di account o un backoffice autenticato. I contenuti possono essere mantenuti come file versionati e revisionati tramite Git; un flusso editoriale dedicato sarà deciso in seguito.
