export const courses = [
  [
    "Algebra lineare",
    6,
    "I",
    "Giulio Fellin · modulo mutuato da Bioinformatica. Scritto con esercizi, possibile verifica integrativa. Calcolatrice di base.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=10018&crediti=6.0&discr=Matricole+pari&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#7453e4",
    "Boxes",
  ],
  [
    "Architettura e sistemi operativi",
    12,
    "I + II",
    "Luca Geretti e Tiziano Villa · quattro prove scritte indipendenti di 120 minuti. I parte teoria e SystemVerilog, II parte architettura, SO e laboratorio LC-3. Organizzazione e controllo vengono valutati nella seconda parte.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=4S012335&crediti=12.0&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#138374",
    "Cpu",
  ],
  [
    "Analisi matematica",
    12,
    "I + II",
    "Coordinamento di Giacomo Canevari · Analisi I con Enrico Gregorio e Analisi II. Teoria ed esercizi allo scritto. Percorso didattico indicativo, basato sugli obiettivi ufficiali anche in più variabili.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=10041&crediti=12.0&discr=Matricole+pari&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#3777d0",
    "ChartSpline",
  ],
  [
    "Algebra e matematica di base",
    6,
    "I",
    "Andrea Masini · scritto in trentesimi. Con 18–23 puoi verbalizzare. Sopra 23 puoi accettare 24 oppure affrontare l’orale per la media con lo scritto. L’orale può risultare insufficiente.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=4S012339&crediti=6.0&discr=Matricole+pari&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#c65b25",
    "Braces",
  ],
  [
    "Programmazione I",
    12,
    "I + II",
    "Elisa Quintarelli · cinque appelli annuali, senza parziale al termine del primo semestre. Scrittura di codice in laboratorio.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=4S02723&crediti=12.0&discr=Matricole+pari&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#c34c80",
    "CodeXml",
  ],
  [
    "Probabilità e statistica",
    6,
    "II",
    "Secondo semestre. Percorso indicativo sugli obiettivi pubblicati di statistica descrittiva, probabilità e modellazione. Verifica le modalità sulla scheda aggiornata.",
    "https://www.corsi.univr.it/?aa=2026%2F2027&codiceCs=S24R&codins=4S02843&crediti=6.0&ent=cs&id=1348&lang=it&menu=studiare&tab=insegnamenti",
    "#7e60bc",
    "ChartNoAxesColumn",
  ],
  [
    "Inglese B2",
    6,
    "CLA",
    "Competenza linguistica B2. Le esercitazioni qui proposte sono supplementari. Verifica prove e turni separatamente sul sito del CLA.",
    "https://cla.univr.it/",
    "#11849f",
    "Languages",
  ],
];
export const calendar =
  "https://www.corsi.univr.it/?ent=cs&id=1348&lang=it&menu=studiare&tab=calendario";
export const topics = [];

let course = 0,
  part = "I",
  unit = "";
function add(title, formula, easy, theory, trap, gen) {
  topics.push({
    id: topics.length,
    course,
    part,
    unit,
    title,
    formula,
    easy,
    theory,
    trap,
    gen,
  });
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)),
  mat = (...rows) =>
    "$\\begin{pmatrix}" +
    rows.map((r) => r.join("&")).join("\\\\") +
    "\\end{pmatrix}$";
