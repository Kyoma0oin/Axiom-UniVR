// All values come from the same seeded generators as the question.
// SVGs use a logical viewport. Numeric data remain accessible as HTML tables.
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const fmt = (n) =>
  String(+n.toPrecision(4)).replace(".", ",").replace("-", "−");
const bits = (x) => x.toString(2).padStart(4, "0");
const coords = (x) => Number(x.toFixed(2));
function table(cols, rows) {
  return `<div class="dataScroll" tabindex="0" role="region" aria-label="Tabella dati"><table><thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows
    .map(
      (r) =>
        `<tr><th scope="row">${r[0]}</th>${r
          .slice(1)
          .map((c) => `<td>${c}</td>`)
          .join("")}</tr>`,
    )
    .join("")}</tbody></table></div>`;
}
const sheet = (title, cols, rows, note) => [title, table(cols, rows), note];
const graph = (label, h, s) =>
  `<svg role="img" aria-label="${label}" viewBox="0 0 360 ${h}">${s}</svg>`;
const text = (x, y, label, anchor = "middle", color = "var(--muted)") =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}">${label}</text>`;
const path = (d, cl = "gridline") => `<path d="${d}" class="${cl}"/>`;
const valuesTable = (columns, rows) =>
  `<details><summary>Tabella dei valori</summary>${table(columns, rows)}</details>`;
