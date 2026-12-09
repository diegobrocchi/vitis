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

`species`, `cultivar`, `organism`, `molecule`, `chemical_family`, `process`, `property`, `territory`, `appellation`, `vintage`, `sample`, `publication`, `author`.

Le categorie possono evolvere, ma non devono mescolare livelli diversi: ad esempio denominazioni e vitigni hanno tipi distinti.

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

Esempi: `belongs_to_species`, `parent_of`, `synonym_of`, `contains`, `precursor_of`, `transformed_by`, `influences`, `measured_in`, `located_in`, `regulated_by`, `supported_by`.

Il vocabolario delle relazioni deve avere definizioni, dominio e codominio validati. Usare proprietà o qualificatori per specificare condizioni, evitando di inventare una nuova relazione per ogni caso.

## Identificatori e validazione

Gli ID sono univoci e persistenti, in forma leggibile e prefissata dal tipo (ad esempio `cultivar:nebbiolo`). Schemi versionati devono controllare campi obbligatori, tipi di entità, riferimenti risolti, unità ammesse e cardinalità. I riferimenti bibliografici devono poter essere normalizzati senza cancellare i dati forniti dalla fonte.
