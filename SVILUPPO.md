# LOX Toolkit — Registro permanente dello sviluppo

Aggiornato: 2 dicembre 2026. Ambito: **solo** `EdoUriel/lox-toolkit-dev`, ramo `main`.

## Fonti e priorità

- Regole ufficiali: **Lox Seconda Stesura.xlsm**, foglio **4 La Magia** (inclusa la sezione 4.13 sui Riti) e foglio **4.1 Grimorio degli Antichi** (formule canoniche). Il manuale prevale sempre sul codice e sulla documentazione tecnica.
- Repository Dev: https://github.com/EdoUriel/lox-toolkit-dev
- App Dev: https://edouriel.github.io/lox-toolkit-dev/
- Repository stabile: https://github.com/EdoUriel/lox-toolkit — **non modificare senza autorizzazione esplicita**.

## Stato accertato nel repository

- Base esaminata: commit `c02b04363a328004b0c48d96f8ef927b3328f0a8` (allineamento «Prosciugare PM», 2 dicembre 2026).
- File prima di questo registro: `index.html` (Laboratorio Arcano 0.6), `glifi.html` (Generatore), `catalogo.json`, `LEGGIMI.txt`, `README.md`. Il `LEGGIMI.txt` reca ancora indicazioni risalenti al prototipo 0.1: **non** è un resoconto attendibile della versione 0.6.
- Il Laboratorio contiene composizione, Profili dei Maghi, persistenza nel browser, Grimorio, calcolo Naga/PM/Eridu ed esportazione tramite navigazione a `glifi.html#formula=...`.
- I pulsanti selezionano Darmaequazione ordinaria, Rituale Estemporaneo o Rito. Il modulo dei Riti è dichiaratamente **non implementato**.
- Sono presenti controlli per alcune incompatibilità: Canalizzazione/Durata, molteplici Durate, Tocco con Danno o Difesa attiva, validità dei requisiti di formulazione. L'esaustività rispetto al manuale **non è ancora certificata**.
- La permanenza dei Profili e dei Grimori dipende dall'archiviazione locale sul browser; trattare qualsiasi cambio di chiavi/formati come migrazione dati, mai come semplice pulizia.

## Stato riferito dalla sessione precedente (da riconfermare)

- Catalogo di **103 Armoniche**.
- **1.092 verifiche matematiche superate**, inclusi **80 incantesimi canonici** del foglio 4.1 e limiti di Naga ed Erudizione. Questo numero è un **resoconto pregresso**, non una suite già presente nel repository.
- Trasferimento Laboratorio → Generatore dei Glifi collaudato nel browser; **Generatore → Laboratorio non ancora collaudato**.
- Rituali Estemporanei implementati parzialmente; Riti collettivi assenti.
- La dicitura di esempio **«Antani Sbiriguda a Destra»** deve rimanere.

## Vincoli di conservazione

Preservare senza modifiche non concordate grafica approvata, glifi originali, profili persistenti, Grimori personali e testo di esempio. Prelevare sempre la versione corrente e modificare solo i componenti interessati. Distinguere **commit GitHub**, **deploy GitHub Pages**, **collaudo browser** e **test automatico**: nessuno implica automaticamente gli altri.

## Regole già lette direttamente nel manuale

- Foglio «4 La Magia», §§4.1–4.10: Erudizione totale = `floor((INT + DET) × 1,5)`; Erudizione elementale separata, neutre pagabili con l'Erudizione disponibile; componenti obbligatorie Tempo, Tecnica e Vettore; Naga, PM ed Eridu definiti separatamente.
- §4.5: Focus Magico e Formulazione Preparata riducono Naga/PM, senza ridurre Erudizione; Raffinazione richiede Erudizione, non aumenta Naga e sottrae PM nel rispetto del minimo.
- §4.7.3: Eridu = numero degli Elementi distinti coinvolti, senza Neutre.
- §4.10: costruzione, verifiche e memorizzazione (massimo INT).
- **Qualunque dettaglio dei Rituali/Riti deve essere confermato nel testo aggiornato delle rispettive sezioni prima di implementarlo.**