function curve(title, f, start, end, note, { hole, area } = {}) {
  const x = (i) => start + ((end - start) * i) / 144;
  const samples = seq(145, (i) => [x(i), f(x(i))]);
  const ys = samples.map((p) => p[1]);
  if (area) ys.push(0);
  const lo = Math.min(...ys),
    hi = Math.max(...ys),
    span = hi - lo || 1;
  const X = (t) => coords(68 + (270 * (t - start)) / (end - start));
  const Y = (t) => coords(153 - (130 * (t - lo)) / span);
  const axis = (v, n) => (Math.abs(v) < n * 1e-10 ? 0 : v);
  let g = "";
  for (let i = 0; i < 5; i++) {
    const h = lo + (i * span) / 4,
      t = x(i * 36);
    g += path(`M68 ${Y(h)}H338 M${X(t)} 23V153`);
    g += text(60, Y(h) + 4, fmt(axis(h, span)), "end");
    g += text(X(t), 173, fmt(axis(t, end - start)));
  }
  if (lo <= 0 && hi >= 0) g += path(`M68 ${Y(0)}H338`, "axis");
  if (start <= 0 && end >= 0) g += path(`M${X(0)} 23V153`, "axis");
  const line = "M" + samples.map(([t, h]) => X(t) + " " + Y(h)).join("L");
  if (area) g += path(line + `V${Y(0)}H68Z`, "area");
  g += path(line, "curve");
  if (hole != null)
    g += `<circle cx="${X(hole)}" cy="${Y(f(hole))}" r="5" class="hole"/>`;
  g += text(68, 13, "y", "start") + text(354, 158, "x");
  const data = seq(9, (i) => {
    const t = x(18 * i);
    return [
      fmt(axis(t, end - start)),
      hole != null && Math.abs(t - hole) < 1e-9 ? "non definita" : fmt(f(t)),
    ];
  });
  const points = samples.map(([u, h]) => [
    X(u),
    Y(h),
    fmt(axis(u, end - start)),
    hole != null && Math.abs(u - hole) < 1e-9 ? "non definita" : fmt(h),
  ]);
  const read = points[72];
  g += `<circle class="probe" cx="${read[0]}" cy="${read[1]}" r="4" opacity="${hole != null ? 0 : 1}"/>`;
  const cursor = `<div class="explore"><input aria-label="Esplora la curva" type="range" min="0" max="144" value="72" data-points='${JSON.stringify(points)}'><output>x ≈ ${read[2]} · y ${hole != null ? "" : "≈ "}${read[3]}</output></div>`;
  return [
    title,
    graph(title, 185, g) + cursor + valuesTable(["x", "y ≈"], data),
    note,
  ];
}
function bars(title, entries, labels, note) {
  const lo = Math.min(0, ...entries.map((i) => i[1])),
    hi = Math.max(0, ...entries.map((i) => i[1]));
  const step = 324 / entries.length,
    Y = (h) => coords(115 - (86 * (h - lo)) / (hi - lo || 1));
  let g = path(`M12 ${Y(0)}H348`, "axis");
  for (const [i, [k, h]] of entries.entries()) {
    const x = 18 + step * (i + 0.5),
      w = Math.min(48, 0.67 * step);
    g += `<rect class="bar" x="${x - w / 2}" y="${Y(Math.max(0, h))}" width="${w}" height="${Math.abs(Y(0) - Y(h))}" rx="3"/>`;
    g += text(x, 153, k);
    if (entries.length <= 7 && fmt(h).length <= 5)
      g += text(x, Y(h) + (h < 0 ? 15 : -8), fmt(h), "middle", "var(--fg)");
  }
  return [
    title,
    graph(title, 163, g) +
      valuesTable(
        labels,
        entries.map(([k, v]) => [k, fmt(v)]),
      ),
    note,
  ];
}
function freq(list) {
  const counts = new Map();
  for (const n of list) counts.set(n, (counts.get(n) || 0) + 1);
  return bars(
    "Frequenze assolute",
    [...counts].sort((a, b) => a[0] - b[0]),
    ["Valore", "Frequenza"],
    "L’altezza indica quante volte compare il valore sull’asse orizzontale.",
  );
}
function bus(a, b, carry) {
  return sheet(
    "Parole binarie",
    ["Bit", 3, 2, 1, 0],
    [
      ["A", ...a],
      ["B", ...b],
    ],
    carry == null
      ? "Confronta i bit della stessa colonna."
      : `Parti dal bit 0 con il riporto ${carry} e procedi verso sinistra.`,
  );
}
function wave(word, input) {
  const width = 330 / input.length;
  let g = "";
  for (let i = 0; i < input.length; i++) {
    const x = 15 + i * width,
      h = input[i] === "1" ? 36 : 74;
    g +=
      path(`M${x} 23V84`) +
      text(x + width / 2, 16, input[i], "middle", "var(--fg)") +
      text(x + width / 2, 100, i + 1);
    g += path(
      `M${x} ${i && input[i - 1] !== input[i] ? 110 - h : h}V${h}h${width}`,
      "signal",
    );
  }
  return [
    "Segnale in ingresso",
    graph("Bit in ordine temporale", 108, g),
    `Cerca ${word} da sinistra a destra. I numeri in basso indicano la posizione.`,
  ];
}
function pipeline(stages, n) {
  const limit = Math.min(n, 4);
  return sheet(
    "Avvio della pipeline",
    ["Istr.", ...seq(Math.min(7, stages + limit - 1), (i) => "t" + (i + 1))],
    seq(limit, (i) => [
      "I" + (i + 1),
      ...seq(Math.min(7, stages + limit - 1), (j) =>
        j >= i && j - i < stages ? "S" + (j - i + 1) : "·",
      ),
    ]),
    "Primi cicli ideali. Ogni colonna è un ciclo e S indica lo stadio. Aggiungi a parte le penalità.",
  );
}
function inter(a, b, c, one, two) {
  return [
    "Diagramma di Venn",
    graph(
      "Insiemi e intersezione",
      150,
      `<circle cx="130" cy="74" r="66" class="venn"/><circle cx="230" cy="74" r="66" class="venn alt"/>` +
        text(110, 69, one) +
        text(110, 87, a + " tot.", "middle", "var(--fg)") +
        text(250, 69, two) +
        text(250, 87, b + " tot.", "middle", "var(--fg)") +
        text(180, 79, c, "middle", "var(--fg)"),
    ),
    "Il numero al centro è incluso in entrambi i totali. Le aree sono schematiche.",
  ];
}
function vectors(a, b, p, q) {
  const m = Math.max(a, b, Math.abs(p), Math.abs(q)),
    k = 69 / m;
  let g =
    path("M28 89H332 M180 8V170", "axis") +
    text(335, 102, "x") +
    text(193, 13, "y");
  for (const [x, y, t, col] of [
    [a, b, "u", "var(--accent)"],
    [-b, a, "v", "var(--success)"],
    [p, q, "P", "var(--fg)"],
  ]) {
    const X = 180 + x * k,
      Y = 89 - y * k,
      angle = (Math.atan2(-y, x) * 180) / Math.PI;
    g += `<path d="M180 89L${X} ${Y}" stroke="${col}" stroke-width="2.3" ${t === "P" ? 'stroke-dasharray="4 4"' : ""}/>`;
    g +=
      t === "P"
        ? `<circle cx="${X}" cy="${Y}" r="3" fill="${col}"/>`
        : `<path d="M0 0L-7 -4V4Z" transform="translate(${X} ${Y}) rotate(${angle})" fill="${col}"/>`;
    if (t === "P" || x !== p || y !== q)
      g += text(
        X + (x < 0 ? -11 : 11),
        Y + (t === "P" ? 13 : -5),
        t,
        "middle",
        col,
      );
  }
  return [
    "Base ortogonale",
    graph("Vettori di base e punto P", 178, g) +
      valuesTable(
        ["Oggetto", "x", "y"],
        [
          ["u", a, b],
          ["v", -b, a],
          ["P", p, q],
        ],
      ),
    "Gli assi usano la stessa scala. Proietta P su ciascuna direzione della base.",
  ];
}
function relation(m, n) {
  return sheet(
    "Prodotto cartesiano",
    ["A × B", ...seq(n, (i) => "b" + (i + 1))],
    seq(m, (i) => ["a" + (i + 1), ...seq(n, () => "◇")]),
    "Ogni rombo indica una coppia possibile. In una funzione ogni riga contiene al massimo una scelta.",
  );
}
function arrayFig(v, i, struct = false) {
  return sheet(
    "Memoria iniziale",
    ["Indice", ...v.map((_, j) => j)],
    [
      [struct ? "v[i].x" : "v[i]", ...v],
      ["Puntatore", ...v.map((_, j) => (i === j ? "↑ p" : "·"))],
    ],
    "Leggi da sinistra. Un incremento del puntatore avanza di un elemento.",
  );
}
function urn(a, b) {
  return sheet(
    "Estrazioni senza reinserimento",
    ["Stato", "Rosse", "Blu", "Totale"],
    [
      ["Inizio", a, b, a + b],
      ["Dopo rossa", a - 1, b, a + b - 1],
      ["Dopo blu", a, b - 1, a + b - 1],
    ],
    "Alla seconda estrazione usa solo la riga corrispondente al primo colore.",
  );
}

