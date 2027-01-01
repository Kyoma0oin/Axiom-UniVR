// Short lessons use small, independent examples before the seeded calculation.
// Fields are topic ids, method, reason, worked example and a way to check.
function read(s) {
  const methods = new Map();
  for (const line of s.trim().split("\n")) {
    const [ids, name, why, example, check] = line.split("|");
    if (!check) throw Error("Metodo incompleto " + name);
    for (const id of ids.split(","))
      methods.set(+id, { name, why, example, check });
  }
  return methods;
}
const base = read(`
0|Eliminazione di Gauss|Ogni riga è un’equazione. Il pivot è il numero che usi per cancellare la stessa incognita nelle righe sotto. Sottrarre un’uguaglianza da un’altra conserva le soluzioni.|Con x + y = 5 e 2x + 3y = 12 raddoppia la prima. Sottrai 2x + 2y = 10 dalla seconda, così rimane y = 2. Torna alla prima e trovi x = 3.|Rimetti i valori in tutte le equazioni iniziali. Nell’esempio 2·3 + 3·2 dà proprio 12.
1|Rango per riduzione|Il rango conta le righe che portano informazioni indipendenti. Cerca quando una riga diventa una copia o una somma delle altre.|Sottrai (1, 2) da (1, t). Rimane (0, t−2). Se t = 2 la riga sparisce e il rango scende a uno.|Sostituisci il parametro e conta i pivot rimasti.
2|Confronto dei ranghi|Un sistema è compatibile se si possono rispettare tutte le equazioni. Elimina le incognite e controlla se compare una contraddizione.|Se x + y = 3 e 2x + 2y = 7, togli il doppio della prima dalla seconda. Ottieni 0 = 1, quindi è impossibile.|Se non ci sono contraddizioni, un pivot per incognita dà una sola soluzione. Con variabili libere ne hai infinite.
3|Sviluppo di Laplace|Il determinante si può calcolare con una somma di determinanti più piccoli. Scegli una riga ricca di zeri perché quei prodotti spariscono.|Con prima riga (0, 3, 0) resta solo la posizione (1, 2). Cancella la prima riga e la seconda colonna. Se il determinante che rimane vale 4, ottieni −3·4 = −12.|Alterna i segni come in una scacchiera, partendo dal più in alto a sinistra.
4|Inversione di una matrice 2×2|L’inversa annulla l’azione della matrice. Con righe (a,b) e (c,d), il numero ad−bc ti dice se l’operazione è possibile.|Per (2,1) e (1,1) hai 2·1−1·1 = 1. Scambia gli elementi diagonali, cambia segno agli altri due e dividi per 1. Ottieni (1,−1) e (−1,2).|Il prodotto con la matrice di partenza deve avere 1 sulla diagonale e 0 altrove.
5|Teorema del rango e della nullità|Il nucleo raccoglie gli ingressi che danno uscita zero. Dopo la riduzione, ogni incognita senza pivot può essere scelta liberamente.|Quattro colonne indicano quattro incognite. Con due pivot, due rimangono libere. La dimensione del nucleo è 4−2 = 2.|La dimensione del nucleo sommata al rango deve dare il numero di colonne.
6|Scomposizione in una base|Le coordinate sono i pesi da dare ai vettori della base per ricostruire il punto. Scrivi un’equazione per componente.|Per fare (7,2) con (1,0) e (2,1), la seconda componente richiede due copie di (2,1). Producono (4,2). Mancano tre copie di (1,0).|Moltiplica i vettori per i pesi trovati e sommali rispettando l’ordine.
7|Immagini dei vettori di base|Una trasformazione lineare è determinata da cosa fa ai vettori degli assi. Le loro immagini diventano colonne.|Se T(x,y) = (2x+y,3y), inserisci prima (1,0), poi (0,1). Ottieni (2,0) e (1,3). Le righe della matrice sono (2,1) e (0,3).|Moltiplica per (1,1) e confronta con T(1,1).
8|Proiezione di Gram–Schmidt|Per rendere v perpendicolare a u, togli da v la parte parallela a u. Il prodotto scalare somma i prodotti tra componenti corrispondenti.|Con v = (3,1) e u = (1,1), il prodotto vale 4. Dividi per 1²+1² = 2. Togli 2u a v e resta (1,−1).|Il prodotto scalare tra il residuo e u deve valere zero.
9|Autovalori di una triangolare|Un autovalore λ indica quanto viene moltiplicato un vettore che resta sulla sua retta. Lo trovi imponendo che A−λI abbia determinante zero.|Con righe (2,5) e (0,3) il determinante diventa (2−λ)(3−λ). Si annulla per 2 e 3.|Questo modo di leggere la diagonale richiede una matrice triangolare.
10|Verifica della diagonalizzabilità|Serve una base di autovettori. Con una radice ripetuta devi controllare quante direzioni indipendenti rimangono.|Per le righe (2,1) e (0,2), sottrai 2 dalla diagonale. Rimane il vincolo y = 0. Hai una sola direzione per un piano, dunque la matrice non è diagonalizzabile.|Somma le dimensioni degli autospazi e confrontale con il numero di colonne.
11|NAND per colonna|AND produce 1 soltanto se entrambi i bit sono 1. NAND inverte quel risultato. Ogni colonna si tratta separatamente.|Per 10 e 11, AND dà 10. Scambia ogni 1 con 0 e ogni 0 con 1, ottenendo 01.|Conserva anche gli zeri a sinistra. Solo la coppia 1 e 1 deve produrre 0.
12|Raggruppamento di Karnaugh|Ogni volta che raddoppi un gruppo valido, una variabile cambia senza cambiare l’uscita. Puoi quindi eliminarla dal termine.|In una mappa a quattro variabili un gruppo di otto celle raddoppia tre volte a partire da una. Restano 4−3 = 1 variabili nel termine.|I gruppi devono avere un numero di celle pari a una potenza di due. I bordi opposti sono adiacenti.
13|Selezione del multiplexer|Un selettore sceglie quale ingresso collegare all’uscita. Converti il selettore binario in un indice partendo da zero.|Con ingressi [0,1,1,0], il selettore 10 in binario vale 2. Leggi la terza casella, che contiene 1.|Se un altro MUX usa questa uscita, sostituiscila prima di fare la seconda selezione.
14|Somma binaria con riporto|Ogni colonna vale il doppio di quella a destra. Somma i due bit e il riporto entrante. Scrivi il resto della divisione per due e porta il quoziente a sinistra.|In 01 + 11, a destra 1+1 = 2. Scrivi 0 e porti 1. Poi 0+1+1 = 2. Scrivi ancora 0 e porti 1. Risulta 100.|Converti in decimale. Nell’esempio 1+3 = 4.
15|Complemento a due|Con n bit ci sono 2ⁿ configurazioni. Per rappresentare un numero negativo sottrai il suo valore assoluto da 2ⁿ.|Per −3 su 4 bit fai 16−3 = 13. Scomponi 13 come 8+4+1, quindi scrivi 1101.|Aggiungendo il corrispondente positivo e ignorando il riporto finale devi ottenere tutti zeri.
16|Campi IEEE 754|Un numero normalizzato ha segno, esponente e parte frazionaria. In binary32 l’esponente memorizzato è quello reale più 127, così può rappresentare anche potenze negative.|Per −1,01₂ × 2³, il segno è 1, l’esponente memorizzato è 130 e la frazione comincia con 010. Il primo 1 è sottinteso.|Togli 127 al campo esponente per ricostruire la potenza originale.
17|Codifica binaria degli stati|Ogni bit può assumere due valori. Aggiungendo un bit raddoppi i codici disponibili. Cerca la prima potenza di due sufficiente.|Per nove stati, tre bit offrono otto codici. Quattro ne offrono sedici, quindi bastano quattro.|Devi riuscire a codificare tutti gli stati e fallire con un bit in meno.
18|Riconoscimento con sovrapposizione|Ogni volta che leggi un bit, controlla se completa la parola cercata. Conserva la parte finale che può iniziare la parola successiva.|Cercando 101 in 10101, trovi un finale in posizione 3 e uno in posizione 5. Il terzo bit serve a entrambi.|Conta le posizioni finali e controlla di non aver saltato una sovrapposizione.
19|Aggiornamento di un registro|Un registro conserva un valore da un ciclo al successivo. Se l’aumento è costante puoi moltiplicarlo per il numero di aggiornamenti.|Carica 5 e aggiungi 3 per due cicli. La sequenza è 5, 8, 11. La scorciatoia è 5 + 2·3.|Conta il caricamento separatamente dagli incrementi.
20|Assegnamenti non bloccanti|Con il simbolo <= in un blocco sequenziale di Verilog, tutte le espressioni a destra leggono i valori precedenti al fronte di clock.|Se x = 2 e y = 7, con x <= y e y <= x+1, prepara prima 7 e 3. Poi aggiorna i due registri insieme.|Per il secondo calcolo usa ancora x = 2. Con 8 bit senza segno mantieni solo il resto modulo 256.
21|Indirizzamento relativo al PC|Il PC indica l’indirizzo della prossima istruzione. Quando LEA aggiunge lo spostamento, il PC è già avanzato di uno.|Con istruzione a 100 e spostamento −4, parti da 101. Sottrai 4 e arrivi a 97.|La differenza tra destinazione e PC incrementato deve restituire lo spostamento con il suo segno.
22|Conteggio dei cicli della pipeline|La prima istruzione deve attraversare tutti gli stadi. A regime, se la pipeline emette un risultato a ogni ciclo, ciascuna istruzione successiva costa un ciclo in più.|Con 3 stadi e 4 istruzioni servono 3+3 = 6 cicli ideali. Uno stallo aggiunge un ciclo, quindi 7.|Tieni separati i cicli dal tempo. Moltiplica per la durata del ciclo solo se serve il tempo.
23|Scomposizione di un indirizzo|La memoria è suddivisa in blocchi. Dividi l’indirizzo per la dimensione del blocco e usa il quoziente intero. Il resto della divisione del blocco per il numero di insiemi dà l’indice.|Indirizzo 29 con blocchi da 4 byte dà blocco 7 e scarto 1. Con 4 insiemi, 7 diviso 4 lascia resto 3.|L’indice parte da 0 e deve essere minore del numero di insiemi.
24|Raddoppio con fork|Ogni processo che esegue con successo fork crea un nuovo processo. Se tutti proseguono, il numero raddoppia a ogni giro.|Da un processo passa a due, poi a quattro dopo la seconda fork. Tre sono nuovi, mentre il totale comprende l’originale.|Controlla se la domanda chiede i nuovi processi o il totale.
25|Attesa in ordine FCFS|FCFS esegue prima chi è arrivato prima. Con arrivi simultanei usa l’ordine indicato. L’attesa finisce quando il processo comincia.|A dura 3 ms, B dura 5 ms e C dura 2 ms. C resta in coda durante A e B, quindi attende 8 ms.|La durata di C incide sul suo completamento, ma non sulla sua attesa iniziale.
26|Dominio del logaritmo|Il logaritmo reale indica a quale esponente elevare una base positiva. Una potenza così ottenuta è sempre positiva, quindi anche l’argomento deve esserlo.|Per ln(2x−6) imponi 2x−6 > 0. Aggiungi 6, dividi per 2 e ottieni x > 3. Il primo intero ammesso è 4.|Sostituisci il candidato e l’intero precedente nell’argomento. Zero è escluso.
27|Confronto dei termini dominanti|In una frazione di polinomi con indice che cresce, dividi sopra e sotto per la potenza più alta del denominatore. Le frazioni con una potenza positiva di n sotto tendono a zero.|In (3n²+n)/(n²+2) dividi per n². Rimane (3+1/n)/(1+2/n²), che tende a 3.|Se i gradi coincidono, il risultato è il rapporto dei coefficienti di grado massimo.
28|Razionalizzazione con il coniugato|Se sostituendo il valore ottieni 0/0 con una differenza di radici, devi riscrivere il rapporto. Il coniugato è la stessa espressione con il segno tra i termini cambiato. Moltiplicare sopra e sotto per la stessa quantità conserva il rapporto.|Per (√(4+x)−2)/x moltiplica sopra e sotto per √(4+x)+2. Il prodotto al numeratore vale (4+x)−4 = x. Per x diverso da zero puoi semplificare e resta 1/(√(4+x)+2). Avvicinandoti a zero ottieni 1/4.|Semplifica solo fattori comuni. Il limite descrive cosa succede vicino al punto, anche se la frazione lì è indefinita.
29|Eliminazione di una discontinuità|Per rendere continua una funzione in un punto mancante, trova il valore a cui tende da entrambi i lati. Se il numeratore è una differenza di quadrati, scomponilo.|In (x²−9)/(x−3) scrivi (x−3)(x+3) sopra. Vicino a 3 rimane x+3, quindi assegna 6 nel punto mancante.|Da entrambi i lati devi avvicinarti allo stesso numero.
30|Derivazione a catena|La derivata misura la pendenza. Con una funzione dentro un’altra, moltiplica la variazione della funzione esterna per quella dell’interna.|Per ln(3x+2) chiama u l’interno 3x+2. La derivata esterna è 1/u e quella interna vale 3. In x=0 ottieni 3/2.|Verifica di aver moltiplicato per la derivata dell’interno prima di sostituire il punto.
31|Sviluppo di Taylor|Vicino a zero puoi descrivere una funzione con un polinomio. Se i termini iniziali si annullano, prosegui almeno fino al grado del denominatore.|Per (eˣ−1−x)/x², sostituisci eˣ con 1+x+x²/2 più termini di grado superiore. Dopo le cancellazioni rimane x²/2 diviso x², che tende a 1/2.|Sostituisci l’intero argomento nelle potenze. Con 2x il termine quadratico diventa (2x)²/2.
32|Studio del segno della derivata|Una derivata positiva indica che la funzione sale, una negativa che scende. Dove la pendenza è zero cerca un cambio di segno per distinguere minimo e massimo.|Con x²−6x la derivata è 2x−6. Si annulla a 3. A sinistra è negativa, a destra positiva, quindi a 3 hai un minimo.|L’ascissa è il valore di x. Se ti chiedono anche l’altezza devi sostituire x nella funzione originale.
33|Teorema fondamentale del calcolo|Per trovare l’integrale tra due estremi cerca una primitiva, cioè una funzione che derivata restituisca l’integranda. Poi calcolane la variazione.|Per 2x+1 tra 0 e 2 la primitiva è x²+x. Vale 6 in 2 e 0 in 0. La differenza è 6.|Deriva la primitiva e controlla di aver sottratto il valore all’estremo inferiore.
34|Somma geometrica|Quando ogni termine si ottiene moltiplicando il precedente per la stessa ragione r, moltiplicare la somma per r sposta tutti i termini di un posto.|Con 4+2+1+… la metà della somma è 2+1+… . Sottraendo resta 4, quindi metà della somma vale 4 e la somma vale 8.|Usa il primo termine effettivo e verifica che la ragione sia tra −1 e 1, estremi esclusi.
35|Gradiente per derivate parziali|Il gradiente raccoglie due pendenze. Prima lascia muovere solo x tenendo y fissa, poi scambia i ruoli.|Per x²+xy, rispetto a x ottieni 2x+y. Rispetto a y ottieni x. Nel punto (1,3) le due pendenze sono 5 e 1.|Scrivi prima la componente x, poi quella y. Sostituisci le coordinate dopo aver derivato.
36|Integrazione iterata|Sul rettangolo integra una variabile alla volta. Il differenziale più interno indica la prima e l’altra viene trattata come una costante.|Per integrare x su [0,2] × [0,3], integra prima in y. Ottieni 3x. Poi integra in x da 0 a 2 e trovi 3·2²/2 = 6.|Controlla di aver usato per ogni variabile gli estremi del suo asse.
37|Inclusione ed esclusione|L’unione comprende chi è in almeno un insieme. Sommando i due totali conti due volte le persone nell’intersezione, cioè presenti in entrambi.|Su 10 persone, 6 leggono e 5 suonano. Se 3 fanno entrambe le cose, 6+5−3 = 8 fanno almeno una delle due e 2 nessuna.|L’unione è almeno grande quanto ciascun insieme e non supera il totale disponibile.
38|Principio di moltiplicazione|Una funzione totale associa una sola uscita a ogni ingresso. Se è ammessa una funzione parziale, per ogni ingresso puoi anche lasciare la scelta vuota.|Con due ingressi e tre uscite hai 3·3 = 9 funzioni totali. Se puoi lasciare vuoto hai 4·4 = 16 funzioni parziali, comprese le totali.|Controlla se devi escludere le totali. In quel caso sottrai i due conteggi.
39|Classi di resto|Due numeri appartengono alla stessa classe se lasciano lo stesso resto nella divisione per il modulo. Per elencarli parti dal resto e aggiungi il modulo ogni volta.|Tra 0 e 10, i numeri con resto 1 nella divisione per 3 sono 1, 4, 7 e 10.|Includi entrambi gli estremi se soddisfano la condizione e fermati prima di superarli.
40|Sviluppo di una ricorrenza|Una ricorrenza costruisce il valore successivo partendo dal precedente. Scrivi i primi valori per scoprire che cosa si somma.|Se parti da 5 e aggiungi 1, poi 2 e poi 3, arrivi a 11. Puoi calcolare 5 + 3·4/2 direttamente.|Per zero aggiornamenti devi riottenere il valore di partenza.
41|Algoritmo di Euclide|Il massimo comune divisore è il più grande intero positivo che divide entrambi i numeri. Se un numero divide entrambi divide anche il resto della loro divisione.|18 diviso 12 dà resto 6. Passa a 12 e 6. Ora il resto è 0, quindi il massimo divisore comune è 6.|L’ultimo divisore non nullo deve dividere i due numeri iniziali.
42|Riduzione modulo m|Calcolare modulo m significa conservare il resto tra 0 e m−1. Puoi togliere o aggiungere multipli di m senza cambiare la classe.|Per 4·5−1 modulo 6 calcola 19. Togli 3·6 e rimane 1.|La differenza tra il numero iniziale e il resto deve essere multipla di m.
43|Scelta binaria per elemento|Un sottoinsieme si ottiene decidendo per ogni elemento se includerlo. Ogni nuova decisione raddoppia le possibilità.|Con due elementi a e b ottieni il vuoto, solo a, solo b ed entrambi. Sono quattro. Se chiedono i propri escludi l’insieme intero e restano tre.|Escludi anche il vuoto soltanto se la domanda precisa che i sottoinsiemi devono essere non vuoti.
44|Inverso moltiplicativo modulo n|Cerchi un numero che, moltiplicato per quello dato, lasci resto 1. Esiste se il massimo comune divisore con n vale 1.|Per invertire 3 modulo 7 osserva che 3·2 = 6, cioè −1 modulo 7. Cambia segno a 2. Il rappresentante positivo di −2 è 5.|3·5 = 15 lascia resto 1 quando dividi per 7.
45|Divisione intera in C|Il tipo degli operandi determina il calcolo. Quando entrambi sono int, la divisione tronca la parte frazionaria verso zero.|7/3 tra interi dà 2 e il resto è 1. Con 7.0/3 ottieni invece circa 2,333.|Ricostruisci il dividendo moltiplicando il quoziente per il divisore e aggiungendo il resto.
46|Tabella di esecuzione del ciclo|Un ciclo for inizializza il contatore, controlla la condizione, esegue il corpo e poi aggiorna il contatore. Segui una riga per volta.|Parti da s = 1. Per i da 1 a 4 aggiungi solo i pari. Salti 1, aggiungi 2, salti 3 e aggiungi 4. Ottieni 7.|Controlla se il confronto finale include l’ultimo numero e se il valore iniziale è stato sommato.
47|Indici di una matrice C|Le righe sono memorizzate una dopo l’altra. Per arrivare a una casella salta le righe complete e poi avanza lungo la riga corrente.|Con 5 colonne, prima di m[2][3] trovi due righe da 5 e tre elementi della terza. In tutto 13.|Gli indici partono da zero. Moltiplica per la dimensione del tipo solo se ti chiedono byte.
48|Ricorsione e ritorno|Una funzione ricorsiva chiama sé stessa con un problema più piccolo. Il caso base ferma la discesa. I valori vengono poi restituiti in ordine inverso.|Se f(0)=3 e ogni chiamata aggiunge 2, per f(2) scendi a f(1) e f(0). Risali da 3 a 5 e poi a 7.|Distingui il numero di chiamate dal valore restituito.
49|Conteggio dei byte di una stringa|Una stringa C termina con un byte nullo. Con caratteri ASCII ogni carattere occupa un byte. Dopo la concatenazione serve un solo terminatore alla fine.|Unendo “ab” e “cde” ottieni cinque caratteri. Per memorizzare “abcde” servono sei byte.|La lunghezza letta da strlen esclude il terminatore. Lo spazio allocato lo deve includere.
50|Aritmetica dei puntatori|Un puntatore contiene un indirizzo. Aggiungere 1 sposta al prossimo oggetto dello stesso tipo, che può occupare più byte.|Se un int occupa quattro byte, da p a p+3 fai tre passi da quattro byte. La distanza è 12 byte.|La sottrazione tra puntatori nello stesso array conta elementi. Per i byte moltiplica per la dimensione di un elemento.
51|Accesso a una struttura|Una struttura raccoglie campi con un nome. Se p contiene l’indirizzo di v, p→x e v.x indicano lo stesso campo. Prima sostituisci le macro.|Se v.x vale 4, p punta a v e K vale 3, il comando p->x += K legge 4 e scrive 7 nella stessa casella.|Rileggi il campo tramite il nome della struttura per verificare l’effetto.
52|Media pesata dalle frequenze|Una frequenza è il numero di volte in cui compare un valore. Moltiplica ogni valore per il suo conteggio e dividi la somma per il numero di osservazioni.|Un 4 e due 7 producono (4·1+7·2)/3 = 6. Il divisore è 3 perché i dati sono tre.|La media deve stare tra il minimo e il massimo.
53|Varianza della popolazione|La varianza misura quanto i valori si allontanano dalla media. Eleva gli scarti al quadrato per evitare che segni opposti si cancellino.|Per 2 e 6 la media è 4. Gli scarti sono −2 e 2, i quadrati sono 4 e 4. Come popolazione dividi 8 per 2 e trovi 4.|Il risultato è sempre non negativo. Se la traccia chiede la varianza campionaria corretta il divisore cambia in n−1.
54|Combinazioni di due elementi|Hai n scelte per la prima persona e n−1 per la seconda. Ogni coppia compare in entrambi gli ordini. Dividi quindi per due.|Fra A, B e C ci sono 3·2 = 6 scelte ordinate. Unendo AB con BA e così via rimangono AB, AC e BC.|Controlla se scambiare i due elementi cambia davvero il risultato.
55|Probabilità condizionata|La frase “dato che” restringe i casi possibili. Metti al denominatore tutti i casi che rispettano la condizione e al numeratore quelli che soddisfano anche la richiesta.|Tra 50 messaggi, 8 sono segnalati. Se 3 di questi sono spam, la probabilità di spam tra i segnalati è 3/8.|Il numeratore è una parte del denominatore e la probabilità sta tra zero e uno.
56|Conteggio dei successi|Con n prove indipendenti e la stessa probabilità p in ogni prova, il numero medio di successi è n volte p. È una media su tante ripetizioni.|In 12 lanci di un dado, la probabilità di 1 è 1/6. In media conti 12·1/6 = 2 successi.|La media può essere frazionaria e deve stare tra 0 e n.
57|Durata e punto di inizio|Con un’azione iniziata nel passato che continua ora, individua se il testo indica quanto dura o quando è iniziata.|“I have lived here for two years” indica una durata. “I have lived here since May” indica l’inizio.|Chiediti se il complemento risponde a “da quanto tempo?” oppure “da quando?”.
58|Ipotesi e conseguenza|Distingui una situazione possibile da una immaginaria. Nelle ipotesi irreali sul presente il passato dopo if indica distanza dalla realtà.|“If I had time, I would travel.” Had introduce l’ipotesi. Would più la forma base introduce la conseguenza.|Controlla separatamente il tempo dell’ipotesi e quello della conseguenza.
59|Cambio di prospettiva|Nel passivo il soggetto riceve l’azione. Nel discorso indiretto identifica chi parla, quando e da quale punto di vista.|“They repaired the PC” diventa “The PC was repaired”. Was mantiene il passato e repaired è il participio.|Rileggi controllando soggetto, tempo dell’azione e concordanza.
60|Relazione fra le frasi|Prima di scegliere una parola, individua se la seconda parte esprime una causa, una conseguenza o un contrasto.|“It rained. Therefore, we stayed home.” La pioggia è la causa e il restare a casa è la conseguenza.|Prova a rendere la relazione in italiano e verifica la costruzione richiesta in inglese.
61|Autospazi e rango|Per ogni autovalore λ togli λ dalla diagonale. Le soluzioni del sistema omogeneo risultante descrivono le direzioni associate a λ.|Con tre colonne e un pivot rimangono due variabili libere. Puoi costruire due autovettori indipendenti.|Per diagonalizzare in dimensione tre, le dimensioni degli autospazi distinti devono sommare a tre.
62|Valori singolari di un parametro|Il determinante indica quando una matrice quadrata perde rango. Trova prima i valori che annullano il determinante e poi riduci la matrice per ciascuno.|Una matrice diagonale con 1, t e t−2 ha determinante t(t−2). Per t = 0 e t = 2 rimangono due elementi diagonali non nulli, quindi rango due.|Sostituisci ogni valore nella matrice di partenza. Un determinante nullo da solo non dà il rango esatto.
63|Traccia di Mealy|Una macchina di Mealy produce un’uscita a ogni ingresso. Lo stato ricorda la parte della parola già riconosciuta.|Per cercare 101 su 10101, scrivi gli impulsi 00101. Dopo il primo riconoscimento l’ultimo 1 avvia già la ricerca seguente.|Ingresso e uscita devono avere la stessa lunghezza.
64|Simulazione delle istruzioni LC-3|Controlla se il numero immediato è rappresentabile. Poi aggiorna i registri nell’ordine scritto e leggi i flag dopo l’ultima istruzione che li modifica.|Un campo con segno di 5 bit ammette da −16 a 15. Da R2 = −2, due incrementi portano a −1 e 0. BRn salta solo dopo il primo.|Controlla quale ADD determina il segno letto dal salto.
65|Prodotto riga per colonna|Una casella del prodotto combina la riga della prima matrice con la colonna della seconda. Moltiplica i valori in posizione uguale e sommali.|Per riga (2,3) e colonna (4,1), la casella vale 2·4+3·1 = 11.|Il risultato ha tante righe quante la prima matrice e tante colonne quante la seconda.
66|Distanza euclidea|I due spostamenti orizzontale e verticale formano i cateti di un triangolo rettangolo. La distanza è l’ipotenusa.|Tra (1,2) e (4,6) gli spostamenti sono 3 e 4. Somma i quadrati, 9+16 = 25. La radice è 5.|Scambiare i due punti deve dare la stessa distanza.
67|Tempo di CPU|Ogni gruppo di istruzioni consuma un numero di cicli per istruzione, indicato da CPI. Dividi i cicli totali per i cicli al secondo della CPU.|Due milioni di istruzioni a 3 cicli richiedono 6 milioni di cicli. A 100 MHz hai 100 milioni di cicli al secondo, quindi 0,06 secondi.|Controlla che numeratore e frequenza usino entrambi milioni oppure entrambi unità.
68|Traduzione per pagine|Dividere l’indirizzo per la dimensione della pagina dà un quoziente e un resto. Il quoziente individua la pagina, il resto la posizione interna.|Indirizzo 29 con pagine da 8 byte significa pagina 3 e offset 5. Se la pagina va nel frame 7, l’indirizzo fisico è 7·8+5 = 61.|Il resto deve essere più piccolo di una pagina e uguale prima e dopo la traduzione.
69|Logaritmo di una potenza|Quando la base tende a 1 e l’esponente cresce in valore assoluto, il logaritmo trasforma la potenza in un prodotto. Vicino a zero ln(1+t) si comporta come t.|Per (1+2x) elevato a 3/x, il logaritmo è (3/x)·ln(1+2x). Sostituisci il logaritmo con 2x nel limite e ottieni 6.|Se è richiesto solo l’esponente L scrivi 6. Il limite della potenza è invece e⁶.
70|Derivazione logaritmica|Se sia la base sia l’esponente dipendono da x, prendi il logaritmo sul ramo con base positiva. La potenza diventa un prodotto che puoi derivare.|Per y = xˣ ottieni ln y = x ln x. Deriva entrambi i membri. Risulta y′/y = ln x + 1. Moltiplica per y e in x = 1 ottieni 1.|Ricorda di moltiplicare per la funzione originale quando isoli la derivata.
71|Integrazione per parti|La regola del prodotto letta al contrario permette di trasferire una derivata. Deriva il polinomio per ridurne il grado e integra l’esponenziale.|Per x·eˣ ottieni x·eˣ meno la primitiva di eˣ. Raccogli eˣ e ottieni (x−1)eˣ. Su [0,1] il valore è 0−(−1) = 1.|Deriva la primitiva con la regola del prodotto e poi applica gli estremi.
72|Conteggio delle relazioni|Una relazione è una scelta di coppie. Per ogni coppia del prodotto cartesiano puoi decidere di includerla oppure no.|Con due ingressi e tre uscite hai sei coppie possibili. Ciascuna ammette due scelte indipendenti, quindi 2⁶ = 64 relazioni.|L’esponente è il numero delle celle della griglia. Per una funzione devi rispettare anche i vincoli sulle righe.
73|Somma dei quadrati|Ogni nuovo termine è il quadrato del suo indice. Per una somma lunga puoi usare n(n+1)(2n+1)/6 e verificarla per induzione.|Con n = 3 calcoli 1+4+9 = 14. La formula dà 3·4·7/6 = 14.|Per passare da n a n+1 aggiungi (n+1)² al totale precedente.
74|Conteggio dei cicli annidati|Per ogni giro esterno conta quante volte viene eseguito quello interno. Se j va da 0 a i inclusi, i valori sono i+1.|Per i uguale a 0, 1, 2 ottieni 1+2+3 = 6 esecuzioni. Se ogni volta aggiungi 4, accumuli 24.|Distingui il numero di esecuzioni dalla quantità sommata a ogni giro.
75|Traccia degli indici con puntatore|Se p punta alla casella i, p[k] indica la casella i+k. Dopo ogni assegnamento aggiorna l’array prima di leggere la riga seguente.|Con v = [3,5,7] e p = v+1, p[0] vale 5 e p[1] vale 7. Dopo p[1] += *p, l’ultima casella contiene 12.|Controlla se è cambiato il puntatore oppure il valore nella casella.
76|Mediana di un campione pari|La mediana divide i dati ordinati in due metà. Con un numero pari di valori ci sono due posizioni centrali. Fai la media di quei due valori.|Ordina 9, 2, 4, 8 in 2, 4, 8, 9. I centrali sono 4 e 8, quindi la mediana è 6.|Conserva i duplicati mentre ordini. Conta le posizioni partendo da 1.
77|Probabilità senza reinserimento|La prima estrazione cambia il contenuto dell’urna. Moltiplica la probabilità della prima scelta per quella della seconda nelle nuove condizioni.|Con 3 rosse e 2 blu, la prima rossa ha probabilità 3/5. Rimangono 2 rosse su 4. La probabilità di due rosse è 3/5 · 2/4 = 3/10.|Dopo ogni estrazione togli una pallina dal totale e dal suo colore.
78|Forma del secondo verbo|In inglese il verbo principale può richiedere la forma in -ing oppure to seguito dalla forma base.|“I enjoy reading” usa -ing dopo enjoy. “I decided to read” usa to dopo decide.|Rileggi la coppia di verbi e controlla che la parte mancante includa anche to, se richiesto.
79|Scelta del connettivo|Although introduce una frase completa con soggetto e verbo. Despite introduce un nome o una forma in -ing.|“Although it rained” e “Despite the rain” esprimono lo stesso contrasto, ma solo il primo gruppo contiene un verbo coniugato.|Guarda le parole dopo lo spazio prima di tradurre.
`);
// Several advanced generators combine different topics. Pick the actual
// technique of the question rather than the title of the chapter.
const advanced = read(`
1,2,5,62|Riduzione e confronto dei ranghi|Dopo la sostituzione del parametro, conta le righe indipendenti prima senza e poi con l’ultima colonna. Quella colonna rappresenta i risultati richiesti alle equazioni.|La riga (0,0,0,4) significa 0 = 4. Aggiunge un pivot solo nella colonna finale. Il sistema è impossibile. La riga (0,0,0,0) invece non impone vincoli.|Se i ranghi coincidono, sottrai il rango dal numero di incognite. Ogni libertà rimasta produce infinite soluzioni.
6,7,8,66|Coordinate per proiezione|Moltiplica il punto per ciascun vettore di base sommando i prodotti delle componenti. Poiché i vettori sono perpendicolari, l’altro contributo si annulla.|Per P = (6,4) e u = (2,0), il prodotto P·u vale 12. Il prodotto u·u vale 4, quindi il peso di u è 12/4 = 3. Con v = (0,2) il secondo peso è 2.|Ricostruisci P con i due pesi. Per la distanza al quadrato usa la somma dei quadrati delle coordinate originali.
11,13,14,15|Separare selezione, logica e somma|Mantieni due copie dei dati iniziali. Il MUX sceglie una parola, il NAND agisce su colonne indipendenti e la somma trasporta il riporto da destra a sinistra.|Con A = 0111, B = 0001 e riporto iniziale 0, la somma è 1000. Da due positivi è uscito un numero con segno negativo. C’è overflow con segno anche se il riporto esterno è 0.|Confronta i bit di segno. L’overflow richiede addendi dello stesso segno e risultato di segno opposto.
12,17|Codici di stato e gruppi di celle|Per gli stati cerca quanti bit bastano. Per la mappa conta quanti raddoppi contiene il gruppo. Sono due conteggi diversi.|Con 5 stati servono 3 bit, perciò 8−5 = 3 codici restano liberi. Un gruppo di 4 celle elimina 2 variabili perché 4 = 2².|Sottrai le variabili eliminate dal numero di variabili della mappa, non dai bit di stato.
21,64|Indirizzamento e simulazione dei registri|Prima aggiorna il PC e applica lo spostamento. Poi segui gli ADD nell’ordine scritto. BRn ripete il ciclo finché l’ultimo risultato è negativo.|Con R0 = 5 e R2 = −2, prima aggiungi −2 e poi incrementa R2. Ottieni (3,−1). Ripeti e ottieni (2,0). Ora esci con flag Z.|Distingui il registro scritto da LEA da quelli usati nel ciclo.
23,68|Traduzione della pagina e accesso alla cache|Ogni divisione separa un blocco e la posizione interna. Trova prima la posizione nella pagina, poi ricostruisci l’indirizzo fisico. Dividi per i byte del blocco e infine per il numero di insiemi.|Con pagina da 8 byte e indirizzo 13 l’offset è 5. Nel frame 3 diventa 29. Con blocchi da 4 ottieni il blocco 7. Su 2 insiemi, 7 = 3·2+1 dà tag 3 e indice 1.|Ricostruisci il blocco moltiplicando il tag per il numero di insiemi e aggiungendo l’indice.
24,25|Albero dei processi e coda FCFS|Prima determina quante copie ci sono dopo ogni fork. Poi disporle in coda ti permette di sommare le durate che precedono l’ultimo processo.|Dopo due fork da un processo hai quattro processi. Se il primo dura 5 ms e gli altri 2 ms, l’ultimo aspetta 5+2+2 = 9 ms e finisce a 11 ms.|La differenza tra fine e attesa dell’ultimo deve essere la sua durata, dato che tutti arrivano a zero.
27,31,69|Taylor e limite della potenza|Vicino a zero usa i primi termini di esponenziale e coseno. Raggruppa le potenze uguali. Con x = 1/n, il termine quadratico è quello che sopravvive alla moltiplicazione per n² nel logaritmo.|Se g(x) comincia con 3x²+2x³, allora n²g(1/n) comincia con 3+2/n. Tende a 3. Poiché ln(1+u) si comporta come u vicino a zero, la potenza tende a e³.|Il coseno ha solo potenze pari. Il termine cubico può influire sullo sviluppo anche se sparisce nel limite finale.
28,29|Coniugato e prolungamento per continuità|La radice meno una costante crea 0/0. Moltiplica numeratore e denominatore per la loro somma per ottenere una differenza di quadrati. Dopo aver semplificato trovi una funzione definita anche nel punto mancante.|Da (√(4+x)−2)/x ottieni 1/(√(4+x)+2). In zero vale 1/4. Per derivare un reciproco cambia segno alla derivata del denominatore e dividi per il suo quadrato. Qui ottieni −(1/4)/16 = −1/64.|Per una radice crescente il reciproco ottenuto è decrescente. Controlla il segno della derivata.
33,71|Confronto dei coefficienti|Una primitiva è una funzione che derivata restituisce l’espressione data. La derivata di P(x)eˣ è (P′+P)eˣ. Confronta nell’ordine il termine quadratico, quello lineare e la costante.|Per ottenere (x²+3x+2)eˣ scegli P = Ax²+Bx+C. In P′+P trovi A=1, 2A+B=3 e B+C=2. Quindi A, B e C valgono 1.|Deriva il risultato e verifica che coincidano tutti e tre i coefficienti.
35,36|Derivate parziali e integrale sul quadrato|Il gradiente misura pendenze in un punto. L’integrale somma contributi su una regione. Per entrambi lavora su una variabile alla volta.|Per xy il gradiente è (y,x). In (2,1) vale (1,2). Sul quadrato unitario integra xy in y da 0 a 1 e ottieni x/2. Poi integra x/2 in x da 0 a 1 e ottieni 1/4.|Usa le coordinate del punto solo per il gradiente. Per l’integrale servono gli estremi del quadrato.
38,72|Conteggio sulla griglia di coppie|Per una relazione scegli ogni casella liberamente. Per una funzione scegli una sola casella per riga. Una funzione parziale può lasciare anche righe vuote.|Con 2 righe e 3 colonne hai 2⁶ = 64 relazioni, 3² = 9 funzioni totali e 4²−3² = 7 funzioni parziali non totali.|Le due categorie di funzioni sommate devono dare tutte le scelte con al massimo una casella per riga.
40,73,74|Conteggio delle operazioni e somma dei quadrati|Aggiungere i per i volte significa compiere i operazioni e aumentare il totale di i². Servono due somme diverse.|Per i da 1 a 3 fai 1+2+3 = 6 addizioni ma accumuli 1+4+9 = 14. Se eri partito da 2 arrivi a 16.|Ricorda il valore iniziale e aggiungi il quadrato dell’indice successivo per simulare un’altra riga.
41,44|Euclide e ordine additivo|L’ordine è il minimo numero di copie di un valore che dà un multiplo del modulo. Dividi il modulo per il massimo comune divisore dei due numeri.|Con 6 modulo 8, il massimo comune divisore è 2. Servono 8/2 = 4 copie. La somma 6+6+6+6 = 24 è anche il minimo comune multiplo.|Il risultato della somma ripetuta deve lasciare resto zero.
45,46|Esecuzione manuale con due variabili|Scrivi una riga per ciclo. Somma prima il vecchio v a s. Il resto di v diviso per 2 stabilisce quale aggiornamento applicare.|Con s = 0, v = 7 e aggiunta di 2 nel ramo dispari, s diventa 7. La divisione intera 7/2 dà 3, quindi v diventa 5.|Il valore finale di v non entra nella somma finché non viene eseguito un altro giro.
47,50,51,75|Puntatori a strutture|Immagina le strutture in caselle numerate. p indica la casella corrente, p[1] la successiva e ++p sposta il puntatore prima di accedere al campo.|Con valori [2,5,8] e p sulla prima casella, p[1].x += p->x porta la seconda a 7. Dopo ++p la casella corrente è quella che ora contiene 7.|La differenza di puntatori conta caselle. Per l’offset in byte moltiplica per la dimensione della struttura.
52,53,76|Media, mediana e varianza corretta|La media distribuisce il totale in parti uguali. La mediana individua il centro dei dati ordinati. La varianza campionaria corretta misura la dispersione dividendo la somma degli scarti quadratici per n−1.|Per 1, 2, 2, 3 la media è 8/4 = 2 e la mediana è (2+2)/2 = 2. Gli scarti sono −1, 0, 0, 1. I quadrati sommano a 2. Dividi per 4−1 e ottieni 2/3.|La somma degli scarti dalla media deve essere zero. Conta tutti i valori ripetuti.
54,55,77|Combinazioni e probabilità condizionata|Le coppie non ordinate sono equiprobabili perché le palline sono distinguibili. Per contare quelle con almeno una rossa escludi le coppie interamente blu.|Con 3 rosse e 2 blu hai 10 coppie totali. Una sola è tutta blu. Fra le 9 rimaste, 3 sono tutte rosse. La probabilità condizionata è 3/9.|Verifica di aver diviso per le coppie che rispettano la condizione.
56|Modello binomiale e complementare|Con prove indipendenti identiche, moltiplica il numero di prove per la probabilità di successo per ottenere la media. Per la varianza moltiplica ancora per la probabilità di fallimento.|Con 3 lanci di una moneta la media è 3/2 e la varianza è 3/4. Nessuna testa ha probabilità (1/2)³. Almeno una testa ha probabilità 1−1/8 = 7/8.|Le probabilità di nessun successo e di almeno un successo sommano a 1.
57,58,59,60,78,79|Lettura della frase per indizi|Leggi prima la frase intera. Individua il verbo principale, gli indicatori temporali e il tipo di parole che seguono lo spazio.|“Despite the rain” contiene un nome. “Although it rained” contiene un soggetto e un verbo. Esprimono lo stesso contrasto, ma la costruzione decide la risposta.|Inserisci la tua scelta e rileggi ogni frase completa. Verifica tempo, soggetto e forma del verbo.
`);
const alias = {
  0: 0,
  3: 4,
  4: 4,
  65: 4,
  9: 61,
  10: 61,
  61: 61,
  16: 16,
  18: 18,
  63: 63,
  19: 20,
  20: 20,
  22: 22,
  67: 22,
  26: 70,
  30: 70,
  70: 70,
  32: 32,
  34: 34,
  37: 37,
  43: 37,
  39: 39,
  42: 39,
  48: 48,
  49: 49,
};
export function method(id, caseStudy = false) {
  return caseStudy ? (advanced.get(id) ?? base.get(alias[id])) : base.get(id);
}
export function route(x) {
  const groups = [{ id: x.id, advanced: ["case", "set"].includes(x.kind) }];
  if (x.related != null) groups.push({ id: x.related, advanced: false });
  return groups.map((group, i) => {
    const entries = x.steps
      .filter((s) => groups.length === 1 || s.startsWith("AB"[i] + " · "))
      .map((s) => (groups.length > 1 ? s.slice(4) : s));
    const parts =
      x.parts?.filter(
        (p) => groups.length === 1 || p.label.startsWith("AB"[i] + " · "),
      ) ?? [];
    return {
      ...group,
      entries,
      parts,
      values: x.figures?.[i]?.values,
      lesson: method(group.id, group.advanced),
      prefix: groups.length > 1 ? "Quesito " + "AB"[i] + " · " : "",
    };
  });
}