export function task(id, seed = 1, level = 3) {
  let n = (seed ^ Math.imul(id + 1, 3319) ^ Math.imul(level, 9876543)) >>> 0;
  const pick = (m) => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return Math.floor((n / 4294967296) * m);
  };
  let k = 3 + level * 3,
    a = 2 + pick(k),
    b = 1 + pick(k),
    c = 1 + pick(k),
    d = 1 + pick(k);
  const values = [a, b, c, d];
  const [q, ans, ...steps] = topics[id].gen(
    a,
    b,
    c,
    d,
    (m) => {
      const value = pick(m);
      values.push(value);
      return value;
    },
    level,
  );
  return {
    id,
    seed,
    level,
    q,
    ans: String(ans),
    steps,
    figures: [{ id, values }],
  };
}
unit = "Matrici e sistemi";
add(
  "Eliminazione di Gauss",
  "R_j\\gets R_j-kR_i",
  "Sottrai un multiplo della prima equazione alla seconda per cancellare x. Rimane una sola incognita.",
  "Le operazioni elementari sono reversibili e preservano le soluzioni se agiscono anche sui termini noti. Scegli un pivot non nullo, annulla sotto di esso, poi risali dall’ultima riga.",
  "Se il pivot è nullo cerca una riga da scambiare. Non dividere per zero.",
  (a, b, c, d) => {
    let h = a + b * c,
      j = d * h + c;
    return [
      `Risolvi $x+${b}y=${h}$ e $${d}x+${d * b + 1}y=${j}$. Scrivi x e y separati da spazio.`,
      `${a} ${c}`,
      `La matrice aumentata è ${mat([1, b, h], [d, d * b + 1, j])}. Scegli 1 come pivot.`,
      `Sottrai ${d} volte la prima riga alla seconda. Hai $${d * b + 1}-${d * b}=1$ e $${j}-${d * h}=${c}$, quindi $y=${c}$.`,
      `Sostituisci nella prima equazione. $x=${h}-${b}\\cdot ${c}=${a}$. Verifica nella seconda: ${d * a} + ${(d * b + 1) * c} = ${j}.`,
    ];
  },
);
add(
  "Rango e parametro",
  "\\det A\\ne0\\iff \\operatorname{rk} A=n",
  "Per una matrice quadrata il determinante ti avvisa quando le colonne smettono di essere indipendenti.",
  "Il rango è il numero di pivot. Per trovare le eccezioni risolvi det A = 0 e poi riduci la matrice per ogni valore eccezionale.",
  "Determinante nullo significa rango inferiore a n, non necessariamente zero.",
  (a, b, c) => [
    `Per quale t la matrice ${mat([1, a, b], [0, 1, c], [1, a, "t"])} ha rango 2?`,
    b,
    "Sottrai la prima riga alla terza.",
    `L’ultima riga diventa $(0,0,t-${b})$. Le prime due hanno già due pivot.`,
    `Il terzo pivot scompare esattamente quando $t=${b}$.`,
  ],
);
add(
  "Rouché–Capelli",
  "\\mathrm{rk}(A)=\\mathrm{rk}([A|b])",
  "Una riga di soli zeri con un termine noto diverso da zero chiede l’impossibile.",
  "Un sistema è compatibile se e solo se i ranghi coincidono. In quel caso n meno il rango dà il numero di parametri liberi.",
  "Una riga nulla non esclude un sistema compatibile.",
  (a, b, c, d, p) => {
    let r = p(2);
    return [
      `$x+${b}y=${a}$, $${c}x+${b * c}y=${a * c + r}$. Scrivi impossibile, unico o infinito.`,
      r ? "impossibile" : "infinito",
      `Sottrai ${c} volte la prima equazione alla seconda.`,
      `Rimane $0=${r}$.`,
      r
        ? "I ranghi sono 1 e 2. Contraddizione."
        : `Rango 1, due incognite. Poni $y=t$, allora $x=${a}-${b}t$.`,
    ];
  },
);
add(
  "Laplace e determinante",
  "\\det A=\\sum_j(-1)^{i+j}a_{ij}\\det M_{ij}",
  "Espandi sulla riga con più zeri per ridurre il lavoro.",
  "Il minore si ricava eliminando la riga e la colonna del coefficiente. Alterna i segni a scacchiera a partire da + in alto a sinistra.",
  "Non trascurare il segno del cofattore in posizione (1,2).",
  (a, b, c, d) => [
    `Calcola il determinante di ${mat([0, a, 0], [b, c, 1], [d, 0, c])}.`,
    a * (d - b * c),
    "Sviluppa sulla prima riga. Solo la seconda entrata è diversa da zero.",
    `Il minore è ${mat([b, 1], [d, c])}, di determinante ${b * c} − ${d} = ${b * c - d}.`,
    `Il segno è $(-1)^3$. Moltiplica per −${a} e ottieni ${a * (d - b * c)}.`,
  ],
);
add(
  "Inversa e Gauss–Jordan",
  "A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}",
  "L’inversa annulla l’azione della matrice. Si può calcolare trasformando [A | I] in [I | A⁻¹].",
  "Vale per una matrice 2×2 con determinante non nullo. Verifica facendo il prodotto in entrambi gli ordini.",
  "La formula esplicita vale solo per matrici 2×2.",
  (a, b) => [
    `Calcola l’inversa di ${mat([1, b], [a, a * b + 1])}. Scrivi i quattro valori per righe.`,
    `${a * b + 1} -${b} -${a} 1`,
    `Il determinante vale ${a * b + 1} − ${a * b} = 1. L’inversa esiste.`,
    "Scambia gli elementi diagonali e cambia segno agli altri due.",
    `Dividi per 1. Ottieni ${mat([a * b + 1, -b], [-a, 1])}. Il primo elemento del prodotto è ${a * b + 1} − ${b * a} = 1.`,
  ],
);
unit = "Spazi e applicazioni";
add(
  "Nucleo e immagine",
  "\\dim\\ker T+\\dim\\operatorname{Im}T=\\dim V",
  "Il nucleo raccoglie i vettori che finiscono in zero. L’immagine raccoglie tutte le uscite possibili.",
  "Per una mappa lineare T da V a W di dimensione finita, riduci la matrice. Le colonne pivot originarie formano una base dell’immagine. Risolvi Ax = 0 per il nucleo.",
  "Conta le colonne del dominio, non le righe.",
  (a, b, c) => [
    `Trova la dimensione del nucleo di ${mat([1, a, b, 0], [0, 1, c, 1], [1, a + 1, b + c, 1])}.`,
    2,
    "La terza riga è somma delle prime due.",
    "Le prime due sono indipendenti perché i pivot cadono in colonne diverse. Rango 2.",
    "Il dominio ha dimensione 4, quindi la nullità è 4 − 2 = 2.",
  ],
);
add(
  "Basi e coordinate",
  "v=\\sum_{i=1}^{n} x_i b_i",
  "Una base è un sistema di assi. Le coordinate dicono quanto andare in ogni direzione.",
  "Una base genera lo spazio ed è linearmente indipendente. Se B ha i vettori di base per colonne, le nuove coordinate si trovano risolvendo Bx = v.",
  "L’ordine dei vettori nella base conta.",
  (a, b, c) => [
    `Scrivi le coordinate di $(${b + a * c},${c})$ nella base ordinata $((1,0),(${a},1))$.`,
    `${b} ${c}`,
    `Imponi $(x+${a}y,y)=(${b + a * c},${c})$.`,
    `La seconda coordinata dà $y=${c}$.`,
    `Sottrai ${a * c} dalla prima e trovi $x=${b}$.`,
  ],
);
add(
  "Matrice di un’applicazione",
  "[T]_{B,C}=([T(b_1)]_C\\ \\cdots\\ [T(b_n)]_C)",
  "Trasforma un vettore della base alla volta. Ogni risultato diventa una colonna.",
  "La linearità permette di ricostruire T(v) sommando le immagini pesate con le coordinate di v. Le immagini vanno espresse nella base di arrivo.",
  "Scrivere le immagini per righe produce la trasposta.",
  (a, b, c, d) => [
    `Trova la matrice canonica di $T(x,y)=(${a}x-${b}y,${c}x+${d}y)$. Scrivila per righe.`,
    `${a} -${b} ${c} ${d}`,
    `$T(1,0)=(${a},${c})$.`,
    `$T(0,1)=(-${b},${d})$.`,
    `Affianca le colonne: ${mat([a, -b], [c, d])}.`,
  ],
);
add(
  "Prodotti interni e Gram–Schmidt",
  "w=v-\\frac{\\langle v,u\\rangle}{\\langle u,u\\rangle}u",
  "Togli da v la parte parallela a u. Quello che resta è perpendicolare.",
  "In uno spazio euclideo, per ogni nuovo vettore sottrai le proiezioni sui vettori ortogonali precedenti. Normalizza ogni residuo non nullo per ottenere una base ortonormale.",
  "Dividi per il quadrato della norma. Un residuo nullo indica dipendenza.",
  (a, b, c) => [
    `Ortogonalizza $v=(${a + b},${a - b},${c})$ rispetto a $u=(1,1,0)$. Scrivi il residuo senza normalizzarlo.`,
    `${b} -${b} ${c}`,
    `Calcola $v\\cdot u=${2 * a}$ e $u\\cdot u=2$.`,
    `La proiezione è $(${a},${a},0)$.`,
    `Sottrai componente per componente. Verifica che ${b} − ${b} + 0 = 0.`,
  ],
);
unit = "Teoria spettrale";
add(
  "Autovalori e autovettori",
  "Av=\\lambda v,\\quad v\\ne0",
  "Un autovettore mantiene la propria direzione oppure la inverte, salvo quando l’immagine è zero.",
  "Gli autovalori sono le radici di det(A − λI). Per ciascuna radice trova una base del nucleo di A − λI.",
  "Per matrici non triangolari non basta leggere la diagonale.",
  (a, b, c) => [
    `Indica gli autovalori in ordine crescente di ${mat([a, b], [0, a + c])}.`,
    `${a} ${a + c}`,
    "Sottrai λ dai due elementi diagonali.",
    `Il determinante triangolare è $(${a}-\\lambda)(${a + c}-\\lambda)$.`,
    `Annulla i fattori. Per λ = ${a} un autovettore è (1,0).`,
  ],
);
add(
  "Diagonalizzazione",
  "A=PDP^{-1}",
  "Cerchi una base in cui la trasformazione agisce separatamente su ogni asse.",
  "Si può diagonalizzare sul campo scelto se e solo se esiste una base di autovettori. Per ogni radice la molteplicità geometrica deve uguagliare quella algebrica e il polinomio deve spezzarsi.",
  "Una radice ripetuta richiede un controllo del suo autospazio.",
  (a, b, c, d, p) => {
    let h = p(2) * b;
    return [
      `È diagonalizzabile su ℝ la matrice ${mat([a, h], [0, a])}? Scrivi sì o no.`,
      h ? "no" : "sì",
      `L’unico autovalore è ${a} con molteplicità algebrica 2.`,
      `Il sistema degli autovettori impone $${h}y=0$.`,
      h
        ? "Rimane libero solo x. La dimensione 1 non basta."
        : "Entrambe le variabili sono libere. La matrice è già diagonale.",
    ];
  },
);
course = 1;
unit = "Logica combinatoria";
add(
  "Algebra booleana e NAND",
  "\\overline{AB}=\\bar A+\\bar B",
  "NAND nega il risultato di AND. Una porta NAND con due ingressi uguali realizza NOT.",
  "Con De Morgan passi dalla negazione di un prodotto alla somma dei complementi. Una rete NAND–NAND implementa una somma di prodotti.",
  "Negare ogni ingresso richiede anche lo scambio fra AND e OR.",
  (a, b, c, d, p) => {
    let x = p(16),
      y = p(16),
      bits = (i) => i.toString(2).padStart(4, "0");
    return [
      `Applica NAND bit a bit a ${bits(x)} e ${bits(y)}. Scrivi quattro bit.`,
      bits(15 - (x & y)),
      `AND vale 1 dove entrambi i bit sono 1. Ottieni ${bits(x & y)}.`,
      "Scambia ogni zero con uno e viceversa.",
      `Risultato a quattro bit: ${bits(15 - (x & y))}.`,
    ];
  },
);
add(
  "Mappe di Karnaugh",
  "2^k\\text{ celle}\\Rightarrow n-k\\text{ letterali}",
  "Raggruppa celle adiacenti, anche attraverso i bordi. Ogni variabile che cambia sparisce.",
  "Disponi le combinazioni in codice Gray. Copri gli 1 con rettangoli di dimensione potenza di due senza includere zeri. Puoi usare gli indifferenti se conviene.",
  "Le diagonali non sono adiacenze valide.",
  (a, b, c, d, p) => {
    let n = 3 + p(3),
      k = 1 + p(n);
    return [
      `Una mappa a ${n} variabili contiene un gruppo valido di ${2 ** k} celle. Quanti letterali restano nel termine?`,
      n - k,
      `Scrivi ${2 ** k} come $2^{${k}}$.`,
      `Variano ${k} ingressi indipendenti.`,
      `Restano ${n} − ${k} = ${n - k} letterali.`,
    ];
  },
);
add(
  "Multiplexer in cascata",
  "Y=\\bar S I_0+SI_1",
  "Il selettore è un interruttore che lascia passare uno solo dei dati.",
  "Usa il valore binario dei controlli come indice. Per una cascata, calcola prima i dati da cui dipendono gli stadi successivi.",
  "Distingui bit più significativo e meno significativo.",
  (a, b, c, d, p) => {
    let s = p(4),
      z = p(4),
      k = [p(2), p(2), p(2), p(2)],
      r = k[s],
      l = [r, 1 - r, 1, 0];
    return [
      `MUX 4:1 A con dati [${k}] e selezione ${s.toString(2).padStart(2, "0")}. B ha dati [A, NOT A, 1, 0] e selezione ${z.toString(2).padStart(2, "0")}. Quanto vale B? Indici da 0.`,
      l[z],
      `Il primo indice è ${s}, quindi A = ${r}.`,
      `Sostituisci in B. I dati diventano [${l}].`,
      `L’indice ${z} sceglie ${l[z]}.`,
    ];
  },
);
add(
  "Full adder e riporti",
  "S=A\\oplus B\\oplus C_{in},\\quad C_{out}=AB+C_{in}(A\\oplus B)",
  "Tre bit in ingresso producono due bit. Il riporto pesa due volte il bit di somma.",
  "Concatena sommatori completi collegando ogni riporto al successivo. Il bit meno significativo usa il riporto iniziale.",
  "Il riporto unsigned non coincide con l’overflow con segno.",
  (a, b, c, d, p) => {
    let x = p(16),
      y = p(16),
      z = p(2),
      n = x + y + z;
    return [
      `Somma ${x.toString(2).padStart(4, 0)} e ${y.toString(2).padStart(4, 0)} con Cin = ${z}. Scrivi cinque bit incluso il riporto.`,
      n.toString(2).padStart(5, 0),
      `Il primo stadio somma ${x % 2}, ${y % 2} e ${z}.`,
      `In decimale ${x} + ${y} + ${z} = ${n}.`,
      `Riporto finale ${n >> 4}, quattro bit bassi ${(n % 16).toString(2).padStart(4, 0)}.`,
    ];
  },
);
add(
  "Complemento a due",
  "-x\\equiv 2^n-x\\pmod {2^n}",
  "Inverti gli n bit e aggiungi uno. Il bit più alto ha peso negativo.",
  "Con n bit rappresenti da −2ⁿ⁻¹ a 2ⁿ⁻¹−1. Per decodificare una parola con MSB 1 sottrai 2ⁿ al valore senza segno.",
  "Mantieni anche gli zeri iniziali.",
  (a, b, c, d, p) => {
    let n = p(128) + 1;
    return [
      `Codifica −${n} in complemento a due su 8 bit.`,
      (256 - n).toString(2),
      `Il modulo è $2^8=256$.`,
      `256 − ${n} = ${256 - n}.`,
      `Converti in binario e controlla che il bit di segno sia 1: ${(256 - n).toString(2)}.`,
    ];
  },
);
add(
  "Virgola mobile IEEE 754",
  "x=(-1)^s(1.f)_2\\,2^{E-127}",
  "Sposta la virgola dopo il primo 1. Il numero di spostamenti determina l’esponente.",
  "Per binary32 normale il campo esponente ha otto bit e bias 127. Lo zero e il campo tutto a uno hanno regole speciali.",
  "Il bit iniziale implicito non occupa spazio nel campo frazione.",
  (a, b, c, d, p) => {
    let e = p(21) - 10;
    return [
      `Per $-1.01_2\\cdot2^{${e}}$ quale valore decimale contiene il campo esponente binary32?`,
      127 + e,
      "La mantissa è già normalizzata.",
      `Esponente effettivo ${e}. Il segno è separato.`,
      `Somma 127 e ottieni ${127 + e}.`,
    ];
  },
);
unit = "Sequenziale e laboratorio";
add(
  "Memorie e stati",
  "b=\\lceil\\log_2 N\\rceil",
  "Ogni flip-flop conserva un bit. Con b bit puoi distinguere fino a 2ᵇ stati.",
  "Con codifica binaria densa la larghezza minima si trova cercando la prima potenza di due sufficiente. Una codifica one-hot usa un bit per stato.",
  "Non arrotondare al più vicino.",
  (a, b) => {
    let n = a * b + 1,
      r = Math.ceil(Math.log2(n));
    return [
      `Quanti flip-flop servono come minimo per ${n} stati?`,
      r,
      `Con ${r - 1} bit ottieni ${2 ** (r - 1)} configurazioni.`,
      "Sono troppo poche per rappresentare tutti gli stati.",
      `Ne basta uno in più. $2^{${r}}=${2 ** r}$.`,
    ];
  },
);
add(
  "FSM di Mealy e Moore",
  "q^+=\\delta(q,x),\\quad y_{Mealy}=g(q,x)",
  "Lo stato è il ricordo minimo del passato necessario per reagire al prossimo simbolo.",
  "In Moore l’uscita dipende dallo stato. In Mealy dipende anche dall’ingresso. Per riconoscitori sovrapposti conserva il più lungo suffisso che sia anche prefisso.",
  "Dopo il riconoscimento non azzerare sempre la memoria.",
  (a, b, c, d, p) => {
    let s = "101" + Array.from({ length: 10 }, () => p(2)).join(""),
      idx = Array.from(s, (_, i) =>
        s.startsWith("101", i) ? i + 3 : 0,
      ).filter(Boolean);
    return [
      `Mealy riconosce 101 anche sovrapposto. Quanti impulsi su ${s}, partendo da stato vuoto?`,
      idx.length,
      "Usa tre stati: nessun prefisso, 1 e 10.",
      "Da 10 con ingresso 1 emetti un impulso e ritorna allo stato 1.",
      `Numerando da 1, le occorrenze terminano ai cicli ${idx.join(", ")}.`,
    ];
  },
);
add(
  "Datapath e FSMD",
  "(q,R)\\to(q^+,R^+)",
  "Il controllo sceglie l’operazione, il datapath contiene registri, selettori e unità aritmetiche.",
  "In una FSMD separa le condizioni di transizione dai trasferimenti sui registri. Traccia una riga per fronte di clock, leggendo i valori precedenti.",
  "Non dimenticare i cicli dedicati a caricamento e uscita.",
  (a, b, c) => [
    `Un ciclo carica R = ${a}, poi per ${b} cicli esegui R ← R + ${c}. Calcola R finale senza overflow.`,
    a + b * c,
    `Dopo il caricamento R = ${a}.`,
    `Il primo aggiornamento porta a ${a + c}. Ogni ciclo aggiunge la stessa costante.`,
    `Dopo ${b} aggiornamenti R = ${a} + ${b * c} = ${a + b * c}.`,
  ],
);
add(
  "SystemVerilog e testbench",
  "Q^+=D\\quad\\text{al fronte attivo}",
  "Un testbench genera gli stimoli e osserva le uscite. I registri si aggiornano insieme al fronte del clock.",
  "Per il sequenziale usa always_ff con assegnamenti non bloccanti. In always_comb assegna tutte le uscite su ogni ramo per evitare latch. Verifica dopo gli aggiornamenti.",
  "Un secondo assegnamento non bloccante legge i vecchi valori nello stesso evento.",
  (a, b) => [
    `Registri a 8 bit x=${a}, y=${b}. Al fronte esegui x <= y; y <= x+1; . Scrivi x e y dopo l’aggiornamento.`,
    `${b} ${a + 1}`,
    `Il lato destro di x legge il vecchio y, cioè ${b}.`,
    `Il lato destro di y legge ${a} + 1.`,
    `A fine evento i registri diventano ${b} e ${a + 1}.`,
  ],
);