function registers(x, y, t) {
  return sheet(
    "Registri a ogni fronte",
    ["Fronte", "x", "y"],
    [["Inizio", x, y], ...seq(t, (i) => [i + 1, "?", "?"])],
    "Per riempire una riga leggi entrambi i valori da quella precedente.",
  );
}
function region(a, b, f) {
  const points = seq(5, (i) =>
    seq(8, (j) => f(((j + 0.5) * a) / 8, ((4.5 - i) * b) / 5)),
  );
  const max = Math.max(...points.flat());
  let g = points
    .map((row, i) =>
      row
        .map(
          (v, j) =>
            `<rect x="${58 + 33 * j}" y="${12 + 24 * i}" width="32" height="23" fill="var(--accent)" opacity="${0.1 + (0.85 * v) / max}"/>`,
        )
        .join(""),
    )
    .join("");
  g +=
    path("M56 11V134H325", "axis") +
    text(42, 19, b) +
    text(42, 139, 0) +
    text(322, 151, a) +
    text(56, 151, 0) +
    text(339, 138, "x") +
    text(28, 16, "y");
  return [
    "Regione di integrazione",
    graph("Mappa di intensità dell’integranda", 159, g),
    "Il colore più intenso indica un valore maggiore al centro della cella. Gli assi hanno scale indipendenti.",
  ];
}
function terms(start, f) {
  return bars(
    "Primi termini",
    seq(6, (i) => [start + i, f(start + i)]),
    ["k", "Termine ≈"],
    "Ogni barra rappresenta un singolo termine prima della somma.",
  );
}
function powerPlot(t, a, b) {
  const width = 1 / (a * (t + 1) + b);
  return curve(
    "Potenza a esponente variabile",
    (x) => (x - t) ** (a * x + b),
    t + 1 - width,
    t + 1 + width,
    "Grafico locale sul ramo con base positiva. Leggi la pendenza intorno al punto centrale.",
  );
}
const gap =
  "Il cerchio vuoto indica il punto escluso dalla funzione originale. Confronta i due lati.";
