# Collaudo della 1.3.0-beta.1

- `npm test` verifica i generatori precedenti, le formule e il timer. La nuova suite copre 2.240 combinazioni di 80 argomenti, sette livelli e quattro tipi di esercizio. Controlla che la guida corrisponda ai passaggi, che la figura sia riproducibile e che i dati visualizzati siano finiti. Per ogni livello viene provato un seme per argomento e tipo. La suite non sostituisce una revisione didattica di ogni possibile variante.
- Test di calcolo su operatori, precedenza, funzioni, modalità angolari, notazione scientifica e input non validi. Prove in Chromium di uso dei tasti, cronologia di sessione, inserimento nel campo prescelto, cursore del grafico, cambio di vista, ricerca fra le 180 voci, apertura e ritorno dalla guida con risposte in corso. Controllo di larghezza a 320, 390, 768 e 1280 px per le sezioni del formulario. Guide degli 80 argomenti aperte a 320, 390 e 1280 px.
- `go test ./...` superato. Controllati i file JS, CSS e il logo incorporati nei pacchetti desktop. Verificati il gruppo icone dell’EXE con sette dimensioni, le due architetture e l’icona del pacchetto Mac, il server estratto dal DEB Linux, le firme APK v2 e v3 e le 314 risorse della build Android. Il certificato corrisponde a quello della beta 1.2.
- Capacitor ha sincronizzato il progetto iOS. Le verifiche non includono installazione su dispositivi fisici, collaudo nativo Windows e macOS o firma iOS.

# Collaudo della 1.2.0-beta.1

- `npm test` controlla 80.000 generazioni di base e le 180 schede del formulario, oltre ai test del timer. La suite aggiuntiva verifica 35 tracce per ciascuna combinazione di 80 argomenti e 7 livelli. Nelle 560 serie così ottenute, ciascuna di 35 tracce, nessun enunciato si è ripetuto all’interno della propria serie. Il campione è riproducibile e non garantisce varianti illimitate.
- Per le 19.600 tracce si verificano anche riproduzione, chiave delle risposte e conteggio parziale. Per 500 casi ciascuno, ulteriori controlli indipendenti verificano le equazioni di Gauss, l’addizione binaria e la varianza campionaria. Manca una revisione didattica manuale di tutte le varianti.
- `python tests/interface.py` in Chromium verifica ricerca in Teoria, passaggio alla lezione e ritorno, tentativo parziale, correzione completa, nuovo tentativo, cronologia e simulazione con punteggio parziale. Verificati anche Pomodoro, backup, preferiti, tema e scadenza dell’esame. Controllate le lezioni e le schede a 320, 390, 768 e 1280 px e le serie avanzate di tutti gli 80 argomenti a 320, 390 e 1280 px.
- `go test ./...` superato. Avviato il server del pacchetto Linux estratto dal DEB e confrontato il JavaScript servito con quello della build. Verificati formato e risorse JS e CSS degli eseguibili Windows e macOS, incluse entrambe le architetture del file universale.
- Android con codice versione 3, identificatore `it.wuxuan.axiom.study`, firme APK v2 e v3 verificate e 314 risorse confrontate byte per byte. Progetto iOS sincronizzato. Le prove automatiche nel browser non sostituiscono il collaudo sui dispositivi fisici. L’installazione e il trasferimento su Android e l’esecuzione nativa su Windows, macOS e iOS restano da verificare.

# Collaudo della 1.1.0-beta.1