part = "II";
unit = "Calcolatori e sistemi operativi";
add(
  "LC-3, controllo e indirizzi",
  "EA=PC_{inc}+\\operatorname{sext}(offset)",
  "Durante il fetch il PC avanza. Un indirizzo relativo parte da quel valore aggiornato.",
  "La CPU legge l’istruzione, la decodifica e genera i segnali del datapath. LC-3 usa parole da 16 bit. LEA calcola l’indirizzo, LD legge la parola. LDR usa base e offset. Per una stringa scorri con LDR fino alla parola zero.",
  "La pila cresce di norma decrementando R6. Salva R7 prima di una chiamata annidata.",
  (a, b, c) => [
    `A indirizzo decimale ${12288 + a} trovi LEA R0 con offset −${b}. Quanto vale R0 in decimale?`,
    12289 + a - b,
    `Il fetch incrementa il PC a ${12289 + a}.`,
    `Estendi l’offset mantenendo il segno e sottrai ${b}.`,
    `R0 contiene ${12289 + a - b}, senza lettura indiretta.`,
  ],
);
add(
  "Segmentazione",
  "T=(k+n-1+s)\\,T_{clk}",
  "Una pipeline sovrappone le fasi di istruzioni diverse. Il primo risultato deve attraversare ogni stadio.",
  "Nel modello a k stadi il primo completamento costa k cicli, poi uno per istruzione, più le bolle per dipendenze, conflitti o salti.",
  "Non aggiungere due volte il riempimento.",
  (a, b, c) => [
    `Pipeline a ${a} stadi con ${b} istruzioni e ${c} bolle totali. Quanti cicli?`,
    a + b - 1 + c,
    `Prima istruzione in ${a} cicli.`,
    `Le restanti ${b - 1} richiedono un ciclo ciascuna.`,
    `Aggiungi ${c} bolle. Totale ${a + b - 1 + c}.`,
  ],
);
add(
  "Memoria cache",
  "i=\\lfloor A/B\\rfloor\\bmod S",
  "Dividi la memoria in blocchi e distribuiscili ciclicamente negli insiemi della cache.",
  "Con indirizzi in byte e B byte per blocco, i bit bassi sono l’offset, poi viene l’indice di insieme. Il tag distingue blocchi che condividono un indice.",
  "Il numero di insiemi è il numero di linee diviso il numero di vie.",
  (a, b, c, d, p) => {
    let x = a * b * 11 + c,
      h = 2 ** (p(4) + 2),
      s = 2 ** (p(4) + 1),
      j = Math.floor(x / h);
    return [
      `Indirizzo byte ${x}, blocchi di ${h} byte, ${s} insiemi. Trova l’indice da 0.`,
      j % s,
      `Dividi ${x} per ${h} scartando il resto. Blocco ${j}.`,
      `Ci sono ${s} indici disponibili.`,
      `Il resto di ${j} diviso ${s} è ${j % s}.`,
    ];
  },
);
add(
  "Processi, fili e segnali POSIX",
  "N=2^k",
  "Un processo possiede uno spazio di indirizzi. I suoi thread condividono la memoria ma hanno pile distinte.",
  "Dal batch al time sharing, il sistema operativo arbitra CPU e risorse. fork restituisce zero al figlio e il PID del figlio al padre. wait raccoglie lo stato di terminazione. Un segnale notifica un evento in modo asincrono.",
  "Il raddoppio vale solo se ogni processo esegue tutte le fork con successo.",
  (a, b, c, d, p) => {
    let k = p(8) + 1;
    return [
      `Parti da un processo. Tutti eseguono ${k} fork riuscite in sequenza. Quanti processi totali alla fine, padre incluso?`,
      2 ** k,
      "La prima chiamata crea due percorsi.",
      "Ogni percorso esegue anche la chiamata successiva.",
      `Raddoppia ${k} volte. Ottieni ${2 ** k} processi.`,
    ];
  },
);
add(
  "Scheduling e attese",
  "W=T_{fine}-T_{arrivo}-T_{CPU}",
  "L’attesa è il tempo passato pronti senza usare la CPU, in assenza di I/O.",
  "FCFS segue l’ordine di arrivo. SJF sceglie il burst più breve. Round Robin ruota i processi ogni quanto di tempo. Disegna prima una linea temporale.",
  "Sottrai il tempo di servizio dal turnaround.",
  (a, b, c) => [
    `FCFS. A, B e C arrivano a 0 in questo ordine, burst ${a}, ${b}, ${c} ms. Quanto attende C in ms?`,
    a + b,
    `A occupa [0,${a}).`,
    `B termina all’istante ${a + b}.`,
    `C inizia a ${a + b}, quindi ha atteso ${a + b} ms.`,
  ],
);
course = 2;
part = "I";
unit = "Funzioni e limiti";
add(
  "Dominio e logaritmi",
  "\\log u\\text{ esiste per }u>0",
  "Un logaritmo reale può ricevere solo numeri strettamente positivi.",
  "Per funzioni composte interseca tutte le condizioni di esistenza. Le radici pari richiedono radicando non negativo, i denominatori devono restare diversi da zero.",
  "Una radice al denominatore impone disuguaglianza stretta.",
  (a, b) => [
    `Trova il minimo intero nel dominio di $\\ln(${a}x-${a * b})$.`,
    b + 1,
    `Imponi $${a}x-${a * b}>0$.`,
    `Dividi per ${a}, che è positivo. Rimane $x>${b}$.`,
    `Il primo intero ammesso è ${b + 1}.`,
  ],
);
add(
  "Successioni e confronto",
  "\\lim_{n\\to\\infty}1/n^p=0\\quad(p>0)",
  "Guarda quali termini crescono più velocemente.",
  "Dividi numeratore e denominatore per la potenza dominante. Se il denominatore tende a un valore non nullo puoi usare la regola del quoziente.",
  "Il simbolo infinito non si tratta come un numero.",
  (a, b, c) => [
    `Calcola $\\lim_{n\\to\\infty}\\frac{${a}n^2+${b}n}{n^2+${c}}$.`,
    a,
    "Dividi tutto per n².",
    `Ottieni $(${a}+${b}/n)/(1+${c}/n^2)$.`,
    `Le frazioni tendono a zero. Il limite è ${a}.`,
  ],
);
add(
  "Limiti e razionalizzazione",
  "(u-v)(u+v)=u^2-v^2",
  "La somma delle stesse radici permette di eliminare una differenza che tende a zero.",
  "Moltiplica sopra e sotto per il coniugato. L’espressione cambia forma ma mantiene gli stessi valori in un intorno bucato.",
  "Semplifica x soltanto quando x è diverso da zero.",
  (a, b) => [
    `Calcola $\\lim_{x\\to0}\\frac{\\sqrt{${b * b}+${2 * a * b}x}-${b}}{x}$.`,
    a,
    `Per sostituzione ottieni 0/0. Moltiplica per $\\sqrt{${b * b}+${2 * a * b}x}+${b}$ sopra e sotto.`,
    `Sopra rimane $${2 * a * b}x$. Cancella x per x ≠ 0.`,
    `Il denominatore tende a ${2 * b}. Il rapporto è ${2 * a * b}/${2 * b} = ${a}.`,
  ],
);
add(
  "Continuità e zeri",
  "f(a)f(b)<0\\Rightarrow \\exists c\\in(a,b):f(c)=0",
  "Un grafico continuo che cambia segno deve attraversare l’asse.",
  "Il teorema degli zeri richiede continuità sul segmento chiuso. Se la funzione è anche strettamente monotona lo zero è unico.",
  "Un salto tra valori negativi e positivi può evitare completamente lo zero.",
  (a, b) => [
    `Per continuità quale valore devi assegnare in x = ${a} a $(x^2-${a * a})/(x-${a})$?`,
    2 * a,
    "Il punto manca perché il denominatore è nullo.",
    `Fuori dal punto fattorizza e semplifica. Resta $x+${a}$.`,
    `Il limite è ${2 * a}. Assegna questo valore.`,
  ],
);
unit = "Calcolo differenziale";
add(
  "Derivata composta",
  "(f\\circ g)'=(f'\\circ g)g'",
  "La velocità del risultato dipende sia dalla funzione esterna sia da quanto cambia il suo ingresso.",
  "Calcola la derivata esterna nel valore della funzione interna. Moltiplica per la derivata interna valutata nel punto. Entrambe devono essere derivabili nei punti coinvolti.",
  "Nella derivata del logaritmo compare anche la derivata dell’argomento.",
  (a, b) => [
    `Per $f(x)=\\ln(${a * b}x+${b})$ calcola $f'(0)$.`,
    a,
    `La funzione interna ha derivata ${a * b}.`,
    `La derivata del logaritmo è il reciproco del suo argomento. Ottieni $${a * b}/(${a * b}x+${b})$.`,
    `In zero il rapporto è ${a * b}/${b} = ${a}.`,
  ],
);
add(
  "Taylor e limiti notevoli",
  "e^t=1+t+t^2/2+o(t^2)",
  "Sostituisci vicino al centro una funzione complicata con un polinomio.",
  "I coefficienti si ricavano dalle derivate nel centro divise per i fattoriali. Sviluppa fino al primo termine che non si cancella e controlla il resto.",
  "Se i termini lineari spariscono, il primo ordine non basta.",
  (a, b) => [
    `Calcola $\\lim_{x\\to0}\\frac{e^{${2 * a}x}-1-${2 * a}x}{x^2}$.`,
    2 * a * a,
    `Poni $t=${2 * a}x$ e usa Taylor al secondo ordine.`,
    "Costante e termine lineare si cancellano.",
    `Dividendo per x² rimane $${(2 * a) ** 2}/2+o(1)$, dunque ${2 * a * a}.`,
  ],
);
add(
  "Studio di funzione ed estremi",
  "f'(x_0)=0",
  "Cerca dove la pendenza si annulla e come cambia segno.",
  "Per Fermat, in un estremo locale interno derivabile la derivata si annulla. Verifica il segno di f′ sui due lati. Per gli estremi assoluti controlla anche bordi e punti non derivabili.",
  "La derivata nulla da sola non garantisce un estremo, come mostra x³.",
  (a, b) => [
    `In quale ascissa $x^2-${2 * a}x+${b}$ ha minimo?`,
    a,
    `La derivata è $2x-${2 * a}$.`,
    `Si annulla in ${a}.`,
    "È negativa prima e positiva dopo. La parabola scende e poi sale.",
  ],
);
part = "II";
unit = "Integrali, serie e più variabili";
add(
  "Integrali definiti",
  "\\int_a^b f(x)\\,dx=F(b)-F(a)",
  "Somma contributi con segno e usa una primitiva per calcolare il totale.",
  "Per f continua su [a,b] il teorema fondamentale permette di valutare l’integrale mediante una qualsiasi primitiva F. Verifica derivando F.",
  "Il termine costante sparisce nella differenza.",
  (a, b, c) => [
    `Calcola $\\int_0^{${b}}(${2 * a}x+${c})\\,dx$.`,
    a * b * b + c * b,
    `Una primitiva è $${a}x^2+${c}x$.`,
    `All’estremo superiore vale ${a * b * b} + ${c * b}.`,
    `Sottrai il valore in zero. Risultato ${a * b * b + c * b}.`,
  ],
);
add(
  "Serie geometriche",
  "\\sum_{k=0}^\\infty ar^k=\\frac{a}{1-r}\\quad(|r|<1)",
  "Ogni termine è il precedente moltiplicato per un fattore fisso.",
  "Sottrai r volte la somma parziale alla somma stessa. Restano il primo termine e un resto che tende a zero se |r| < 1.",
  "Controlla se si parte da zero oppure da uno.",
  (a, b) => [
    `Somma $\\sum_{k=0}^\\infty ${b * (a - 1)}(1/${a})^k$.`,
    a * b,
    `La ragione 1/${a} è minore di 1 in modulo.`,
    `Dividi ${b * (a - 1)} per $(${a - 1})/${a}$.`,
    `Semplifica e ottieni ${a * b}.`,
  ],
);
add(
  "Gradiente e derivate parziali",
  "\\nabla f=(f_x,f_y)",
  "Misura la pendenza in una direzione alla volta mantenendo ferme le altre coordinate.",
  "Per una funzione differenziabile il differenziale è il prodotto scalare del gradiente con lo spostamento. Il gradiente non nullo dà la direzione di massima crescita.",
  "Le derivate parziali in un punto da sole non garantiscono differenziabilità.",
  (a, b, c) => [
    `Gradiente di $${a}x^2+${b}xy$ in $(1,${c})$. Scrivi due valori.`,
    `${2 * a + b * c} ${b}`,
    `Fissa y. La prima componente è $${2 * a}x+${b}y$.`,
    `Fissa x. La seconda è $${b}x$.`,
    `Sostituendo ottieni (${2 * a + b * c}, ${b}).`,
  ],
);
add(
  "Integrali doppi",
  "\\iint_R f=\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx",
  "Somma prima su una striscia, poi su tutto il rettangolo.",
  "Per funzioni continue su un rettangolo puoi applicare Fubini in entrambi gli ordini. Se il dominio è curvo devi ricalcolare gli estremi.",
  "La variabile dell’integrale esterno rimane costante nel passo interno.",
  (a, b, c) => [
    `Calcola $\\int_0^{${a}}\\int_0^{${b}} ${2 * c}x\\,dy\\,dx$.`,
    a * a * b * c,
    `Integra in y. Resta $${2 * b * c}x$.`,
    `In x la primitiva è $${b * c}x^2$.`,
    `Valuta tra 0 e ${a}. Risultato ${a * a * b * c}.`,
  ],
);
course = 3;
part = "I";
unit = "Insiemi e relazioni";
add(
  "Unione e intersezione",
  "|A\\cup B|=|A|+|B|-|A\\cap B|",
  "Gli elementi comuni sarebbero contati due volte.",
  "Per insiemi finiti separa A e B nelle parti esclusive e comuni. Il prodotto cartesiano contiene invece tutte le coppie ordinate.",
  "Non sommare due volte la parte comune.",
  (a, b, c) => [
    `A ha ${a + c} elementi, B ne ha ${b + c}. Ne condividono ${c}. Quanto vale la cardinalità dell’unione?`,
    a + b + c,
    `Sommando ottieni ${a + b + 2 * c}.`,
    `I ${c} comuni compaiono due volte.`,
    `Sottrai una copia. Rimangono ${a + b + c}.`,
  ],
);
add(
  "Funzioni totali e parziali",
  "|B^A|=|B|^{|A|}",
  "Per ciascun ingresso scegli una delle uscite possibili.",
  "Una funzione totale associa una sola immagine a ogni elemento del dominio. Per una parziale aggiungi tra le scelte il valore non definito. Iniettiva significa immagini distinte, suriettiva significa copertura del codominio.",
  "Due elementi possono avere la stessa immagine se non è richiesta iniettività.",
  (a, b, c, d, p) => {
    let m = (a % 5) + 1,
      n = (b % 6) + 1,
      h = p(2);
    return [
      `Quante funzioni ${h ? "parziali (incluse quelle totali)" : "totali"} esistono da ${m} elementi verso ${n}?`,
      (n + h) ** m,
      `Hai ${n + h} scelte per ingresso${h ? ", compresa la mancata definizione" : ""}.`,
      `Gli ingressi sono ${m} e le scelte indipendenti.`,
      `Eleva ${n + h} alla ${m} e ottieni ${(n + h) ** m}.`,
    ];
  },
);
add(
  "Equivalenze, partizioni e ordine",
  "x\\sim y\\iff x\\bmod m=y\\bmod m",
  "La relazione di equivalenza raggruppa elementi con una caratteristica comune.",
  "Riflessività, simmetria e transitività determinano una partizione in classi disgiunte. Un ordine parziale richiede invece riflessività, antisimmetria e transitività.",
  "Simmetria e antisimmetria sono proprietà diverse.",
  (a, b, c) => [
    `In {0,…,${a * b + c}} quanti elementi sono equivalenti a 0 modulo ${a}?`,
    b + Math.floor(c / a) + 1,
    "Cerca i multipli del modulo.",
    `Da 1 a ${a * b + c} ne trovi ${Math.floor((a * b + c) / a)}.`,
    "Includi anche lo zero.",
  ],
);
unit = "Numeri e strutture";
add(
  "Ricorsione e induzione",
  "\\sum_{i=1}^{n}i=n(n+1)/2",
  "Dimostra la prima tessera e mostra come ogni tessera fa cadere la seguente.",
  "Per induzione verifica P(0) e prova P(n) ⇒ P(n+1) per n arbitrario. Per la somma, aggiungi n+1 a n(n+1)/2 e raccogli (n+1).",
  "Verificare alcuni esempi non dimostra il passo generale.",
  (a, b) => [
    `S(0)=${b}, S(n+1)=S(n)+n+1. Calcola S(${a}).`,
    b + (a * (a + 1)) / 2,
    "Gli incrementi sono 1, 2, …, n.",
    `Somma gli incrementi con ${a}·${a + 1}/2 = ${(a * (a + 1)) / 2}.`,
    `Aggiungi il valore iniziale ${b}.`,
  ],
);
add(
  "Fattorizzazione e MCD",
  "\\gcd(a,b)=\\gcd(b,a\\bmod b)",
  "Se un numero divide entrambi, divide anche il resto.",
  "Ogni naturale maggiore di 1 si fattorizza univocamente a meno dell’ordine in primi. Nel MCD usa gli esponenti minimi, nel mcm quelli massimi. I razionali sono classi di coppie con denominatore non nullo.",
  "L’ultimo resto non nullo è il MCD.",
  (a, b, c) => {
    let x = a * c,
      y = b * c,
      r = [];
    while (y) {
      r.push(`${x} = ${Math.floor(x / y)} · ${y} + ${x % y}`);
      [x, y] = [y, x % y];
    }
    return [
      `Calcola MCD(${a * c}, ${b * c}).`,
      x,
      "Applica divisioni successive.",
      ...r,
      `Il divisore finale è ${x}.`,
    ];
  },
);
add(
  "Congruenze",
  "a\\equiv b\\pmod m\\iff m\\mid(a-b)",
  "Due numeri sono sulla stessa ora di un orologio con m posizioni.",
  "Sostituisci i fattori con i resti per ridurre i calcoli. Si può cancellare un fattore mantenendo lo stesso modulo se è coprimo con il modulo.",
  "Riporta il resto nell’intervallo da 0 a m−1.",
  (a, b, c) => [
    `Resto non negativo di ${b}·${c} − 1 modulo ${a}.`,
    (b * c - 1) % a,
    `Il prodotto meno uno dà ${b * c - 1}.`,
    `Quoziente intero ${Math.floor((b * c - 1) / a)}.`,
    `Sottrai il quoziente moltiplicato per ${a}.`,
  ],
);
add(
  "Cardinalità e Cantor",
  "|\\mathcal P(A)|=2^{|A|}",
  "Per costruire un sottoinsieme decidi per ogni elemento se includerlo.",
  "Cantor dimostra che nessuna funzione f da A nelle parti di A è suriettiva: D = {x ∈ A : x ∉ f(x)} non può essere alcuna immagine f(d), altrimenti d ∈ D equivale a d ∉ D. La diagonalizzazione spiega anche la non numerabilità dei reali.",
  "L’insieme vuoto è sempre un sottoinsieme.",
  (a) => [
    `Quanti sottoinsiemi propri ha un insieme di ${a} elementi?`,
    2 ** a - 1,
    `Fai ${a} scelte binarie.`,
    `Ottieni ${2 ** a} sottoinsiemi.`,
    "Escludi soltanto l’intero insieme.",
  ],
);
add(
  "Monoidi, gruppi, anelli e reticoli",
  "a\\in\\mathbb Z_n^*\\iff\\gcd(a,n)=1",
  "Un monoide ha associatività e neutro. In un gruppo ogni elemento ha anche un inverso.",
  "Un anello ha un gruppo abeliano additivo e un prodotto associativo distributivo. Un reticolo è un ordine con estremo superiore e inferiore per ogni coppia. In ℤ/nℤ Bézout caratterizza gli invertibili.",
  "Per l’inverso moltiplicativo cerca prodotto 1, non somma zero.",
  (a, b) => {
    let n = a * b + 1;
    return [
      `In ℤ/${n}ℤ trova l’inverso moltiplicativo di ${a} tra 0 e ${n - 1}.`,
      n - b,
      `Osserva ${a}·${b} = ${n} − 1.`,
      `Quindi ${a}·(−${b}) è congruo a 1.`,
      `Aggiungi ${n} a −${b} per trovare il rappresentante positivo.`,
    ];
  },
);

