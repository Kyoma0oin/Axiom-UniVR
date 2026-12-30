import { topics } from "./data.js";
// Append only. The index is part of the backup format for starred cards.
// Each row has a related lesson, title, TeX, usage conditions and worked example.
const rows = String.raw`
0|Sostituzione all’indietro|x_i=\frac{b_i-\sum_{j>i}a_{ij}x_j}{a_{ii}}|Usa il sistema triangolare superiore con diagonale non nulla. Parti dall’ultima riga e risali.|Con 2x+y=9 e 3y=9 ricavi prima y=3 e poi x=(9−3)/2=3.
1|Rango tramite minori|\operatorname{rk} A=\max\{k:\exists M_k,\ \det M_k\ne0\}|Cerca il più grande minore quadrato non nullo. La matrice nulla ha rango zero.|Due righe (1,2) e (2,4) danno determinante zero, ma 1 è un minore non nullo. Il rango è 1.
2|Dimensione delle soluzioni|d=n-\operatorname{rk}A|Per un sistema compatibile con n incognite, il numero di parametri liberi è la nullità della matrice dei coefficienti.|Con 5 incognite e rango comune 3 puoi scegliere 2 parametri indipendenti.
3|Determinante del prodotto|\det(AB)=\det A\det B|Vale per matrici quadrate dello stesso ordine. Puoi usarlo anche se le matrici non commutano.|Se i determinanti sono 3 e −2 il prodotto ha determinante −6.
3|Effetto di uno scambio di righe|\det B=-\det A|Uno scambio inverte il segno. Aggiungere un multiplo di una riga a un’altra lascia il determinante invariato.|Dopo uno scambio e sole somme di righe ottieni diagonale 2,3,4 in una triangolare. Il determinante iniziale era −24.
3|Moltiplicazione per uno scalare|\det(cA)=c^n\det A|Per una matrice n×n lo scalare moltiplica ognuna delle n righe.|Per A di ordine 3 e determinante 5, il determinante di 2A è 8×5=40.
4|Inversa di un prodotto|(AB)^{-1}=B^{-1}A^{-1}|Se A e B sono invertibili, annulla le trasformazioni nell’ordine opposto.|Con ABx=y ricavi prima Bx=A⁻¹y e poi x=B⁻¹A⁻¹y.
4|Regola di Cramer|x_i=\frac{\det A_i}{\det A}|Per una matrice quadrata invertibile sostituisci la colonna i con i termini noti.|Con 2x+y=5 e x−y=1 ottieni det A=−3 e det A₁=−6. Quindi x=2.
5|Formula di Grassmann|\dim(U+W)=\dim U+\dim W-\dim(U\cap W)|Per sottospazi di dimensione finita sottrai le direzioni comuni contate due volte.|Due piani vettoriali distinti in R³ si intersecano in una retta. La somma ha dimensione 2+2−1=3.
6|Cambio di base|[v]_B=P_B^{-1}v|Metti in colonna i vettori della base espressi in coordinate canoniche e risolvi il sistema.|Per B=((1,0),(1,1)) e v=(5,2) ottieni la seconda coordinata 2 e la prima 5−2=3.
8|Angolo tra vettori|\cos\theta=\frac{u\cdot v}{\Vert u\Vert\Vert v\Vert}|Nel prodotto scalare euclideo entrambi i vettori devono essere non nulli. Il prodotto nullo indica perpendicolarità.|Per (1,1) e (1,−1) la somma 1−1 è zero. L’angolo misura 90°.
8|Proiezione ortogonale|\operatorname{proj}_u v=\frac{v\cdot u}{u\cdot u}u|Proietta sulla retta generata da un vettore non nullo. Il residuo è ortogonale alla retta.|Per v=(3,1) e u=(1,1) il coefficiente vale 4/2. La proiezione è (2,2).
9|Polinomio caratteristico 2×2|p(t)=t^2-\operatorname{tr}(A)t+\det A|Usa la convenzione det(tI−A). Le radici sono gli autovalori nel campo considerato.|Traccia 5 e determinante 6 danno (t−2)(t−3). Gli autovalori sono 2 e 3.
10|Potenze con diagonalizzazione|A^k=PD^kP^{-1}|Per k intero positivo e A diagonalizzabile, eleva a potenza le singole entrate diagonali di D.|Se gli autovalori sono 2 e −1 nella base di autovettori, la quarta potenza ha diagonale 16 e 1.
65|Trasposta del prodotto|(AB)^T=B^TA^T|L’ordine si inverte perché righe e colonne si scambiano.|Se A è 2×3 e B è 3×4, il risultato trasposto è 4×2, come il prodotto 4×3 per 3×2.
11|Seconda legge di De Morgan|\overline{A+B}=\bar A\bar B|Qui il simbolo + significa OR. Negare una disgiunzione richiede entrambe le condizioni false.|Per A=0 e B=1 la NOR vale 0 e anche 1 AND 0 vale 0.
11|Assorbimento booleano|A+AB=A|Quando A è vero il primo termine basta. Quando è falso il secondo non può essere vero.|Riduci X+XY+Z a X+Z risparmiando una porta AND.
12|Adiacenza in codice Gray|00\to01\to11\to10\to00|Ordina righe e colonne di Karnaugh in modo che due celle vicine cambino un solo bit. I bordi opposti sono adiacenti.|Le celle 00 e 10 eliminano il primo bit e conservano la negazione del secondo.
13|Selettori di un multiplexer|s=\lceil\log_2 n\rceil|Con s bit puoi indirizzare al massimo 2 elevato a s ingressi distinti.|Per sei ingressi servono tre selettori. Restano due combinazioni da gestire.
14|Controllo del full adder|A+B+C_{in}=2C_{out}+S|Questa uguaglianza usa la somma aritmetica dei bit. Confronta il risultato numerico e le uscite del circuito.|Con ingressi 1,1,1 ottieni 3=2×1+1. Entrambi i bit di uscita valgono 1.
15|Intervallo in complemento a due|-2^{n-1}\le x\le2^{n-1}-1|Il bit più significativo ha peso negativo. Il valore minimo ha modulo maggiore del massimo di una unità.|Su 8 bit puoi rappresentare da −128 a 127. La somma 120+10 esce dall’intervallo.
15|Overflow nella somma con segno|V=C_{n-1}\oplus C_n|Confronta il riporto entrante e quello uscente dal bit del segno in complemento a due.|Su 4 bit 0111+0001 dà 1000. I riporti al bit di segno sono 1 in entrata e 0 in uscita.
16|IEEE 754 e numeri subnormali|x=(-1)^s(0.f)_2\,2^{-126}|In precisione singola con esponente codificato zero e frazione non nulla manca l’uno implicito.|Se il solo bit meno significativo della frazione vale 1 il valore positivo è 2⁻¹⁴⁹.
17|Capacità di una memoria|M=2^a w\ \mathrm{bit}|Ogni indirizzo di a bit seleziona una parola di w bit. Dividi per otto per ottenere byte.|Con 10 linee di indirizzo e parole da 16 bit ottieni 16384 bit, ossia 2 KiB.
18|Macchina di Moore|y=g(q)|L’uscita dipende dallo stato corrente. Per una Mealy devi considerare anche l’ingresso corrente.|Se il solo stato con uscita 1 è S₂, la sequenza S₀,S₁,S₂,S₀ produce 0010.
20|Periodo di clock e setup|T_{\min}\ge t_{cq}+t_{\mathrm{logica}}+t_{\mathrm{setup}}|Con skew e jitter trascurabili somma i ritardi massimi del percorso tra registri. Verifica separatamente il tempo di hold.|Con 1 ns, 6 ns e 1 ns servono almeno 8 ns. Il limite di frequenza è 125 MHz.
21|Offset relativo al PC|\Delta=A_{\mathrm{dest}}-(PC+1)|In LC-3 il PC è già incrementato quando viene sommato l’offset. Per un branch controlla il campo con segno di 9 bit.|Da x3000 a x3006 calcoli x3006−x3001=5.
22|Accelerazione della pipeline|S=\frac{nk}{k+n-1}|Con k stadi bilanciati, n istruzioni e nessuno stallo confronta col caso sequenziale di k cicli per istruzione.|Quattro stadi e nove istruzioni richiedono 12 cicli contro 36. Il fattore è 3.
23|Tempo medio di accesso|AMAT=t_{hit}+p_{miss}\,t_{penalty}|Usa il tempo aggiuntivo della miss e trasforma la percentuale in frazione.|Con 2 ns di hit, 5% di miss e 60 ns extra ottieni 2+0,05×60=5 ns.
23|Tag, indice e offset|t=m-\log_2 S-\log_2 B|Per indirizzi a byte di m bit, S insiemi e blocchi di B byte, con S e B potenze di due.|Con 32 bit, 64 insiemi e blocchi da 16 byte restano 32−6−4=22 bit di tag.
25|Tempo di risposta|R=t_{\mathrm{primo\ avvio}}-t_{\mathrm{arrivo}}|Conta quanto attende un processo prima di ottenere la CPU per la prima volta.|Un processo arriva a 3 ms, parte a 8 e finisce a 22. Risposta 5 ms, permanenza 19 ms.
67|Legge di Amdahl|S=\frac{1}{(1-p)+p/s}|La frazione p del tempo originale è accelerata di un fattore s. Il resto rimane invariato.|Se dimezzi il tempo dell’80% del lavoro, il tempo relativo scende a 0,6 e il fattore è circa 1,67.
26|Cambio di base dei logaritmi|\log_a x=\frac{\ln x}{\ln a}|Richiedi x positivo e base positiva diversa da uno. Verifica le condizioni prima di trasformare l’equazione.|log₂ 8 vale 3 perché ln 8=3 ln 2.
27|Confronto fra potenze e logaritmi|\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0|Qualunque potenza positiva domina il logaritmo all’infinito. Occorre α maggiore di zero.|ln n diviso la radice di n tende a zero prendendo α=1/2.
28|Limite notevole del seno|\lim_{t\to0}\frac{\sin t}{t}=1|L’angolo deve essere in radianti. Fai apparire lo stesso argomento sopra e sotto.|Per x che tende a zero, sin(3x)/x = 3 sin(3x)/(3x) tende a 3.
28|Limite notevole del coseno|\lim_{t\to0}\frac{1-\cos t}{t^2}=\frac12|Usa 1−cos t=2 sin²(t/2). La differenza si annulla al secondo ordine.|Per x che tende a zero, (1−cos 4x)/x² tende a 16/2=8.
28|Radicali di ordine superiore|u^n-v^n=(u-v)\sum_{j=0}^{n-1}u^{n-1-j}v^j|Usa questa fattorizzazione per eliminare differenze di radici cubiche o quinte con lo stesso indice.|Per x vicino a zero poni u=∛(1+x). Allora (u−1)/x=1/(u²+u+1), con limite 1/3.
29|Teorema di Weierstrass|m\le f(x)\le M\qquad (x\in[a,b])|Una funzione continua su un intervallo chiuso e limitato raggiunge sia il minimo sia il massimo assoluti.|Su [−2,1], x² raggiunge 0 in x=0 e 4 in x=−2.
30|Derivata del prodotto|(uv)'=u'v+uv'|Quando entrambi i fattori sono derivabili, deriva un fattore per volta e somma.|La derivata di x² sin x è 2x sin x + x² cos x.
30|Derivata del quoziente|\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}|Richiedi u e v derivabili e v diverso da zero. Rispetta l’ordine della sottrazione.|Per x/(1+x) ottieni (1+x−x)/(1+x)²=1/(1+x)² se x≠−1.
30|Arctan di una funzione|(\arctan u)'=\frac{u'}{1+u^2}|Applica la catena. Il denominatore è sempre positivo per argomenti reali.|Per arctan(x²) il numeratore è 2x e il denominatore 1+x⁴.
30|Esponenziale in base costante|(a^{u(x)})'=a^{u(x)}\ln(a)\,u'(x)|Per base a positiva e funzione interna derivabile moltiplica per il logaritmo naturale della base.|Per 2 elevato a sin x ottieni 2 elevato a sin x per ln 2 per cos x.
30|Logaritmo di una funzione|(\ln u)'=\frac{u'}{u}|Per il logaritmo reale verifica prima che u sia positiva, poi dividi la derivata interna per la funzione interna.|Per ln(1+x²) il risultato è 2x/(1+x²).
30|Regola di de l’Hôpital|\lim\frac fg=\lim\frac{f'}{g'}|Per 0/0 o infinito su infinito, richiedi derivabilità in un intorno bucato, derivata del denominatore non nulla e limite del rapporto delle derivate esistente, anche esteso.|Per x che tende a zero, (eˣ−1)/x dà 0/0. Il rapporto delle derivate è eˣ e tende a 1.
31|Taylor del seno|\sin x=x-\frac{x^3}{6}+\frac{x^5}{120}+o(x^5)|Sviluppo per x che tende a zero. Mantieni almeno il primo termine che sopravvive alle cancellazioni.|Dividendo sin x−x per x³ rimane il limite −1/6.
31|Taylor del coseno|\cos x=1-\frac{x^2}2+\frac{x^4}{24}+o(x^4)|Il coseno è pari, dunque non compaiono potenze dispari nello sviluppo in zero.|Dividendo cos x−1+x²/2 per x⁴ ottieni 1/24 al limite.
31|Taylor del logaritmo|\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3+o(x^3)|In un intorno di zero puoi sostituire x con un infinitesimo. Eleva a potenza tutto l’argomento sostituito.|Per ln(1+2x) il termine quadratico è −(2x)²/2=−2x².
31|Sviluppo binomiale|(1+x)^a=1+ax+\frac{a(a-1)}2x^2+o(x^2)|Per esponente reale fisso e x vicino a zero usa la derivata prima e seconda in zero.|Con a=1/2 hai √(1+x)=1+x/2−x²/8+o(x²).
32|Teorema di Lagrange|f'(c)=\frac{f(b)-f(a)}{b-a}|Richiedi a minore di b, continuità sul chiuso e derivabilità nell’aperto. Almeno una tangente interna è parallela alla secante.|Per x² su [1,3] la secante ha pendenza 4. Risolvi 2c=4 e trovi c=2.
32|Asintoto obliquo|m=\lim\frac{f(x)}x,\quad q=\lim(f(x)-mx)|Calcola entrambi i limiti allo stesso infinito. Per un asintoto obliquo servono valori finiti e m non nullo.|Per 2x+3+1/x trovi m=2 e q=3. La distanza verticale dalla retta tende a zero.
33|Primitive delle potenze|\int x^a dx=\frac{x^{a+1}}{a+1}+C|Per x positivo ed esponente diverso da −1 aumenta l’esponente e dividi per il nuovo valore.|Per √x ottieni due terzi di x elevato a 3/2 più la costante.
33|Primitiva del reciproco|\int \frac{u'}u\,dx=\ln\lvert u\rvert+C|Su un intervallo dove u è derivabile e non si annulla, riconosci la derivata del denominatore al numeratore.|Una primitiva di 2x/(x²+4) è ln(x²+4).
33|Sostituzione in un integrale|\int_a^b f(g(x))g'(x)dx=\int_{g(a)}^{g(b)} f(t)dt|Con g di classe C¹ e f continua sull’immagine, cambia sia la variabile sia gli estremi.|Integra 2x cos(x²) fra 0 e 2. Con t=x² gli estremi diventano 0 e 4 e il risultato è sin 4.
34|Serie armonica generalizzata|\sum_{n=1}^{\infty}\frac1{n^p}\text{ converge }\iff p>1|Confronta una serie a termini positivi con una potenza di n. L’annullarsi del termine da solo non garantisce convergenza.|Per p=1 la serie diverge. Per p=2 converge.
34|Criterio del rapporto|L=\lim_{n\to\infty}\left\lvert\frac{a_{n+1}}{a_n}\right\rvert|Per termini definitivamente non nulli, L minore di 1 dà convergenza assoluta. Se L supera 1 la serie diverge. Per L=1 il test è inconcludente.|Per 2ⁿ/n! il rapporto è 2/(n+1) e tende a 0. La serie converge.
35|Derivata direzionale|D_u f(P)=\nabla f(P)\cdot u|Per f differenziabile e un versore u proietta il gradiente sulla direzione indicata.|Con gradiente (3,4) e u=(1,0) il risultato è 3.
35|Test dell’Hessiana|D=f_{xx}f_{yy}-f_{xy}^2|Per una funzione C² in un punto critico interno, D negativo indica sella. Per D positivo guarda il segno di fxx, positivo per minimo e negativo per massimo. D nullo richiede ulteriori verifiche.|All’origine x²−y² ha D=−4, dunque un punto di sella.
36|Cambio in coordinate polari|x=r\cos\theta,\ y=r\sin\theta,\ dA=r\,dr\,d\theta|Riscrivi il dominio e includi il fattore r nel differenziale d’area. Per un disco centrato nell’origine il raggio va da zero al raggio del disco.|Per il disco di raggio 2 l’integrale di r fra 0 e 2 è 2. Moltiplicando per 2π ottieni 4π.
69|Forma indeterminata di potenza|u^v=\exp(v\ln u)|Per u positiva studia il limite dell’esponente nelle forme 1 elevato a infinito, zero alla zero e infinito alla zero.|Per x che tende a 0 da destra, x ln x tende a 0. Perciò x elevato a x tende a 1.
37|Complementare di un insieme|\lvert A^c\rvert=\lvert U\rvert-\lvert A\rvert|Specifica l’universo finito U e sottrai i membri di A. Ogni elemento appartiene esattamente a una delle due parti.|Tra 30 iscritti, se 18 seguono il laboratorio, 12 non lo seguono.
37|Intersezione e unione|A\cap(B\cup C)=(A\cap B)\cup(A\cap C)|La proprietà distributiva permette di verificare le due inclusioni ragionando su un elemento alla volta.|Per A={1,2}, B={2,3}, C={1}, entrambi i membri sono {1,2}.
38|Numero di funzioni iniettive|\frac{m!}{(m-n)!}|Con n elementi nel dominio e m nel codominio, m almeno n, scegli immagini distinte in ordine. Se n supera m il numero è zero.|Da tre elementi a cinque hai 5×4×3=60 scelte.
39|Classe di equivalenza|[x]=\{y\in A:y\sim x\}|Una relazione riflessiva, simmetrica e transitiva suddivide l’insieme in classi disgiunte.|Tra 0 e 8, per congruenza modulo 3, la classe di 1 è {1,4,7}.
40|Somma geometrica finita|\sum_{j=0}^{n}q^j=\frac{1-q^{n+1}}{1-q}|Moltiplica la somma per q e sottrai. Per q=1 conta semplicemente n+1 termini.|1+2+4+8=(1−16)/(1−2)=15.
40|Somma dei primi dispari|\sum_{j=1}^n(2j-1)=n^2|Per il passo induttivo aggiungi 2n+1 al quadrato di n. Ottieni il quadrato successivo.|1+3+5+7+9=25.
41|Minimo comune multiplo|\mathrm{mcm}(a,b)=\frac{ab}{\gcd(a,b)}|Per interi positivi dividi prima uno dei fattori per il MCD e poi moltiplica.|Per 12 e 18 il MCD è 6. Il minimo comune multiplo è 2×18=36.
41|Identità di Bézout|ax+by=\gcd(a,b)|Per interi a,b non entrambi nulli, risali lungo le divisioni euclidee per scrivere il MCD come combinazione lineare intera.|21=1×15+6 e 15=2×6+3. Sostituendo trovi 3=3×15−2×21.
42|Somma di congruenze|a\equiv b,\ c\equiv d\implies a+c\equiv b+d\pmod m|Usa lo stesso modulo positivo in entrambe le congruenze. Riduci nuovamente il risultato.|Modulo 5, 12+19 ha lo stesso resto di 2+4, ossia 1.
43|Principio dei cassetti|\max_i n_i\ge\left\lceil N/k\right\rceil|Distribuendo N oggetti in k contenitori con k positivo, almeno un contenitore raggiunge la media arrotondata per eccesso.|Con 17 studenti e quattro tavoli almeno un tavolo ha cinque o più studenti.
44|Neutro e inverso in un gruppo|aa^{-1}=a^{-1}a=e|L’operazione è associativa e il neutro agisce su entrambi i lati. Per l’addizione l’inverso è l’opposto.|Negli interi con la somma, 7+(−7)=0. L’elemento neutro è 0.
45|Divisione intera in C|q=\operatorname{trunc}(a/b),\ r=a-qb|Per interi con divisore non nullo e quoziente rappresentabile, C tronca verso zero. Il resto non nullo ha il segno del dividendo.|−7 diviso 3 dà −2. Il resto è −7−(−2×3)=−1.
45|Media senza troncamento|\texttt{(double) somma / n}|Con n non nullo converti almeno un operando prima della divisione. Il cast successivo non recupera i decimali persi.|Con somma=7 e n=2 il risultato è 3,5. Con due operandi interi sarebbe 3.
46|Numero di passaggi con passo costante|N=\max(0,\lceil(b-a)/s\rceil)|Per un for con i=a, condizione i minore di b e incremento positivo s, assumendo che non avvengano overflow.|Con i=2, i minore di 12 e incremento 3, osservi 2,5,8,11. In tutto quattro passaggi.
47|Lunghezza di un array C|\frac{\mathrm{sizeof}(v)}{\mathrm{sizeof}(v[0])}|Usa il rapporto dove v è ancora un array. Un parametro di funzione dichiarato come array viene invece trattato come puntatore.|Un array di 48 byte con elementi da 4 byte ha lunghezza 12.
47|Diagonale secondaria|j=n-1-i|Per una matrice quadrata n×n indicizzata da zero, la somma dei due indici sulla diagonale secondaria è n−1.|In una 4×4, alla riga 1 corrisponde la colonna 2.
48|Ricorsione e fattoriale|0!=1,\quad n!=n(n-1)!|Verifica il caso base e che l’argomento scenda verso zero. Il tipo intero scelto deve contenere il risultato.|Per 4 espandi fino a 0 e risali con 1,1,2,6,24.
49|Capienza di una stringa C|L_{\max}=B-1|Un buffer da B byte con B positivo deve riservare un byte al terminatore nullo. Con codifiche multibyte il numero di caratteri può essere inferiore.|Un array char di 12 byte può contenere fino a 11 caratteri ASCII e il terminatore.
50|Allocazione di elementi|\texttt{malloc(n * sizeof *p)}|Controlla che la dimensione sia rappresentabile e che l’allocazione per n positivo riesca. Libera il blocco una sola volta con free.|Con 10 elementi da 8 byte chiedi 80 byte. Il valore di sizeof dipende dal tipo puntato.
51|Accesso a un campo di struttura|\texttt{v[i].x}=\texttt{(v+i)->x}|Se v punta all’inizio di un array di strutture, i deve indicare un elemento valido. Il punto opera sulla struttura, la freccia sul puntatore.|Con due punti in v, v[1].x legge la coordinata del secondo punto.
52|Media combinata|\bar x=\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}|Per unire due campioni disgiunti pesa le medie con le rispettive numerosità.|Due voti di media 24 e tre di media 29 danno (48+87)/5=27.
52|Frequenza relativa|f_i=\frac{n_i}{N},\quad\sum_i f_i=1|Per categorie esclusive ed esaustive e campione non vuoto dividi ciascun conteggio per il totale.|Con 8 successi su 20 ottieni 0,4 che corrisponde al 40%.
53|Varianza campionaria corretta|s^2=\frac{\sum_i(x_i-\bar x)^2}{n-1}|Con almeno due osservazioni indipendenti e identicamente distribuite e varianza finita, la correzione dà uno stimatore non distorto della varianza.|Per 1,2,3 la media è 2. La somma quadratica vale 2 e la varianza corretta è 1.
53|Standardizzazione|Z=\frac{X-\mu}{\sigma}|Con media finita e deviazione standard finita e positiva misuri la distanza dalla media in unità di deviazione standard.|Se la media è 70 e la deviazione 10, un valore di 85 produce z=1,5.
54|Combinazioni senza ripetizione|\binom nk=\frac{n!}{k!(n-k)!}|Per scegliere k elementi distinti tra n senza considerare l’ordine, dividi le disposizioni per le permutazioni di k elementi.|Scegliere 3 persone fra 5 dà 5×4×3/(3×2×1)=10 gruppi.
54|Permutazioni con ripetizioni|\frac{n!}{n_1!\cdots n_k!}|Oggetti di tipo uguale sono indistinguibili. Le molteplicità sommano a n.|MAMMA ha tre M e due A. Le disposizioni distinte sono 5!/(3!2!)=10.
55|Probabilità totale|P(A)=\sum_i P(A\mid B_i)P(B_i)|Le alternative B formano una partizione e hanno probabilità positiva. Somma i contributi pesati di ciascuna alternativa.|Se due linee producono il 60% e il 40% dei pezzi, con difetti del 2% e 5%, ottieni 0,6×0,02+0,4×0,05=0,032.
55|Unione di eventi|P(A\cup B)=P(A)+P(B)-P(A\cap B)|Sottrai la probabilità della parte comune perché viene contata due volte.|Con probabilità 0,5 e 0,4 e intersezione 0,2 trovi 0,7.
56|Massa della binomiale|P(X=k)=\binom nk p^k(1-p)^{n-k}|Conta i successi in n prove indipendenti con probabilità p costante. Richiedi k intero fra 0 e n.|Due teste in tre lanci di una moneta equa hanno probabilità 3/8.
56|Media di una variabile discreta|E[X]=\sum_x xP(X=x)|Per un numero finito di valori possibili moltiplica ogni esito per la sua probabilità e somma.|Un dado equo ha media (1+2+3+4+5+6)/6=3,5.
56|Varianza di una trasformazione|V[aX+b]=a^2 V[X]|Per una variabile con varianza finita traslare non cambia la dispersione, mentre la scala compare al quadrato.|Se V[X]=4 allora V[3X−2]=9×4=36.
77|Almeno un successo|P(X\ge1)=1-P(X=0)|Il complementare di almeno uno è nessuno. Per n prove indipendenti con probabilità p costante, la probabilità di zero successi vale (1−p) elevato a n.|Con due lanci di moneta equa ottieni almeno una testa con probabilità 1−1/4=3/4.
57|Since e for|\text{since + start}\quad\text{for + duration}|Per una situazione tuttora valida usa since per l’inizio e for per la durata.|I have lived here since 2024. I have lived here for two years.
58|Third conditional|\text{if + past perfect, would have + participle}|Descrivi un’ipotesi passata che non si è verificata e la sua conseguenza immaginata.|If I had saved the file, I would have kept my notes.
58|Deduzioni al passato|\text{must have + past participle}|Usa must have per una conclusione positiva molto probabile riferita al passato. Con might have esprimi incertezza.|The server is online again. They must have fixed it.
59|Passivo al passato semplice|\text{was/were + past participle}|Porta l’oggetto al ruolo di soggetto e concorda il verbo essere. Aggiungi l’agente solo se utile.|The team tested the app diventa The app was tested by the team.
59|Domande indirette|\text{asked if + subject + verb}|Per domande sì/no dopo asked usa if o whether e ripristina l’ordine dichiarativo.|Did you finish? diventa She asked if I had finished.
60|Conseguenza e contrasto|\text{therefore}\ \ne\ \text{however}|Therefore introduce una conseguenza logica. However segnala un cambiamento di direzione nell’argomentazione.|The code was short. However, it was difficult to read.
78|Preferenze con would rather|\text{would rather + base verb}|Per esprimere una preferenza del soggetto usa la forma base del verbo. Per negare inserisci not prima del verbo.|I would rather study now. I would rather not stay up late.
79|In spite of|\text{in spite of + noun or gerund}|Il gruppo di tre parole si comporta come despite. Prima di una proposizione completa puoi usare the fact that.|In spite of the rain, we walked to class.
32|Teorema di Rolle|f(a)=f(b)\implies \exists c\in(a,b): f'(c)=0|Per a minore di b, richiedi continuità sul segmento chiuso e derivabilità nei punti interni. È il caso di Lagrange con secante orizzontale.|Per x²−1 su [−1,1] gli estremi valgono zero. La derivata 2x si annulla in c=0.
`;
export const extras = rows
  .trim()
  .split("\n")
  .map((row, i) => {
    const [ref, title, formula, theory, example] = row.split("|");
    const { id: lesson, course, unit } = topics[+ref];
    return {
      id: 1000 + i,
      lesson,
      title,
      course,
      unit,
      formula,
      theory,
      example,
    };
  });