function binary32() {
  return sheet(
    "Formato binary32",
    ["Campo", "Posizioni", "Bit"],
    [
      ["Segno", "31", 1],
      ["Esponente", "30…23", 8],
      ["Frazione", "22…0", 23],
    ],
    "Per un numero normalizzato l’1 iniziale non è scritto nel campo frazione.",
  );
}
function kmap(n, power) {
  // Gray ordering places each chosen power-of-two prefix in one rectangle.
  const gray = ["00", "01", "11", "10"];
  const rows = n === 3 ? ["0", "1"] : gray;
  const levels = 2 ** Math.max(0, n - 4);
  const perPlane = 2 ** Math.min(power, 4);
  let g = "";
  for (let i = 0; i < rows.length; i++) {
    g += text(61, 56 + i * 29, rows[i]);
    for (let j = 0; j < 4; j++) {
      const hit = 4 * i + j < perPlane;
      g +=
        `<rect class="${hit ? "chosen" : "free"}" x="${88 + j * 59}" y="${37 + i * 29}" width="55" height="26" rx="4"/>` +
        text(
          115 + j * 59,
          55 + i * 29,
          hit ? "1" : "·",
          "middle",
          hit ? "white" : "var(--muted)",
        );
    }
  }
  g +=
    text(53, 23, n === 3 ? "A / BC" : "AB / CD") +
    gray.map((v, j) => text(115 + j * 59, 23, v)).join("");
  const note =
    levels === 1
      ? "Le celle scelte sono evidenziate. Le altre restano libere."
      : `Primo piano di ${levels}. Il gruppo occupa la stessa regione su ${2 ** power / perPlane} piani adiacenti.`;
  return [
    "Karnaugh · esempio di gruppo",
    graph("Esempio valido in codice Gray", 43 + 29 * rows.length, g),
    note + " Tra due intestazioni vicine cambia un solo bit.",
  ];
}
function remainders(n, top) {
  return sheet(
    "Classi di resto",
    ["Resto", "Primo valore", "Passo successivo"],
    seq(Math.min(4, n), (j) => [j, j, j + n <= top ? j + n : "Fuori insieme"]),
    "Ogni classe procede a passi di " +
      n +
      ". Sono mostrate solo le prime classi.",
  );
}
function division(a, b) {
  return sheet(
    "Divisioni successive",
    ["Dividendo", "Divisore", "Resto"],
    [
      [a, b, "r₁"],
      [b, "r₁", "…"],
    ],
    "Sostituisci il resto al divisore solo se è diverso da zero. Fermati al primo resto nullo.",
  );
}
function memory(n, k) {
  return sheet(
    "Indirizzi relativi",
    ["Posizione", "Scarto in byte"],
    [
      ["p", 0],
      ["p + 1", 4],
      ["p + " + k, "?"],
    ],
    `L’array ha ${n} elementi. Ogni passo del puntatore avanza di un int.`,
  );
}

