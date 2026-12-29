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