course = 4;
part = "I";
unit = "Fondamenti di C";
add(
  "Tipi, operatori e I/O",
  "a=(a/b)b+(a\\,\\%\\,b)",
  "Il preprocessore espande le direttive, il compilatore traduce il codice e il linker collega le funzioni. printf scrive, scanf legge negli indirizzi passati.",
  "Per interi la divisione tronca verso zero. Usa %d con int e passa &x a scanf. Controlla il numero di conversioni riuscite.",
  "Il cast dopo la divisione non recupera i decimali.",
  (a, b, c) => [
    `Che cosa stampa printf("%d", ${a * b + c} / ${a}); con operandi int?`,
    Math.floor((a * b + c) / a),
    "Gli operandi sono entrambi interi.",
    `Il resto è ${c % a}.`,
    `Sottrai il resto e dividi per ${a}.`,
  ],
);
add(
  "Condizioni e cicli",
  "\\#\\{i:0\\le i<n\\}=n",
  "Il for inizializza una volta, verifica la condizione prima del corpo ed esegue l’aggiornamento alla fine.",
  "if seleziona un ramo. switch prosegue nel caso successivo se manca break. while può saltare il corpo, do while lo esegue almeno una volta.",
  "Non includere n quando il confronto è stretto.",
  (a, b) => {
    let r = Math.floor(a / 2);
    return [
      `int s=${b}; for(int i=1;i<=${a};i++) if(i%2==0) s+=i; Quanto vale s?`,
      b + r * (r + 1),
      `Sono selezionati ${r} numeri pari.`,
      `La somma è 2·(1+…+${r}) = ${r * (r + 1)}.`,
      `Aggiungi il valore iniziale ${b}.`,
    ];
  },
);
add(
  "Array e matrici",
  "\\mathrm{offset}=iC+j",
  "Il primo elemento ha indice zero. Una matrice in C è un array di righe contigue.",
  "Per raggiungere la riga i salta i righe intere da C colonne e poi j elementi. L’offset in byte richiede il prodotto per sizeof del tipo.",
  "L’ultimo indice valido è la lunghezza meno uno.",
  (a, b, c) => [
    `In int m[${a + 1}][${b + c}] quanti int precedono m[${a}][${b}]?`,
    a * (b + c) + b,
    `Ogni riga ha ${b + c} elementi.`,
    `Le righe precedenti occupano ${a * (b + c)} posizioni.`,
    `Aggiungi ${b} posizioni della riga corrente.`,
  ],
);
add(
  "Funzioni e ricorsione",
  "f(n)=f(n-1)+k",
  "Ogni chiamata ha i propri parametri e variabili automatiche. Raggiunto il caso base, si torna indietro.",
  "C passa i parametri per valore. Per capire una ricorsione individua il caso base, una quantità che diminuisce e il contributo di ogni ritorno.",
  "Una variabile locale static conserva il valore tra chiamate.",
  (a, b, c) => [
    `int f(int n){return n ? ${b}+f(n-1) : ${c};} Calcola f(${a}).`,
    a * b + c,
    `A zero la funzione restituisce ${c}.`,
    `La discesa effettua ${a} decrementi.`,
    `Ogni ritorno aggiunge ${b}. Totale ${a * b + c}.`,
  ],
);
part = "II";
unit = "Dati e memoria";
add(
  "Stringhe e caratteri",
  "\\mathrm{sizeof}(\\text{stringa letterale})=L+1",
  "Una stringa C termina con un byte zero. strlen si ferma prima del terminatore.",
  "Per una stringa ASCII di L caratteri servono almeno L+1 byte. Usa fgets con la capacità effettiva del buffer e gestisci il possibile newline.",
  "sizeof di un puntatore non è la lunghezza della stringa.",
  (a, b) => [
    `Quanti byte minimi servono per concatenare stringhe ASCII di lunghezza ${a} e ${b}, terminatore incluso?`,
    a + b + 1,
    `I caratteri sono ${a + b}.`,
    "Il primo terminatore viene sovrascritto dalla seconda stringa.",
    "Riserva un solo byte finale in più.",
  ],
);
add(
  "Puntatori e allocazione",
  "p[i]=*(p+i)",
  "Il puntatore contiene un indirizzo. L’asterisco accede al valore memorizzato.",
  "malloc(n * sizeof *p) riserva spazio per n elementi. Verifica il risultato, inizializza prima di leggere e libera una sola volta con free.",
  "L’aritmetica di puntatori conta elementi, non byte.",
  (a, b) => [
    `Un int occupa 4 byte. Se p punta a un array di ${a + b} int, quanti byte separano p e p+${a}?`,
    4 * a,
    "Entrambi i puntatori appartengono allo stesso array.",
    `Avanzi di ${a} elementi.`,
    `Moltiplica per 4 byte per elemento. Ottieni ${4 * a}.`,
  ],
);
add(
  "Strutture e preprocessore",
  "p\\to x=(*p).x",
  "Una struct raggruppa campi diversi. Il preprocessore espande le macro prima della compilazione.",
  "Il punto accede a un campo di un oggetto, la freccia a quello dell’oggetto puntato. #include inserisce dichiarazioni, #define sostituisce token.",
  "Le macro possono valutare un argomento più volte. Evita effetti collaterali.",
  (a, b) => [
    `Con #define K ${a} e struct P{int x;}; struct P v={${b}}, *p=&v; p->x+=K; quanto vale v.x?`,
    a + b,
    `K si espande in ${a}.`,
    "p punta direttamente a v.",
    `Somma ${a} a ${b} nel campo x.`,
  ],
);
course = 5;
unit = "Statistica descrittiva";
add(
  "Media e frequenze",
  "\\bar x=\\frac{\\sum_i n_i x_i}{\\sum_i n_i}",
  "La media ripartisce il totale in parti uguali.",
  "Pesa ciascun valore per la sua frequenza assoluta e dividi per il numero di osservazioni. La mediana usa l’ordine ed è meno sensibile ai valori estremi.",
  "Non dividere per il numero di valori distinti.",
  (a, b, c) => [
    `Osservi ${a} per ${b} volte e ${a + 3 * c} per ${2 * b} volte. Calcola la media.`,
    a + 2 * c,
    `Numero di dati ${3 * b}.`,
    `La somma pesata è ${a * b} + ${(a + 3 * c) * 2 * b}.`,
    `Dividi per ${3 * b} e ottieni ${a + 2 * c}.`,
  ],
);
add(
  "Varianza e deviazione",
  "\\sigma^2=\\frac1N\\sum_i(x_i-\\mu)^2",
  "La varianza misura la dispersione elevando al quadrato le distanze dalla media.",
  "La deviazione standard è la radice della varianza e ha le unità dei dati. Lo stimatore campionario corretto divide per n−1.",
  "Distingui popolazione e campione.",
  (a, b) => [
    `Calcola la varianza della popolazione [${a - b}, ${a + b}].`,
    b * b,
    `Media ${a}.`,
    `Gli scarti sono −${b} e ${b}.`,
    `Media dei quadrati: ${b * b}.`,
  ],
);
unit = "Probabilità";
add(
  "Combinazioni",
  "\\binom n2=n(n-1)/2",
  "Se la coppia AB equivale a BA, hai contato due volte lo stesso gruppo.",
  "Per k scelte senza ripetizione e senza ordine dividi il numero di disposizioni per k fattoriale. Nei casi equiprobabili usa casi favorevoli su casi possibili.",
  "Con reinserimento cambia lo spazio campionario.",
  (a, b) => {
    let n = a + b;
    return [
      `Quante coppie diverse di studenti puoi formare da ${n} persone?`,
      (n * (n - 1)) / 2,
      `Per il primo posto hai ${n} scelte.`,
      `Per il secondo ${n - 1}.`,
      "Dividi il prodotto per 2 perché l’ordine non conta.",
    ];
  },
);
add(
  "Probabilità condizionata e Bayes",
  "P(A|B)=\\frac{P(B|A)P(A)}{P(B)}",
  "Una volta noto B, considera solo i casi in cui B è avvenuto.",
  "Se P(B)>0, dividi la probabilità dell’intersezione per P(B). Espandendo l’intersezione nell’altro ordine ottieni Bayes.",
  "Scambiare i due eventi cambia in genere la risposta.",
  (a, b, c) => [
    `Su ${a + b + c} messaggi, ${a} sono spam segnalati e ${b} sono regolari segnalati. Dato che è segnalato, probabilità di spam? Scrivi una frazione.`,
    `${a}/${a + b}`,
    `I segnalati sono ${a + b}.`,
    `Tra loro ${a} sono spam.`,
    `La frequenza condizionata è ${a}/${a + b}.`,
  ],
);
add(
  "Variabili aleatorie e binomiale",
  "E[X]=np,\\quad V[X]=np(1-p)",
  "Conta i successi in un numero fisso di prove indipendenti.",
  "Con probabilità p costante, ogni indicatore ha media p e varianza p(1−p). La somma delle medie dà np. L’indipendenza permette di sommare le varianze.",
  "Il valore atteso non è necessariamente il risultato più probabile.",
  (a, b) => [
    `Lanci ${a * b} volte un dado equo a ${a} facce. Numero atteso di volte che esce 1?`,
    b,
    `Probabilità di successo 1/${a}.`,
    `Numero di prove ${a * b}.`,
    `Moltiplica e ottieni ${b}.`,
  ],
);
course = 6;
part = "CLA";
unit = "Use of English";
function en(title, key, easy, theory, trap, items) {
  add(title, key, easy, theory, trap, (a, b, c, d, p) => {
    let [q, ans, why] = items[p(items.length)];
    return [q, ans, easy, why, `Risposta: ${ans}. ${trap}`];
  });
}
en(
  "Present perfect e durata",
  "\\text{have/has + past participle}",
  "Cerca il collegamento tra passato e presente.",
  "Usa since con un punto di partenza e for con una durata. Per un evento concluso in un tempo passato definito usa il past simple.",
  "Yesterday richiede normalmente il past simple.",
  [
    ["I have lived in Verona ___ 2021.", "since", "2021 è l’inizio."],
    ["They have known her ___ six years.", "for", "Six years è una durata."],
    [
      "She ___ already left. (have/has)",
      "has",
      "She è terza persona singolare.",
    ],
    ["They ___ the lab yesterday. (leave)", "left", "Il momento è concluso."],
  ],
);
en(
  "Conditionals e modali",
  "\\text{if + past, would + verb}",
  "Distingui una situazione immaginaria da una conseguenza concreta.",
  "Il secondo periodo ipotetico descrive un presente improbabile. Il terzo riguarda un passato alternativo e usa past perfect e would have con participio.",
  "Evita would nella normale subordinata con if.",
  [
    [
      "If I ___ you, I would revise. (be, forma formale)",
      "were",
      "Forma irreale formale.",
    ],
    [
      "If she had called, I ___ have answered. (would/will)",
      "would",
      "Il fatto riguarda il passato.",
    ],
    [
      "If it rains, we ___ stay home. (will/would)",
      "will",
      "Ipotesi reale futura.",
    ],
    [
      "You ___ wear a helmet. (must/might, obbligo)",
      "must",
      "Il verbo esprime obbligo.",
    ],
  ],
);
en(
  "Passivo e discorso indiretto",
  "\\text{be + past participle}",
  "Metti al centro ciò che subisce l’azione.",
  "Conserva il tempo verbale con be e usa il participio del verbo principale. Nel discorso riportato al passato può servire uno spostamento dei tempi.",
  "Il participio dei verbi irregolari può differire dal simple past.",
  [
    [
      "The code was ___ yesterday. (write)",
      "written",
      "Il passivo richiede il participio.",
    ],
    ["The results were ___ online. (publish)", "published", "Verbo regolare."],
    [
      "She said she ___ tired the day before. (had been/is)",
      "had been",
      "La stanchezza è anteriore.",
    ],
  ],
);
en(
  "Reading, lessico e connettivi",
  "\\text{although + clause}",
  "Individua la relazione tra le idee.",
  "Although introduce una proposizione, despite un nome o gerundio. Controlla il senso rileggendo l’intero periodo. In writing dichiara una tesi e difendila con un esempio. In speaking anticipa una possibile obiezione.",
  "Non tradurre i verbi frasali parola per parola.",
  [
    [
      "___ being tired, she finished. (Despite/Although)",
      "despite",
      "Being è un gerundio.",
    ],
    [
      "The lab was closed due to flooding. Why was it closed? One word.",
      "flooding",
      "Due to esprime la causa.",
    ],
    [
      "They put off the exam until May. Does put off mean cancel or postpone?",
      "postpone",
      "La nuova data indica un rinvio.",
    ],
    [
      "She looks ___ to joining the team. (forward/after)",
      "forward",
      "Look forward to è seguito da -ing.",
    ],
  ],
);
export function correct(raw, ans) {
  const norm = (x) =>
    String(x)
      .trim()
      .toLowerCase()
      .replaceAll("ì", "i")
      .replaceAll("−", "-")
      .replace(/\s+/g, " ");
  const a = norm(raw),
    b = norm(ans);
  if (!a) return false;
  if (a === b) return true;
  if (!/^-?\d+(\/\d+)?$/.test(b)) return a.replace(/[,;]\s*/g, " ") === b;
  const num = (x) => {
    if (!/^[+-]?\d+([.,]\d+)?(\/[+-]?\d+)?$/.test(x)) return NaN;
    let [n, d = 1] = x.replace(",", ".").split("/");
    return Number(n) / Number(d);
  };
  return Math.abs(num(a) - num(b)) < 1e-7;
}