function advancedFigure({ id, values: [a, b, c, d, e, ...r] }) {
  const [x, y, z, w, v] = r;
  switch (id) {
    case 0:
      return sheet(
        "Righe del sistema",
        ["Riga", "x", "y", "z", "Termine"],
        [
          ["R₁", 1, a, b, z],
          ["R₂", x, x * a + 1, x * b + c, x * z + w],
          ["R₃", 0, y, y * c + e, v],
        ],
        "Applica la stessa operazione all’intera riga, compresa l’ultima colonna.",
      );
    case 1:
    case 2:
    case 5:
    case 62:
      return sheet(
        "Sistema con parametro",
        ["Riga", "x", "y", "z", "Termine"],
        [
          ["R₁", 1, b, c, d],
          ["R₂", 0, "t−" + a, x, e],
          ["R₃", 0, 0, y ? 1 : "t−" + a, y ? 0 : z],
        ],
        "Sostituisci t prima di cercare i pivot.",
      );
    case 3:
    case 4:
    case 65:
      return sheet(
        "Sistema associato",
        ["Riga", "x", "y", "Termine"],
        [
          ["R₁", a, 1, x],
          ["R₂", a * b - e, b, y],
        ],
        "Il termine noto resta all’esterno della matrice dei coefficienti.",
      );
    case 6:
    case 7:
    case 8:
    case 66:
      return vectors(a, b, x, y);
    case 9:
    case 10:
    case 61:
      return sheet(
        "Matrice A − λI",
        ["Riga", 1, 2, 3],
        [
          ["R₁", a + "−λ", x, c],
          ["R₂", 0, a + "−λ", d],
          ["R₃", 0, 0, a + e + "−λ"],
        ],
        "Per ogni autovalore sostituisci λ e confronta le righe rimaste.",
      );
    case 11:
    case 13:
    case 14:
    case 15:
      return bus(x, y, z);
    case 12:
      return kmap(x, y);
    case 17:
      return sheet(
        "Dati del controllore",
        ["Parte", "Grandezza", "Valore"],
        [
          ["FSM", "Stati", w],
          ["Mappa", "Variabili", x],
          ["Gruppo", "Celle", 2 ** y],
        ],
        "Distingui i bit di stato dagli ingressi della mappa.",
      );
    case 16:
      return binary32();
    case 18:
    case 63:
      return wave(x, y);
    case 19:
    case 20:
      return registers(x, y, z);
    case 21:
    case 64:
      return sheet(
        "Registri iniziali",
        ["Dato", "Valore"],
        [
          ["Indirizzo LEA", x],
          ["Offset", y],
          ["R0", w],
          ["R2", -z],
        ],
        "Dopo ogni ADD su R2 verifica il segno del nuovo valore.",
      );
    case 22:
    case 67:
      return pipeline(e, a * b + 12);
    case 23:
    case 68:
      return sheet(
        "Traduzione e cache",
        ["Livello", "Grandezza", "Valore"],
        [
          ["Virtuale", "Indirizzo", x],
          ["Pagina", "Byte", y],
          ["Fisico", "Frame", z],
          ["Cache", "Byte/blocco", w],
          ["Cache", "Insiemi", v],
        ],
        "Mantieni l’offset nella pagina quando passi all’indirizzo fisico.",
      );
    case 24:
    case 25:
      return sheet(
        "Coda FCFS",
        ["Ordine", "Arrivo", "Durata"],
        [
          ["Originale", "0 ms", a + " ms"],
          ["Ogni figlio", "0 ms", b + " ms"],
        ],
        "Tutti i figli sono già pronti. Metti in coda i processi creati dalle fork.",
      );
    case 26:
    case 30:
    case 70:
      return powerPlot(x, b, d);
    case 27:
    case 31:
    case 69: {
      const t = 1 / Math.max(a, b);
      return curve(
        "Comportamento di g vicino a zero",
        (u) => Math.expm1(a * u) - a * u + x * (1 - Math.cos(b * u)),
        -t,
        t,
        "Confronta g a destra e a sinistra di zero prima di svilupparla in serie.",
      );
    }
    case 28:
    case 29: {
      const t = ((y * y) / a) * 0.77;
      return curve(
        "Discontinuità eliminabile",
        (u) => a / (Math.sqrt(y * y + a * (u - x)) + y),
        x - t,
        x + t,
        gap,
        { hole: x },
      );
    }
    case 32:
      return curve(
        "Studio della cubica",
        (u) => (u - x) ** 3 - 3 * a * a * (u - x) + b,
        x - 1.9 * a,
        x + 1.9 * a,
        "Verifica i cambi di monotonia calcolando il segno della derivata.",
      );
    case 33:
    case 71:
      return curve(
        "Funzione integranda",
        (u) => (a * u * u + b * u + d) * Math.exp(u),
        -2,
        1,
        "Dopo aver trovato la primitiva, controlla che la sua derivata coincida con questa funzione.",
      );
    case 34:
      return terms(e, (k) => a * (x / (b + 1)) ** k);
    case 35:
    case 36:
      return region(1, 1, (u, v) => a * u * u + b * u * v + c * v * v);
    case 37:
    case 43:
      return inter(a + e, b + e, e, "C", "Verilog");
    case 38:
    case 72:
      return relation(x, y);
    case 39:
    case 42:
      return remainders(a + e, (a + e) * c + b);
    case 41:
    case 44:
      return division(a * e, b * e);
    case 40:
    case 73:
    case 74:
      return sheet(
        "Ciclo interno",
        ["i", "Ripetizioni", "Addendo"],
        seq(Math.min(4, a + e), (j) => [j + 1, j + 1, j + 1]),
        "Primi giri del ciclo. Moltiplica le ultime due colonne prima di aggiornare s.",
      );
    case 45:
    case 46:
      return sheet(
        "Traccia del ciclo",
        ["Momento", "v", "s"],
        [
          ["Inizio", a * b + c, 0],
          ["Dopo i = 0", "?", "?"],
          ["Dopo i = 1", "?", "?"],
        ],
        "Aggiorna prima la somma e poi v. In C la divisione tra interi tronca verso zero.",
      );
    case 47:
    case 50:
    case 51:
    case 75:
      return arrayFig(r.slice(1), x, true);
    case 48:
      return sheet(
        "Chiamate ricorsive",
        ["n", "Valore", "Chiamate"],
        [[0, a, 1], [1, b, 1], ...seq(x - 1, (j) => [j + 2, "?", "?"])],
        "Conta anche la chiamata corrente oltre ai due rami figli.",
      );
    case 49:
      return sheet(
        "Buffer di destinazione",
        ["Dato", "Byte"],
        [
          ["Capacità", a + b + c + 1],
          ["Caratteri iniziali", a],
          ["Caratteri da accodare", b + c + e],
        ],
        "Riserva un byte al terminatore nullo.",
      );
    case 52:
    case 53:
    case 76:
      return freq([a, b, c, d, a + c, b + d]);
    case 54:
    case 55:
    case 77:
      return urn(a, b);
    case 56: {
      let p = (1 - 1 / y) ** x;
      return bars(
        "Distribuzione binomiale",
        seq(x + 1, (k) => {
          if (k) p *= (x - k + 1) / (k * (y - 1));
          return [k, p];
        }),
        ["Successi k", "P(X = k) ≈"],
        "Le barre indicano la probabilità di ciascun numero di successi.",
      );
    }
  }
}
function basicFigure({ id, values: [a, b, c, d, ...r] }) {
  const [x, y, z] = r;
  switch (id) {
    case 0:
      return sheet(
        "Sistema lineare",
        ["Riga", "x", "y", "Termine"],
        [
          ["R₁", 1, b, a + b * c],
          ["R₂", d, d * b + 1, d * (a + b * c) + c],
        ],
        "Riduci la seconda riga usando la prima.",
      );
    case 1:
      return sheet(
        "Confronto fra righe",
        ["Riga", "I", "II", "III"],
        [
          ["R₁", 1, a, b],
          ["R₃", 1, a, "t"],
        ],
        "Confronta le ultime componenti prima di sottrarre le righe.",
      );
    case 2:
      return sheet(
        "Sistema lineare",
        ["Riga", "x", "y", "Termine"],
        [
          ["R₁", 1, b, a],
          ["R₂", c, b * c, a * c + x],
        ],
        "Confronta i rapporti dei coefficienti, poi considera i termini noti.",
      );
    case 3:
      return sheet(
        "Segni dei cofattori",
        ["Riga", 1, 2, 3],
        [
          [1, "+", "−", "+"],
          [2, "−", "+", "−"],
          [3, "+", "−", "+"],
        ],
        "Scegli una riga con molti zeri. Il segno dipende dalla posizione dell’elemento.",
      );
    case 4:
      return sheet(
        "Gauss–Jordan",
        ["Riga", "A₁", "A₂", "I₁", "I₂"],
        [
          [1, 1, b, 1, 0],
          [2, a, a * b + 1, 0, 1],
        ],
        "Trasforma il blocco di sinistra nell’identità mantenendo unite le righe.",
      );
    case 6:
      return sheet(
        "Coordinate canoniche",
        ["Vettore", "x", "y"],
        [
          ["u", 1, 0],
          ["v", a, 1],
          ["P", b + a * c, c],
        ],
        "Trova due pesi che ricostruiscano P a partire da u e v.",
      );
    case 8:
      return sheet(
        "Componenti da proiettare",
        ["Vettore", "x", "y", "z"],
        [
          ["u", 1, 1, 0],
          ["v", a + b, a - b, c],
        ],
        "Moltiplica le componenti sulla stessa colonna prima di sommare.",
      );
    case 11:
    case 14:
      return bus(bits(x), bits(y), z);
    case 12:
      return kmap(3 + x, 1 + y);
    case 13:
      return sheet(
        "Selezione dei MUX",
        ["Selettore", "A", "B"],
        seq(4, (i) => [bits(i).slice(2), r[2 + i], ["A", "NOT A", 1, 0][i]]),
        "Usa prima il selettore di A, poi quello di B.",
      );
    case 16:
      return binary32();
    case 18:
      return wave("101", "101" + r.join(""));
    case 63:
      return wave(
        "101",
        r.slice(0, 5).join("") + "10101" + r.slice(5).join(""),
      );
    case 19:
      return sheet(
        "Registro R",
        ["Momento", "R"],
        [
          ["Caricamento", a],
          ["Dopo un ciclo", a + " + " + c],
          ["Dopo " + b + " cicli", "?"],
        ],
        "L’operazione di caricamento precede gli aggiornamenti.",
      );
    case 20:
      return registers(a, b, 1);
    case 22:
      return pipeline(a, b);
    case 23:
      return sheet(
        "Dati della cache",
        ["Grandezza", "Valore"],
        [
          ["Indirizzo", a * b * 11 + c],
          ["Byte per blocco", 2 ** (x + 2)],
          ["Insiemi", 2 ** (y + 1)],
        ],
        "Dividi per la dimensione del blocco prima di trovare l’indice.",
      );
    case 25:
      return [
        "Coda FCFS",
        `<div class="queue">${[a, b, c].map((v, i) => `<span style="flex:${v}">${"ABC"[i]}</span>`).join("")}</div>` +
          table(["Processo", "A", "B", "C"], [["Durata (ms)", a, b, c]]),
        "L’attesa di C si conclude quando inizia la sua esecuzione.",
      ];
    case 26:
      return curve(
        "Dominio del logaritmo",
        (u) => Math.log(a * (u - b)),
        b + 0.025,
        b + 3,
        "Osserva il comportamento vicino al bordo sinistro del dominio.",
      );
    case 27:
      return bars(
        "Successione",
        seq(7, (i) => {
          const n = 2 ** i;
          return [n, (a * n * n + b * n) / (n * n + c)];
        }),
        ["n", "Valore ≈"],
        "L’indice raddoppia a ogni barra. Confronta i valori per n crescente.",
      );
    case 28: {
      const t = (0.4 * b) / a;
      return curve(
        "Limite in zero",
        (u) => (2 * a * b) / (Math.sqrt(b * b + 2 * a * b * u) + b),
        -t,
        t,
        gap,
        { hole: 0 },
      );
    }
    case 29:
      return curve("Punto escluso", (u) => u + a, a - 3, a + 3, gap, {
        hole: a,
      });
    case 30:
      return curve(
        "Derivata del logaritmo",
        (u) => Math.log(a * b * u + b),
        -0.85 / a,
        0.85 / a,
        "Stima la pendenza della curva nell’origine delle ascisse, poi usa la regola della catena.",
      );
    case 31:
      return curve(
        "Rapporto incrementale di ordine due",
        (u) =>
          Math.abs(u) < 1e-10
            ? 2 * a * a
            : (Math.expm1(2 * a * u) - 2 * a * u) / (u * u),
        -0.5 / a,
        0.5 / a,
        gap,
        { hole: 0 },
      );
    case 32:
      return curve(
        "Andamento della parabola",
        (u) => u * u - 2 * a * u + b,
        -0.25 * a,
        2.25 * a,
        "Individua il cambio di monotonia e verificalo con la derivata.",
      );
    case 33:
      return curve(
        "Area di integrazione",
        (u) => 2 * a * u + c,
        0,
        b,
        "Il riempimento mostra la regione compresa tra la retta e l’asse x.",
        { area: true },
      );
    case 34:
      return terms(0, (k) => (b * (a - 1)) / a ** k);
    case 35:
      return curve(
        "Sezione con y fissata",
        (u) => a * u * u + b * c * u,
        -1,
        3,
        "Con y costante, la pendenza in x = 1 dà la prima componente del gradiente.",
      );
    case 36:
      return region(a, b, (u) => 2 * c * u);
    case 37:
      return inter(a + c, b + c, c, "A", "B");
    case 38:
      return relation((a % 5) + 1, (b % 6) + 1);
    case 39:
      return remainders(a, a * b + c);
    case 41:
      return division(a * c, b * c);
    case 46:
      return sheet(
        "Rami del ciclo",
        ["i", "Pari?", "Operazione"],
        seq(Math.min(a, 4), (j) => [
          j + 1,
          j % 2 ? "Sì" : "No",
          j % 2 ? "s += " + (j + 1) : "—",
        ]),
        "Primi passi. Parti dalla somma iniziale indicata dal codice.",
      );
    case 48:
      return sheet(
        "Pila delle chiamate",
        ["Chiamata", "Attende"],
        [
          ["f(" + a + ")", b + " + f(" + (a - 1) + ")"],
          ["f(" + (a - 1) + ")", b + " + f(" + (a - 2) + ")"],
          ["f(0)", c],
        ],
        "Le prime due chiamate attendono il ritorno. Il caso base è mostrato in fondo.",
      );
    case 49:
      return sheet(
        "Stringa concatenata",
        ["Segmento", "Lunghezza"],
        [
          ["Prima stringa", a],
          ["Seconda stringa", b],
          ["Fine", "NUL"],
        ],
        "Il terminatore dell’intera stringa si conta una sola volta.",
      );
    case 50:
      return memory(a + b, a);
    case 51:
      return sheet(
        "Alias e macro",
        ["Simbolo", "Prima dell’operazione"],
        [
          ["K", a],
          ["v.x", b],
          ["p", "&amp;v"],
        ],
        "Il puntatore e il nome della struttura permettono di accedere allo stesso campo.",
      );
    case 52:
      return bars(
        "Frequenze assolute",
        [
          [a, b],
          [a + 3 * c, 2 * b],
        ],
        ["Valore", "Conteggio"],
        "Pesa ogni osservazione con la sua frequenza.",
      );
    case 53:
      return freq([a - b, a + b]);
    case 55:
      return bars(
        "Messaggi segnalati",
        [
          ["Spam", a],
          ["Regolari", b],
        ],
        ["Tipo", "Messaggi"],
        "Il gruppo di riferimento comprende soltanto i messaggi segnalati.",
      );
    case 65:
      return sheet(
        "Primo prodotto riga per colonna",
        ["Posizione", 1, 2],
        [
          ["Riga 1 di A", a, b],
          ["Colonna 1 di B", d, 2],
        ],
        "Moltiplica i valori allineati e somma i prodotti per ottenere la prima entrata.",
      );
    case 66:
      return [
        "Distanza tra due punti",
        graph(
          "Triangolo rettangolo con ipotenusa PQ",
          185,
          path("M125 20V164H233", "axis") +
            path("M125 20L233 164", "curve") +
            text(105, 20, "P") +
            text(247, 169, "Q") +
            text(111, 94, "Δy") +
            text(179, 180, "Δx"),
        ),
        "I cateti rappresentano gli spostamenti orizzontale e verticale. La distanza è la lunghezza di PQ.",
      ];
    case 67:
      return sheet(
        "Classi di istruzioni",
        ["Classe", "Milioni", "Cicli per istr."],
        [
          ["A", a, 1],
          ["B", b, c + 1],
        ],
        "Le due classi vengono eseguite alla stessa frequenza.",
      );
    case 68: {
      const size = 2 ** (8 + x);
      return sheet(
        "Memoria paginata",
        ["Dato", "Valore"],
        [
          ["Indirizzo virtuale", a * size + c * 5 + d],
          ["Byte per pagina", size],
          ["Frame", b],
        ],
        "La pagina cambia durante la traduzione. Lo scarto interno resta lo stesso.",
      );
    }
    case 69:
      return curve(
        "Logaritmo della potenza",
        (u) =>
          Math.abs(u) < 1e-10 ? (a * b) / c : (b * Math.log1p(a * u)) / (c * u),
        -0.75 / a,
        0.75 / a,
        gap,
        { hole: 0 },
      );
    case 70:
      return powerPlot(0, a, b);
    case 71:
      return curve(
        "Area di integrazione",
        (u) => (a * u + b) * Math.exp(u),
        0,
        1,
        "La regione evidenziata corrisponde all’integrale definito.",
        { area: true },
      );
    case 72:
      return relation(2 + x, 1 + y);
    case 74:
      return sheet(
        "Ciclo triangolare",
        ["i", "Valori di j", "Addendo"],
        seq(Math.min(4, a), (j) => [j, seq(j + 1, (i) => i).join(" · "), b]),
        "Ogni valore di j corrisponde a un’esecuzione del corpo interno.",
      );
    case 75:
      return arrayFig([a, b, c, d], 1);
    case 76:
      return freq([a, b, c, d, a + c, b + d]);
    case 77:
      return urn(a, b);
  }
}
export function illustrations(x) {
  const list = (x.figures || [])
    .map((obj, i) => {
      const chart = obj.advanced ? advancedFigure(obj) : basicFigure(obj);
      if (!chart) return "";
      const [title, body, note] = chart;
      return `<figure class="studyFigure"><figcaption>${x.figures.length > 1 ? "Quesito " + "AB"[i] + " · " : ""}${title}</figcaption>${body}<p>${note}</p></figure>`;
    })
    .join("");
  return list ? `<div class="illustrations">${list}</div>` : "";
}
