# ARCHITECTURE

Interfaccia JS modulare con KaTeX, CodeMirror, PDF.js e componenti SVG. Worker dedicati per Clang e Icarus. Launcher desktop Go con risorse incorporate e server loopback. WebView Android con risoluzione locale delle risorse e accesso ai documenti tramite selettore di sistema. Progetto Capacitor iOS. Il formato dei dati distingue i progressi nel localStorage dai documenti in IndexedDB. I generatori dipendono da identificatori stabili, seed e livello. Non riordinare gli identificatori senza migrazione.

La selezione delle varianti e la valutazione per campo sono in `src/coach.js`. Le schede a più passaggi sono in `src/challenges.js`. La cronologia e le simulazioni registrano anche il tipo di esercizio, necessario a riprodurre le stesse domande dopo il ripristino. Le registrazioni senza tipo usano il generatore originale. La memoria delle ultime 240 tracce è distinta dai risultati del primo tentativo.

Le figure di `src/figures.js` usano i parametri prodotti dai generatori. Per riprodurre le illustrazioni di una prova salvata basta rigenerare la traccia. `src/methods.js` associa ogni gruppo di passaggi al metodo pertinente, anche nelle tracce abbinate. `src/calculator.js` analizza solo espressioni numeriche e funzioni esplicitamente ammesse. Il calcolo avviene localmente.
