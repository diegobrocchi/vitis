# VITIS — Modello dati

## Obiettivi

Il modello deve distinguere le entità scientifiche dalle affermazioni che le descrivono, conservare le fonti e rappresentare le misurazioni nel loro contesto sperimentale. JSON o YAML sono formati di serializzazione; lo schema di validazione resta la definizione normativa dei campi.

## Entità principali

- **Entity** — concetto identificabile, con ID stabile, tipo, nomi, sinonimi e descrizione.
- **Relation** — collegamento tipizzato fra entità, con direzione, qualificatori ed eventuale validità temporale.
- **Claim** — affermazione verificabile su un'entità o una relazione, con formulazione, ambito, stato epistemico e fonti.
- **Source** — riferimento bibliografico o documentale, con autori, titolo, anno, tipo e DOI/URL/identificatore quando disponibile.
- **Measurement** — osservazione quantitativa associata a una proprietà, a un campione e a condizioni sperimentali.
- **Property** — grandezza o caratteristica definita, con tipo, definizione e unità canonica quando applicabile.

## Tipi iniziali di entità

`species`, `cultivar`, `organism`, `molecule`, `chemical_family`, `process`, `property`, `territory`, `appellation`, `vineyard_site`, `cultivation_practice`, `vintage`, `climate_context`, `grape_lot`, `wine_lot`, `label_observation`, `sample`, `publication`, `author`.

Le categorie possono evolvere, ma non devono mescolare livelli diversi: ad esempio denominazioni e vitigni hanno tipi distinti.

## Partire dall'etichetta, ricostruire le relazioni

L'etichetta è l'ingresso di consultazione, non l'entità scientifica a cui attribuire automaticamente tutte le proprietà del vino. Conservare separatamente:

- **LabelObservation** — trascrizione fedele di un nome o di un'affermazione visibile in una specifica etichetta, con posizione (fronte/retro), data di acquisizione, eventuale immagine di provenienza e fonte.
- **WineLot** — vino o lotto a cui l'osservazione dell'etichetta si riferisce. Un vino può derivare da più appezzamenti o lotti; composizione e proporzioni restano ignote se non documentate.
- **Risoluzione dell'etichetta** — collegamento fra testo letterale e una o più entità candidate (cultivar, denominazione, territorio, annata, produttore), con stato `confirmed`, `ambiguous` o `unresolved` e motivazione/fonti.
- **VineyardSite** — sito o appezzamento documentato, distinto dalla denominazione. Coordinate, altitudine e metodo di rilevamento sono attributi o misurazioni riferiti al sito e al periodo.
- **CultivationPractice** — pratica realmente attestata per sito e intervallo temporale, ad esempio forma di allevamento, potatura, gestione della chioma o irrigazione. Non dedurla dal nome del vitigno o della regione.

Il grafo di esplorazione deve poter percorrere relazioni come:

```text
label_observation --declares_or_mentions--> cultivar / appellation / vintage / producer
wine_lot --made_from--> grape_lot --harvested_at--> vineyard_site
vineyard_site --located_in--> territory
vineyard_site --has_elevation--> measurement (metri s.l.m., metodo, fonte)
vineyard_site --managed_with--> cultivation_practice (periodo, fonte)
grape_lot --harvested_in--> vintage --experienced--> climate_context
wine_lot --transformed_by--> process --has_property--> property / measurement
```

Usare `declares_or_mentions` per ciò che compare sull'etichetta, `located_in` per la geografia e relazioni distinte per pratiche, uva e processi. Una dichiarazione non dimostra da sola la causa di una proprietà; le inferenze devono essere rappresentate come `Claim` con fonte, ambito, stato e qualificatori. Per un confronto A/B mostrare le variabili note, differenti e mancanti, e misure confrontabili per matrice, metodo e unità.

```yaml
id: label_observation:lot-a-front
type: label_observation
wine_lot_id: wine-lot:example-a
verbatim_text: "Testo riportato sull'etichetta"
label_position: front
mentions:
  - text: "Nome geografico riportato"
    candidate_entity_ids:
      - appellation:example
    resolution_status: ambiguous
source_ids:
  - source:label-record-example
```

L'esempio è illustrativo: non corrisponde a un'etichetta o a un vino reale.

## Strutture indicative

```yaml
id: cultivar:nebbiolo
type: cultivar
names:
  - language: it
    value: Nebbiolo
synonyms: []
claims:
  - claim:claim-cultivar-001
```

```yaml
id: claim-cultivar-001
subject: cultivar:nebbiolo
predicate: has_parentage
object: entity:parent-cultivar
status: supported
source_ids:
  - source:example-2024
```

```yaml
id: measurement:sample-001-anthocyanins
sample_id: sample:001
property_id: property:anthocyanin_concentration
value: 850
unit: mg/L
conditions:
  matrix: grape_skin_extract
  method: method:example
source_ids:
  - source:example-2024
```

Gli esempi sono illustrativi e non costituiscono dati scientifici reali.

## Regole per le affermazioni

- Ogni record ha un ID stabile, indipendente dal nome visualizzato.
- Le affermazioni sono separate dai campi descrittivi dell'entità, così fonti diverse possono sostenere o qualificare la stessa idea.
- Registrare fonte e ambito per le affermazioni scientifiche; usare stati come `supported`, `disputed`, `uncertain` o `superseded` con definizioni documentate.
- Evitare valori assoluti quando la fonte riporta intervalli o dipendenze da cultivar, ambiente, annata, campionamento o metodo.
- Conservare la formulazione originale della fonte quando serve a interpretare misura o terminologia.

## Misurazioni e unità

Ogni misurazione dovrebbe contenere proprietà, valore o intervallo, unità, campione, metodo, condizioni, data o periodo, fonte e incertezza se riportata. Le conversioni devono essere esplicite e tracciabili; il valore originale non va perso. Non confrontare misure con matrici o metodi incompatibili senza segnalarlo.

## Relazioni iniziali

Esempi: `belongs_to_species`, `parent_of`, `synonym_of`, `contains`, `precursor_of`, `transformed_by`, `influences`, `measured_in`, `located_in`, `has_elevation`, `managed_with`, `harvested_in`, `made_from`, `declares_or_mentions`, `regulated_by`, `supported_by`.

Il vocabolario delle relazioni deve avere definizioni, dominio e codominio validati. Usare proprietà o qualificatori per specificare condizioni, evitando di inventare una nuova relazione per ogni caso.

## Identificatori e validazione

Gli ID sono univoci e persistenti, in forma leggibile e prefissata dal tipo (ad esempio `cultivar:nebbiolo`). Schemi versionati devono controllare campi obbligatori, tipi di entità, riferimenti risolti, unità ammesse e cardinalità. I riferimenti bibliografici devono poter essere normalizzati senza cancellare i dati forniti dalla fonte.