## Piano operativo e criteri di chiusura

1. **Documentazione tecnica:** questo registro; aggiornare con ogni modifica, commit, test e decisione.
2. **Interoperabilità:** collaudare in browser **entrambi** i passaggi tra Laboratorio e Generatore, incluse quantità, modifiche, ritorno e casi invalidi. Annotare browser, URL, commit e risultato.
3. **Suite permanente:** aggiungere test eseguibili e ripetibili in repository, costruiti su tutte le 80 formule del foglio 4.1; confrontare Naga, PM, Eridu, investimenti e limiti, riportando casi e scostamenti senza alterare la fonte.
4. **Compatibilità e riepiloghi:** coprire matrice delle incompatibilità, limite Erudizione elementale e neutra, Naga massimo, PM disponibili/vincolati, Durata, Canalizzazione, Raffinazione e Focus; aggiungere test di regressione.
5. **Rituali Estemporanei:** completare tempo, formule, vincoli e presentazione solo dopo confronto puntuale con la sezione ufficiale.
6. **Riti collettivi:** implementare esclusivamente il procedimento della sezione 4.13, senza introdurre nuove regole.
7. **Playtest:** registrare osservazioni riproducibili (formula, profilo, risultato atteso/ottenuto, versione), distinguendo difetti software da proposte regolamentari; non applicare nuove regole senza approvazione.

## Registro verifiche — 2 dicembre 2026

- **Effettuato:** lettura dei metadati Dev; accesso e inventario dell'albero GitHub; verifica della presenza del codice UI v0.6, del link verso `glifi.html` e del segnaposto Riti; accesso alla Seconda Stesura e lettura dei titoli e delle prime sezioni del capitolo 4 e di formule campione del foglio 4.1.
- **Non effettuato in questa sessione al momento della creazione:** esecuzione dei 1.092 test pregressi; suite permanente; verifica del ritorno dal Generatore nel browser; collaudo del deploy pubblico; audit completo delle incompatibilità.
- **Da registrare dopo ogni intervento:** commit SHA, file coinvolti, comandi/test realmente eseguiti, risultati, link Pages osservato e anomalie residue.

## Collaudo browser — 2 dicembre 2026, TinyFish

- **Eseguito sull'app Pages** `https://edouriel.github.io/lox-toolkit-dev/` (interfaccia Laboratorio Arcano v0.6). Report: https://agent.tinyfish.ai/runs/d6e11593-cf15-4813-a571-2809c7f615eb .
- Test di trasporto: `TAKI ×1, KEFON ×1, AFE ×1` dal Laboratorio al Generatore 2.5.7 e ritorno via **«Analizza nel Laboratorio Arcano»**. Il Laboratorio riceve i tre codici e le quantità esattamente uguali; nessun errore di trasmissione osservato.
- Formula **deliberatamente non completa**, perché priva di effetto e con Erudizione non assegnata. Dopo il ritorno il Laboratorio segnala correttamente «Manca un effetto» e «Erudizione neutra insufficiente (richiesti 2, disponibili 0)»; Naga=2, PM=2, Eridu=0. **Il successo del trasporto non costituisce collaudo di un incantesimo canonico valido né delle quantità >1.**
- Non sono stati cancellati profili o Grimori. Il test è avvenuto sul sito pubblico Dev, non sul repository stabile.
- **Aperto**: ripetere su una formula canonica completa con Erudizione allocata, quantità multiple e modifiche nel Generatore, verificando anche le eventuali differenze di interpretazione dei glifi.

## Sviluppo successivo — 2 dicembre 2026

### Suite permanente e GitHub Actions