course = 0;
part = "I";
unit = "Prove guidate · modello 29 febbraio 2024";
add(
  "Spettro di una matrice 3×3",
  "\\dim E_\\lambda=3-\\operatorname{rk}(A-\\lambda I)",
  "Per ogni radice devi stabilire quanti autovettori indipendenti puoi trovare. Riduci la matrice dopo aver sottratto l’autovalore alla diagonale.",
  "Qui A è la somma di un multiplo dell’identità e di una matrice di rango uno uvᵀ. I vettori ortogonali a v stanno nel nucleo di uvᵀ e u è un autovettore con autovalore vᵀu.",
  "Controlla la dimensione degli autospazi con il rango e non solo con le ripetizioni delle radici.",
  (a, b, c, d, p) => {
    let u = 1 + p(4),
      v = 1 + p(5),
      w = 1 + p(4),
      h = u + v * w + 1;
    return [
      `Per A = ${mat([a + u, w, 1], [v * u, a + v * w, v], [u, w, a + 1])} trova, nell’ordine, i due autovalori crescenti, le rispettive dimensioni degli autospazi e il numero massimo di autovettori indipendenti. Scrivi cinque interi.`,
      `${a} ${a + h} 2 1 3`,
      `Sottraendo ${a}I rimangono tre righe proporzionali a $(${u},${w},1)$. Il rango è uno, quindi il nucleo ha dimensione due.`,
      `Il sistema è $${u}x+${w}y+z=0$. Scegli (x,y) uguale a (1,0) e (0,1). Una base è $(1,0,-${u}),(0,1,-${w})$.`,
      `Scrivi $A=${a}I+uv^T$, con $u=(1,${v},1)^T$, $v=(${u},${w},1)^T$. Il prodotto $v^Tu=${h}$. Quindi $Au=${a + h}u$.`,
      `Il terzo vettore non è nel primo autospazio. Ottieni una base, dunque A è diagonalizzabile. Le molteplicità algebriche sono 2 e 1. Verifica la traccia: ${3 * a + h}.`,
    ];
  },
);
add(
  "Sistema parametrico 3×3",
  "\\det B(t)=0\\Rightarrow \\operatorname{rk}B(t)<3",
  "Prima di dividere per una quantità con t, studia separatamente i valori per cui si annulla.",
  "Una riga proporzionale ad un’altra non aggiunge informazioni. Dividi lo studio in intervalli o casi eccezionali, quindi determina il rango e la dimensione del nucleo per ciascuno.",
  "Un autovalore o fattore ripetuto nel determinante non stabilisce da solo la nullità.",
  (a, b, c) => {
    if (b === a * c) b++;
    return [
      `Sia B = ${mat(["-t", "-t", a + "+t"], ["-t", a, b + "+" + c + "t"], ["t", "t", 0])}. Scrivi i due valori singolari di t in ordine crescente, seguiti dai rispettivi ranghi.`,
      `-${a} 0 2 2`,
      "Somma l’ultima riga alla prima. Si annullano i primi due elementi della prima riga. Questa operazione preserva il determinante.",
      `Espandi lungo la prima riga e ottieni $(${a}+t)(-t^2-${a}t)=-t(t+${a})^2$.`,
      `Per t = −${a} la prima riga trasformata è nulla. La seconda ha ultima componente ${b - a * c} e la terza ha ultima componente nulla.${b === a * c ? " Attenzione: in questo caso sarebbero proporzionali." : ""}`,
      `A t = 0 la terza riga è nulla e le prime due sono indipendenti per le colonne 2 e 3. Fuori dalle radici il rango è 3.`,
    ];
  },
);
course = 1;
unit = "Prove guidate · modello 23 giugno 2025";
add(
  "Traccia completa di Mealy",
  "S_0\\xrightarrow{1/0}S_1\\xrightarrow{0/0}S_2\\xrightarrow{1/1}S_1",
  "Segna una cifra di uscita per ogni cifra letta, inclusi gli zeri iniziali.",
  "Gli stati rappresentano i prefissi vuoto, 1, 10. Gli stati 2 e 1 si distinguono con l’ingresso 1. Gli stati 0 e 1 si distinguono proseguendo con 01. Occorrono tutti e tre.",
  "La transizione che riconosce 101 conserva l’ultimo 1.",
  (a, b, c, d, p) => {
    let x =
        Array.from({ length: 5 }, () => p(2)).join("") +
        "10101" +
        Array.from({ length: 4 }, () => p(2)).join(""),
      z = "",
      s = 0,
      st = "0";
    for (let i of x) {
      z += s === 2 && i === "1" ? "1" : "0";
      s = i === "1" ? 1 : s === 1 ? 2 : 0;
      st += s;
    }
    return [
      `Ingresso ${x}. Riconosci 101 con sovrapposizioni, partendo senza memoria. Scrivi l’intera parola di uscita di ${x.length} bit.`,
      z,
      "Indica con 0 nessun prefisso, con 1 il prefisso 1, con 2 il prefisso 10. Con ingresso 0 vai da 1 a 2 e da ogni altro stato a 0.",
      "Con ingresso 1 vai sempre a 1. Emetti 1 solo quando lo stato precedente è 2 e l’ingresso è 1.",
      `Traccia degli stati, incluso lo stato iniziale: ${st}.`,
      `Allinea le uscite ai simboli letti: ${z}.`,
    ];
  },
);
part = "II";
unit = "Prove guidate · modello 30 giugno 2025";
add(
  "LC-3, immediati e flag NZP",
  "-16\\le\\mathrm{imm5}\\le15",
  "Il campo immediato di ADD ha solo cinque bit con segno. Prima di simulare controlla che il valore sia ammesso.",
  "BRn controlla il flag negativo prodotto dall’ultima istruzione che aggiorna i condition code. In questo ciclo è l’incremento di R2 a governare il salto.",
  "Un immediato fuori intervallo rende impossibile assemblare la singola istruzione.",
  (a, b, c, d, p) => {
    let h = p(23) + 1,
      z = (h * (h + 1)) / 2;
    return [
      `R0 parte da 0. ADD R2,R0,#-${h}. Poi ripeti ADD R0,R0,R2 e ADD R2,R2,#1 con BRn al primo ADD del ciclo. Scrivi R0 finale in decimale oppure errore.`,
      h > 16 ? "errore" : -z,
      `Il valore −${h} ${h > 16 ? "è fuori" : "rientra nel"} campo signed a 5 bit [−16,15].`,
      ...(h > 16
        ? [
            "L’assemblatore non può codificare ADD. Non simulare il ciclo.",
            "Per caricare quella costante occorrerebbe, per esempio, LD da una cella .FILL.",
          ]
        : [
            `R2 varia da −${h} a −1 al momento di ciascuna somma. Il salto cessa quando l’incremento porta R2 a zero.`,
            `Somma i termini negativi: −${h}·${h + 1}/2 = −${z}. Su 16 bit ottieni x${(65536 - z).toString(16).toUpperCase()}.`,
          ]),
    ];
  },
);

