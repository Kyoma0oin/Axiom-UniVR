# Axiom

**Sviluppata da Wu Xuan** per il primo anno di Informatica a Verona, Borgo Roma, 2026/27. Applicazione indipendente, in italiano.

## Prima apertura

- Windows x64. Esegui Axiom-Windows-x64.exe. Richiede il runtime Microsoft Edge WebView2 aggiornato. Eseguibile portatile senza firma Authenticode.
- Android. Installa Axiom-Android.apk su un dispositivo Android 8 o successivo con Android System WebView aggiornato. Firma locale per questa build. Esporta il backup prima di disinstallare o cambiare firma.
- Linux amd64. Installa il pacchetto con `sudo apt install ./Axiom-Linux-amd64.deb` dalla cartella del file e apri Axiom dal menu.
- Mac Intel o Apple Silicon. Estrai l’archivio e copia Axiom.app in Applicazioni. Build non notarizzata. Se macOS ne impedisce l’avvio, puoi compilare dai sorgenti con Go e Node. 
- Linux e macOS aprono il motore Chromium disponibile in modalità app o il browser predefinito. Il server incorporato ascolta solo su 127.0.0.1, porta 42681. Nella modalità di ripiego il servizio termina dopo tre minuti senza richieste. Se lo riapri subito, puoi visitare http://127.0.0.1:42681/ nel medesimo browser.
- iPhone e iPad. Progetto Xcode incluso. Richiede Mac, Xcode, dipendenze Swift e configurazione del team per la firma. Non è incluso un IPA.

## Percorso consigliato

1. In **Materiali** importa direttamente i due ZIP e il volume PDF originali. Le verifiche, le scansioni e il libro non sono nel repository o negli eseguibili. Il volume con nome iniziale struttura-e-progetto abilita scorciatoie alle pagine PDF 81, 367, 482 e 768. Gli ZIP vengono letti sul dispositivo, fino a 150 MB per file e 200 MB di contenuto espanso. Importa solo materiale fidato.
2. In **Materie** scegli un capitolo e passa tra Da zero, Universitaria e Ripasso. Usa la stella per ritrovare una formula, seleziona Appunti per aprire una pagina collegata. In Quaderno seleziona testo e tocca uno dei cinque colori.
3. In **Allenamento** scrivi le componenti di un vettore separate da spazi. Sono accettate frazioni e risposte decimali con tolleranza 1e-7 per gli scalari. Il primo tentativo determina il ripasso. I livelli variano soprattutto gli intervalli numerici. Le flashcard usano autovalutazione.
4. In **Sessioni ed esami** scegli la sessione e aggiungi le date personali consultando ESSE3. Il quiz a tempo valuta il risultato con pesi uniformi. Non predice il voto ufficiale. Una simulazione in corso si perde alla chiusura. In Progressi trovi il ritmo di studio per l’appello più vicino.
5. In **Laboratorio** usa C con input standard o Verilog con testbench nello stesso file. Il codice resta sul dispositivo. I worker eseguono Clang e Icarus in WebAssembly, con limiti di tempo. Evita codice non fidato o output eccessivo. C non emula processi POSIX. Icarus supporta un sottoinsieme di SystemVerilog. Le sfide C confrontano l’output su quattro input per traccia. Gli Strumenti includono Gauss, tangente di una parabola e full adder.
6. Il **Pomodoro** alterna 25 e 5 minuti. Sono disponibili pause da 15 minuti. L’app calcola il tempo alla riapertura, senza notifiche di sistema. Conta i blocchi da 25 minuti conclusi.
7. In **Impostazioni** esporta il backup JSON prima di cancellare i dati dell’app o cambiare dispositivo. Importa solo backup personali. I materiali originali vanno reimportati separatamente. Dati locali in localStorage e IndexedDB. Nessun account o servizio di sincronizzazione. La voce per l’inglese dipende dal dispositivo.

## Sviluppo

Usa Node 24, npm, Go 1.24.2 o successivo. I comandi vanno eseguiti dalla radice.

```sh
npm ci
npm test
npm run build
python3 -m http.server 8320 --bind 127.0.0.1 --directory www
```

Per l’avvio desktop, dopo la build usa `go run .`. Per generare i pacchetti desktop da Linux usa `python3 package_desktop.py` con dpkg-deb installato. Per iOS esegui `npx cap sync ios` e `npx cap open ios` su macOS. Per Android occorrono JDK 21, zip, Android SDK 35 e una chiave locale. Definisci le variabili BT (cartella build-tools 35), JAR (percorso android.jar), KEYSTORE (chiave personale) e KEYPASS (password locale) ed esegui `bash android/build.sh`. Le chiavi non sono distribuite.

## GitHub

Il progetto è pronto per un repository privato. Se il repository non esiste, dalla directory estratta e con GitHub CLI autenticato sul proprio account esegui `python3 github_private.py` oppure `py github_private.py` su Windows. Lo script usa solo i file sorgente elencati nel manifesto, non include il contenuto della cartella superiore e non sovrascrive repository preesistenti.

## Componenti

- src/data.js contiene corsi, formule, teoria, generatori e verificatori. src/app.js gestisce la UI e i dati. src/cc.js isola Clang.
- public contiene icone, illustrazione e stile. Il build raccoglie KaTeX, PDF.js, CodeMirror, Clang e Icarus. Riferimenti e licenze in Impostazioni e in www/licenses.txt. L’avviso e l’offerta dei sorgenti di Icarus sono distribuiti con il pacchetto in www/iv/NOTICE. 
- android, ios e i file Go sono gli avviatori. Le librerie di terze parti restano soggette alle rispettive licenze.

Vedi CURRICULUM.md e TEST_REPORT.md per la copertura effettiva.