- Con `npm test` su Node 24, 80.000 generazioni ripetibili su 80 modelli e 38.842 tracce distinte nel campione. Verifiche strutturali e controlli matematici su un sottoinsieme. Tutte le 180 schede passano il controllo KaTeX. La revisione didattica manuale di ogni variante resta da fare.
- I test del Pomodoro coprono la conversione dalla 1.0, la pausa con frazioni di secondo, otto cicli personalizzati, le scadenze arretrate e l’assenza di doppio conteggio.
- Con Chromium headless, `python tests/interface.py` dopo `npm run build`. Richiede Playwright per Python con Chromium installato o un eseguibile indicato da `CHROMIUM`. Provate chiusura con X, Esc, clic esterno e funzione Indietro, aggiornamento dati simulati della 1.0, tema a esercizio aperto, backup, filtri, preferiti, ripresa esame e consegna automatica. A 320, 390, 768 e 1280 px sono state aperte tutte le lezioni, le schede e le pagine principali. Nessuno sforamento della larghezza del documento rilevato. Le formule lunghe scorrono nel proprio riquadro.
- Avvio del server del pacchetto Linux estratto dal DEB. Su Chromium, esecuzione C con quattro casi di prova e Verilog con le otto combinazioni del full adder. Eseguiti Gauss, esercizio, correzione, appello, quaderno, importazione di 32 documenti locali e apertura e chiusura di due PDF.
- `go test ./...` e test del server con browser esterno controllato. Dopo la chiusura dell’ultima scheda il processo è terminato in circa 2,1–2,3 secondi. Il ricaricamento e la chiusura di una scheda con un’altra aperta hanno mantenuto il servizio. Provato il riavvio sulla stessa porta.
- Android con codice versione 2, firma APK v2 e v3 verificata e 314 risorse confrontate byte per byte. Controllati il PE Windows x64, entrambe le architetture Mach-O del pacchetto macOS, il DEB e le risorse applicative incorporate. Sincronizzato il progetto iOS con Capacitor.
- Nessun collaudo su dispositivi fisici o finestre native Windows, macOS, Android e iOS. L’app iOS richiede compilazione e firma in Xcode. Il test Linux ha usato il browser headless.

# Collaudo della versione 1.0

- npm test su Node 24. Eseguite 65.000 generazioni riproducibili, mille seed per scheda, con 31.046 consegne diverse nel campione. Verifiche di struttura, risultato accettato, riproducibilità, coerenza dei dati, rendering di formule e campione di passaggi. Controlli matematici indipendenti su un sottoinsieme dei generatori. Non equivale a revisione didattica manuale di ogni variante.
- Chromium headless, desktop e 390×845. Nessun errore JavaScript nei flussi finali né sforamento della larghezza del documento nelle 65 lezioni esaminate. Eseguite apertura lezione, indizio, soluzione, correzione, inserimento appello, consegna simulazione, formattazione del quaderno e operazione sulle righe.
- Clang ha eseguito un programma con scanf e segnalato una variabile non dichiarata in un altro programma. L’esempio Somma ha superato i quattro test. Icarus ha eseguito gli otto ingressi del full adder, inclusi 111 → 11 e 100 → 01.
- Importazione di due archivi e un volume in PDF. 32 documenti tra cui copie, scansioni e soluzioni. Visualizzati un compito e il volume a pagina 81. Nessun documento originale è nel codice.
- Ripetuti i flussi in Chromium sul server del binario Linux estratto dal DEB. La finestra del launcher non è stata collaudata su un desktop reale.
- Android. Firma APK v2 e v3 verificata mediante apksigner e confronto byte per byte dei 314 file web incorporati con la build. Nessun test su un dispositivo fisico.
- Windows x64. Verificato il formato PE GUI. macOS. Verificati il contenitore universale e le due architetture Intel e Apple Silicon. Nessun test di avvio su questi sistemi.
- iOS. Progetto generato con Capacitor. Non è stato compilato né firmato. Da provare soprattutto worker con scheme locale, download, memoria e WebAssembly.

## Limiti

I livelli variano soprattutto gli intervalli numerici. Le spiegazioni sono strutturate e non analizzano passaggi liberi. I quiz correggono risposte finali, non dimostrazioni. I testi di studio sono schede sintetiche. Non sono state certificate la completezza di tutti i programmi UniVR, le singole convocazioni o tutte le soluzioni manoscritte. Le nuove importazioni restano consultabili e non generano nuove famiglie di esercizi.
