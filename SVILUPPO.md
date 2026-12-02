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
