# Axiom

<img src="android/res/drawable/logo.png" width="72" alt="Logo di Axiom">

**Sviluppata da Wu Xuan** per il primo anno di Informatica a Verona, Borgo Roma, 2026/27. Applicazione indipendente, in italiano.

## Scarica e installa Axiom 1.3 Beta

Scegli il tuo dispositivo. I link scaricano i file della [release v1.3.0-beta.1](https://github.com/Kyoma0oin/Axiom-UniVR/releases/tag/v1.3.0-beta.1) senza richiedere un account GitHub.

| Sistema | Download | Come avviare Axiom |
| --- | --- | --- |
| Windows 10 e 11 · x64 | [Scarica EXE](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.3.0-beta.1/Axiom-Windows-x64.exe) · 45,7 MiB | Apri l’eseguibile portatile. Richiede Microsoft Edge WebView2 aggiornato. |
| Android 8 o successivo | [Scarica APK](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.3.0-beta.1/Axiom-Android.apk) · 32,7 MiB | Aggiorna **Axiom Studio 1.2** aprendo l’APK. Se hai la 1.1, segui la procedura qui sotto. |
| Linux · Debian e Ubuntu amd64 | [Scarica DEB](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.3.0-beta.1/Axiom-Linux-amd64.deb) · 34,8 MiB | Dalla cartella del download esegui `sudo apt install ./Axiom-Linux-amd64.deb`, poi apri Axiom dal menu. |
| macOS · Apple Silicon e Intel | [Scarica ZIP universale](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.3.0-beta.1/Axiom-macOS-Universal.zip) · 70,0 MiB | Estrai lo ZIP e trascina `Axiom.app` in Applicazioni. |
| iPhone e iPad · iOS e iPadOS 16 o successivi | [Scarica i sorgenti con il progetto Xcode](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.3.0-beta.1.zip) | Richiede un Mac. Segui le [istruzioni di compilazione](#iphone-e-ipad). Non è disponibile un IPA firmato. |

[Note della versione e tutti i file](https://github.com/Kyoma0oin/Axiom-UniVR/releases/tag/v1.3.0-beta.1) · [Impronte SHA-256 dei pacchetti](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.3.0-beta.1/SHA256SUMS.txt) · [Codice sorgente della beta](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.3.0-beta.1.zip)

### Passare dalla 1.1 su Android

Se hai già Axiom Studio 1.2, la 1.3 mantiene firma e identificatore. Prima di aggiornare fai una copia dei progressi con **Impostazioni → Esporta JSON**.

Axiom 1.1 ha una firma diversa. Puoi tenere entrambe le app e trasferire i dati come segue.

1. In Axiom 1.1 apri **Impostazioni → Esporta JSON**. Conserva anche gli ZIP e i PDF originali.
2. Installa l’APK della 1.3 e apri **Axiom Studio**. In **Impostazioni → Ripristina** seleziona il JSON. Il ripristino sostituisce i dati presenti nella nuova app.
3. Controlla appunti e progressi, poi reimporta gli originali in **Materiali**. Tieni la 1.1 finché non hai verificato il passaggio.

### Novità della 1.3

- **Spiegami da zero** è sotto la traccia di allenamento. Leggi perché usare quel metodo, segui un piccolo esempio e tocca **Applica alla traccia**. Avanza un passaggio alla volta. Puoi rileggere il testo e tornare al passaggio precedente senza perdere le risposte. Alcuni passaggi includono **Fammi vedere i conti**. Alla fine trovi come controllare il risultato. Aprire la guida conta come aiuto.
- **Teoria** contiene 80 lezioni. In **Da zero** parti da un esempio prima della formula. Con **Universitaria** trovi un problema a più passaggi e con **Ripasso** puoi rivedere la regola rapidamente.
- **Tabella formule** nella schermata iniziale raccoglie 180 formule, teoremi e regole divisi in sette materie e in capitoli. Apri **Metodo ed esempio** per vedere come applicare una voce. La ricerca e i preferiti funzionano anche nella vista **Schede**.
- **Grafici e tabelle** usano i dati della traccia. Esplora una curva con il cursore o apri la tabella numerica. Le approssimazioni visuali sono orientative. Nei problemi guidati dei 74 argomenti quantitativi trovi, a seconda del caso, funzioni, mappe di Karnaugh, segnali, matrici, schemi di memoria e distribuzioni. Nei quesiti brevi la figura è disponibile su 54 argomenti. Gli esercizi di inglese hanno la guida testuale.
- **Calcolatrice scientifica** nella barra superiore. Usa radianti o gradi, parentesi, potenze, radici, logaritmi, funzioni trigonometriche, fattoriali e percentuali. La virgola e il punto sono separatori decimali. % divide per 100. Ans richiama l’ultimo risultato confermato. La cronologia conserva fino a dodici calcoli nella sessione. In un esercizio numerico scegli la destinazione e premi **Inserisci**.
- La nuova icona è disponibile nell’interfaccia e nei pacchetti. Su Windows l’EXE incorpora sette risoluzioni per il file e la finestra.

### Prima di installare

- Windows usa un eseguibile senza firma Authenticode. Il pacchetto macOS non è notarizzato. Se il sistema ne impedisce l’avvio, puoi [compilare dai sorgenti](#sviluppo).
- L’APK Android è firmato localmente. Prima di disinstallare l’app o cambiare firma, esporta i progressi da **Impostazioni**.
- Linux e macOS aprono Chromium in modalità app o il browser predefinito. Il server incorporato ascolta solo su `127.0.0.1:42681`. Nel browser predefinito il servizio si arresta circa due secondi dopo il segnale di chiusura dell’ultima scheda. Se il segnale manca, si arresta dopo tre minuti di inattività.

### iPhone e iPad

1. Sul Mac estrai lo [ZIP del progetto](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.3.0-beta.1.zip). Apri il Terminale nella cartella che contiene `package.json`.
2. Con Node.js 24, npm e Xcode installati, esegui i comandi seguenti.

   ```sh
   npm ci
   npm run build
   npx cap sync ios
   npx cap open ios
   ```

3. In Xcode seleziona il target **App** e scegli il tuo team in **Signing & Capabilities**. Se serve, imposta un identificatore univoco per l’app.
4. Collega l’iPhone o l’iPad, selezionalo come destinazione ed esegui **Product → Run**.

La versione iOS richiede ancora il collaudo su dispositivo.

## Percorso consigliato

1. In **Materiali** importa direttamente i due ZIP e il volume PDF originali. Le verifiche, le scansioni e il libro non sono nel repository o negli eseguibili. Il volume con nome iniziale struttura-e-progetto abilita scorciatoie alle pagine PDF 81, 367, 482 e 768. Gli ZIP vengono letti sul dispositivo, fino a 150 MB per file e 200 MB di contenuto espanso. Importa solo materiale fidato.
2. In **Teoria** scegli una materia e un capitolo e passa tra Da zero, Universitaria e Ripasso. Usa la stella per ritrovare una formula, seleziona Appunti per aprire una pagina collegata. In Quaderno seleziona testo e tocca uno dei cinque colori.
3. In **Allenamento** compila un campo per ogni risultato. Puoi usare frazioni o decimali. Per un esercizio più impegnativo scegli **Esame**, **Difficile** o **30 e lode**. Con **Nuova variante** cambi traccia. Le flashcard usano l’autovalutazione.
4. In **Sessioni ed esami** scegli la sessione e aggiungi le date personali consultando ESSE3. Ogni quesito ha lo stesso peso e ammette un punteggio parziale. Non predice il voto ufficiale. Alla riapertura, la simulazione riparte dalle risposte salvate con la scadenza originale. Se il tempo è terminato, Axiom la corregge automaticamente. In Progressi trovi il ritmo di studio per l’appello più vicino.
5. In **Laboratorio** usa C con input standard o Verilog con testbench nello stesso file. Il codice resta sul dispositivo. I worker eseguono Clang e Icarus in WebAssembly, con limiti di tempo. Evita codice non fidato o output eccessivo. C non emula processi POSIX. Icarus supporta un sottoinsieme di SystemVerilog. Le sfide C confrontano l’output su quattro input per traccia. Gli Strumenti includono Gauss, tangente di una parabola e full adder.
6. Il **Pomodoro** parte con 25 minuti di studio e pause da 5 o 15 minuti, modificabili nelle Impostazioni. La X, Esc e il tocco fuori dal pannello lo nascondono. **Pausa** conserva il residuo e **Azzera** interrompe il conteggio. Dopo quattro blocchi Axiom propone la pausa lunga. Ogni fase richiede Avvia. I minuti vengono registrati solo alla fine dello studio. Alla riapertura il timer si aggiorna senza notifiche di sistema.
7. In **Impostazioni** esporta il backup JSON prima di cancellare i dati dell’app o cambiare dispositivo. Importa solo backup personali. I materiali originali vanno reimportati separatamente. Dati locali in localStorage e IndexedDB. Nessun account o servizio di sincronizzazione. La voce per l’inglese dipende dal dispositivo.

## Sviluppo

Usa Node 24, npm, Go 1.24.2 o successivo. I comandi vanno eseguiti dalla radice.

```sh
npm ci
npm test
npm run build
python3 -m http.server 8320 --bind 127.0.0.1 --directory www
```

Per l’avvio desktop, dopo la build usa `go run .`. Per generare i pacchetti desktop da Linux usa `python3 package_desktop.py` con dpkg-deb e ImageMagick 7 installati. La creazione delle risorse Windows usa `go run github.com/akavel/rsrc@v0.10.2`. Per iOS esegui `npx cap sync ios` e `npx cap open ios` su macOS. Per Android occorrono JDK 21, zip, Android SDK 35 e una chiave locale. Definisci le variabili BT (cartella build-tools 35), JAR (percorso android.jar), KEYSTORE (chiave personale) e KEYPASS (password locale) ed esegui `bash android/build.sh`. Le chiavi non sono distribuite.

## Componenti

- src/data.js contiene corsi, formule, teoria, generatori e verificatori. src/formulas.js aggiunge gli approfondimenti. src/pomodoro.js gestisce le fasi del timer. src/app.js gestisce la UI e i dati. src/cc.js isola Clang.
- public contiene icone, illustrazione e stile. Il build raccoglie KaTeX, PDF.js, CodeMirror, Clang e Icarus. Riferimenti e licenze in Impostazioni e in www/licenses.txt. L’avviso e l’offerta dei sorgenti di Icarus sono distribuiti con il pacchetto in www/iv/NOTICE. 
- android, ios e i file Go sono gli avviatori. Le librerie di terze parti restano soggette alle rispettive licenze.

Vedi CURRICULUM.md e TEST_REPORT.md per la copertura effettiva.
