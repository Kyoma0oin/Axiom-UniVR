# Axiom

**Sviluppata da Wu Xuan** per il primo anno di Informatica a Verona, Borgo Roma, 2026/27. Applicazione indipendente, in italiano.

## Scarica e installa Axiom 1.0 Beta

Scegli il tuo dispositivo. I link scaricano i file della [release v1.0.0-beta.1](https://github.com/Kyoma0oin/Axiom-UniVR/releases/tag/v1.0.0-beta.1) senza richiedere un account GitHub.

| Sistema | Download | Come avviare Axiom |
| --- | --- | --- |
| Windows 10 e 11 · x64 | [Scarica EXE](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.0.0-beta.1/Axiom-Windows-x64.exe) · 45,3 MiB | Apri l’eseguibile portatile. Richiede Microsoft Edge WebView2 aggiornato. |
| Android 8 o successivo | [Scarica APK](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.0.0-beta.1/Axiom-Android.apk) · 32,6 MiB | Apri il file sul telefono e segui le istruzioni di installazione. Aggiorna Android System WebView. |
| Linux · Debian e Ubuntu amd64 | [Scarica DEB](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.0.0-beta.1/Axiom-Linux-amd64.deb) · 34,6 MiB | Dalla cartella del download esegui `sudo apt install ./Axiom-Linux-amd64.deb`, poi apri Axiom dal menu. |
| macOS · Apple Silicon e Intel | [Scarica ZIP universale](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.0.0-beta.1/Axiom-macOS-Universal.zip) · 69,5 MiB | Estrai lo ZIP e trascina `Axiom.app` in Applicazioni. |
| iPhone e iPad · iOS e iPadOS 16 o successivi | [Scarica i sorgenti con il progetto Xcode](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.0.0-beta.1.zip) | Richiede un Mac. Segui le [istruzioni di compilazione](#iphone-e-ipad). Non è disponibile un IPA firmato. |

[Note della versione e tutti i file](https://github.com/Kyoma0oin/Axiom-UniVR/releases/tag/v1.0.0-beta.1) · [Impronte SHA-256 dei pacchetti](https://github.com/Kyoma0oin/Axiom-UniVR/releases/download/v1.0.0-beta.1/SHA256SUMS.txt) · [Codice sorgente della beta](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.0.0-beta.1.zip)

### Prima di installare

- Windows usa un eseguibile senza firma Authenticode. Il pacchetto macOS non è notarizzato. Se il sistema ne impedisce l’avvio, puoi [compilare dai sorgenti](#sviluppo).
- L’APK Android è firmato localmente. Prima di disinstallare l’app o cambiare firma, esporta i progressi da **Impostazioni**.
- Linux e macOS aprono Chromium in modalità app o il browser predefinito. Il server incorporato ascolta solo su `127.0.0.1:42681`. Con il browser predefinito il servizio termina dopo tre minuti senza richieste. Se riapri la finestra subito dopo averla chiusa, puoi visitare [Axiom in locale](http://127.0.0.1:42681/) nello stesso browser.

### iPhone e iPad

1. Sul Mac estrai lo [ZIP del progetto](https://github.com/Kyoma0oin/Axiom-UniVR/archive/refs/tags/v1.0.0-beta.1.zip). Apri il Terminale nella cartella che contiene `package.json`.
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

## Componenti

- src/data.js contiene corsi, formule, teoria, generatori e verificatori. src/app.js gestisce la UI e i dati. src/cc.js isola Clang.
- public contiene icone, illustrazione e stile. Il build raccoglie KaTeX, PDF.js, CodeMirror, Clang e Icarus. Riferimenti e licenze in Impostazioni e in www/licenses.txt. L’avviso e l’offerta dei sorgenti di Icarus sono distribuiti con il pacchetto in www/iv/NOTICE. 
- android, ios e i file Go sono gli avviatori. Le librerie di terze parti restano soggette alle rispettive licenze.

Vedi CURRICULUM.md e TEST_REPORT.md per la copertura effettiva.