// Add the arithmetic behind compressed transitions in the guided problems.
export function detail(g, j) {
  if (!g.values) return "";
  const [a, b, c, d, e, ...r] = g.values;
  const [x, y, z, w, v] = r;
  if (g.advanced) {
    switch (g.id) {
      case 0:
        return [
          `Il primo 1 significa che x compare una volta. Nella seconda riga compare ${x} volte. Togliendo ${x} copie della prima riga, il suo coefficiente diventa ${x} − ${x}·1 = 0. Per y rimane ${x * a + 1} − ${x}·${a} = 1. Per z rimane ${x * b + c} − ${x}·${b} = ${c}. Anche il termine noto cambia, da ${x * z + w} a ${x * z + w} − ${x}·(${z}) = ${w}.`,
          `Ora l’ultima riga comincia con 0, ${y}. Nella seconda il coefficiente di y è 1, perciò devi sottrarre ${y} copie di questa riga. Restano 0, 0 e il coefficiente di z. Questo è l’ultimo pivot.`,
          `Dopo l’eliminazione hai ${e}·z = ${v - y * w}. Dividi entrambi i lati per ${e} perché vuoi lasciare z da sola.`,
          `La seconda equazione ridotta è y + ${c}z = ${w}. Sottrai ${c}z da entrambi i membri. Ora conosci z e puoi sostituirla.`,
          `Nella prima riga x + ${a}y + ${b}z = ${z}, sposta gli ultimi due termini a destra cambiandone il segno. Quando sottrai un numero negativo, lo stai aggiungendo.`,
        ][j];
      case 28:
      case 29:
        return [
          `Al punto x = ${x}, la radice vale √${y * y} = ${y}. Numeratore e denominatore valgono entrambi zero. Moltiplica la frazione per 1 scritto come il rapporto tra il coniugato e sé stesso.`,
          `Poni h = x−(${x}). La differenza di quadrati produce (${y * y}+${a}h)−${y * y} = ${a}h. Sotto hai h per il coniugato. Per h diverso da zero puoi cancellare h, lasciando ${a} sopra.`,
          `Ora puoi fare h = 0. Al denominatore hai √${y * y} + ${y} = ${2 * y}, che è diverso da zero. Questo rende la nuova espressione continua nel punto.`,
          `Chiama D il denominatore. Nel punto D = ${2 * y} e la derivata della radice dà D′ = ${a}/${2 * y}. La derivata di ${a}/D è −${a}·D′/D². Sostituisci i due valori e riduci la frazione.`,
        ][j];
      case 32:
        return [
          `La derivata di z³ è 3z² e quella di −${3 * a * a}z è −${3 * a * a}. La costante ${b} scompare. Ponendo a zero e dividendo per 3 ottieni z² = ${a * a}, quindi z può valere sia ${a} sia −${a}.`,
          `A sinistra di −${a}, z² supera ${a * a}. Fra i due zeri è più piccolo. La funzione sale e poi scende, perciò il primo punto è un massimo.`,
          `A destra del secondo zero z² supera di nuovo ${a * a}. La funzione torna a salire. Per tornare da z a x somma ${x}.`,
          `Nel minimo z vale ${a}. Ottieni ${a ** 3} − ${3 * a ** 3} + ${b} sommando i tre contributi della funzione iniziale.`,
        ][j];
      case 52:
      case 53:
      case 76: {
        const data = [a, b, c, d, a + c, b + d].sort((a, b) => a - b),
          total = data.reduce((s, n) => s + n, 0);
        return [
          "Scrivi due copie dei dati. Una serve per fare la somma, l’altra per ordinare senza perdere eventuali ripetizioni.",
          `Somma ${data.join(" + ")} = ${total}. Ci sono 6 osservazioni, quindi dividi per 6.`,
          `I dati ordinati sono ${data.join(", ")}. I due centrali sono in terza e quarta posizione. Somma ${data[2]} e ${data[3]}, poi dividi per 2.`,
          `Puoi controllare anche con gli scarti. Per ogni dato sottrai la media ${total}/6 e quadra il risultato. Il primo contributo è (${data[0]} − ${total}/6)². Somma i sei contributi e dividi per 5 perché è richiesta la varianza corretta.`,
        ][j];
      }
      case 47:
      case 50:
      case 51:
      case 75: {
        const arr = r.slice(1),
          sum = arr[x] + arr[x + 1];
        return [
          `Il puntatore parte dalla casella ${x} e p[1] indica la ${x + 1}. Per prima cosa leggi ${arr[x + 1]} e aggiungi ${arr[x]}, ottenendo ${sum}.`,
          `Il solo ++p sposta il puntatore. Il precedente += modifica il valore contenuto nella struttura, non il suo indirizzo.`,
          `Dall’inizio dell’array al nuovo indirizzo ci sono ${x + 1} strutture da 4 byte.`,
          `++p sposta p sulla casella che era già stata aggiornata a ${sum}. Ora aggiungi ${b} proprio lì.`,
          `Dopo lo spostamento p[1] è la casella ${x + 2}. Scrivi in quella casella la differenza tra il nuovo valore ${sum + b} e ${d}.`,
        ][j];
      }
      case 11:
      case 13:
      case 14:
      case 15:
        if (j === 3) return binarySteps(x, y, z);
        break;
    }
  }
  if (!g.advanced && g.id === 14 && j === 1)
    return binarySteps(
      e.toString(2).padStart(4, "0"),
      x.toString(2).padStart(4, "0"),
      y,
    );
  return "";
}
function binarySteps(a, b, carry) {
  return [3, 2, 1, 0]
    .map((k, i) => {
      const n = Number(a[k]) + Number(b[k]) + carry;
      const s = `Bit ${i}. Somma ${a[k]} + ${b[k]} + ${carry} = ${n}. Scrivi ${n % 2} e porta ${Math.floor(n / 2)}.`;
      carry = Math.floor(n / 2);
      return s;
    })
    .join(" ");
}
