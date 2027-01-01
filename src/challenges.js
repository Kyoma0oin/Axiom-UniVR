// Parameterised case studies. Each checkpoint has its own verifiable result
// and explains the calculation using the values in this instance.
const frac = (a, b) => {
  let x = Math.abs(a),
    y = b;
  while (y) [x, y] = [y, x % y];
  return b === x ? String(a / x) : a / x + "/" + b / x;
};
const bits = (a, n) => a.toString(2).padStart(n, "0");
const matrix = (rows) =>
  "$\\begin{pmatrix}" +
  rows.map((r) => r.join("&")).join("\\\\") +
  "\\end{pmatrix}$";
export function challenge(id, seed, level) {
  let n = (seed ^ Math.imul(id + 17, 828537) ^ Math.imul(level, 115019)) >>> 0;
  const r = (size, start = 1) => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return start + Math.floor((n / 4294967296) * size);
  };
  const k = level + 3,
    a = r(k, 2),
    b = r(k),
    c = r(k),
    d = r(k),
    e = r(5, 2);
  const row = (label, v, why, type = "number") => ({
    label,
    value: String(v),
    why,
    type,
  });
  let extra = [];
  const make = (q, guide, ...parts) => ({
    id,
    seed,
    level,
    kind: "case",
    figures: [{ id, advanced: true, values: [a, b, c, d, e, ...extra] }],
    q,
    parts,
    ans: parts.map((x) => x.value).join(" ; "),
    steps: [guide, ...parts.map((x) => x.why)],
  });
  switch (id) {
    case 0: {
      let x = r(13, -6),
        y = r(13, -6),
        z = r(11, -5),
        u = x + a * y + b * z,
        v = y + c * z;
      const h = r(4),
        j = r(3);
      const m = matrix([
        [1, a, b, u],
        [h, h * a + 1, h * b + c, h * u + v],
        [0, j, j * c + e, j * v + e * z],
      ]);
      extra = [h, j, u, v, j * v + e * z];
      const built = make(
        `L’ultima colonna di ${m} contiene i termini noti. Riduci il sistema in x, y, z e risali dalla terza riga.`,
        `Sottrai ${h} volte la prima riga dalla seconda, termini noti inclusi. Resta y + ${c}z = ${v}.`,
        row(
          "Ultimo pivot",
          e,
          `Sottrai ${j} volte la seconda riga ridotta dalla terza. Il coefficiente di z è ${j * c + e} − ${j}×${c} = ${e}.`,
        ),
        row(
          "z",
          z,
          `L’ultimo termine noto diventa ${j * v + e * z} − ${j}×(${v}) = ${e * z}. Dividi per ${e} e ottieni z = ${z}.`,
        ),
        row("y", y, `Dalla seconda riga ricavi y = ${v} − ${c}×(${z}) = ${y}.`),
        row(
          "x",
          x,
          `Sostituisci nella prima riga. x = ${u} − ${a}×(${y}) − ${b}×(${z}) = ${x}.`,
        ),
      );
      built.reducedRhs = e * z;
      return built;
    }
    case 1:
    case 2:
    case 5:
    case 62: {
      const u = r(3, 0) ? 1 : 0,
        v = r(3, 0) ? 0 : 1,
        w = r(3, 0) ? 0 : r(k);
      extra = [u, v, w];
      return make(
        `Considera la matrice aumentata ${matrix([
          [1, b, c, d],
          [0, "t-" + a, u, e],
          [0, 0, v ? "1" : "t-" + a, v ? 0 : w],
        ])}. Studia il sistema per t = ${a}. Classificalo come unico, infinito o impossibile.`,
        `Sostituisci il parametro. Le ultime due righe dei coefficienti diventano (0,0,${u}) e (0,0,${v ? 1 : 0}). Ignora per ora l’ultima colonna.`,
        row(
          "Rango di A",
          1 + Math.max(u, v),
          `La prima riga ha un pivot proprio. Le altre due ${u || v ? "danno insieme un solo pivot nella terza colonna" : "sono nulle"}. Il rango è ${1 + Math.max(u, v)}.`,
        ),
        row(
          "Dimensione del nucleo",
          2 - Math.max(u, v),
          `Per il sistema omogeneo sottrai il rango alle 3 incognite. Ottieni ${2 - Math.max(u, v)} direzioni libere.`,
        ),
        row(
          "Rango aumentato",
          2 + Number(Boolean(v || u * w)),
          `Con i termini noti la seconda riga è sempre non nulla, perché il suo ultimo termine vale ${e}. La terza ${v || u * w ? "è indipendente dalla seconda" : "è nulla o proporzionale alla seconda"}. Quindi il rango aumentato vale ${2 + Number(Boolean(v || u * w))}.`,
        ),
        row(
          "Tipo di sistema",
          u && !v && !w ? "infinito" : "impossibile",
          u && !v && !w
            ? "I ranghi coincidono e c’è un parametro libero. Il sistema ha infinite soluzioni."
            : "Il rango aumenta aggiungendo i termini noti. Per Rouché–Capelli il sistema è impossibile.",
          "text",
        ),
      );
    }
    case 3:
    case 4:
    case 65: {
      const t = a * b - e;
      const m = matrix([
          [a, 1],
          [t, b],
        ]),
        x = r(k, -3),
        y = r(k, -3),
        u = a * x + y,
        v = t * x + b * y;
      extra = [u, v];
      return make(
        `Data A = ${m}, risolvi $A(x,y)^T=(${u},${v})^T$ usando l’inversa. Calcola anche l’elemento in alto a destra dell’inversa.`,
        "Per una matrice 2×2 il determinante è il prodotto della diagonale principale meno quello dell’altra diagonale.",
        row(
          "Determinante",
          e,
          `Calcola ${a}×${b} − (${t}) = ${e}. Il determinante non nullo garantisce l’invertibilità.`,
        ),
        row(
          "Inversa · riga 1, colonna 2",
          frac(-1, e),
          `Nell’aggiunta l’elemento in alto a destra cambia segno. Dividilo per il determinante e trovi −1/${e}.`,
        ),
        row(
          "x",
          x,
          `Moltiplica la prima riga dell’inversa per il termine noto. (${b}×${u} − (${v}))/${e} = ${x}.`,
        ),
        row(
          "y",
          y,
          `La seconda riga dà (−(${t})×${u} + ${a}×${v})/${e} = ${y}.`,
        ),
      );
    }
    case 6:
    case 7:
    case 8:
    case 66: {
      let x = r(11, -5),
        y = r(11, -5),
        p = a * x - b * y,
        q = b * x + a * y,
        t = a * a + b * b;
      extra = [p, q];
      return make(
        `Considera la base ortogonale $u=(${a},${b}),\\ v=(-${b},${a})$ e il punto $P=(${p},${q})$. Trova le coordinate di P nella base e il quadrato della distanza dall’origine.`,
        `I due vettori sono ortogonali perché ${a}×(−${b}) + ${b}×${a} = 0. La loro norma al quadrato è ${t}.`,
        row(
          "Prodotto P · u",
          t * x,
          `Moltiplica componente per componente e somma. (${p})×${a} + (${q})×${b} = ${t * x}.`,
        ),
        row(
          "Coordinata su u",
          x,
          `Dividi il prodotto P · u per ${t}, la norma al quadrato di u. Il risultato è ${x}.`,
        ),
        row(
          "Coordinata su v",
          y,
          `Usa la stessa formula con v. Il prodotto P · v vale ${t * y}, quindi la seconda coordinata è ${y}.`,
        ),
        row(
          "Distanza al quadrato",
          p * p + q * q,
          `In coordinate canoniche somma (${p})² + (${q})² = ${p * p + q * q}. In questa base ottieni lo stesso valore moltiplicando ${x * x + y * y} per ${t}.`,
        ),
      );
    }
    case 9:
    case 10:
    case 61: {
      const link = r(2, 0) ? b : 0,
        dim = link ? 1 : 2;
      extra = [link];
      return make(
        `Studia la diagonalizzabilità su ℝ di A = ${matrix([
          [a, link, c],
          [0, a, d],
          [0, 0, a + e],
        ])}. Indica anche la dimensione dell’autospazio per l’autovalore minore.`,
        "Per una matrice triangolare leggi gli autovalori sulla diagonale, con le loro molteplicità algebriche.",
        row(
          "Autovalore ripetuto",
          a,
          `Il valore ${a} compare due volte. L’altro autovalore è ${a + e}.`,
        ),
        row(
          "Rango di A − λI per λ minore",
          3 - dim,
          `Sottrai ${a} dalla diagonale. La terza colonna dà un pivot e la seconda ${link ? "ne aggiunge un altro" : "è nulla"}. Il rango è ${3 - dim}.`,
        ),
        row(
          "Dimensione dell’autospazio",
          dim,
          `Per il teorema rango-nullità la dimensione è 3 − ${3 - dim} = ${dim}.`,
        ),
        row(
          "Diagonalizzabile? Sì / no",
          link ? "no" : "sì",
          `L’autovalore semplice fornisce un altro autovettore indipendente. In tutto sono ${dim + 1}. ${link ? "Non bastano per formare una base di R³." : "Formano una base di R³."}`,
          "text",
        ),
      );
    }
    case 11:
    case 13:
    case 14:
    case 15: {
      const x = r(15, 0),
        y = r(15, 0),
        cin = r(2, 0),
        s = x + y + cin,
        S = s % 16,
        v = Number(x >= 8 === y >= 8 && x >= 8 !== S >= 8);
      const X = bits(x, 4),
        Y = bits(y, 4);
      extra = [X, Y, cin];
      return make(
        `Due bus a 4 bit portano A = ${X} e B = ${Y}. Un MUX sceglie A con S=0 e B con S=1. Calcola anche A NAND B bit per bit e la somma A+B con riporto iniziale ${cin}. Per l’overflow considera il complemento a due.`,
        "Mantieni quattro bit per le uscite. Valuta il riporto come somma senza segno e l’overflow come somma con segno.",
        row(
          "MUX con S=1",
          Y,
          `Il selettore a 1 collega B, quindi leggi ${Y}.`,
          "bits",
        ),
        row(
          "NAND · 4 bit",
          bits(15 ^ (x & y), 4),
          `L’AND vale ${bits(x & y, 4)}. Inverti ciascun bit e ottieni ${bits(15 ^ (x & y), 4)}.`,
          "bits",
        ),
        row(
          "Somma · 4 bit",
          bits(S, 4),
          `Senza segno ${x} + ${y} + ${cin} = ${s}, ossia ${bits(s, 5)} su cinque bit. Tieni i quattro meno significativi.`,
          "bits",
        ),
        row(
          "Riporto in uscita",
          s >> 4,
          `Il quinto bit, di peso 16, vale ${s >> 4}.`,
        ),
        row(
          "Overflow · 0 o 1",
          v,
          `Con segno stai sommando ${x >= 8 ? x - 16 : x} e ${y >= 8 ? y - 16 : y}, più ${cin}. Il totale ${s - (x >= 8 ? 16 : 0) - (y >= 8 ? 16 : 0)} ${v ? "esce da" : "rientra in"} [−8,7].`,
        ),
      );
    }
    case 12:
    case 17: {
      const vars = r(5, 4),
        l = r(vars - 1),
        groups = r(4, 2),
        states = 2 ** l + groups;
      extra = [vars, l, groups, states];
      return make(
        `Un controllore ha ${states} stati. Una sua uscita usa una mappa di Karnaugh con ${vars} variabili e un gruppo valido di ${2 ** l} celle. Dimensiona la codifica binaria minima e il termine semplificato.`,
        "Tieni separati il numero di stati della macchina e il numero di variabili nella mappa dell’uscita.",
        row(
          "Flip-flop minimi",
          Math.ceil(Math.log2(states)),
          `La prima potenza di 2 almeno pari a ${states} è ${2 ** Math.ceil(Math.log2(states))}. Servono ${Math.ceil(Math.log2(states))} bit.`,
        ),
        row(
          "Codici inutilizzati",
          2 ** Math.ceil(Math.log2(states)) - states,
          `Sottrai ${states} ai codici disponibili. Restano ${2 ** Math.ceil(Math.log2(states)) - states} configurazioni libere.`,
        ),
        row(
          "Variabili eliminate",
          l,
          `Ogni raddoppio del gruppo elimina una variabile. ${2 ** l} = 2 elevato a ${l}.`,
        ),
        row(
          "Letterali rimasti",
          vars - l,
          `Dalle ${vars} variabili elimina le ${l} che cambiano nel gruppo. Ne restano ${vars - l}.`,
        ),
      );
    }
    case 16: {
      const neg = r(2, 0),
        exp = r(16, -8),
        m = r(7),
        sig = 8 + m;
      return make(
        `Codifica in IEEE 754 binary32 $${neg ? "-" : ""}1.${bits(m, 3)}_2\\cdot2^{${exp}}$. Indica i primi tre bit della frazione e il valore reale in decimale o frazione.`,
        "Il numero è normalizzato. L’uno prima del punto binario è implicito e l’esponente codificato usa bias 127.",
        row(
          "Segno",
          neg,
          `Il numero è ${neg ? "negativo" : "positivo"}, quindi il primo bit è ${neg}.`,
        ),
        row(
          "Esponente codificato · decimale",
          127 + exp,
          `Somma il bias. 127 + (${exp}) = ${127 + exp}.`,
        ),
        row(
          "Frazione · primi 3 bit",
          bits(m, 3),
          `Escludi l’uno implicito e conserva ${bits(m, 3)}. I bit successivi sono zero.`,
          "bits",
        ),
        row(
          "Valore reale",
          frac(
            (neg ? -1 : 1) * sig * 2 ** Math.max(0, exp),
            8 * 2 ** Math.max(0, -exp),
          ),
          `La mantissa vale 1 + ${m}/8. Moltiplica per 2 elevato a ${exp} e applica il segno. Ottieni ${((neg ? -1 : 1) * sig * 2 ** exp) / 8}.`,
        ),
      );
    }
    case 18:
    case 63: {
      const word = r(2, 0) ? "101" : "010",
        input = bits(r(63, 0), 6) + word + word.slice(1) + bits(r(31, 0), 5);
      const hits = [],
        output = [...input]
          .map((_, i) => {
            if (i >= 2 && input.slice(i - 2, i + 1) === word) {
              hits.push(i + 1);
              return "1";
            }
            return "0";
          })
          .join("");
      extra = [word, input];
      return make(
        `La Mealy emette 1 alla fine di ogni occorrenza di ${word}, anche sovrapposta. Leggi ${input} da sinistra, con posizioni da 1 e senza memoria iniziale.`,
        "Fai avanzare di una sola posizione la finestra di tre bit, anche quando riconosci la parola.",
        row(
          "Prima posizione di uscita 1",
          hits[0],
          `La prima finestra uguale a ${word} termina alla posizione ${hits[0]}. Prima di quel bit l’uscita è sempre 0.`,
        ),
        row(
          "Numero di impulsi",
          hits.length,
          `Gli impulsi sono alle posizioni ${hits.join(", ")}. In totale sono ${hits.length}.`,
        ),
        row(
          "Uscita completa · 16 bit",
          output,
          `Metti un uno in ciascuna posizione trovata e zero altrove. Ottieni ${output}.`,
          "bits",
        ),
      );
    }
    case 19:
    case 20: {
      let x = r(110, 90),
        y = r(115, 100),
        t = r(4, 2),
        X = x,
        Y = y,
        history = [];
      for (let i = 0; i < t; i++) {
        [X, Y] = [(X + Y) % 256, (X + c) % 256];
        history.push("(" + X + ", " + Y + ")");
      }
      extra = [x, y, t];
      return make(
        `Registri unsigned di 8 bit x=${x}, y=${y}. A ogni fronte esegui x <= x+y e y <= x+${c} con assegnamenti non bloccanti. Simula ${t} fronti.`,
        "Per ogni fronte calcola entrambi i nuovi valori dalla vecchia coppia. Conserva solo gli 8 bit bassi, cioè il resto modulo 256.",
        row(
          "x dopo il primo fronte",
          (x + y) % 256,
          `La somma iniziale ${x + y} su 8 bit diventa ${(x + y) % 256}.`,
        ),
        row(
          "y dopo il primo fronte",
          (x + c) % 256,
          `Per y usa il vecchio x = ${x}. Aggiungendo ${c} trovi ${(x + c) % 256}.`,
        ),
        row(
          "x finale",
          X,
          `Le coppie (x, y) ai fronti successivi sono ${history.join(" → ")}. Leggi la prima componente dell’ultima coppia.`,
        ),
        row(
          "y finale",
          Y,
          `L’ultima seconda componente è ${Y}. Controlla che provenga dal valore di x del fronte precedente.`,
        ),
      );
    }
    case 21:
    case 64: {
      const pc = 12288 + r(200),
        delta = r(121, -60),
        times = r(14, 2),
        init = r(17, -8),
        out = init - (times * (times + 1)) / 2;
      extra = [pc, delta, times, init];
      return make(
        `LC-3. LEA R1 con offset ${delta} si trova all’indirizzo decimale ${pc}. Poi R0 vale ${init} e R2 vale −${times}. Ripeti ADD R0,R0,R2 e ADD R2,R2,#1 con BRn al primo ADD del ciclo. Usa valori decimali.`,
        "Per LEA il PC è già incrementato. Nel ciclo BRn legge i flag aggiornati dal secondo ADD.",
        row(
          "R1 dopo LEA",
          pc + 1 + delta,
          `Somma l’offset al PC incrementato. ${pc + 1} + (${delta}) = ${pc + 1 + delta}.`,
        ),
        row(
          "Iterazioni",
          times,
          `R2 parte da −${times} e arriva a zero con ${times} incrementi. Zero disattiva BRn.`,
        ),
        row(
          "R0 finale",
          out,
          `A ${init} sottrai la somma 1 + … + ${times} = ${(times * (times + 1)) / 2}. Restano ${out}.`,
        ),
        row(
          "Flag finale · N, Z o P",
          "Z",
          "L’ultima istruzione che modifica i flag porta R2 a 0. Il flag è Z, qualunque sia R0.",
          "text",
        ),
      );
    }
    case 22:
    case 67: {
      const inst = a * b + 12,
        stalls = c + d,
        cycles = inst + e - 1 + stalls;
      return make(
        `Una pipeline a ${e} stadi esegue ${inst} istruzioni. Subisce ${c} stalli di un ciclo e ${d} cicli di penalità aggiuntiva. Il periodo è ${b} ns. La macchina sequenziale richiede ${e} cicli per istruzione con lo stesso periodo.`,
        "La prima istruzione esce dopo tutti gli stadi. Poi, senza stalli, esce una istruzione per ciclo.",
        row(
          "Cicli ideali",
          inst + e - 1,
          `${e} cicli per riempire la pipeline più ${inst - 1} per le altre istruzioni danno ${inst + e - 1}.`,
        ),
        row(
          "Cicli reali",
          cycles,
          `Aggiungi i ${stalls} cicli persi e ottieni ${cycles}.`,
        ),
        row(
          "Tempo reale · ns",
          cycles * b,
          `Ogni ciclo dura ${b} ns. Moltiplica ${cycles} per ${b} e trovi ${cycles * b} ns.`,
        ),
        row(
          "Speedup · frazione",
          frac(inst * e, cycles),
          `Il tempo sequenziale è ${inst * e * b} ns. Dividilo per ${cycles * b} ns. Il fattore è ${frac(inst * e, cycles)}.`,
        ),
      );
    }
    case 23:
    case 68: {
      const A = r(60000, 1000),
        P = 2 ** r(4, 8),
        F = r(48),
        B = 2 ** r(3, 3),
        S = 2 ** r(4, 2),
        pa = F * P + (A % P);
      extra = [A, P, F, B, S];
      return make(
        `Indirizzo virtuale ${A}, pagine da ${P} byte. Il frame assegnato è ${F}. La cache fisica ha ${S} insiemi e blocchi da ${B} byte. Numerazione da zero. Usa numeri decimali.`,
        "Mantieni lo stesso offset traducendo la pagina virtuale in frame. Solo dopo la traduzione separa tag, indice e offset della cache.",
        row(
          "Offset nella pagina",
          A % P,
          `Il resto della divisione di ${A} per ${P} è ${A % P}.`,
        ),
        row(
          "Indirizzo fisico",
          pa,
          `Base del frame ${F * P} più lo spostamento ${A % P} dà ${pa}.`,
        ),
        row(
          "Indice cache",
          Math.floor(pa / B) % S,
          `Il blocco fisico ha numero ${Math.floor(pa / B)}. Prendi il resto modulo ${S}, cioè ${Math.floor(pa / B) % S}.`,
        ),
        row(
          "Tag",
          Math.floor(pa / B / S),
          `Il tag è il quoziente intero fra il numero di blocco e ${S}. Vale ${Math.floor(pa / B / S)}.`,
        ),
      );
    }
    case 24:
    case 25: {
      const count = 2 ** e,
        t = a + (count - 1) * b;
      return make(
        `Tutti i processi eseguono ${e} fork riuscite a partire da un solo processo. Alla fine sono tutti pronti a t=0. In FCFS l’originale è primo e usa ${a} ms. Ciascun altro usa ${b} ms. Nessun I/O o costo di cambio.`,
        "Ogni fork è eseguita da tutti i processi già presenti. Dopo il raddoppio considera separatamente originale e figli.",
        row(
          "Processi totali",
          count,
          `Raddoppiando ${e} volte si ottengono ${count} processi.`,
        ),
        row(
          "Nuovi processi",
          count - 1,
          `Togli l’unico processo iniziale. Ne sono stati creati ${count - 1}.`,
        ),
        row(
          "Attesa dell’ultimo · ms",
          t - b,
          `Prima dell’ultimo vengono serviti l’originale e ${count - 2} altri processi. Somma ${a} + ${count - 2}×${b} = ${t - b} ms.`,
        ),
        row(
          "Fine dell’ultimo · ms",
          t,
          `L’ultimo aggiunge altri ${b} ms e termina a ${t} ms.`,
        ),
      );
    }
    case 26:
    case 30:
    case 70: {
      const t = r(8, 0);
      extra = [t];
      return make(
        `Per $f(x)=(x-${t})^{${b}x+${d}}$ studia il ramo con base strettamente positiva. Valuta il logaritmo naturale della funzione in x = ${t + 1} e la derivata di f nello stesso punto.`,
        "Nell’intervallo con base positiva prendi il logaritmo e trasforma la potenza nel prodotto tra esponente e logaritmo della base.",
        row(
          "Minimo intero del ramo",
          t + 1,
          `Serve x − ${t} > 0. Il primo intero ammesso è ${t + 1}.`,
        ),
        row(
          "Logaritmo di f nel punto",
          0,
          `Nel punto scelto la base vale 1. Il logaritmo di f è (${b}x + ${d}) ln(x−${t}), quindi vale zero.`,
        ),
        row(
          "Derivata di f nel punto",
          b * (t + 1) + d,
          `Per il prodotto f′/f = ${b} ln(x−${t}) + (${b}x+${d})/(x−${t}). Poiché f vale 1, resta ${b}×${t + 1}+${d} = ${b * (t + 1) + d}.`,
        ),
      );
    }
    case 27:
    case 31:
    case 69: {
      const m = r(2, 0) ? 1 : -1,
        z = m * d;
      extra = [z];
      return make(
        `Sia $g(x)=e^{${a}x}-1-${a}x${z > 0 ? "+" : ""}${z}(1-\\cos(${b}x))$. Sviluppa in 0 fino al terzo ordine. Trova anche $\\lim_{n\\to\\infty}(1+g(1/n))^{n^2}=e^L$.`,
        "I termini di grado zero e uno dell’esponenziale si cancellano. Il coseno contribuisce solo ai gradi pari.",
        row(
          "Coefficiente di x² in g",
          frac(a * a + z * b * b, 2),
          `L’esponenziale contribuisce ${a * a}/2. Il secondo addendo contribuisce (${z})×${b * b}/2. La somma è ${frac(a * a + z * b * b, 2)}.`,
        ),
        row(
          "Coefficiente di x³ in g",
          frac(a ** 3, 6),
          `Il coseno non ha termine cubico. Dall’esponenziale rimane ${a}³/6 = ${frac(a ** 3, 6)}.`,
        ),
        row(
          "Esponente L",
          frac(a * a + z * b * b, 2),
          "Poiché g(1/n) è dell’ordine di 1/n² o più piccolo, il logaritmo della potenza ha lo stesso limite di n²g(1/n). Sopravvive solo il coefficiente quadratico.",
        ),
      );
    }
    case 28:
    case 29: {
      const s = r(k, -2),
        v = b + a;
      extra = [s, v];
      return make(
        `Prolunga per continuità in $x=${s}$ la funzione $f(x)=\\frac{\\sqrt{${v * v}+${a}(x-(${s}))}-${v}}{x-(${s})}$. Calcola anche la derivata del prolungamento in quel punto.`,
        "Moltiplica sopra e sotto per il coniugato. Al numeratore resta una differenza di quadrati. Cancella il fattore comune solo per x diverso dal punto.",
        row(
          "Numeratore dopo la semplificazione",
          a,
          `Sottraendo ${v * v} resta ${a} volte il fattore x−(${s}). Dopo la cancellazione il numeratore vale ${a}.`,
        ),
        row(
          "Valore del prolungamento",
          frac(a, 2 * v),
          `Il nuovo denominatore nel punto vale ${v}+${v}. Il quoziente tende a ${frac(a, 2 * v)}.`,
        ),
        row(
          "Derivata nel punto",
          frac(-a * a, 8 * v ** 3),
          `Chiama D il coniugato. Nel punto D = ${2 * v} e D′ = ${a}/${2 * v}. Derivando ${a}/D trovi −${a}D′/D² = ${frac(-a * a, 8 * v ** 3)}.`,
        ),
      );
    }
    case 33:
    case 71: {
      return make(
        `Trova una primitiva $F(x)=(Ax^2+Bx+C)e^x$ di $(${a}x^2+${b}x+${d})e^x$. Confronta i coefficienti dopo aver derivato il prodotto.`,
        "Se P è il polinomio, la derivata è (P+P′)eˣ. Raccogli in ordine decrescente di grado.",
        row("A", a, `P′ ha grado uno. L’unico coefficiente di x² è A = ${a}.`),
        row(
          "B",
          b - 2 * a,
          `Il termine lineare verifica B+2A = ${b}. Sottrai ${2 * a} e ottieni ${b - 2 * a}.`,
        ),
        row(
          "C",
          d - b + 2 * a,
          `Il termine costante è C+B = ${d}. Quindi C = ${d}−(${b - 2 * a}) = ${d - b + 2 * a}.`,
        ),
      );
    }
    case 34: {
      const sign = r(2, 0) ? 1 : -1,
        t = b + 1;
      extra = [sign];
      return make(
        `Per la serie $\\sum_{k=${e}}^\\infty ${a}\\left(\\frac{${sign}}{${t}}\\right)^k$ trova primo termine, ragione e somma.`,
        "L’indice iniziale è diverso da zero. Riscrivi la coda come una nuova serie a partire dall’indice zero.",
        row(
          "Primo termine",
          frac(a * sign ** e, t ** e),
          `Sostituisci k = ${e}. Elevando anche il segno trovi ${frac(a * sign ** e, t ** e)}.`,
        ),
        row(
          "Ragione",
          frac(sign, t),
          `Il rapporto fra due termini consecutivi è ${sign}/${t}. Il suo modulo è minore di 1.`,
        ),
        row(
          "Somma",
          frac(a * sign ** e, t ** (e - 1) * (t - sign)),
          `Dividi il primo termine per 1 − (${sign}/${t}). Dopo la riduzione ottieni ${frac(a * sign ** e, t ** (e - 1) * (t - sign))}.`,
        ),
      );
    }
    case 35:
    case 36: {
      return make(
        `Considera $f(x,y)=${a}x^2+${b}xy+${c}y^2$. Trova il gradiente in (${e},1) e l’integrale di f sul quadrato unitario $[0,1]^2$.`,
        "In ogni derivata parziale tieni fissa l’altra variabile. Per l’integrale sfrutta la linearità.",
        row(
          "Derivata parziale x",
          2 * a * e + b,
          `Deriva in x. ${2 * a}x + ${b}y nel punto vale ${2 * a * e + b}.`,
        ),
        row(
          "Derivata parziale y",
          b * e + 2 * c,
          `Deriva in y. ${b}x + ${2 * c}y nel punto vale ${b * e + 2 * c}.`,
        ),
        row(
          "Integrale doppio",
          frac(4 * a + 3 * b + 4 * c, 12),
          `Gli integrali di x² e y² sul quadrato valgono 1/3 ciascuno, quello di xy vale 1/4. Ottieni ${a}/3 + ${b}/4 + ${c}/3 = ${frac(4 * a + 3 * b + 4 * c, 12)}.`,
        ),
      );
    }
    case 37:
    case 43: {
      const total = a + b + e + c;
      return make(
        `In un gruppo di ${total} persone, ${a + e} studiano C, ${b + e} studiano Verilog e ${e} entrambe le materie. Considera anche l’insieme delle persone che studiano entrambe.`,
        "Conta l’intersezione una volta sola. Per i sottoinsiemi ogni elemento può essere incluso o escluso.",
        row(
          "Almeno una materia",
          a + b + e,
          `Per inclusione-esclusione ottieni ${a + e} + ${b + e} − ${e} = ${a + b + e}.`,
        ),
        row(
          "Nessuna delle due",
          c,
          `Sottrai ${a + b + e} al totale ${total}. Restano ${c} persone.`,
        ),
        row(
          "Sottoinsiemi propri non vuoti dell’intersezione",
          2 ** e - 2,
          `L’intersezione ha ${e} elementi e ${2 ** e} sottoinsiemi. Escludi insieme vuoto e insieme intero. Ne restano ${2 ** e - 2}.`,
        ),
      );
    }
    case 38:
    case 72: {
      let m = r(4, 2),
        n = r(4, 2);
      extra = [m, n];
      return make(
        `Siano A e B finiti con ${m} ed ${n} elementi. Da A verso B conta le relazioni, le funzioni totali e le funzioni parziali che non sono totali.`,
        "Rappresenta A×B come una griglia. Una relazione sceglie celle liberamente, una funzione sceglie al massimo un’immagine per riga.",
        row(
          "Relazioni",
          2 ** (m * n),
          `Per ciascuna delle ${m * n} celle decidi se includerla. Hai 2 elevato a ${m * n} = ${2 ** (m * n)} scelte.`,
        ),
        row(
          "Funzioni totali",
          n ** m,
          `Hai ${n} immagini possibili per ciascuna delle ${m} righe. Totale ${n ** m}.`,
        ),
        row(
          "Parziali non totali",
          (n + 1) ** m - n ** m,
          `Aggiungi l’opzione nessuna immagine e poi togli le funzioni totali. Ottieni ${(n + 1) ** m} − ${n ** m} = ${(n + 1) ** m - n ** m}.`,
        ),
      );
    }
    case 39:
    case 42: {
      const M = a + e,
        N = M * c + b,
        res = (b * d + a) % M,
        last = res + Math.floor((N - res) / M) * M;
      return make(
        `In {0, …, ${N}} considera la congruenza modulo ${M}. Studia la classe di ${b} × ${d} + ${a}.`,
        "Riduci prima l’espressione al suo resto. Gli altri elementi della classe sono distanziati di un modulo.",
        row(
          "Resto minimo non negativo",
          res,
          `${b * d + a} diviso ${M} lascia resto ${res}.`,
        ),
        row(
          "Elemento massimo",
          last,
          `Aggiungi multipli di ${M} finché non superi ${N}. L’ultimo valore ammesso è ${last}.`,
        ),
        row(
          "Numero di elementi",
          (last - res) / M + 1,
          `Conta gli intervalli fra ${res} e ${last}, poi aggiungi il primo elemento. Trovi ${(last - res) / M + 1}.`,
        ),
      );
    }
    case 40:
    case 73:
    case 74: {
      let t = a + e,
        s = (t * (t + 1)) / 2,
        q = (s * (2 * t + 1)) / 3;
      return make(
        `Parti da s = ${b}. Per ogni i da 1 a ${t}, aggiungi i al valore di s per i volte. Calcola il numero di somme e il valore finale. Verifica anche il passo seguente.`,
        "La riga i usa i addizioni, ma aumenta il valore di i². Distingui il costo del ciclo dal valore accumulato.",
        row(
          "Addizioni eseguite",
          s,
          `Somma i contatori da 1 a ${t}. Il numero triangolare vale ${t}×${t + 1}/2 = ${s}.`,
        ),
        row(
          "Valore finale",
          q + b,
          `La somma dei quadrati è ${t}×${t + 1}×${2 * t + 1}/6 = ${q}. Aggiungi ${b} e trovi ${q + b}.`,
        ),
        row(
          "Valore dopo un’altra riga",
          q + b + (t + 1) ** 2,
          `La riga ${t + 1} aggiunge ${(t + 1) ** 2}. Il nuovo valore è ${q + b + (t + 1) ** 2}.`,
        ),
      );
    }
    case 41:
    case 44: {
      const p = a * e,
        q = b * e;
      let x = p,
        y = q,
        history = [];
      while (y) {
        history.push(`${x} = ${Math.floor(x / y)}×${y} + ${x % y}`);
        [x, y] = [y, x % y];
      }
      return make(
        `Nel gruppo additivo degli interi modulo ${p} considera la classe di ${q}. Calcola il MCD tra i due numeri, l’ordine additivo della classe e il minimo comune multiplo.`,
        "L’ordine è il minimo intero positivo k tale che k volte il rappresentante sia un multiplo del modulo.",
        row(
          "MCD",
          x,
          `Divisioni successive. ${history.join(", ")}. L’ultimo divisore non nullo è ${x}.`,
        ),
        row(
          "Ordine additivo",
          p / x,
          `Semplifica per il MCD. Il primo moltiplicatore utile vale ${p}/${x} = ${p / x}.`,
        ),
        row(
          "mcm",
          (p * q) / x,
          `Moltiplica ${q} per l’ordine appena trovato. Ottieni ${(p * q) / x}.`,
        ),
      );
    }
    case 45:
    case 46: {
      let t = r(4, 4),
        v = a * b + c,
        tot = 0,
        path = [],
        odd = 0;
      for (let i = 0; i < t; i++) {
        path.push(v);
        tot += v;
        if (v % 2) odd++;
        v = v % 2 ? Math.floor(v / 2) + e : v / 2;
      }
      return make(
        `In C, esegui int v=${a * b + c}, s=0; for(int i=0;i<${t};i++){ s+=v; v=(v%2) ? v/2+${e} : v/2; } Conta anche quante volte viene scelto il ramo dispari.`,
        "La somma avviene prima dell’aggiornamento. Con interi positivi v/2 scarta la parte frazionaria.",
        row(
          "Rami dispari",
          odd,
          `I valori all’inizio delle iterazioni sono ${path.join(", ")}. Quelli dispari sono ${odd}.`,
        ),
        row(
          "s finale",
          tot,
          `Somma i valori prima della modifica. ${path.join(" + ")} = ${tot}.`,
        ),
        row(
          "v finale",
          v,
          `Aggiorna ancora il valore dell’ultima riga, ${path.at(-1)}. Ottieni ${v}.`,
        ),
      );
    }
    case 47:
    case 50:
    case 51:
    case 75: {
      let t = r(4, 4),
        i = r(t - 2, 0),
        v = Array.from({ length: t }, () => r(19)),
        w = [...v];
      w[i + 1] += w[i];
      w[i + 2] = w[i + 1] - d;
      extra = [i, ...v];
      return make(
        `In C, struct P { int x; }; struct P v[]={${v.map((x) => "{" + x + "}").join(",")}}; struct P *p=v+${i}; p[1].x+=p->x; (++p)->x+=${b}; p[1].x=p->x-${d}; Si assuma sizeof(struct P)=4 byte.`,
        "Usa gli indici a partire da zero. p[1] è l’elemento successivo a quello puntato. ++p sposta il puntatore prima di leggere il campo.",
        row(
          "p − v finale",
          i + 1,
          `Parti dall’indice ${i}. Dopo l’unico incremento p punta all’indice ${i + 1}. La differenza fra puntatori è in elementi.`,
        ),
        row(
          "Offset finale in byte",
          4 * (i + 1),
          `Moltiplica lo spostamento ${i + 1} per i 4 byte della struttura. Ottieni ${4 * (i + 1)} byte.`,
        ),
        row(
          "p->x finale",
          w[i + 1] + b,
          `La prima somma vale ${v[i + 1]} + ${v[i]} = ${w[i + 1]}. L’incremento di ${b} agisce sulla stessa cella e porta il campo a ${w[i + 1] + b}.`,
        ),
        row(
          "p[1].x finale",
          w[i + 2] + b,
          `Ora p[1] è v[${i + 2}]. Scrivi ${w[i + 1] + b} − ${d} = ${w[i + 2] + b}.`,
        ),
      );
    }
    case 49: {
      const cap = a + b + c + 1;
      return make(
        `In C, char s[${cap}] contiene una stringa ASCII lunga ${a}. Una seconda stringa lunga ${b + c + e} viene accodata con strncat usando il massimo limite sicuro. Calcola anche i byte per una copia integrale delle due stringhe concatenate.`,
        "Conserva esattamente un byte per il terminatore nullo. strncat scrive il terminatore dopo i caratteri copiati.",
        row(
          "Limite sicuro",
          b + c,
          `Il limite è sizeof s − strlen(s) − 1 = ${cap} − ${a} − 1 = ${b + c}.`,
        ),
        row(
          "Caratteri esclusi",
          e,
          `La seconda stringa ha ${b + c + e} caratteri. Ne entrano ${b + c}, quindi ne perdi ${e}.`,
        ),
        row(
          "Byte per la copia completa",
          cap + e,
          `Somma ${a} e ${b + c + e} e aggiungi un terminatore. Servono ${cap + e} byte.`,
        ),
      );
    }
    case 52:
    case 53:
    case 76: {
      const v = [a, b, c, d, a + c, b + d].sort((x, y) => x - y),
        s = v.reduce((x, y) => x + y),
        q = v.reduce((x, y) => x + y * y, 0);
      return make(
        `Sul campione ${[a, b, c, d, a + c, b + d].join(", ")} determina media, mediana e varianza campionaria corretta. Puoi usare frazioni esatte.`,
        "Ordina i valori per la mediana. Per la varianza usa la somma dei quadrati meno il quadrato della somma diviso per la numerosità.",
        row(
          "Media",
          frac(s, 6),
          `Somma ${s} diviso 6 osservazioni dà ${frac(s, 6)}.`,
        ),
        row(
          "Mediana",
          frac(v[2] + v[3], 2),
          `Ordina i dati. ${v.join(", ")}. Fai la media tra ${v[2]} e ${v[3]}, cioè ${frac(v[2] + v[3], 2)}.`,
        ),
        row(
          "Varianza corretta",
          frac(6 * q - s * s, 30),
          `La somma dei quadrati è ${q}. Sottrai ${s}²/6 e dividi per 5, i gradi di libertà. Trovi ${frac(6 * q - s * s, 30)}.`,
        ),
      );
    }
    case 54:
    case 55:
    case 77: {
      const N = a + b;
      return make(
        `Un’urna contiene ${a} palline rosse e ${b} blu, tutte distinguibili. Estrai due palline senza reinserimento. Se sai che almeno una è rossa, qual è la probabilità che lo siano entrambe?`,
        "Usa coppie non ordinate, tutte equiprobabili. La condizione esclude dal denominatore le coppie interamente blu.",
        row(
          "Coppie totali",
          (N * (N - 1)) / 2,
          `Scegli 2 palline fra ${N}. Ci sono ${(N * (N - 1)) / 2} coppie.`,
        ),
        row(
          "Coppie con almeno una rossa",
          (N * (N - 1) - b * (b - 1)) / 2,
          `Togli le ${(b * (b - 1)) / 2} coppie blu dal totale. Restano ${(N * (N - 1) - b * (b - 1)) / 2} coppie.`,
        ),
        row(
          "Probabilità condizionata",
          frac(a * (a - 1), N * (N - 1) - b * (b - 1)),
          `Le coppie rosse sono ${(a * (a - 1)) / 2}. Dividi per le coppie ammesse e riduci. Ottieni ${frac(a * (a - 1), N * (N - 1) - b * (b - 1))}.`,
        ),
      );
    }
    case 32: {
      const t = r(8, -5),
        u = t + a;
      extra = [t];
      return make(
        `Studia $f(x)=(x-(${t}))^3-${3 * a * a}(x-(${t}))+${b}$. Trova le ascisse degli estremi locali e il valore del minimo locale.`,
        `Poni z = x − (${t}). La derivata è 3z² − ${3 * a * a}. I due zeri sono z = ±${a}.`,
        row(
          "Ascissa del massimo",
          t - a,
          `La derivata passa da positiva a negativa in x = ${t} − ${a} = ${t - a}. È il massimo locale.`,
        ),
        row(
          "Ascissa del minimo",
          u,
          `La derivata torna positiva in x = ${t} + ${a} = ${u}. È il minimo locale.`,
        ),
        row(
          "Valore del minimo",
          b - 2 * a ** 3,
          `Per z = ${a} il valore è ${a ** 3} − ${3 * a ** 3} + ${b} = ${b - 2 * a ** 3}. La cubica non ha minimo assoluto su ℝ.`,
        ),
      );
    }
    case 48: {
      let m = r(5, 4),
        p = [a, b];
      for (let i = 2; i <= m; i++) p.push(p[i - 1] + p[i - 2] + c);
      let counts = [1, 1];
      for (let i = 2; i <= m; i++)
        counts.push(1 + counts[i - 1] + counts[i - 2]);
      extra = [m];
      return make(
        `In C, int f(int n){ if(n==0)return ${a}; if(n==1)return ${b}; return f(n-1)+f(n-2)+${c}; } Valuta f(${m}) senza memorizzazione, contando anche la chiamata iniziale.`,
        "Distingui i valori restituiti dal numero di invocazioni. Ogni caso base richiede una sola chiamata.",
        row("f(2)", p[2], `Somma f(1) + f(0) + ${c} = ${p[2]}.`),
        row(
          "Risultato finale",
          p[m],
          `Calcola dal basso, da f(0) fino a f(${m}). I valori sono ${p.join(", ")}.`,
        ),
        row(
          "Chiamate totali",
          counts[m],
          `Per n≥2 il costo è 1 + C(n−1) + C(n−2). La successione dei costi è ${counts.join(", ")}.`,
        ),
      );
    }
    case 56: {
      const t = r(5, 3),
        m = r(5, 2);
      extra = [t, m];
      return make(
        `Hai ${t} prove indipendenti. Ogni prova riesce con probabilità 1/${m}. Per il numero X di successi calcola media, varianza e probabilità di almeno un successo.`,
        "Le prove hanno probabilità costante e sono indipendenti. X segue una binomiale.",
        row(
          "Media",
          frac(t, m),
          `Il valore atteso è n per p, ossia ${t}×1/${m} = ${frac(t, m)}.`,
        ),
        row(
          "Varianza",
          frac(t * (m - 1), m * m),
          `Moltiplica la media per (1−p) = ${m - 1}/${m}. Ottieni ${frac(t * (m - 1), m * m)}.`,
        ),
        row(
          "Almeno un successo",
          frac(m ** t - (m - 1) ** t, m ** t),
          `Usa il complementare. La probabilità di zero successi vale (${m - 1}/${m}) elevato a ${t}. Sottraila da 1 e ottieni ${frac(m ** t - (m - 1) ** t, m ** t)}.`,
        ),
      );
    }
    default:
      return englishCase(id, seed, level, r, make, row);
  }
}
function englishCase(id, seed, level, r, make, row) {
  const bank = {
    57: [
      ["I have been here ___ 2022.", "since", "2022 è un punto di inizio."],
      [
        "We have worked together ___ six weeks.",
        "for",
        "Six weeks misura una durata.",
      ],
      [
        "Mia has been waiting ___ noon.",
        "since",
        "Noon indica un istante preciso.",
      ],
      [
        "I haven't seen him ___ ages.",
        "for",
        "Ages esprime quanto tempo è passato.",
      ],
      [
        "They have known us ___ we moved.",
        "since",
        "La subordinata indica quando inizia il periodo.",
      ],
    ],
    58: [
      [
        "If I had known, I ___ have called. (will/would)",
        "would",
        "Il periodo ipotetico del terzo tipo richiede would have.",
      ],
      [
        "If it rains, we ___ stay inside. (will/would)",
        "will",
        "L’ipotesi realistica riguarda il futuro.",
      ],
      [
        "If I were you, I ___ check again. (will/would)",
        "would",
        "È un’ipotesi irreale al presente.",
      ],
      [
        "If they had left earlier, they would ___ arrived. (have/has)",
        "have",
        "Dopo would serve la forma base.",
      ],
      [
        "If I ___ rich, I would travel. (were/am)",
        "were",
        "L’ipotesi è contraria alla situazione attuale.",
      ],
    ],
    59: [
      [
        "The essays ___ marked yesterday. (were/was)",
        "were",
        "Il passivo concorda col soggetto plurale.",
      ],
      [
        "The results have ___ published. (been/being)",
        "been",
        "Il present perfect passivo usa have been.",
      ],
      [
        "The device is ___ repaired right now. (been/being)",
        "being",
        "L’azione è in corso, quindi serve il passivo progressivo.",
      ],
      [
        "She asked ___ I was ready. (if/that)",
        "if",
        "Una domanda indiretta sì/no usa if.",
      ],
      [
        "He said he ___ left before noon. (had/has)",
        "had",
        "L’uscita precede la dichiarazione al passato.",
      ],
    ],
    60: [
      [
        "We ran ___ of time. (out/off)",
        "out",
        "Run out of significa esaurire.",
      ],
      [
        "The meeting was put ___ until May. (off/out)",
        "off",
        "Put off significa rimandare.",
      ],
      [
        "She looks forward ___ joining us. (to/for)",
        "to",
        "Look forward to regge un nome o gerundio.",
      ],
      [
        "We need to deal ___ this. (with/to)",
        "with",
        "Deal with significa affrontare.",
      ],
      [
        "They carried ___ the experiment. (out/up)",
        "out",
        "Carry out significa condurre o eseguire.",
      ],
    ],
    78: [
      ["I avoided ___ the file. (open)", "opening", "Avoid regge il gerundio."],
      ["I managed ___ it. (fix)", "to fix", "Manage regge l’infinito con to."],
      [
        "They suggested ___ the code. (test)",
        "testing",
        "Suggest vuole la forma in -ing.",
      ],
      [
        "I agreed ___ the slides. (share)",
        "to share",
        "Agree richiede to più verbo.",
      ],
      ["She enjoys ___ novels. (read)", "reading", "Enjoy regge il gerundio."],
    ],
    79: [
      [
        "___ the rain, we left. (Despite/Although)",
        "Despite",
        "The rain è un gruppo nominale.",
      ],
      [
        "___ he was ill, he attended. (Despite/Although)",
        "Although",
        "He was ill ha soggetto e verbo.",
      ],
      [
        "In spite ___ the noise, I slept. (of/for)",
        "of",
        "La locuzione completa è in spite of.",
      ],
      [
        "___ studying hard, I struggled. (Despite/Although)",
        "Despite",
        "Studying è una forma in -ing.",
      ],
      [
        "___ the app crashed, the data survived. (Despite/Although)",
        "Although",
        "The app crashed è una subordinata completa.",
      ],
    ],
  };
  bank[57].push(
    [
      "We have lived near campus ___ last winter.",
      "since",
      "Last winter è il punto di partenza.",
    ],
    [
      "Has the lab been open ___ long?",
      "for",
      "Long indica un intervallo di tempo.",
    ],
    [
      "He has been on the team ___ he graduated.",
      "since",
      "La laurea identifica il momento di inizio.",
    ],
  );
  bank[58].push(
    [
      "If you heat ice, it ___. (melts/would melt)",
      "melts",
      "Una verità generale usa due presenti.",
    ],
    [
      "You could have passed if you ___ studied. (had/have)",
      "had",
      "La condizione non realizzata al passato richiede il past perfect.",
    ],
    [
      "If I see her, I ___ tell her. (will/would)",
      "will",
      "Con questa condizione reale usa il futuro nella principale.",
    ],
  );
  bank[59].push(
    [
      "How often are the servers ___? (check/checked)",
      "checked",
      "Al passivo dopo be ci vuole il participio.",
    ],
    [
      "A new room will ___ opened in May. (be/been)",
      "be",
      "Dopo will si usa la forma base.",
    ],
    [
      "She asked where I ___. (worked/did work)",
      "worked",
      "Nel discorso indiretto neutro l’ausiliare della domanda diretta scompare.",
    ],
  );
  bank[60].push(
    [
      "The printer broke ___ yesterday. (down/across)",
      "down",
      "Break down indica un guasto.",
    ],
    [
      "We came ___ a useful paper by chance. (across/up)",
      "across",
      "Come across indica un incontro casuale.",
    ],
    [
      "Please fill ___ the form. (in/up)",
      "in",
      "Fill in a form significa compilare un modulo.",
    ],
  );
  bank[78].push(
    [
      "We decided ___ early. (leave)",
      "to leave",
      "Decide regge un infinito con to.",
    ],
    [
      "I miss ___ with my classmates. (study)",
      "studying",
      "Miss vuole il gerundio.",
    ],
    [
      "They promised ___ the files. (send)",
      "to send",
      "Promise regge l’infinito con to.",
    ],
  );
  bank[79].push(
    [
      "___ the deadline, we stayed calm. (Despite/Although)",
      "Despite",
      "The deadline è un gruppo nominale.",
    ],
    [
      "___ the task was complex, we finished it. (Despite/Although)",
      "Although",
      "La subordinata ha soggetto e verbo.",
    ],
    [
      "Despite the fact ___ it was late, she stayed. (that/of)",
      "that",
      "Dopo the fact collega la frase con that.",
    ],
  );
  const pick = (list) => list[r(list.length, 0)],
    pool = Object.keys(bank).filter((i) => Number(i) !== id),
    items = [pick(bank[id])];
  while (items.length < (level > 5 ? 5 : level <= 2 ? 2 : 3)) {
    const key = pool.splice(r(pool.length, 0), 1)[0];
    items.push(pick(bank[key]));
  }
  return make(
    items.map(([q], i) => `${i + 1}. ${q}`).join("\n"),
    "Completa una frase alla volta. Se trovi un verbo tra parentesi, scrivi l’intera forma mancante.",
    ...items.map(([, value, why], i) =>
      row(
        `Frase ${i + 1}`,
        value,
        `${items[i][0].split(" (")[0].replace("___", value)} ${why}`,
        "text",
      ),
    ),
  );
}