// New IDs are appended to preserve saved lessons, exam seeds and bookmarks.
course = 0;
part = "I";
unit = "Operazioni e geometria";
add(
  "Prodotto di matrici",
  "(AB)_{ij}=\\sum_{k=1}^n a_{ik}b_{kj}",
  "Per la casella in posizione (i,j) prendi la riga i del primo fattore e la colonna j del secondo. Moltiplica a coppie e somma.",
  "Il prodotto di una matrice m×n per una n×p ha m righe e p colonne. La colonna j del risultato è l’immagine tramite A della colonna j di B.",
  "Controlla le dimensioni interne e l’ordine dei fattori. In generale AB e BA sono diversi.",
  (a, b, c, d) => [
    `Calcola ${mat([a, b], [1, c])} $\\cdot$ ${mat([d, 1], [2, 0])}. Scrivi le quattro entrate per righe.`,
    `${a * d + 2 * b} ${a} ${d + 2 * c} 1`,
    `Le due dimensioni interne valgono 2. Ogni casella è la somma di due prodotti.`,
    `Prima riga. Con la prima colonna ottieni $${a}\\cdot ${d}+${b}\\cdot 2=${a * d + 2 * b}$, con la seconda $${a}\\cdot1+${b}\\cdot0=${a}$.`,
    `Seconda riga. Calcola $1\\cdot ${d}+2\\cdot ${c}=${d + 2 * c}$ e $1\\cdot1+${c}\\cdot0=1$.`,
  ],
);
add(
  "Distanza tra due punti",
  "d(P,Q)=\\sqrt{\\sum_i(q_i-p_i)^2}",
  "Il segmento che congiunge i punti è l’ipotenusa del triangolo costruito con le differenze delle coordinate.",
  "La distanza euclidea è la norma del vettore differenza. È simmetrica perché cambiando l’ordine si invertono i segni prima del quadrato.",
  "Non sommare direttamente gli spostamenti con segno.",
  (a, b, c) => [
    `Quanto distano P = (${a}, ${b + 4 * c}) e Q = (${a + 3 * c}, ${b})?`,
    5 * c,
    `Sottrai P da Q. Le componenti sono ${3 * c} e −${4 * c}.`,
    `Somma i quadrati. $${(3 * c) ** 2}+${(4 * c) ** 2}=${25 * c * c}$.`,
    `Prendi la radice non negativa. $\\sqrt{${25 * c * c}}=${5 * c}$.`,
  ],
);
course = 1;
part = "II";
unit = "Prestazioni e memoria";
add(
  "Tempo CPU e CPI medio",
  "T=\\frac{\\sum_i N_i\\,CPI_i}{f}",
  "Ogni gruppo di istruzioni consuma un certo numero di cicli. Sommali e dividili per la frequenza del processore.",
  "Il CPI medio è la media dei cicli per istruzione pesata sulla frequenza di ciascuna classe. Usando milioni di istruzioni e MHz il quoziente è in secondi.",
  "La media aritmetica dei CPI è corretta solo per gruppi di uguale peso o casi coincidenti.",
  (a, b, c, d) => [
    `La CPU lavora a ${d * 100} MHz. Esegue ${a} milioni di istruzioni da 1 ciclo e ${b} milioni da ${c + 1} cicli. Quanti secondi servono? Puoi dare una frazione.`,
    `${a + b * (c + 1)}/${100 * d}`,
    `Il primo gruppo richiede ${a} milioni di cicli. Il secondo ${b} × ${c + 1} = ${b * (c + 1)} milioni.`,
    `Il totale è ${a + b * (c + 1)} milioni di cicli per ${a + b} milioni di istruzioni.`,
    `Un MHz equivale a un milione di cicli al secondo. Dividi ${a + b * (c + 1)} per ${100 * d}.`,
  ],
);
add(
  "Pagine virtuali e offset",
  "A=p\\,B+d,\\quad 0\\le d<B",
  "Dividi l’indirizzo per i byte in una pagina. Il quoziente intero dà la pagina e il resto la posizione al suo interno.",
  "Nella traduzione da indirizzi virtuali a fisici cambia il numero di pagina. I bit meno significativi rimangono identici per pagine allineate di uguali dimensioni.",
  "Gli indirizzi iniziano da zero. Una pagina di B byte termina all’offset B−1.",
  (a, b, c, d, p) => {
    const size = 2 ** (8 + p(6)),
      off = c * 5 + d,
      address = a * size + off;
    return [
      `Con pagine da ${size} byte, l’indirizzo virtuale ${address} viene mappato nel frame ${b}. Indica pagina virtuale, offset e indirizzo fisico in decimale.`,
      `${a} ${off} ${b * size + off}`,
      `Dividi ${address} per ${size}. La parte intera è ${a}.`,
      `Il resto vale ${address} − ${a * size} = ${off}. È inferiore alla dimensione della pagina.`,
      `La base del frame è ${b} × ${size} = ${b * size}. Riaggiungi ${off} e ottieni ${b * size + off}.`,
    ];
  },
);
course = 2;
part = "I";
unit = "Calcolo differenziale";
add(
  "Limiti di potenze e forma 1 elevato a infinito",
  "\\lim_{x\\to0}(1+ax)^{b/x}=e^{ab}",
  "Una base vicinissima a uno viene moltiplicata per sé un numero crescente di volte. Il logaritmo permette di leggere la competizione tra i due effetti.",
  "Per una base positiva riscrivi la potenza come esponenziale del prodotto tra esponente e logaritmo della base. Usa il limite di ln(1+t)/t per t che tende a zero e la continuità dell’esponenziale.",
  "La sola base che tende a uno non determina il limite della potenza.",
  (a, b, c) => [
    `Calcola $\\lim_{x\\to0}(1+${a}x)^{${b}/(${c}x)}=e^L$. Indica solo L.`,
    `${a * b}/${c}`,
    `La base è positiva per x abbastanza vicino a zero. Il logaritmo della potenza è $\\frac{${b}}{${c}x}\\ln(1+${a}x)$.`,
    `Moltiplica e dividi per ${a}. Ottieni $\\frac{${a * b}}{${c}}\\frac{\\ln(1+${a}x)}{${a}x}$.`,
    `Il secondo fattore tende a 1. L’esponente cercato è $${a * b}/${c}$ e il limite è $e^{${a * b}/${c}}$.`,
  ],
);
add(
  "Derivazione logaritmica",
  "(u^v)'=u^v\\left(v'\\ln u+v\\frac{u'}u\\right)",
  "Quando sia la base sia l’esponente dipendono da x, il logaritmo trasforma la potenza in un prodotto.",
  "Con u positiva e u,v derivabili, poniamo y=u elevata a v. La derivata di ln y è y′/y. Deriviamo v ln u con la regola del prodotto e moltiplichiamo per y.",
  "La regola della potenza con esponente costante perde il termine che contiene la derivata dell’esponente.",
  (a, b) => [
    `Se $f(x)=x^{${a}x+${b}}$ per x positivo, quanto vale $f'(1)$?`,
    a + b,
    `Prendi il logaritmo. $\\ln f=(${a}x+${b})\\ln x$.`,
    `La regola del prodotto dà $f'/f=${a}\\ln x+(${a}x+${b})/x$.`,
    `Poiché $\\ln 1=0$ e $f(1)=1$, ottieni $f'(1)=${a}+${b}=${a + b}$.`,
  ],
);
part = "II";
unit = "Integrali, serie e più variabili";
add(
  "Integrazione per parti",
  "\\int u\\,dv=uv-\\int v\\,du",
  "Scegli un fattore che si semplifica derivandolo e un altro che sai integrare.",
  "La regola deriva dall’integrazione della derivata di un prodotto. Per funzioni di classe C¹ su un intervallo chiuso valuta il termine uv ai due estremi.",
  "Il segno del secondo integrale è negativo. Per un integrale definito conserva gli estremi.",
  (a, b) => [
    `Per $I=\\int_0^1 (${a}x+${b})e^x\\,dx=Ae+B$, scrivi A e B separati da uno spazio.`,
    `${b} ${a - b}`,
    `Scegli $u=${a}x+${b}$, quindi $du=${a}\\,dx$. Una primitiva di $e^x$ è $e^x$.`,
    `Il termine di bordo vale $(${a + b})e-${b}$. Devi sottrarre $${a}(e-1)$.`,
    `Raccogli i coefficienti di e e i termini costanti. Hai $A=${a + b}-${a}=${b}$ e $B=${a}-${b}=${a - b}$.`,
  ],
);
course = 3;
part = "I";
unit = "Insiemi e relazioni";
add(
  "Prodotto cartesiano e relazioni",
  "|\\mathcal P(A\\times B)|=2^{|A|\\,|B|}",
  "Una relazione da A a B è una scelta di caselle in una tabella con una riga per elemento di A e una colonna per elemento di B.",
  "Una relazione binaria è un sottoinsieme del prodotto cartesiano. Per ogni coppia scegli in modo indipendente se includerla.",
  "Una relazione qualunque può contenere molte coppie con la stessa prima componente.",
  (a, b, c, d, p) => {
    const m = 2 + p(4),
      n = 1 + p(4);
    return [
      `Se A ha ${m} elementi e B ne ha ${n}, quante relazioni diverse da A a B puoi costruire?`,
      2 ** (m * n),
      `Il prodotto cartesiano ha ${m} × ${n} = ${m * n} coppie.`,
      "Ogni coppia ha due possibilità, presente o assente. Le scelte sono indipendenti.",
      `Moltiplica due per sé ${m * n} volte. Ottieni $2^{${m * n}}=${2 ** (m * n)}$ relazioni, inclusa quella vuota.`,
    ];
  },
);
unit = "Numeri e strutture";
add(
  "Somma dei quadrati per induzione",
  "\\sum_{k=1}^n k^2=\\frac{n(n+1)(2n+1)}6",
  "La formula elimina la necessità di sommare ogni quadrato. Controllala sul primo numero e verifica come cambia aggiungendo un termine.",
  "Nel passo induttivo aggiungi (n+1)² alla formula per n. Raccogli (n+1)/6 e fattorizza 2n²+7n+6 in (n+2)(2n+3). Ottieni esattamente la formula per n+1.",
  "Verificare alcuni numeri non dimostra l’identità per ogni naturale.",
  (a, b) => {
    let n = a + b;
    return [
      `Calcola $1^2+2^2+\\cdots+${n}^2$.`,
      (n * (n + 1) * (2 * n + 1)) / 6,
      "Per n=1 il membro destro dà 1 e coincide con la somma.",
      "Per passare da n a n+1 aggiungi (n+1)². Dopo aver raccolto (n+1)/6 resta (n+2)(2n+3).",
      `Sostituisci n = ${n}. Ottieni ${n} × ${n + 1} × ${2 * n + 1} / 6 = ${(n * (n + 1) * (2 * n + 1)) / 6}.`,
    ];
  },
);
course = 4;
part = "I";
unit = "Simulazione di codice C";
add(
  "Cicli annidati triangolari",
  "\\sum_{i=0}^{n-1}(i+1)=\\frac{n(n+1)}2",
  "Conta le esecuzioni del ciclo interno per ciascun valore dell’indice esterno. Le righe crescono di un elemento per volta.",
  "Il limite incluso j ≤ i permette i+1 passaggi partendo da zero. La somma totale è un numero triangolare. Il costo cresce quadraticamente in n.",
  "Controlla se l’estremo superiore è incluso prima di contare.",
  (a, b) => [
    `In C, int s=0; for(int i=0;i<${a};i++) for(int j=0;j<=i;j++) s+=${b}; Quanto vale s alla fine?`,
    (a * (a + 1) * b) / 2,
    `Per i = 0 esegui il corpo una volta. Per i = 1 lo esegui due volte. L’ultimo i è ${a - 1}.`,
    `Il corpo viene eseguito da 1 a ${a} volte per riga. In totale ${a} × ${a + 1} / 2 = ${(a * (a + 1)) / 2} volte.`,
    `A ogni passaggio aggiungi ${b}. Il valore finale è ${(a * (a + 1) * b) / 2}.`,
  ],
);
part = "II";
unit = "Dati e memoria";
add(
  "Puntatori e modifica di un array",
  "*(p+k)=p[k]",
  "Immagina il puntatore come un segnalibro. L’indice zero indica l’elemento su cui è appoggiato.",
  "La somma di un intero a un puntatore avanza di un numero di elementi del tipo puntato. La scrittura attraverso il puntatore modifica l’oggetto originale.",
  "Puoi formare un puntatore appena oltre la fine dell’array, ma non puoi dereferenziarlo.",
  (a, b, c, d) => [
    `Dato il codice C int v[]={${a},${b},${c},${d}}; int *p=v+1; p[1]+=*p; *(p+2)=p[1]-v[0]; scrivi i quattro valori finali di v.`,
    `${a} ${b} ${c + b} ${c + b - a}`,
    `p punta a v[1], quindi *p vale ${b}.`,
    `p[1] identifica v[2]. L’assegnamento composto somma ${b} a ${c}, ottenendo ${b + c}.`,
    `p+2 punta a v[3]. Usa il valore già aggiornato di v[2] e sottrai ${a}. Rimane ${b + c - a}.`,
  ],
);
course = 5;
part = "II";
unit = "Statistica descrittiva";
add(
  "Mediana di un campione pari",
  "m=\\frac{x_{(n/2)}+x_{(n/2+1)}}2",
  "Metti le osservazioni in ordine e fai la media dei due valori centrali.",
  "Le parentesi nell’indice indicano la posizione dopo l’ordinamento, numerata da 1. La mediana riduce l’effetto dei valori estremi sulla misura del centro.",
  "La mediana si calcola anche con dati ripetuti. Mantieni tutte le occorrenze.",
  (a, b, c, d) => {
    let v = [a, b, c, d, a + c, b + d].sort((x, y) => x - y);
    return [
      `Calcola la mediana dei dati ${[a, b, c, d, a + c, b + d].join(", ")}.`,
      `${v[2] + v[3]}/2`,
      `Ordina i valori. Ottieni ${v.join(", ")}.`,
      `Le posizioni centrali sono la terza e la quarta. Leggi ${v[2]} e ${v[3]}.`,
      `Fai la media. (${v[2]} + ${v[3]}) / 2 = ${(v[2] + v[3]) / 2}.`,
    ];
  },
);
unit = "Probabilità";
add(
  "Estrazioni senza reinserimento",
  "P(R_1\\cap R_2)=\\frac rN\\cdot\\frac{r-1}{N-1}",
  "Dopo una prima estrazione rossa la seconda scelta avviene tra una pallina rossa in meno e una pallina totale in meno.",
  "Usa la regola del prodotto con la probabilità del secondo evento condizionata al primo. L’assenza di reinserimento crea dipendenza.",
  "Non moltiplicare due volte la probabilità iniziale.",
  (a, b) => [
    `Un’urna contiene ${a} rosse e ${b} blu. Peschi due palline senza reinserimento. Qual è la probabilità di due rosse?`,
    `${a * (a - 1)}/${(a + b) * (a + b - 1)}`,
    `All’inizio hai ${a} successi su ${a + b}.`,
    `Dopo una rossa restano ${a - 1} rosse su ${a + b - 1} palline.`,
    `Moltiplica le due probabilità. Ottieni $\\frac{${a * (a - 1)}}{${(a + b) * (a + b - 1)}}$.`,
  ],
);
course = 6;
part = "CLA";
unit = "Use of English";
add(
  "Gerundio o infinito",
  "\\text{avoid doing}\\quad / \\quad\\text{decide to do}",
  "In inglese la forma del secondo verbo dipende da quello che lo precede.",
  "Verbi come avoid, suggest ed enjoy richiedono la forma in -ing. Decide, agree e manage reggono normalmente un infinito con to.",
  "Impara le coppie con un esempio completo e controlla se il verbo regge una preposizione.",
  (a, b, c, d, p) => {
    const [lead, verb, tail, answer, rule] = [
      ["He avoided", "open", "the unknown attachment", "opening", "avoid"],
      ["They decided", "test", "the software again", "to test", "decide"],
      ["I enjoy", "read", "scientific papers", "reading", "enjoy"],
      ["We agreed", "share", "the notes", "to share", "agree"],
      ["She suggested", "meet", "in the library", "meeting", "suggest"],
      ["I managed", "fix", "the bug", "to fix", "manage"],
    ][p(6)];
    return [
      `Completa con la forma corretta di “${verb}”. ${lead} ___ ${tail}.`,
      answer,
      `Il verbo che determina la costruzione è “${rule}”.`,
      `Dopo “${rule}” scegli ${answer.startsWith("to ") ? "to seguito dall’infinito" : "il gerundio in -ing"}.`,
      `Rileggi la frase. ${lead} ${answer} ${tail}.`,
    ];
  },
);
unit = "Writing e lessico";
add(
  "Connettivi di contrasto",
  "\\text{despite + noun}\\quad / \\quad\\text{although + clause}",
  "Entrambe le forme introducono un contrasto. Guarda cosa viene subito dopo lo spazio.",
  "Although introduce una subordinata con soggetto e verbo. Despite può reggere un sintagma nominale o una forma in -ing.",
  "Evita despite of. L’espressione alternativa è in spite of.",
  (a, b, c, d, p) => {
    const [phrase, rest, clause] = [
      ["it was late", "we finished the test", true],
      ["the delay", "the class started on time", false],
      ["the heavy traffic", "they arrived early", false],
      ["she was tired", "she completed the report", true],
      ["having little time", "I reviewed the notes", false],
      ["the code compiled", "the test failed", true],
    ][p(6)];
    const answer = clause ? "Although" : "Despite";
    return [
      `Scegli “although” o “despite”. ___ ${phrase}, ${rest}.`,
      answer,
      `Isola il primo gruppo di parole, “${phrase}”.`,
      clause
        ? "Trovi un soggetto e un verbo di modo finito. Devi introdurre una frase."
        : "Il gruppo è nominale o in -ing. Scegli la preposizione.",
      `${answer} ${phrase}, ${rest}.`,
    ];
  },
);