- Fixture immutabile delle **80 formule ufficiali** del foglio 4.1: `tests/fixtures/4.1-canonici.json.gz.b64` (JSON UTF-8 compresso gzip e codificato Base64; contiene riga originale, nome, valori Naga/PM, Eridu, investimenti per Elemento e Neutre, formulazione, tecnica e Armoniche). SHA-256 del JSON decompresso `533b6a784b10316f5a3bd77b2853ff48dbd0ffb85f08476f9882812bfa0c7023`.
- Runner senza dipendenze esterne `node tests/arcano.test.cjs`: estrae il catalogo e la **funzione compute reale** da `index.html`, confronta tutte le formule e testa incompatibilità e riepiloghi numerici. Comando diagnostico `node tests/arcano.test.cjs --list`.
- Runner `node tests/riti.test.cjs`: verifica sintassi JavaScript del modulo Riti, thresholds dei Simulacri, contributi individuali, Naga, PM, Raffinazione, Erudizione e filtro Armoniche proibite.
- Workflow `.github/workflows/arcano.yml`: su push/PR dei file interessati esegue entrambi i runner in Node 22. **CI verificata**: 102/102 test canonici e regole generali + 21/21 test Riti = **123/123 superati** (run https://github.com/EdoUriel/lox-toolkit-dev/actions/runs/46814701657, commit `706d73c2`). Le correzioni precedenti del runner dei Riti hanno prodotto due esecuzioni fallite; tali fallimenti riguardavano il codice del test, non il motore, e sono stati corretti e ricollaudati.

### Riti collettivi (§4.13)

- Creato `riti.html`, collegato dal selettore «Rito» in `index.html`, senza alterare glifi, Profili o Grimori. Il modulo recupera il catalogo corrente (103 Armoniche) e legge i Profili dalla memoria locale del Laboratorio **senza scriverli**.
- Supporta Officiante, partecipanti, contributi in Armoniche e quantità, Erudizione elementale e neutra, FAT naturale e Naga individuale massimo 10, selezione del Vettore, Simulacri secondo soglie 300/600/1200/2400/4000 monete o sacrificio, Raffinazione, Naga/Eridu complessivi, Fasi da 30 minuti e pagamenti individuali (mantenimento per ciascuna Fase + costo finale). Verifica la disponibilità totale dei PM e il limite dei partecipanti guidati dall'Officiante.
- Non offre le modalità individuali incompatibili (Tempo, Tecnica, Durata, Canalizzazione, Contingenza). «Debolezza a un Elemento» è esclusa dal selettore per l'impossibilità attuale di distinguere in modo fedele D10 e gradi. Tale esclusione è temporanea e **non cambia il manuale**.
- **Ambito preciso:** calcolatore/compositore di Riti. Non ancora integrato con salvataggi/esportazione delle formule rituali nel Generatore dei Glifi; non sostituisce la procedura di gioco del manuale. Test matematici automatici superati; collaudo browser da registrare separatamente.
- Per i Rituali Estemporanei resta aperto un punto **regolamentare**: «1 Round ogni 2 Armoniche» non specifica esplicitamente come risolvere un numero dispari di Armoniche e quali componenti contare come Armoniche a tal fine. Non introdurre arrotondamenti o esclusioni non approvati. Costo, tecnica obbligatoria e divieti attuali restano già codificati.

### Prossimi controlli

1. Collaudare `riti.html` nella GitHub Pages pubblicata, inclusi una composizione valida, i Simulacri e i casi di errore; distinguere il risultato browser dalla CI.
2. Definire nel manuale (con approvazione) solo eventuali ambiguità dei Rituali Estemporanei, poi completare l'indicatore del tempo e i relativi test.
3. Verificare sistematicamente le incompatibilità ancora non coperte, le Armoniche con strutture modulari e l'esportazione dei Riti in Glifi.
4. Raccogliere feedback del playtest con caso riproducibile, formula, profilo, risultato atteso/ottenuto e commit del sito.

### Collaudo browser Riti — 2 dicembre 2026

- **Eseguito sulla pagina Dev pubblicata**: https://edouriel.github.io/lox-toolkit-dev/riti.html ; report completo https://agent.tinyfish.ai/runs/21e69b18-9529-404e-ac26-ae2de4513700 .
- Caricamento riuscito del catalogo contenente 103 Armoniche. Il selettore del Rito **filtra** Tempo, Tecnica e categorie vietate; non tutte le 103 sono selezionabili nel Rito.
- Due partecipanti (Officiante + 1 Mago), aggiunta e rimozione verificate; Erudizione Pyros regolata senza scrivere Profili; Vettore a Tocco apportato da un Mago, Danno da Fuoco dall'altro.
- Risultato formulabile: Naga complessivo **2**, Eridu **1**, Magia Officiante **4**, **1 Fase da 30 minuti**, contributi Naga 1 per Mago e **2 PM complessivi per Mago** (mantenimento + costo finale). Simulacro da **300 monete** applicato come riduzione nominale **−1** al secondo Mago, con Naga individuale minimo 1.
- Casi invalidi rilevati: assenza del Vettore, partecipante senza Armoniche, Erudizione Pyros insufficiente. Nessun errore JavaScript osservato nel percorso di prova.
- **Limite del test:** non è ancora una copertura browser esaustiva delle formule straordinarie Naga >10, delle quantità elevate, del sacrificio, di tutti i livelli di Simulacro e delle interruzioni durante le Fasi. I test CI verificano separatamente i calcoli individuali e le soglie.
- Ultima verifica GitHub Actions dopo aggiornamento workflow: **successo** https://github.com/EdoUriel/lox-toolkit-dev/actions/runs/46815510903 (commit `c7c914f`); GitHub Pages pubblicate con successo sul medesimo commit (run `46815509629`).

### Interoperabilità — collaudi aggiuntivi, 2 dicembre 2026

- **Formula canonica con quantità multiple**: «Strale di Brace» dal foglio 4.1, `SINTO ×1, KENT ×1, ENER AXON ×1, PIRO TROS ×2`. Verificato trasferimento **Laboratorio → Generatore 2.5.7 → Laboratorio**, inclusa conservazione dell'indicatore DUO e della quantità 2. Report browser: https://agent.tinyfish.ai/runs/d6acb83e-3fb4-485a-af16-c0a837d28916 . Il profilo di test «Nuovo Mago» non ha Erudizione sufficiente, perciò l'incantesimo correttamente non è lanciabile: il test prova il **trasporto**, non la disponibilità del profilo.
- **Percorso inverso realmente autonomo**: aperto il Generatore senza `#formula`, creata nell'interfaccia una formula nuova `SINTO ×1, KEFON ×1, ENER AXON ×1, PIRO TROS ×1`, quindi «Analizza nel Laboratorio Arcano». Il Laboratorio riceve le quattro Armoniche e quantità tutte ×1 e ricostruisce i contatori Naga **3**, PM **3**, Eridu **2**; segnala correttamente che il Mago di esempio ha Erudizione 0 e FAT 2. Report: https://agent.tinyfish.ai/runs/7fe1eed1-7c71-40df-9336-15d5f636019c . Il trasferimento inverso da composizione autonoma è quindi **collaudato**.
- **Ulteriori coperture possibili**: modifiche a quantità >1 nate autonomamente nel Generatore, malformed hashes, grandi formule e profili reali. Nessun dato personale permanente è stato modificato nei test.
- **Integrità repository**: confronto con commit base `c02b043` mostra soltanto nuove aggiunte `SVILUPPO.md`, `riti.html`, `tests/**`, workflow e una singola sostituzione di un elemento testuale/link in `index.html`. `glifi.html` e `catalogo.json` invariati. Segnaposto «Antani Sbiriguda a Destra» verificato presente.

## Decisione confermata — Debolezza e Armoniche modulari (2 dicembre 2026)

In Formulazione si acquista esclusivamente la potenza complessiva; la ripartizione è scelta al lancio. Per Debolezza: 2 livelli per grado, 1 per D10, minimo 1 grado e 1D10 (3 livelli); 5 livelli permettono 1 grado/3D10 oppure 2 gradi/1D10. Nessun nuovo contatore o glifo. Lo stesso principio vale per il Vettore Deflagrante e le altre Armoniche modulari secondo le rispettive regole. Questa decisione supera la precedente ipotesi di parametri distinti e l'esclusione temporanea dai Riti. Tooltip del Laboratorio aggiornato (`2337ec6`), Debolezza riabilitata nei Riti (`48172e1`), regressioni aggiornate (`8dddc46`). La descrizione fonte nel catalogo riporta ancora la scelta in costruzione: la conferma esplicita del progettista prevale per l'interfaccia; il manuale e il catalogo originale non sono stati modificati.

Rituali Estemporanei: approvato e implementato il tempo ceil(somma delle quantità di tutte le Armoniche / 2), commit `f892f98`, CI e Pages riuscite per `caceea2f`. Avvisi Durata per Danno/Cura e Stati aggiunti; divieto Tocco/Danno o Difesa applicato anche ai contributi collettivi. Il precedente collaudo dei Riti con Tocco e Danno non rappresenta più una formula valida dopo la correzione. Restano da verificare la UI pubblicata e le regressioni aggiornate.


### Collegamento bidirezionale Riti–Glifi — 2 dicembre 2026

- `glifi.html`: commit `17927767`, modifica circoscritta al bridge di importazione/esportazione. Il percorso ordinario resta `#formula=`; il nuovo percorso `#rito=` conserva l'indice del Mago associato a ogni Armonica. Nessun cambiamento a disegni, texture, catalogo o funzioni di rendering.
- `riti.html`: commit `a8ea4ebc`. Il pulsante «Genera Glifi del Rito» esporta le Armoniche e quantità effettivamente selezionate, anche per formule non formulabili (la verifica del Rito rimane indipendente). Non aggiunge Armoniche implicite. La bozza temporanea è salvata in sessionStorage nella stessa scheda, chiave separata `lox.arcano.rite.glyph-draft.v1`, senza scrivere Profili e Grimori. Il ritorno ripristina Officiante, partecipanti, caratteristiche, Erudizione, PM disponibili, Simulacri e sacrifici; mantiene l'ordine e le quantità ricevute e richiede assegnazione esplicita per Armoniche nuove. Le righe duplicate dello stesso codice per lo stesso Mago sono rifiutate, coerentemente con la struttura del compositore; nessuna aggregazione implicita. Annullamento e importazione non valida non sostituiscono i contributi originali. Una bozza temporanea non è un salvataggio permanente del Rito nel Grimorio.
- `tests/riti.test.cjs`: commit `93d338b1`. Sette nuove verifiche del bridge, incluse quantità, ordine, contributi distinti, nuove assegnazioni, codici vietati, duplicati e rimozione. CI verificata direttamente nei log: **107/107 Laboratorio + 29/29 Riti = 136/136**. Run https://github.com/EdoUriel/lox-toolkit-dev/actions/runs/46921625473. Riletti i tre file aggiornati e verificata sintassi dei due script; verifiche dirette aggiuntive dei helper di trasferimento 6/6. Catalogo e Generatore concordano per tutti i 103 codici e limiti di quantità.
- Collaudo browser parziale sulla pagina Dev pubblica: https://agent.tinyfish.ai/runs/0c75721e-ab02-42e2-a97d-288d2e114fa1 . Confermati deploy della nuova interfaccia Riti, presenza del pulsante «Genera Glifi del Rito», aggiunta del secondo partecipante e nessun errore di caricamento. La sessione si è conclusa prima di completare la selezione delle Armoniche e il trasferimento di andata e ritorno: collaudo visivo end-to-end ancora aperto. Nessuna modifica al repository stabile.
