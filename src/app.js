import { method, route, detail } from "./methods.js";
import { illustrations } from "./figures.js";
import { calculate, fmt as calcFmt } from "./calculator.js";
import { fresh, exercise, replay, assess, asParts } from "./coach.js";
import { extras } from "./formulas.js";
import {
  clockState,
  validDuration,
  resetClock,
  settle,
  remaining,
  pauseOrStart,
  phases,
} from "./pomodoro.js";
import { courses as C, topics as T, task, calendar } from "./data";
import katex from "katex";
import clean from "dompurify";
import { unzipSync } from "fflate";
import { EditorView, basicSetup } from "codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { StreamLanguage } from "@codemirror/language";
import { verilog } from "@codemirror/legacy-modes/mode/verilog";
import { oneDark } from "@codemirror/theme-one-dark";
import {
  Boxes,
  Cpu,
  ChartSpline,
  Braces,
  CodeXml,
  ChartNoAxesColumn,
  Languages,
  LayoutDashboard,
  BookOpen,
  LibraryBig,
  Dumbbell,
  CalendarDays,
  SquareTerminal,
  NotebookPen,
  Sigma,
  FolderOpen,
  Timer,
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  X,
  Settings,
  Plus,
  Clock3,
  Check,
  Trash2,
  Bookmark,
  Activity,
  Search,
  GraduationCap,
  ArrowLeft,
  Lightbulb,
  Download,
  Upload,
  Star,
  Calculator,
  Table2,
  PanelsTopLeft,
  FlaskConical,
} from "lucide";
const icons = {
  Boxes,
  Cpu,
  ChartSpline,
  Braces,
  CodeXml,
  ChartNoAxesColumn,
  Languages,
  LayoutDashboard,
  BookOpen,
  LibraryBig,
  Dumbbell,
  CalendarDays,
  SquareTerminal,
  NotebookPen,
  Sigma,
  FolderOpen,
  Timer,
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  X,
  Settings,
  Plus,
  Clock3,
  Check,
  Trash2,
  Bookmark,
  Activity,
  Search,
  GraduationCap,
  ArrowLeft,
  Lightbulb,
  Download,
  Upload,
  Star,
  Calculator,
  Table2,
  PanelsTopLeft,
  FlaskConical,
};
const $ = (q) => document.querySelector(q),
  $$ = (q) => Array.from(document.querySelectorAll(q)),
  main = $("main"),
  dlg = $("dialog");
const esc = (x) =>
  String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const I = (k, w = 19) =>
  `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[
    k
  ]
    .map(
      ([tag, attr]) =>
        `<${tag} ${Object.entries(attr)
          .map(([k, v]) => k + '="' + v + '"')
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
const B = (s, action, cl = "", title = "") =>
  `<button class="${cl}" onclick="${action}" title="${esc(title)}" ${title ? 'aria-label="' + esc(title) + '"' : ""}>${s}</button>`;
const math = (x) =>
    katex.renderToString(x, { throwOnError: false, strict: false }),
  rich = (x) =>
    String(x)
      .split("$")
      .map((s, i) => (i % 2 ? math(s) : esc(s)))
      .join(""),
  formula = (t) => `<div class="math">${math(t.formula)}</div>`;
const chip = (i) =>
  `<span class="ic" style="--c:${C[i][5]}">${I(C[i][6], 23)}</span>`;
const map = (l, f) => l.map(f).join(""),
  now = () => Date.now(),
  date = (d = new Date()) =>
    [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, 0),
      String(d.getDate()).padStart(2, 0),
    ].join("-");
let db = {
  history: [],
  stats: {},
  notes: [],
  stars: [],
  examlog: [],
  events: [],
  last: 0,
  mins: {},
  name: "Xuan",
  ...JSON.parse(localStorage.axiom || "{}"),
};
let flash = null,
  challenge = 0;
let page = "home",
  co = T[db.last].course,
  id = db.last,
  mode = 0,
  level =
    Number.isInteger(db.level) && db.level >= 1 && db.level <= 7 ? db.level : 3,
  seed = 1,
  show = 0,
  tried = false,
  help = false,
  start,
  exam = null,
  review = null,
  ed,
  lang = db.lang || "C",
  stopper,
  toastT,
  note = 0,
  reader,
  pg = 1,
  activeFile,
  session = 0;
const save = () => {
    try {
      localStorage.axiom = JSON.stringify(db);
    } catch {
      toast("Spazio esaurito. Esporta i dati.");
    }
  },
  toast = (s) => {
    let e = $("#message");
    e.textContent = s;
    e.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => e.classList.remove("on"), 3600);
  };
const nav = [
  ["home", "Panoramica", "LayoutDashboard"],
  ["courses", "Materie", "BookOpen"],
  ["theory", "Teoria", "LibraryBig"],
  ["practice", "Allenamento", "Dumbbell"],
  ["exam", "Sessioni ed esami", "CalendarDays"],
  ["formula", "Formulario", "Sigma"],
  ["calc", "Calcolatrice", "Calculator"],
  ["lab", "Laboratorio", "SquareTerminal"],
  ["notes", "Quaderno", "NotebookPen"],
  ["docs", "Materiali", "FolderOpen"],
  ["report", "Progressi", "Activity"],
  ["settings", "Impostazioni", "Settings"],
];
const topics = (i) =>
    T.filter((t) => t.course == i).sort(
      (a, b) =>
        a.part.localeCompare(b.part) ||
        Number(a.unit.startsWith("Prove")) -
          Number(b.unit.startsWith("Prove")) ||
        T.findIndex((t) => t.course === a.course && t.unit === a.unit) -
          T.findIndex((t) => t.course === b.course && t.unit === b.unit),
    ),
  master = (t) => db.stats[t.id]?.streak > 0,
  done = (i) => topics(i).filter(master).length;
const select = (arr, v, action) =>
  `<select aria-label="Selezione" onchange="${action}">${map(arr, (x, i) => `<option value="${i}" ${i == v ? "selected" : ""}>${esc(x)}</option>`)}</select>`;
const courses = () =>
  select(
    C.map((c) => c[0]),
    co,
    "co=+this.value;render()",
  );
const head = (title, desc = "", right = "") =>
  `<div class="row spread wrap heading"><div><h1>${title}</h1>${desc ? "<p>" + desc + "</p>" : ""}</div>${right}</div>`;
const box = (x, cls = "") => `<section class="${cls}">${x}</section>`;
const tabs = (l, v, f) =>
  `<div class="tabs">${map(l, (t, i) => B(t, f(i), i === v ? "sel" : ""))}</div>`;
const line = (a, b) =>
  `<div class="line"><i style="width:${(100 * a) / b}%"></i></div>`;
function go(p, i) {
  if (p === "calc") return openCalc();
  if (exam) {
    document.body.classList.remove("open");
    toast("Consegna o termina la simulazione prima di uscire.");
    return;
  }
  if (p === "exam" && page !== "exam") review = null;
  if (i != null) co = i;
  flash = null;
  page = p;
  timerModal.close();
  dlg.close();
  document.body.classList.remove("open");
  render();
  window.scrollTo(0, 0);
}
function learn(i) {
  theoryOrigin = page === "theory" || (page === "learn" && theoryOrigin);
  db.last = id = i;
  save();
  go("learn", T[i].course);
}
function render() {
  ed?.destroy();
  ed = null;
  stopper?.();
  stopper = null;

  const selected =
    {
      learn: theoryOrigin ? "theory" : "courses",
      topic: "courses",
      train: "practice",
      tools: "lab",
    }[page] || page;
  $("aside").innerHTML =
    `<div class="brand"><img src="logo.png" width="36" height="36" alt="">Axiom</div><small>STUDIO</small>${map(nav, ([p, t, k], i) => (i === 5 ? "<small>STRUMENTI</small>" : "") + B(I(k) + t, `go('${p}')`, p == selected ? "active" : ""))}<div class="by"><b>AXIOM</b> &nbsp; 1.3<br>Sviluppata da Wu Xuan</div>`;
  $("header").innerHTML =
    B(I("Menu"), "document.body.classList.toggle('open')", "mobile", "Menu") +
    `<button class="tinyBrand" aria-label="Panoramica" onclick="go('home')"><img src="logo.png" width="27" height="27" alt=""><b>Axiom</b></button><strong>Informatica <span>/</span> 1° anno</strong><div class="push"></div>` +
    B(I("Search"), "search()", "", "Cerca") +
    B(
      I("Calculator"),
      "openCalc()",
      "openCalculator",
      "Calcolatrice scientifica",
    ) +
    B(
      I(db.dark ? "Sun" : "Moon"),
      "applyTheme(db.dark?'light':'dark')",
      "themeToggle",
      "Tema",
    ) +
    B(I("Timer") + '<b class="clock"></b>', "timerBox()", "pomo", "Pomodoro") +
    B(
      esc(db.name.slice(0, 1).toUpperCase()),
      "go('settings')",
      "avatar",
      "Profilo",
    );
  $("nav").innerHTML = map([0, 1, 2, 3, 5], (i) => {
    const [key, label, icon] = nav[i];
    return B(
      I(icon, 20) + ["Home", "Materie", "Teoria", "Esercizi", "", "Formule"][i],
      `go('${key}')`,
      selected === key ? "active" : "",
      label,
    );
  });
  main.className = page;
  main.innerHTML = {
    home,
    courses: subjects,
    theory: theoryLibrary,
    topic,
    learn: lesson,
    practice,
    train,
    exam: exams,
    report,
    formula: forms,
    settings,
    lab,
    notes,
    docs,
    tools,
  }[page]();
  applyTheme();
  if (page === "theory") theoryResults();
  if (page === "formula") filterForms(formPage);
  if (page === "courses" || page === "home")
    for (const e of $$(".card"))
      e.style.setProperty(
        "--subjectTone",
        e.querySelector(".ic")?.style.getPropertyValue("--c") || "var(--tone)",
      );
  if (page === "lab") editor();
  if (page === "docs") listFiles();
  if (page === "train" && matchMedia("(pointer:fine)").matches)
    $("#answer").focus({ preventScroll: true });
  if (page === "tools") plot();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    main.animate(
      [
        { opacity: 0.55, transform: "translateY(6px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 215, easing: "ease-out" },
    );
  tick();
}
main.addEventListener("input", ({ target }) => {
  if (!target.matches(".explore input")) return;
  const [x, y, t, v] = JSON.parse(target.dataset.points)[+target.value];
  const dot = target.closest("figure").querySelector(".probe");
  dot.setAttribute("cx", x);
  dot.setAttribute("cy", y);
  dot.setAttribute("opacity", v === "non definita" ? 0 : 1);
  target.nextElementSibling.textContent = `x ≈ ${t} · y ${v === "non definita" ? "" : "≈ "}${v}`;
});
let expression = "",
  lastValue = 0,
  angle = "RAD",
  calcLog = [],
  lastInput = null;
document.addEventListener("focusin", (e) => {
  if (e.target.matches(".partAnswer")) lastInput = e.target;
});
function openCalc() {
  if ($("dialog[open]")) return;
  document.body.classList.remove("open");
  const keys = [
    "sin",
    "cos",
    "tan",
    "ln",
    "log",
    "asin",
    "acos",
    "atan",
    "√",
    "∛",
    "π",
    "e",
    "x²",
    "xʸ",
    "n!",
    "(",
    ")",
    "%",
    "AC",
    "⌫",
    "7",
    "8",
    "9",
    "÷",
    "|x|",
    "4",
    "5",
    "6",
    "×",
    "eˣ",
    "1",
    "2",
    "3",
    "−",
    "1/x",
    "0",
    ",",
    "Ans",
    "+",
    "=",
  ];
  const targets = $$(".partAnswer[data-numeric]");
  const selected = targets.includes(lastInput)
    ? lastInput
    : targets.find((el) => !el.value) || targets[0];
  dlg.className = "calculator";
  dlg.setAttribute("aria-label", "Calcolatrice scientifica");
  dlg.innerHTML = `<div class="row spread"><h2>Calcolatrice</h2>${B(I("X"), "this.closest('dialog').close()", "", "Chiudi")}</div>
 <div class="calcScreen"><div class="row spread"><small>SCIENTIFICA</small><div class="angles">${["RAD", "DEG"].map((a) => `<button aria-pressed="${a === angle}" title="${a === "DEG" ? "Gradi" : "Radianti"}">${a}</button>`).join("")}</div></div>
 <input id="expression" maxlength="180" inputmode="text" autocomplete="off" spellcheck="false" aria-label="Espressione" placeholder="0" value="${esc(expression)}">
 <output id="result" aria-live="polite"></output></div>
 <div class="keys">${map(keys, (k, i) => `<button class="${k === "=" ? "primary" : k === "AC" || k === "⌫" ? "erase" : i < 15 ? "functionKey" : ["+", "−", "×", "÷"].includes(k) ? "operator" : ""}" data-key="${k}">${k}</button>`)}</div>
 ${targets.length ? `<div class="insert row"><select aria-label="Campo di destinazione">${map(targets, (el, i) => `<option value="${i}" ${el === selected ? "selected" : ""}>${esc(el.parentElement.querySelector("span").textContent)}</option>`)}</select><button class="primary">Inserisci</button></div>` : ""}
 <details class="calcPast"><summary>Cronologia</summary><div></div></details><p class="calcHelp">RAD usa radianti, DEG usa gradi. log è in base 10, ln in base e. % divide per 100. Ans richiama l’ultimo risultato confermato con =.</p>`;
  const field = $("#expression"),
    result = $("#result");
  let confirmed = false;
  function history() {
    const list = $(".calcPast div");
    list.innerHTML = calcLog.length
      ? map(
          calcLog,
          ([q, v, a]) =>
            `<button><small>${a}</small><span>${esc(q)}</span><b>${calcFmt(v)}</b></button>`,
        )
      : "<p>Premi = per salvare un calcolo in questa sessione.</p>";
    $$(".calcPast button").forEach(
      (el, i) =>
        (el.onclick = () => {
          field.value = calcFmt(calcLog[i][1]);
          confirmed = false;
          preview();
          $(".calcPast").open = false;
        }),
    );
  }
  function preview(commit = false) {
    expression = field.value;
    result.classList.remove("invalid");
    if (!expression.trim()) {
      result.textContent = "0";
      return;
    }
    try {
      const val = calculate(expression, angle === "DEG", lastValue);
      result.textContent = calcFmt(val);
      if (commit) {
        calcLog.unshift([expression, val, angle]);
        calcLog.length = Math.min(12, calcLog.length);
        history();
        lastValue = val;
        confirmed = true;
        expression = calcFmt(val);
      }
      return val;
    } catch (error) {
      result.textContent = commit ? error.message : "…";
      result.classList.add("invalid");
    }
  }
  field.oninput = () => {
    confirmed = false;
    preview();
  };
  field.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      if (!confirmed) preview(true);
    }
  };
  $$(".angles button").forEach(
    (btn) =>
      (btn.onclick = () => {
        angle = btn.textContent;
        for (const b of $$(".angles button"))
          b.setAttribute("aria-pressed", b === btn);
        confirmed = false;
        preview();
      }),
  );
  for (const b of $$(".keys button"))
    b.onclick = () => {
      const k = b.dataset.key;
      if (k === "=") {
        if (!confirmed) preview(true);
        return;
      }
      if (confirmed && !["⌫", "AC"].includes(k)) {
        field.value = ["+", "−", "×", "÷", "x²", "xʸ", "n!", "%"].includes(k)
          ? "Ans"
          : "";
      }
      confirmed = false;
      const s = field.selectionStart,
        t = field.selectionEnd;
      if (k === "AC") field.value = "";
      else if (k === "⌫")
        field.setRangeText("", s === t ? Math.max(0, s - 1) : s, t, "end");
      else {
        const op =
          {
            "x²": "^2",
            xʸ: "^",
            "n!": "!",
            eˣ: "exp(",
            "1/x": "1/(",
            "|x|": "abs(",
          }[k] ?? (/^(a?(sin|cos|tan)|ln|log|√|∛)$/.test(k) ? k + "(" : k);
        const text =
          op.endsWith("(") && s !== t ? op + field.value.slice(s, t) + ")" : op;
        if (field.value.length - (t - s) + text.length <= field.maxLength)
          field.setRangeText(text, s, t, "end");
      }
      field.scrollLeft = field.scrollWidth;
      preview();
    };
  if (targets.length)
    $(".insert button").onclick = () => {
      const value = confirmed ? lastValue : preview(true);
      if (value === undefined) return;
      const dest = targets[+$(".insert select").value];
      if (!dest?.isConnected) return;
      dest.value = calcFmt(value);
      dest.dispatchEvent(new Event("input", { bubbles: true }));
      dlg.close();
      dest.focus();
    };
  history();
  preview();
  dlg.showModal();
  if (matchMedia("(pointer:fine)").matches) field.focus();
}

function search() {
  if (exam || $("dialog[open]")) return;
  dlg.innerHTML = `<div class="row"><input id="find" placeholder="Cerca tra gli argomenti" oninput="match(this.value)">${B(I("X"), "this.closest('dialog').close()", "", "Chiudi")}</div><div id="matches"></div>`;
  dlg.showModal();
  match("");
  $("#find").focus();
}
const match = (s) =>
  ($("#matches").innerHTML =
    map(
      T.filter((t) =>
        [C[t.course][0], t.title, t.unit, t.theory]
          .join(" ")
          .toLowerCase()
          .includes(s.toLowerCase()),
      ).slice(0, 10),
      (t) => B(chip(t.course) + t.title, `learn(${t.id})`, "item"),
    ) || "<p>Nessun risultato.</p>");
function cards(indices) {
  return `<div class="grid cards">${map(indices, (i) => {
    let c = C[i],
      n = topics(i).length,
      d = done(i);
    return B(
      `<div class="row spread">${chip(i)}<span>${c[1]} CFU ${I("ChevronRight", 14)}</span></div><h3>${c[0]}</h3><div class="row spread sub">${d} di ${n} argomenti <b>${Math.round((100 * d) / n)}%</b></div>${line(d, n)}`,
      `go('topic',${i})`,
      "card subject-" + i,
    );
  })}</div>`;
}
let semester = 0;
const semesters = [
  "Annuali",
  "Primo semestre",
  "Secondo semestre",
  "Lingue · CLA",
];
const termIndex = ["I + II", "I", "II", "CLA"];
const termName = (v) => semesters[termIndex.indexOf(v)];
function subjects() {
  const groups = termIndex.map((v, k) =>
    C.map((_, i) => i).filter(
      (i) =>
        C[i][2] === v &&
        (semester === 0 || semester === k || (k === 0 && semester < 3)),
    ),
  );
  return (
    head("Materie", "Informatica · UniVR · 2026/27 · Matricole pari") +
    `<div class="row spread wrap catalog"><div class="row wrap">${tabs(["Tutte", "1° semestre", "2° semestre", "CLA"], semester, (i) => `chooseTerm(${i})`)}</div><b>7 materie · 60 CFU</b></div>` +
    map(groups, (g, k) =>
      g.length
        ? `<div class="heading2 row spread"><h2>${semesters[k]}</h2><span class="sub">${g.reduce((n, i) => n + C[i][1], 0)} CFU</span></div>${cards(g)}`
        : "",
    )
  );
}
function chooseTerm(i) {
  semester = i;
  render();
}
function chapters(i, practiceOnly = false) {
  const pool = topics(i);
  return map([...new Set(pool.map((t) => t.part))], (part) => {
    const list = pool.filter((t) => t.part === part);
    const units = [...new Set(list.map((t) => t.unit))];
    return (
      `<div class="heading2 row spread"><h2>${termName(part)}</h2><span class="sub">${list.length} argomenti</span></div>` +
      map(units, (name, n) => {
        const rows = list.filter((t) => t.unit === name);
        const current = rows.some((t) => t.id === db.last);
        return `<details class="chapter" ${current || n === 0 ? "open" : ""}>
          <summary><span class="chapterIndex">${String(n + 1).padStart(2, "0")}</span><b>${name}</b>
          <span class="sub">${rows.filter(master).length} / ${rows.length}</span>${I("ChevronRight", 17)}</summary>
          <div>${map(
            rows,
            (
              t,
            ) => `<div class="chapterRow">${B(I(master(t) ? "Check" : practiceOnly ? "Play" : "BookOpen", 17) + t.title, (practiceOnly ? "drill" : "learn") + "(" + t.id + ")", "lessonLink")}
          ${B(I(practiceOnly ? "BookOpen" : "Dumbbell", 17), (practiceOnly ? "learn" : "drill") + "(" + t.id + ")", "iconBtn", (practiceOnly ? "Teoria" : "Allenati") + " · " + t.title)}</div>`,
          )}</div></details>`;
      })
    );
  });
}
const pending = () =>
  T.filter((t) => db.stats[t.id]?.due <= now()).sort(
    (a, b) => db.stats[a.id].due - db.stats[b.id].due,
  );
function home() {
  let t = T[db.last],
    next = pending()[0] || t,
    indices = [...new Set([t.course, ...C.map((_, i) => i)])].slice(0, 4);
  let dat = new Date().toLocaleDateString("it-IT", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
    d = db.history.filter((h) => date(new Date(h.when)) === date());
  return (
    head(
      "Ciao, " + esc(db.name) + "!",
      dat[0].toUpperCase() + dat.slice(1) + " · Università di Verona",
    ) +
    `<div class="dash"><div><div class="hero"><img src="hero.svg"><div><small>${db.stats[t.id] ? "CONTINUA A STUDIARE" : "LEZIONE CONSIGLIATA"}</small><h2>${t.title}</h2><p>${C[t.course][0]} · ${t.part === "CLA" ? "CLA" : t.part + " semestre"}</p>${B((db.stats[t.id] ? "Riprendi" : "Inizia la lezione") + I("ArrowRight"), `learn(${t.id})`)}</div></div>
 <div class="launch">
 ${B(I("Table2", 20) + "Tabella formule", "openTable()")}
 ${B(I("Calculator", 20) + "Calcolatrice", "openCalc()")}
 </div>
 <div class="row spread heading2"><h2>Le tue materie</h2>${B("Vedi tutte " + I("ArrowRight", 16), "go('courses')", "text")}</div>${cards(indices)}</div><div class="stack">${timerCard()}
 ${box(`<h3>Oggi</h3><div class="row metric">${I("Clock3")} Tempo di studio <strong id="todayMinutes">${db.mins[date()] || 0} min</strong></div><div class="row metric">${I("Check")} Esercizi corretti <strong>${d.filter((h) => h.ok).length} / ${d.length}</strong></div><div class="row metric">${I("RotateCcw")} Da ripassare <strong>${pending().length}</strong></div>`)}
 ${B(`<span class="ic">${I("Dumbbell")}</span><div><b>${pending().length ? "Ripasso di oggi" : "Allenamento rapido"}</b><p>${next.title}</p></div>${I("ChevronRight")}`, `drill(${next.id})`, "quick")} </div></div>`
  );
}
function topic() {
  const c = C[co],
    list = topics(co),
    resume =
      list.find((t) => t.id === db.last) ||
      list.find((t) => !master(t)) ||
      list[0];
  return (
    B(I("ArrowLeft") + " Materie", "go('courses')", "text") +
    head(
      c[0],
      c[1] + " CFU · " + (c[2] === "I + II" ? "Corso annuale" : termName(c[2])),
    ) +
    box(
      `<div class="row">${chip(co)}<div class="courseStatus"><div class="row spread"><b>Il tuo percorso</b><span class="sub">${done(co)} / ${list.length}</span></div>${line(done(co), list.length)}</div></div>
 <div class="row wrap courseControls">${B(I("BookOpen", 17) + (db.last === resume.id && db.history.length ? "Continua" : "Studia"), "learn(" + resume.id + ")", "primary")}${B(I("Dumbbell", 17) + "Allenati", "go('practice')")}${B(I("Sigma", 17) + "Formule", "courseForms(" + co + ")")}${B(I("CalendarDays", 17) + "Simula", "courseExam()")}${co === 4 || co === 1 ? B(I("SquareTerminal", 17) + "Laboratorio", `openLab('${co === 4 ? "C" : "Verilog"}')`) : ""}</div>
 <details><summary>Informazioni sull’esame</summary><p>${c[3]}</p><a target="_blank" rel="noopener" href="${c[4]}">Scheda UniVR ↗</a></details>${co === 6 ? english() : ""}`,
      "courseHeader",
    ) +
    chapters(co)
  );
}
function courseExam() {
  review = null;
  if (C[co][2] === "II" && session === 0) session = 1;
  go("exam");
}
function favorite(t) {
  const active = db.stars.includes(t.id);
  return `<button data-star="${t.id}" aria-pressed="${active}" class="${active ? "fav" : ""}" onclick="star(${t.id})" aria-label="Preferito · ${esc(t.title)}" title="Preferito">${I("Star", 18)}</button>`;
}
function star(i) {
  const active = !db.stars.includes(i);
  db.stars = active ? [...db.stars, i] : db.stars.filter((x) => x !== i);
  save();
  for (const el of $$(`[data-star="${i}"]`)) {
    el.classList.toggle("fav", active);
    el.setAttribute("aria-pressed", String(active));
  }
  if (page === "formula" && db.only) filterForms(formPage);
}
function concept(m, prefix = "", open = false) {
  return `<div class="concept"><small>${prefix}IL METODO</small><h3>${esc(m.name)}</h3><p>${esc(m.why)}</p>
 <details ${open ? "open" : ""}><summary>Esempio semplice</summary><p>${esc(m.example)}</p></details></div>`;
}
function ruleUse(t) {
  if (t.example)
    return `<p>${esc(t.theory)}</p><p><b>Esempio svolto</b> ${esc(t.example)}</p>`;
  const m = method(t.id);
  return `<p><b>${esc(m.name)}</b></p><p>${esc(m.why)}</p><p><b>Esempio</b> ${esc(m.example)}</p><p><b>Come controllare</b> ${esc(m.check)}</p>`;
}
function planName(group, j) {
  if (group.advanced && j > 0)
    return group.parts[j - 1]?.label.replace(/^[AB] · /, "") || "Svolgimento";
  if (group.advanced) return "Imposta il problema";
  const plan = {
    0: [
      "Scegli il pivot",
      "Elimina x dalla seconda riga",
      "Risali alla prima equazione",
    ],
    14: [
      "Parti dalle unità",
      "Verifica in base dieci",
      "Separa somma e riporto",
    ],
    28: [
      "Costruisci il coniugato",
      "Elimina la radice dal numeratore",
      "Calcola il limite",
    ],
    32: [
      "Trova la pendenza",
      "Cerca i punti con pendenza zero",
      "Controlla come cambia il segno",
    ],
    53: ["Calcola il centro", "Trova gli scarti", "Fai la media dei quadrati"],
    76: [
      "Disponi i valori in ordine",
      "Individua le posizioni centrali",
      "Calcola la mediana",
    ],
  }[group.id];
  return (
    plan?.[j] ||
    (j === 0
      ? "Da dove partire"
      : j === group.entries.length - 1
        ? "Concludi"
        : "Svolgimento")
  );
}
function breakdown(group, j) {
  const s = group.entries[j],
    more = detail(group, j);
  return `<div class="step"><b>${j + 1}</b><div><strong>${esc(planName(group, j))}</strong><div>${rich(s)}</div>${more ? `<details class="previousStep"><summary>Fammi vedere i conti</summary><p>${esc(more)}</p></details>` : ""}</div></div>`;
}
function steps(x, n = x.steps.length) {
  let remaining = n;
  return map(route(x), (g) => {
    if (remaining <= 0) return "";
    const k = Math.min(remaining, g.entries.length);
    remaining -= k;
    return (
      concept(g.lesson, g.prefix) +
      map(g.entries.slice(0, k), (_, j) => breakdown(g, j)) +
      (k === g.entries.length
        ? `<p class="checkpoint"><b>Come controllare</b> ${esc(g.lesson.check)}</p>`
        : "")
    );
  });
}
function guide(index = 0) {
  const host = $("#walk");
  if (!host || page !== "train") return;
  const trigger = $("#guideButton");
  if (index < 0) {
    host.replaceChildren();
    trigger.setAttribute("aria-expanded", "false");
    trigger.focus({ preventScroll: true });
    return;
  }
  help = true;
  trigger.setAttribute("aria-expanded", "true");
  const frames = route(current).flatMap((g) => {
    const goals = g.parts.map((p) => p.label.replace(/^[AB] · /, ""));
    const intro = `${concept(g.lesson, g.prefix, true)}
   ${goals.length > 1 ? `<p class="targets"><b>Cosa devi trovare</b> ${esc(goals.join(" → "))}</p>` : ""}`;
    return [
      intro,
      ...g.entries.map(
        (s, i) => `<small>${g.prefix}${esc(g.lesson.name)}</small>
     ${i ? `<details class="previousStep"><summary>Riprendi il passaggio precedente</summary><p>${rich(g.entries[i - 1])}</p></details>` : ""}
     ${breakdown(g, i)}
     ${i === g.entries.length - 1 ? `<p class="checkpoint"><b>Come controllare</b> ${esc(g.lesson.check)}</p>` : ""}`,
      ),
    ];
  });
  const count = frames.length;
  host.innerHTML = `<div class="guided">
 <div class="row spread"><b>Guida · ${index + 1} di ${count}</b>${B(I("X", 16), "guide(-1)", "", "Chiudi guida")}</div>
 ${line(index + 1, count)}
 ${index ? `<details class="previousStep"><summary>Rileggi la traccia</summary><p class="question">${rich(current.q)}</p></details>` : ""}<div class="walkText">${frames[index]}</div>
 <div class="row spread wrap">${index ? B(I("ArrowLeft", 16) + " Indietro", `guide(${index - 1})`, "text") : "<span></span>"}
 ${index === count - 1 ? B("Torna alle risposte", "endGuide()", "primary") : B((index ? "Continua" : "Applica alla traccia") + I("ArrowRight", 15), `guide(${index + 1})`, "primary")}</div></div>`;
  host.focus({ preventScroll: true });
  host.scrollIntoView({ block: "nearest" });
}
function endGuide() {
  guide(-1);
  const el = $$(".partAnswer").find((e) => !e.value) || $("#answer");
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "center" });
}

let libraryFilter = -1,
  libraryQuery = "",
  theoryOrigin = false;
const intros = [
  [
    "Dalle equazioni alle trasformazioni",
    "Pensa ad Ax = b come alla ricerca dei vettori che A manda in b. Gauss ti dice se ne esiste uno. Il nucleo descrive tutte le direzioni che puoi aggiungergli senza cambiare b.",
    "Se due vettori x e y hanno la stessa immagine, dove si trova x−y?",
    "Nel nucleo. Per linearità A(x−y) = Ax−Ay = 0. Se il nucleo contiene solo lo zero, x e y devono coincidere.",
  ],
  [
    "Dal singolo bit alla CPU",
    "Una rete combinatoria associa un’uscita agli ingressi di adesso. Aggiungendo registri conservi uno stato. Il controllore decide quali operazioni eseguire sui dati a ogni fronte di clock.",
    "Come può la stessa sequenza di bit rappresentare 255 e −1?",
    "Su otto bit, 11111111 senza segno somma tutti i pesi da 1 a 128. In complemento a due il peso più alto diventa −128, quindi gli altri 127 lasciano −1.",
  ],
  [
    "Dal limite alla variazione",
    "Il limite descrive ciò che accade avvicinandosi a un punto. Per la derivata osservi il limite delle pendenze delle secanti. Con l’integrale ricostruisci una variazione totale sommando contributi locali.",
    "Perché una derivata nulla non basta per trovare un minimo?",
    "Considera x³. La derivata 3x² si annulla in zero ed è positiva su entrambi i lati. La funzione continua a crescere, quindi manca il cambio di segno necessario nel normale test di monotonia per un minimo stretto.",
  ],
  [
    "Regole, esempi e dimostrazioni",
    "Quando leggi una proposizione identifica prima l’insieme degli oggetti e poi il quantificatore. Un esempio basta per una proposizione esistenziale. Per una proposizione universale devi coprire tutti i casi o trovare un controesempio.",
    "Una relazione riflessiva e simmetrica è sempre transitiva?",
    "No. Su {1,2,3} prendi le tre coppie diagonali e le due coppie 1↔2 e 2↔3 nei due versi. Manca (1,3), richiesta dalla transitività.",
  ],
  [
    "Seguire l’esecuzione di un programma",
    "Per ogni istruzione separa l’oggetto in memoria, il suo indirizzo e il valore letto. Per un ciclo scrivi una riga di tabella prima di entrare e una dopo ciascun aggiornamento. Per una funzione ricorsiva distingui chiamata e ritorno.",
    "Cosa cambia tra (*p)++ e p++?",
    "La prima espressione incrementa il valore dell’oggetto puntato. La seconda sposta il puntatore di un elemento. Devi avere un puntatore valido e rispettare i limiti dell’array.",
  ],
  [
    "Dai dati a un modello",
    "La statistica descrittiva riassume i dati osservati. La probabilità assegna pesi agli esiti possibili. Quando una nuova informazione restringe gli esiti, cambia il denominatore che usi per confrontarli.",
    "Quando conviene usare il complementare?",
    "Per almeno un successo spesso è più semplice calcolare zero successi. In tre prove indipendenti con p = 1/2 ottieni 1 − (1/2)³ = 7/8.",
  ],
  [
    "Scegliere una struttura dal contesto",
    "Prima di tradurre individua l’indicatore temporale, il verbo principale e la funzione del connettivo. Verifica poi se la frase richiede un nome, una forma in -ing o un’intera subordinata.",
    "Come si passa da Although it was raining a una forma con despite?",
    "Despite the rain oppure Despite it being rainy. Dopo despite serve un gruppo nominale o una costruzione in -ing. Although introduce invece una proposizione completa.",
  ],
];
function theoryLibrary() {
  return (
    head(
      "Teoria",
      "Lezioni, esempi svolti e domande di ripasso per le sette materie.",
    ) +
    `<div class="row wrap formulaFilter" id="theoryFilters"><input type="search" placeholder="Cerca un concetto, per esempio nucleo" aria-label="Cerca nella teoria" oninput="theoryResults(true)" value="${esc(libraryQuery)}">${select(["Tutte le materie", ...C.map((c) => c[0])], libraryFilter + 1, "theoryResults(true)")}</div>
 <div class="row spread heading2"><b id="lessonCount" role="status"></b>${B("Azzera filtri", "openTheory(-1)", "text")}</div>
 <div id="libraryResults"></div>`
  );
}
function openTheory(i = -1) {
  libraryFilter = i;
  libraryQuery = "";
  go("theory");
}
function theoryResults(fromInput = false) {
  if (fromInput) {
    libraryFilter = +$("#theoryFilters select").value - 1;
    libraryQuery = $("#theoryFilters input").value;
  }
  const keys = normSearch(libraryQuery).split(/\s+/);
  let number = 0;
  const html = map(C, (c, i) => {
    if (libraryFilter !== -1 && libraryFilter !== i) return "";
    const [title, desc, check, answer] = intros[i];
    const pool = topics(i).filter((t) => {
      const hay = normSearch(
        [
          c[0],
          t.unit,
          t.title,
          t.easy,
          t.theory,
          t.trap,
          ...extras.filter((e) => e.lesson === t.id).map((e) => e.title),
        ].join(" "),
      );
      return keys.every((k) => hay.includes(k));
    });
    if (!pool.length) return "";
    number += pool.length;
    return box(
      `<div class="row">${chip(i)}<div><small>${termName(c[2])} · ${c[1]} CFU</small><h2>${c[0]}</h2></div></div>
    <h3 class="spaced">${title}</h3><p>${desc}</p><details class="selfcheck"><summary>${check}</summary><p>${answer}</p></details>
    ${map([...new Set(pool.map((t) => t.unit))], (unit) => {
      const items = pool.filter((t) => t.unit === unit);
      return `<details class="chapter" ${libraryQuery || libraryFilter !== -1 ? "open" : ""}><summary><b>${unit}</b><span class="sub">${items.length}</span>${I("ChevronRight", 17)}</summary><div>${map(items, (t) => `<div class="chapterRow">${B(I("BookOpen", 16) + t.title, "learn(" + t.id + ")", "lessonLink")}${favorite(t)}</div>`)}</div></details>`;
    })}`,
      "theoryCourse",
    );
  });
  $("#lessonCount").textContent = number + " lezioni su " + T.length;
  $("#libraryResults").innerHTML =
    html ||
    box(
      "Nessuna lezione trovata. Prova con un termine più breve o cambia materia.",
    );
}
function relatedTheory(t) {
  const list = extras.filter((f) => f.lesson === t.id);
  return list.length
    ? box(
        `<h3>Regole ed esempi</h3>${map(list, (f) => `<details class="deepRule"><summary>${esc(f.title)}</summary>${formula(f)}<p>${esc(f.theory)}</p><div class="example"><b>Applicazione</b> ${esc(f.example)}</div></details>`)}`,
        "deepRules",
      )
    : "";
}

function lesson() {
  let t = T[id],
    x = mode === 1 ? exercise(id, 77, 5, "case") : task(id, 77, 2),
    list = topics(co),
    j = list[list.findIndex((t) => t.id === id) + 1],
    src =
      mode === 1
        ? "Problema guidato Axiom"
        : co === 0 && id <= 64
          ? "Modello didattico · prove di Algebra lineare 2021–24"
          : co === 1 && id <= 64
            ? "Modello didattico · Architettura 2025 e programma attuale"
            : "Modello didattico Axiom";
  return (
    (theoryOrigin
      ? B(I("ArrowLeft") + "Teoria", "go('theory')", "text")
      : B(I("ArrowLeft") + C[co][0], "go('topic')", "text")) +
    head(t.title, t.unit, favorite(t)) +
    tabs(
      ["Da zero", "Universitaria", "Ripasso"],
      mode,
      (i) => `mode=${i};render()`,
    ) +
    box(
      `${mode === 0 ? concept(method(t.id), "", true) : ""}<h3>${["Dall’idea alla formula", "Definizione e metodo", "Da ricordare"][mode]}</h3><p>${[t.easy, t.theory, t.trap][mode]}</p>${formula(t)}${mode !== 2 ? "<p>" + (mode ? t.easy : t.theory) + '</p><div class="hint">' + I("Lightbulb") + t.trap + "</div>" : ""}`,
    ) +
    relatedTheory(t) +
    box(
      `<small>ESEMPIO SVOLTO</small><h3>${rich(x.q)}</h3>${illustrations(x)}${mode === 2 ? "" : steps(x)}<p><b>Risposta · ${x.parts ? x.parts.map((p) => esc(p.label) + " = " + esc(p.value)).join(" · ") : x.ans}</b></p><p class="sub">${src}</p><div class="row wrap">${B("Allenati " + I("ArrowRight"), "drill(window.id)", "primary")}${B(I("NotebookPen") + " Appunti", "newNote(window.id)")}${B("Formulario", `courseForms(${co})`)}${co === 4 || co === 1 ? B("Apri editor", `openLab('${co === 4 ? "C" : "Verilog"}')`) : ""}${j?.course === co ? B("Avanti", `learn(${j.id})`) : ""}</div>`,
    )
  );
}
let formCourse = -1,
  formQuery = "",
  formPage = 0;
const pageSize = 12;
const normSearch = (x) =>
  x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
const indexCards = T.flatMap((t) => [
  t,
  ...extras.filter((x) => x.lesson === t.id),
]);
function openTable() {
  formulaTable = true;
  formCourse = -1;
  formQuery = "";
  formPage = 0;
  db.only = false;
  go("formula");
}
function courseForms(i) {
  formulaTable = false;
  formCourse = i;
  formQuery = "";
  formPage = 0;
  db.only = false;
  go("formula");
}
let formulaTable = true;
const cachedMath = new Map();
function showFormTable(tableMode) {
  formulaTable = tableMode;
  for (const btn of $$(".viewSwitch button")) {
    const active = (btn.dataset.view === "table") === tableMode;
    btn.setAttribute("aria-pressed", active);
  }
  filterForms(formPage);
}
function sections(items) {
  let n = 0;
  return map(C, ([name], i) => {
    const rows = items.filter((t) => t.course === i);
    if (!rows.length) return "";
    const units = [...new Set(rows.map((t) => t.unit))];
    const open = n++ === 0 || formQuery || db.only;
    return `<details class="formulaSection" ${open ? "open" : ""}><summary>${chip(i)}<b>${name}</b><span>${rows.length}</span>${I("ChevronRight", 17)}</summary>
      <table class="formulaSheet" aria-label="${name}"><thead><tr><th>Argomento</th><th>Formula o regola</th><th>Uso</th></tr></thead>
      ${map(
        units,
        (unit) =>
          `<tbody><tr class="subHead"><th scope="rowgroup" colspan="3">${esc(unit)}</th></tr>${map(
            rows.filter((t) => t.unit === unit),
            (t) => {
              if (!cachedMath.has(t.id)) cachedMath.set(t.id, formula(t));
              const linked = t.lesson ?? t.id;
              return `<tr class="formulaRow"><th scope="row">${favorite(t)}<span>${esc(t.title)}</span></th><td>${cachedMath.get(t.id)}</td><td><details><summary>Metodo ed esempio</summary>${ruleUse(t)}<div class="row wrap">${B("Lezione", "learn(" + linked + ")", "text")}${B("Esercizio", "drill(" + linked + ")", "text")}</div></details></td></tr>`;
            },
          )}</tbody>`,
      )}
      </table></details>`;
  });
}

function forms() {
  return (
    head(
      "Formulario",
      indexCards.length + " schede · Formule, teoremi e regole",
      B(
        I("Star") + " Preferiti",
        "db.only=!db.only;save();formFavorites(this)",
        db.only ? "fav" : "",
      ),
    ) +
    `<div class="viewSwitch"><button data-view="table" aria-pressed="${formulaTable}" onclick="showFormTable(true)">${I("Table2", 17)} Tabella</button><button data-view="cards" aria-pressed="${!formulaTable}" onclick="showFormTable(false)">${I("PanelsTopLeft", 17)} Schede</button></div>
    <div class="formulaFilter row wrap"><input type="search" aria-label="Cerca nel formulario" value="${esc(formQuery)}" placeholder="Cerca un termine, per esempio Taylor" oninput="filterForms()">
 ${select(["Tutte le materie", ...C.map((c) => c[0])], formCourse + 1, "filterForms()")}</div>
 <div class="row spread heading2"><b id="found"></b>${B("Azzera filtri", formulaTable ? "openTable()" : "courseForms(-1)", "text")}</div><div id="forms"></div>`
  );
}
function formFavorites(button) {
  button.classList.toggle("fav", db.only);
  filterForms();
}
function filterForms(n = 0) {
  formCourse = +$(".formulaFilter select").value - 1;
  formQuery = $(".formulaFilter input").value;
  const keys = normSearch(formQuery).split(/\s+/);
  const items = indexCards.filter((t) => {
    if (
      (formCourse !== -1 && t.course !== formCourse) ||
      (db.only && !db.stars.includes(t.id))
    )
      return false;
    const hay = normSearch(
      [C[t.course][0], t.unit, t.title, t.formula, t.theory, t.example].join(
        " ",
      ),
    );
    return keys.every((k) => hay.includes(k));
  });
  if (formulaTable && items.length) {
    $("#found").textContent =
      items.length +
      " " +
      (items.length === 1 ? "voce" : "voci") +
      " · " +
      new Set(items.map((t) => t.course)).size +
      " " +
      (new Set(items.map((t) => t.course)).size === 1 ? "materia" : "materie");
    $("#forms").innerHTML = sections(items);
    return;
  }
  formPage = Math.min(
    Math.max(0, n),
    Math.max(0, Math.ceil(items.length / pageSize) - 1),
  );
  const start = formPage * pageSize,
    end = Math.min(items.length, start + pageSize);
  $("#found").textContent = items.length
    ? `${start + 1}–${end} di ${items.length}`
    : "Nessun risultato";
  $("#forms").innerHTML = items.length
    ? `<div class="formulaGrid">${map(items.slice(start, end), (t) => {
        const linked = t.lesson ?? t.id;
        return box(
          `<div class="row spread"><div><small>${C[t.course][0]}</small><h3>${t.title}</h3></div>${favorite(t)}</div>${formula(t)}<p>${esc(t.theory)}</p>
     ${t.example ? `<div class="example"><b>Esempio</b> ${esc(t.example)}</div>` : `<details><summary>Metodo ed esempio</summary>${ruleUse(t)}<p>${esc(t.trap)}</p></details>`}
     <div class="row wrap">${B("Lezione", "learn(" + linked + ")")}${B("Allenati " + I("ArrowRight", 15), "drill(" + linked + ")", "text")}</div>`,
          "reference",
        );
      })}</div><div class="row center spaced">${start ? B(I("ArrowLeft") + " Indietro", `turnPage(${formPage - 1})`) : ""}${end < items.length ? B("Altre schede " + I("ArrowRight"), `turnPage(${formPage + 1})`, "primary") : ""}</div>`
    : box(
        db.only
          ? "Salva una scheda con la stella oppure disattiva Preferiti."
          : "Prova un’altra parola o azzera i filtri.",
      );
}
function turnPage(n) {
  filterForms(n);
  window.scrollTo(0, 0);
}
const levels = [
  "Principiante",
  "Facile",
  "Intermedio",
  "Avanzato",
  "Esame",
  "Difficile",
  "30 e lode",
];
function practice() {
  if (flash) return flashcard();
  return (
    head(
      "Allenamento",
      "Dalle basi ai problemi con più passaggi. Dal livello Esame trovi anche prove composte con due quesiti collegati.",
    ) +
    box(
      `<div class="row wrap">${courses()}${select(levels, level - 1, "pickLevel(+this.value+1)")}${B("Casuale", "drill(randomTopic())", "primary") + B("Flashcard", "nextCard()")}</div>`,
    ) +
    chapters(co, true)
  );
}
let current = null;
db.seen = Array.isArray(db.seen)
  ? db.seen.filter((x) => x && Number.isInteger(x.id)).slice(0, 240)
  : [];
const rand = () => Math.floor(Math.random() * 1e8);
function randomTopic() {
  const pool = topics(co),
    last = db.seen.slice(0, Math.min(5, pool.length - 1)).map((x) => x.id);
  const open = pool.filter((t) => !last.includes(t.id) && t.id !== id);
  const options = open.length ? open : pool.filter((t) => t.id !== id);
  return options[rand() % options.length]?.id ?? pool[0].id;
}
function pickLevel(l) {
  db.level = level = l;
  save();
}
function drill(i, v, l = level, kind = "base") {
  if (exam) return;
  db.last = id = i;
  current = v == null ? fresh(i, l, db.seen) : exercise(i, v, l, kind);
  pickLevel(l);
  seed = current.seed;
  show = 0;
  help = false;
  tried = false;
  start = now();
  go("train", T[id].course);
}
function retryLog(i) {
  const t = db.history[i];
  drill(t.id, t.seed, t.level, t.kind || "base");
}
function fields(x, existing = "", testing = false) {
  const values = asParts(x, existing);
  return `<div class="answerFields ${x.parts.length === 1 ? "single" : ""}">${map(
    x.parts,
    (p, i) =>
      `<label><span>${esc(p.label)}</span><input id="${testing ? "examPart" + i : i ? "part" + i : "answer"}" class="partAnswer" ${p.type === "number" ? "data-numeric" : ""} value="${esc(values[i])}" autocapitalize="off" spellcheck="false" maxlength="160" autocomplete="off" oninput="${testing ? "exam.a[exam.i]=readParts();saveExam()" : "clearMark()"}" placeholder="${p.type === "number" ? "Numero o frazione" : p.type === "bits" ? p.value.length + " bit" : "Risposta"}"></label>`,
  )}</div>`;
}
function readParts() {
  return $$(".partAnswer").map((e) => e.value.trim());
}
function clearMark() {
  for (const e of $$(".partAnswer")) e.removeAttribute("aria-invalid");
  const panel = $("#feedback");
  if (panel) panel.replaceChildren();
}
function train() {
  const x = current,
    t = T[x.id];
  return (
    head(
      t.title,
      C[t.course][0] +
        " · " +
        {
          base: "Esercizio mirato",
          case: "Problema guidato",
          duo: "Due quesiti",
          set: "Prova composta",
        }[x.kind],
      B("Cambia argomento", "go('practice')"),
    ) +
    box(`<div class="row wrap spread">${select(levels, level - 1, "drill(window.id,undefined,+this.value+1)")}${B("Nuova variante " + I("RotateCcw"), "drill(window.id)")}</div>
 <h2 class="question">${rich(x.q)}</h2>${illustrations(x)}
 <button type="button" id="guideButton" aria-controls="walk" aria-expanded="false" onclick="guide(this.getAttribute('aria-expanded')==='true'?-1:0)">${I("GraduationCap", 21)} Spiegami da zero ${I("ChevronRight", 17)}</button>
 <div id="walk" tabindex="-1" aria-live="polite"></div>
 <form onsubmit="event.preventDefault();window.answer()">${x.parts.length > 1 ? '<p class="sub">Puoi verificare anche una risposta parziale. Compila un campo per ogni risultato.</p>' : ""}
 ${fields(x)}<div class="row wrap spaced">${B("Verifica", "", "primary")}<span class="sub">Conta il primo tentativo.</span></div></form>
 <div id="feedback" aria-live="polite"></div><div class="row wrap spaced">${B(I("Lightbulb") + " Indizio", "hint()")}${B("Passo successivo", "reveal(1)")}${B("Soluzione completa", "reveal(100)")}${B("Teoria", "theory()")}</div><div id="info"></div><div id="solution"></div>`) +
    `<div class="row wrap">${B("Appunti", "newNote(window.id)")}${B("Altro argomento " + I("ArrowRight"), "drill(randomTopic())", "text")}</div>`
  );
}
function feedback(x, mark) {
  const { right, total, ok, missing } = mark;
  const title = ok
    ? "Corretto!"
    : missing
      ? "Risposta non inserita"
      : right
        ? "Parzialmente corretto"
        : "Da correggere";
  const items = map(
    mark.results,
    (
      p,
    ) => `<div class="resultLine ${p.ok ? "passed" : "missed"}"><div class="row"><span class="markIcon">${I(p.ok ? "Check" : "X", 16)}</span><b>${esc(p.label)}</b><span class="push">${p.ok ? "Giusto" : p.input ? "Da correggere" : "Mancante"}</span></div>
 <div class="given">${p.ok ? "Hai scritto <b>" + esc(p.input) + "</b>" : "La tua risposta <s>" + esc(p.input || "—") + "</s> · Risultato <b>" + esc(p.value) + "</b>"}</div>
 ${p.note ? "<p>" + esc(p.note) + "</p>" : ""}${!p.ok && p.why ? "<p>" + rich(p.why) + "</p>" : ""}</div>`,
  );
  return `<div class="correction"><div class="row spread"><h3>${title}</h3><b>${right} / ${total}</b></div>${items}
 ${!ok ? `<details class="selfcheck" ${right === 0 || mark.results.some((p) => !p.ok && !p.why) ? "open" : ""}><summary>Come si risolve, passo per passo</summary>${steps(x)}</details>` : ""}</div>`;
}
function answer() {
  const x = current,
    raw = readParts(),
    mark = assess(x, raw);
  if (mark.missing)
    return toast("Scrivi almeno un risultato prima di verificare.");
  if (!tried) log(x, mark.ok, raw, help, Math.round((now() - start) / 1000));
  for (const [i, e] of $$(".partAnswer").entries()) {
    e.value = mark.results[i].input;
    e.setAttribute("aria-invalid", String(!mark.results[i].ok));
  }
  $("#feedback").innerHTML =
    feedback(x, mark) +
    (mark.ok
      ? ""
      : `<div class="row wrap">${B("Riprova i punti errati", "retryParts()", "primary")}${B("Nuova variante", "drill(window.id)")}</div>`);
  tried = true;
  if (mark.ok) reveal(100);
  else {
    help = true;
    show = 0;
    $("#solution").replaceChildren();
  }
}
function retryParts() {
  let first;
  for (const e of $$(".partAnswer[aria-invalid=true]")) {
    e.value = "";
    first ??= e;
  }
  clearMark();
  first?.focus();
}
function log(x, ok, a, h = false, seconds = 0) {
  let s = db.stats[x.id] || { streak: 0 },
    streak = ok && !h ? s.streak + 1 : 0;
  db.stats[x.id] = {
    streak,
    due: now() + (streak ? 86400000 * Math.min(30, 2 ** (streak - 1)) : 0),
  };
  db.history.unshift({
    id: x.id,
    seed: x.seed,
    level: x.level,
    kind: x.kind || "base",
    ok,
    a,
    h,
    seconds,
    when: now(),
  });
  db.history.length = Math.min(600, db.history.length);
  save();
}
function hint() {
  help = true;
  $("#info").innerHTML = map(
    route(current),
    (g) =>
      `<div class="hint"><b>${g.prefix}${esc(g.lesson.name)}</b><p>${esc(g.lesson.why)}</p></div>`,
  );
}
function theory() {
  help = true;
  $("#info").innerHTML = [
    id,
    ...(current.related == null ? [] : [current.related]),
  ]
    .map((i) =>
      box(
        "<h3>" +
          esc(T[i].title) +
          "</h3>" +
          formula(T[i]) +
          "<p>" +
          esc(T[i].theory) +
          "</p>" +
          B("Apri lezione", "learn(" + i + ")", "text"),
      ),
    )
    .join("");
}
function reveal(n) {
  help = true;
  let x = current;
  show = Math.min(x.steps.length, show + n);
  $("#solution").innerHTML =
    steps(x, show) +
    (show >= x.steps.length
      ? `<p><b>Risposta · ${x.parts.map((p) => esc(p.label) + " = " + esc(p.value)).join(" · ")}</b></p> ${B("Prossimo", "drill(window.id)", "primary")}`
      : "");
}

const periods = [
  ["Invernale", "1 – 26 febbraio", "2027-02-01", "2027-02-26"],
  ["Estiva", "14 giugno – 30 luglio", "2027-06-14", "2027-07-30"],
  ["Autunnale", "1 – 30 settembre", "2027-09-01", "2027-09-30"],
];
function reviewAnswer(item, answer) {
  const x = replay(item),
    mark = assess(x, answer);
  return (
    illustrations(x) +
    feedback(x, mark) +
    (mark.ok
      ? "<details><summary>Procedimento</summary>" + steps(x) + "</details>"
      : "") +
    B("Allenati sullo stesso argomento", "drill(" + x.id + ")", "text")
  );
}
function exams() {
  if (exam) {
    let x = exam.tasks[exam.i];
    return (
      head(
        "Simulazione · " + C[co][0],
        "Esercizio " + (exam.i + 1) + " di " + exam.tasks.length,
        '<h2 id="left"></h2>',
      ) +
      box(
        `<div class="row wrap">${map(exam.tasks, (_, i) => B(i + 1, `exam.i=${i};saveExam();render()`, i === exam.i ? "primary" : (Array.isArray(exam.a[i]) ? exam.a[i].some(Boolean) : exam.a[i]) ? "fav" : ""))}</div><h2 class="question">${rich(x.q)}</h2>${illustrations(x)}${fields(x, exam.a[exam.i], true)}<div class="row spread spaced">${B("Termina", "finish(false)")}${exam.i + 1 < exam.tasks.length ? B("Avanti", "exam.i++;saveExam();render()", "primary") : B("Consegna", "finish(false)", "primary")}</div>`,
      )
    );
  }
  if (review)
    return (
      head(
        "Risultato · " + review.score + "/30",
        review.grading === 2
          ? "Valutazione indicativa. Ogni quesito ha lo stesso peso e ogni parte corretta dà una frazione del punteggio."
          : "Simulazione della versione precedente. Il voto originale è conservato.",
        B("Chiudi", "review=null;render()"),
      ) +
      map(review.tasks, (x, i) =>
        box(`<h3>${rich(x.q)}</h3>${reviewAnswer(x, review.a[i])}`),
      )
    );
  let w = periods[session],
    evt = db.events
      .map((e, i) => ({ ...e, i }))
      .filter((e) => e.day >= w[2] && e.day <= w[3])
      .sort((a, b) => a.day.localeCompare(b.day));
  return (
    head("Sessioni ed esami", "Informatica · Calendario 2026/27") +
    tabs(
      periods.map((x) => x[0]),
      session,
      (i) => `session=${i};render()`,
    ) +
    box(`<small>SESSIONE ${w[0].toUpperCase()} 2027</small><h2>${w[1]} 2027</h2><p>Finestre ufficiali di sessione. Controlla l’appello su ESSE3 prima di aggiungerlo. Il CLA ha un proprio calendario.</p><div class="row wrap"><a href="${calendar}" target="_blank" rel="noopener">Calendario UniVR ↗</a><a href="https://univr.esse3.cineca.it/ListaAppelliOfferta.do" target="_blank" rel="noopener">ESSE3 ↗</a></div>
 <h3 class="spaced">I miei appelli</h3>${map(evt, (e) => `<p>${e.day.split("-").reverse().join("/")} · ${C[e.co][0]} · ${esc(e.memo)} ${B(I("Trash2"), `db.events.splice(${e.i},1);save();render()`, "", "Rimuovi")}</p>`)}
 <form onsubmit="event.preventDefault();addEvent()" class="row wrap">${courses()}<input type="date" id="day" required min="${w[2]}" max="${w[3]}"><input id="memo" placeholder="Ora, aula o prova">${B(I("Plus") + " Aggiungi", "", "primary")}</form>`) +
    box(
      `<h3>Simula · ${C[co][0]}</h3><p>${C[co][3]}</p><p>Quiz con correzione per singolo punto e punteggio parziale. ${!session ? "Filtro didattico sul primo semestre. Le materie annuali possono avere modalità diverse." : ""}</p><div class="row wrap">${courses()}<label>Quesiti <input id="qty" type="number" min="1" max="30" value="6"></label><label>Minuti <input id="duration" type="number" min="1" max="240" value="30"></label>${B(I("Play") + " Avvia", "begin()", "primary")}</div>`,
    ) +
    box(
      "<h3>Storico</h3>" +
        (map(db.examlog, (x, i) =>
          B(
            esc(x.day) + " · " + C[x.co][0] + " · " + x.score + "/30",
            `review=db.examlog[${i}];render()`,
            "item",
          ),
        ) || "<p>Nessuna simulazione conclusa.</p>"),
    )
  );
}
function addEvent() {
  db.events.push({ co, day: $("#day").value, memo: $("#memo").value });
  save();
  render();
}
function begin() {
  let pool = topics(co).filter((t) => session || t.part !== "II");
  if (!pool.length) return toast("Scegli una sessione dal secondo semestre.");
  let n = +$("#qty").value,
    m = +$("#duration").value;
  if (
    !Number.isInteger(n) ||
    n < 1 ||
    n > 30 ||
    !Number.isInteger(m) ||
    m < 1 ||
    m > 240
  )
    return toast("Scegli 1–30 quesiti e 1–240 minuti.");
  let tasks = [],
    last = [];
  for (let i = 0; i < n; i++) {
    if (!last.length) last = [...pool];
    const t = last.splice(rand() % last.length, 1)[0];
    tasks.push(fresh(t.id, 5, db.seen));
  }
  save();
  exam = { co, tasks, i: 0, a: [], end: now() + 60000 * m };
  saveExam();
  render();
  scrollTo(0, 0);
}
function saveExam() {
  if (!exam) return;
  try {
    localStorage.axiomExam = JSON.stringify({
      ...exam,
      tasks: exam.tasks.map(({ id, seed, level, kind }) => ({
        id,
        seed,
        level,
        kind,
      })),
    });
  } catch {
    toast(
      "Spazio esaurito. Simulazione disponibile solo nella finestra attuale.",
    );
  }
}
function resumeExam() {
  if (!localStorage.axiomExam) return;
  try {
    const x = JSON.parse(localStorage.axiomExam);
    if (
      !C[x.co] ||
      !Number.isFinite(x.end) ||
      !x.tasks.length ||
      !x.tasks[x.i] ||
      !Array.isArray(x.a)
    )
      throw Error();
    x.tasks = x.tasks.map(replay);
    exam = x;
    co = x.co;
    page = "exam";
  } catch {
    localStorage.removeItem("axiomExam");
  }
}
function finish(auto) {
  if (!auto && !confirm("Consegni le risposte attuali?")) return;
  let n = 0;
  exam.tasks.forEach((x, i) => {
    let a = exam.a[i] || "",
      mark = assess(x, a);
    n += mark.right / mark.total;
    log(x, mark.ok, a);
  });
  review = {
    ...exam,
    grading: 2,
    score: Math.round((n * 30) / exam.tasks.length),
    day: date(),
  };
  db.examlog.unshift({
    ...review,
    tasks: review.tasks.map(({ id, seed, level, kind, q }) => ({
      id,
      seed,
      level,
      kind,
      q,
    })),
  });
  db.examlog = db.examlog.slice(0, 30);
  exam = null;
  localStorage.removeItem("axiomExam");
  save();
  timerModal.close();
  dlg.close();
  render();
}
function report() {
  let h = db.history,
    n = h.filter((x) => x.ok).length;
  return (
    head(
      "Progressi",
      "Ultimi 600 primi tentativi · ripasso a intervalli di 1, 2, 4, 8, 16 e 30 giorni.",
    ) +
    box(
      `<h2>${n} / ${h.length} corretti</h2><p>${h.filter((x) => x.h).length} con aiuto · ${T.filter(master).length} argomenti superati in autonomia · ${pending().length} da rivedere</p>${line(n, h.length || 1)}`,
    ) +
    box(
      studyPlan() +
        "<h3>In ripasso</h3>" +
        map(pending(), (t) => B(t.title, `drill(${t.id})`, "item")),
    ) +
    box(
      "<h3>Registro dei tentativi</h3>" +
        map(h, (h, i) => {
          const x = replay(h),
            mark = assess(x, h.a);
          return `<details class="register"><summary>${h.ok ? "✓" : "×"} ${T[x.id].title} · ${mark.right}/${mark.total} · ${new Date(h.when).toLocaleDateString("it-IT")} ${h.h ? "· aiuto" : ""}</summary><p class="question">${rich(x.q)}</p>${feedback(x, mark)}<div class="row wrap">${B("Riprova questa traccia", "retryLog(" + i + ")")}${B("Variante diversa", "drill(" + x.id + ")", "text")}</div></details>`;
        }),
    )
  );
}
const timer = (db.timer = clockState(db.timer, now()));
const timerModal = $("#timerModal");
const phaseSize = () => timer.durations[timer.phase] * 60000;
function setTimer(i = timer.phase) {
  if (updateTimer()) return;
  if (
    (timer.end || timer.ms < phaseSize()) &&
    !confirm("Interrompere il conteggio e ripartire da zero?")
  )
    return;
  if (updateTimer()) return;
  resetClock(timer, i);
  save();
  updateTimer();
  timerMessage();
}
function toggle() {
  const time = now();
  if (updateTimer(time)) return;
  pauseOrStart(timer, time);
  save();
  updateTimer(time);
  timerMessage();
}
function changeDurations(form) {
  const values = Array.from(
    form.querySelectorAll("input"),
    (e) => e.valueAsNumber,
  );
  if (!values.every(validDuration))
    return toast("Usa minuti interi da 1 a 120.");
  updateTimer();
  if (timer.end || timer.ms < phaseSize())
    return toast("Termina o azzera la sessione prima di cambiare durata.");
  timer.durations = values;
  resetClock(timer);
  save();
  updateTimer();
  toast("Durate salvate.");
}
const fmt = (n) =>
  String(Math.floor(n / 60)).padStart(2, "0") +
  ":" +
  String(n % 60).padStart(2, "0");
function tick() {
  if (exam) {
    let n = Math.ceil((exam.end - now()) / 1000);
    if (n <= 0) finish(true);
    else if ($("#left")) $("#left").textContent = fmt(n);
  }
  updateTimer();
}
function timerMessage() {
  const target = timerModal.querySelector("[role=status]");
  if (target)
    target.textContent = timer.end
      ? "Chiudi per tornare allo studio. Il timer continua finché non lo metti in pausa."
      : timer.ms < phaseSize()
        ? "Timer in pausa. Puoi chiudere e riprendere più tardi."
        : "Scegli una fase e premi Avvia. La fase successiva partirà solo quando vorrai.";
}
function updateTimer(time = now()) {
  const complete = settle(timer, time);
  if (complete) {
    const day = date(new Date(complete.at));
    if (complete.study) db.mins[day] = (db.mins[day] || 0) + complete.study;
    save();
    const message = complete.study
      ? "Studio completato. " + phases[timer.phase] + " pronta."
      : "Pausa finita. Puoi riprendere lo studio.";
    toast(message);
    const status = timerModal.querySelector("[role=status]");
    if (status) status.textContent = message;
  }
  let ms = remaining(timer, time),
    digits = fmt(Math.ceil(ms / 1000)),
    paused = !timer.end && ms < phaseSize();
  const write = (q, text) => {
    for (const e of $$(q)) if (e.textContent !== text) e.textContent = text;
  };
  write(".clock", digits);
  write("#todayMinutes", (db.mins[date()] || 0) + " min");
  write(".phaseLabel", paused ? "In pausa" : phases[timer.phase]);
  write(
    ".roundLabel",
    timer.phase === 2 && timer.rounds === 0
      ? "Pausa lunga"
      : timer.rounds + " di 4 completati",
  );
  for (const e of $$(".segments i"))
    e.classList.toggle("filled", +e.dataset.index < timer.rounds);
  for (const e of $$(".ring"))
    e.style.setProperty("--pc", (ms * 100) / phaseSize() + "%");
  for (const e of $$(".timer, .pomo")) {
    e.classList.toggle("running", !!timer.end);
    e.classList.toggle("rest", timer.phase !== 0);
  }
  const action = timer.end ? "Pausa" : paused ? "Riprendi" : "Avvia";
  for (const e of $$(".toggle")) {
    if (e.dataset.action !== action) {
      e.dataset.action = action;
      e.innerHTML = I(timer.end ? "Pause" : "Play", 17) + " " + action;
    }
  }
  for (const e of $$(".duration")) {
    const sel = +e.dataset.phase === timer.phase;
    e.classList.toggle("sel", sel);
    e.setAttribute("aria-pressed", String(sel));
  }
  return !!complete;
}
function timerCard(modal = false) {
  return box(
    `<div class="row spread"><h3>Pomodoro</h3>${modal ? B(I("X"), "this.closest('dialog').close()", "dismiss", "Chiudi Pomodoro") : B(I("Timer", 21), "timerBox()", "expandTimer", "Apri Pomodoro")}</div>
    <div class="tabs">${map(phases, (s, i) => `<button class="duration" data-phase="${i}" onclick="if(this.getAttribute('aria-pressed')!=='true')setTimer(${i})">${["Studio", "Breve", "Lunga"][i]}<span>${timer.durations[i]} min</span></button>`)}</div>
    <div class="ring"><div><strong class="clock" role="timer"></strong><small class="phaseLabel"></small></div></div>
    <div class="row center cycles"><span class="segments">${map([0, 1, 2, 3], (i) => `<i data-index="${i}"></i>`)}</span><span class="roundLabel"></span></div>
    <div class="row center">${B("Avvia", "toggle()", "primary toggle")}${B(I("RotateCcw", 17) + (modal ? " Azzera" : ""), "setTimer()", "", "Azzera")}</div>
    ${modal ? `<p role="status">Chiudi per tornare allo studio. Il timer continua finché non lo metti in pausa.</p>` : ""}`,
    "timer",
  );
}
function timerBox() {
  if (timerModal.open || dlg.open) return;
  timerModal.innerHTML = timerCard(true);
  timerModal.showModal();
  timerMessage();
  updateTimer();
}
for (const modal of [timerModal, dlg]) {
  modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      modal.close();
  });
}
timerModal.onclose = () => {
  if (!timerModal.open) timerModal.replaceChildren();
};
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) tick();
});
window.addEventListener("pageshow", () => tick());
function back() {
  const modal = $("dialog[open]");
  if (modal) modal.close();
  else if (document.body.classList.contains("open"))
    document.body.classList.remove("open");
  else if (exam) finish(false);
  else if (page === "home") return "exit";
  else if (page === "exam" && review) {
    review = null;
    render();
  } else
    go(
      {
        learn: theoryOrigin ? "theory" : "topic",
        topic: "courses",
        train: "practice",
        tools: "lab",
      }[page] || "home",
    );
  return "handled";
}
const preferredDark = matchMedia("(prefers-color-scheme: dark)");
db.theme = ["system", "dark", "light"].includes(db.theme)
  ? db.theme
  : typeof db.dark === "boolean"
    ? db.dark
      ? "dark"
      : "light"
    : "system";
function applyTheme(value) {
  if (value) db.theme = value;
  db.dark =
    db.theme === "dark" || (db.theme === "system" && preferredDark.matches);
  document.body.classList.toggle("dark", db.dark);
  const e = $(".themeToggle");
  if (e) {
    e.innerHTML = I(db.dark ? "Sun" : "Moon");
    e.title = db.dark ? "Passa al tema chiaro" : "Passa al tema scuro";
    e.setAttribute("aria-label", e.title);
  }
  for (const btn of $$(".appearance button")) {
    const sel = btn.dataset.theme === db.theme;
    btn.classList.toggle("sel", sel);
    btn.setAttribute("aria-pressed", String(sel));
  }
  if (value) save();
}
preferredDark.addEventListener("change", () => applyTheme());
function appearance() {
  return (
    box(
      `<h3>Aspetto</h3><p>Usa i colori del dispositivo o scegli il tema di Axiom.</p><div class="appearance tabs">${map(["system", "light", "dark"], (v, i) => `<button data-theme="${v}" onclick="applyTheme('${v}')">${I(["Settings", "Sun", "Moon"][i], 17)}${["Sistema", "Chiaro", "Scuro"][i]}</button>`)}</div>`,
    ) +
    box(`<h3>Pomodoro</h3><p>Durate in minuti, da 1 a 120. Dopo quattro sessioni di studio viene proposta la pausa lunga. I minuti di studio vengono registrati al completamento.</p>
    <form class="row wrap" onsubmit="event.preventDefault();changeDurations(this)">${map(phases, (s, i) => `<label>${s}<br><input type="number" min="1" max="120" required value="${timer.durations[i]}"></label>`)}<button class="primary">Salva durate</button></form>`)
  );
}
const samples = {
  C: [
    [
      "Somma",
      `#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 1;
    printf("Somma = %d\\n", a + b);
    return 0;
}`,
    ],
    [
      "Array",
      `#include <stdio.h>
int main(void){
    int a[] = {4, 7, 3, 10}, somma = 0;
    for(int i=0; i<4; i++) {
        somma += a[i];
        printf("i=%d  a[i]=%d  s=%d\\n", i, a[i], somma);
    }
}`,
    ],
    [
      "MCD",
      `#include <stdio.h>
int mcd(int a,int b){return b ? mcd(b,a%b) : a;}
int main(void){
    int a,b;
    if(scanf("%d %d",&a,&b)==2) printf("%d\\n", mcd(a,b));
}`,
    ],
  ],
  Verilog: [
    [
      "Full adder",
      `module full_adder(input a,b,cin, output s,cout);
  assign {cout,s} = a + b + cin;
endmodule

module tb;
  reg a,b,cin;
  wire s,cout;
  full_adder dut(a,b,cin,s,cout);
  integer i;
  initial begin
    $display("a b cin | cout s");
    for(i=0;i<8;i=i+1) begin
      {a,b,cin}=i; #1;
      $display("%b %b  %b  |   %b  %b",a,b,cin,cout,s);
    end
    $finish;
  end
endmodule`,
    ],
    [
      "Registro D",
      `module tb;
  logic clk=0, d=0, q;
  always #5 clk=~clk;
  always_ff @(posedge clk) q<=d;
  initial begin
    $monitor("t=%0t clk=%b d=%b q=%b",$time,clk,d,q);
    #3 d=1; #9 d=0; #14 $finish;
  end
endmodule`,
    ],
  ],
};
function openLab(l) {
  db.lang = lang = l;
  save();
  go("lab");
}
function lab() {
  return (
    head(
      "Laboratorio",
      "Compilazione locale · " +
        (lang === "C"
          ? "Clang · GNU17 / WebAssembly"
          : "Icarus Verilog 12 · SystemVerilog 2012"),
      B(I("FlaskConical") + " Strumenti", "go('tools')"),
    ) +
    tabs(
      ["C", "Verilog"],
      lang === "C" ? 0 : 1,
      (i) => `openLab('${i ? "Verilog" : "C"}')`,
    ) +
    box(
      `<div class="row spread wrap"><h3>${lang === "C" ? "main.c" : "design.sv"}</h3><div class="row wrap"><select onchange="sample(this.value);this.value=''"><option value="">Carica esempio</option>${map(samples[lang], ([n], i) => `<option value="${i}">${n}</option>`)}</select>${B(I("Download"), "sourceOut()", "", "Salva sorgente")}${B(I("Play", 17) + " Esegui", "run()", "primary")}</div></div><div id="editor"></div>${lang === "C" ? coding() : ""}${lang === "C" ? `<label>Input · stdin<textarea id="stdin" rows="2" oninput="db.stdin=this.value;save()">${esc(db.stdin ?? "12 8")}</textarea></label>` : "<p>Inserisci il circuito e il testbench nello stesso file.</p>"}<div class="row spread"><h3>Console</h3>${B("Interrompi", "stopper?.()")}</div><pre id="output">In attesa di esecuzione.</pre><p class="sub">Limite 20 secondi. Filesystem temporaneo isolato. Nessun accesso a processi POSIX o periferiche. Richiede un motore web aggiornato.</p>`,
    )
  );
}
function editor() {
  ed = new EditorView({
    doc: db[lang] ?? samples[lang][0][1],
    parent: $("#editor"),
    extensions: [
      basicSetup,
      oneDark,
      lang === "C" ? cpp() : StreamLanguage.define(verilog),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) {
          db[lang] = u.state.doc.toString();
          save();
        }
      }),
    ],
  });
}
function sample(i) {
  if (i !== "" && confirm("Sostituire il sorgente attuale con l’esempio?")) {
    db[lang] = samples[lang][i][1];
    save();
    render();
  }
}
function sourceOut() {
  download(ed.state.doc.toString(), lang === "C" ? "main.c" : "design.sv");
}
async function run() {
  stopper?.();
  let out = $("#output"),
    code = ed.state.doc.toString(),
    worker,
    iv,
    alive = true;
  out.textContent = "Compilazione in corso…";
  const end = (s) => {
    if (!alive) return;
    alive = false;
    clearTimeout(limit);
    worker?.terminate();
    iv?.terminate();
    out.textContent = s.slice(0, 100000);
    stopper = null;
  };
  let limit = setTimeout(() => end("Tempo massimo superato."), 20000);
  stopper = () => end("Interrotto.");
  try {
    if (lang === "C") {
      worker = new Worker("./cc.js", { type: "module" });
      worker.onmessage = ({ data: r }) =>
        end(
          [
            ...(r.err || []),
            r.out,
            "\nCodice di uscita · " + (r.status ?? "errore"),
          ].join("\n"),
        );
      worker.onerror = (e) =>
        end(e.message || "Errore nel caricamento di Clang");
      worker.postMessage({ code, input: $("#stdin").value + "\n" });
    } else {
      let { Icarus } = await import("./iv/dist/browser.js");
      if (!alive) return;
      iv = await Icarus.load();
      if (!alive) {
        iv.terminate();
        return;
      }
      let { compile: c, sim: s } = await iv.run({
        files: { "design.sv": code },
        flags: ["-g2012"],
        timeoutMs: 15000,
      });
      end(
        [
          c.stdout,
          c.stderr,
          s?.stdout,
          s?.stderr,
          "Codice di uscita · " + (s?.exitCode ?? c.exitCode),
        ]
          .filter(Boolean)
          .join("\n"),
      );
    }
  } catch (e) {
    end(String(e));
  }
}

let tool = 0,
  A = [
    [1, 2, 5],
    [2, 5, 12],
  ],
  hist = [];
function tools() {
  return (
    head("Strumenti", "Laboratorio visivo", B("Compilatori", "go('lab')")) +
    tabs(
      ["Grafico", "Gauss", "Full adder"],
      tool,
      (i) => `tool=${i};render()`,
    ) +
    box(
      [
        `<h3>Parabola e tangente</h3><div class="row wrap">${map(["a", "b", "c", "x₀"], (s, i) => `<label>${s}<input type="number" step=".5" value="${[1, 0, 0, 1][i]}" oninput="plot()"></label>`)}</div><canvas id="graph" width="840" height="420"></canvas><p id="slope"></p>`,
        `<h3>Matrice aumentata</h3><p>Modifica i valori e applica un’operazione alla volta. Nel modello iniziale prova R₂ − 2 R₁.</p>${map(A, (row, i) => `<div class="row matrix">${map(row, (v, j) => `<input type="number" step="any" value="${v}" onchange="A[${i}][${j}]=+this.value">`)}</div>`)}<div class="row wrap spaced">${select(
          A.map((_, i) => "R" + (i + 1)),
          1,
          "",
        )} ← ${select(["R + k·S", "k·R", "Scambia con S"], 0, "")} S = ${select(
          A.map((_, i) => "R" + (i + 1)),
          0,
          "",
        )} k = <input type="number" id="factor" value="-2" step="any">${B("Applica", "rowOp()", "primary")}${B("Annulla", "if(hist.length){A=hist.pop();render()}")}${B("2×3 / 3×4", "matrixSize()")}</div>${map(hist, (m, i) => "<p>" + rich("$\\\\begin{pmatrix}" + m.map((r) => r.join("&")).join("\\\\\\\\") + "\\\\end{pmatrix}$") + "</p>")}`,
        `<h3>Sommatore a un bit</h3><p>Seleziona i tre ingressi. Il riporto vale 1 quando almeno due ingressi valgono 1.</p><div class="row wrap">${map(["A", "B", "Cin"], (s) => `<label>${s} ${select(["0", "1"], 0, "plot()")}</label>`)}</div><div id="logic"></div>`,
      ][tool],
    )
  );
}
function matrixSize() {
  hist.push(A);
  A =
    A.length === 2
      ? [
          [1, 2, 3, 7],
          [2, 1, 1, 4],
          [1, 1, 1, 3],
        ]
      : [
          [1, 2, 5],
          [2, 5, 12],
        ];
  render();
}
function rowOp() {
  let [i, o, j] = $$("main select").map((x) => +x.value),
    k = +$("#factor").value;
  if ((i === j && o !== 1) || (o === 1 && !k))
    return toast("Scegli righe diverse e un fattore valido.");
  hist.push(structuredClone(A));
  if (o === 2) [A[i], A[j]] = [A[j], A[i]];
  else
    A[i] = A[i].map((x, n) =>
      Number((o === 1 ? k * x : x + k * A[j][n]).toPrecision(12)),
    );
  render();
}
function plot() {
  if (tool === 2) {
    let i = $$("main select").reduce((n, x) => 2 * n + Number(x.value), 0);
    $("#logic").innerHTML =
      "<pre>" +
      [
        "A B Cin   │ Cout S",
        ...Array.from({ length: 8 }, (_, k) => {
          let b = k.toString(2).padStart(3, 0),
            s = b.split("1").length - 1;
          return (
            b.split("").join(" ") +
            "     │   " +
            (s >> 1) +
            "  " +
            (s % 2) +
            (k === i ? "   ←" : "")
          );
        }),
      ].join("\n") +
      "</pre>";
    return;
  }
  if (tool) return;
  let [a, b, c, x] = $$("main input").map((n) => Number(n.value)),
    f = (t) => a * t * t + b * t + c,
    m = 2 * a * x + b,
    y = f(x),
    g = $("#graph").getContext("2d");
  g.resetTransform();
  g.clearRect(0, 0, 840, 420);
  g.translate(420, 210);
  for (let i = -420; i <= 420; i += 35) {
    g.strokeStyle = i ? "#82839930" : "#9294aa";
    g.beginPath();
    g.moveTo(i, -210);
    g.lineTo(i, 210);
    g.moveTo(-420, i);
    g.lineTo(420, i);
    g.stroke();
  }
  for (let j of [0, 1]) {
    g.beginPath();
    g.strokeStyle = j ? "#f68d42" : "#7752ef";
    g.lineWidth = 3;
    for (let i = -420; i <= 420; i++)
      g.lineTo(i, -35 * (j ? m * (i / 35 - x) + y : f(i / 35)));
    g.stroke();
  }
  $("#slope").textContent =
    `f(x) = ${a}x² + (${b})x + (${c}) · f(${x}) = ${y} · Pendenza della tangente = ${m}`;
}
const safe = (x) =>
  clean.sanitize(x, {
    ALLOWED_TAGS: [
      "b",
      "i",
      "u",
      "strong",
      "em",
      "br",
      "p",
      "span",
      "div",
      "ul",
      "li",
      "ol",
      "mark",
    ],
    ALLOWED_ATTR: ["style"],
  });
function newNote(i) {
  db.notes.unshift({
    title: i == null ? "Nuova pagina" : T[i].title,
    body: i == null ? "" : T[i].easy + "<br><br>",
  });
  note = 0;
  save();
  go("notes");
}
function notes() {
  let n = db.notes[note];
  return (
    head(
      "Quaderno",
      "Salvataggio automatico su questo dispositivo.",
      B(I("Plus") + " Nuova pagina", "newNote()", "primary"),
    ) +
    (!n
      ? box(
          "<h3>La prima pagina è tua.</h3><p>Puoi anche creare un appunto direttamente da una lezione.</p>",
        )
      : box(
          `<div class="row spread">${select(
            db.notes.map((x) => x.title),
            note,
            "note=+this.value;render()",
          )}${B(I("Trash2"), "deleteNote()", "", "Elimina pagina")}</div><input id="title" value="${esc(n.title)}" oninput="db.notes[note].title=this.value;$('main select').options[note].text=this.value;save()"><div class="row wrap toolbar" onmousedown="event.preventDefault()">${map(["bold", "italic", "underline", "insertUnorderedList", "removeFormat"], (k, i) => B(["<b>B</b>", "<i>I</i>", "<u>U</u>", "• Lista", "Pulisci"][i], `format('${k}')`))}${map(["#ffe68a", "#9cebc3", "#ffb8d5", "#c6bdff", "#9edfff"], (v, i) => B(`<span style="background:${v}"></span>`, `format('hiliteColor','${v}')`, "swatch", "Evidenzia " + ["giallo", "verde", "rosa", "viola", "blu"][i]))}</div><div id="paper" contenteditable="true" oninput="saveNote()">${safe(n.body)}</div>`,
        ))
  );
}
function format(k, v) {
  $("#paper").focus();
  if (v) document.execCommand("styleWithCSS", false, true);
  document.execCommand(k, false, v);
  saveNote();
}
function saveNote() {
  db.notes[note].body = safe($("#paper").innerHTML);
  save();
}
function deleteNote() {
  if (confirm("Eliminare questa pagina?")) {
    db.notes.splice(note, 1);
    note = 0;
    save();
    render();
  }
}
function download(x, name) {
  if (window.AxiomLocal) {
    window.AxiomLocal.write(name, x);
    return;
  }
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([x], { type: "text/plain;charset=utf-8" }),
  );
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function settings() {
  return (
    head("Impostazioni") +
    appearance() +
    box(
      `<label>Nome<input maxlength="36" value="${esc(db.name)}" onchange="db.name=this.value||'Xuan';save();render()"></label><h3 class="spaced">Backup locale</h3><p>Esporta appunti, progressi, simulazioni, appelli e sorgenti. Libri e prove importati rimangono separati.</p>${B("Esporta JSON", `download(JSON.stringify(db),'Axiom.json')`, "primary")}<label class="file">Ripristina<input type="file" accept=".json" onchange="restore(this.files[0])"></label>`,
    ) +
    box(
      `<h3>Axiom 1.3 · Wu Xuan</h3><p>App indipendente per Informatica, Università di Verona, Borgo Roma. Anno accademico 2026/27. Gli esercizi di Axiom sono originali e i punteggi sono indicativi. Argomenti e divisione in parti sono percorsi di studio, non un elenco di convocazioni ufficiali.</p><a href="${calendar}" target="_blank" rel="noopener">UniVR ↗</a> · <a href="./licenses.txt" target="_blank">Licenze</a>`,
    )
  );
}
async function restore(f) {
  try {
    let x = JSON.parse(await f.text());
    if (
      !Array.isArray(x.history) ||
      !Array.isArray(x.notes) ||
      !Array.isArray(x.examlog) ||
      !Array.isArray(x.events) ||
      !Number.isInteger(x.last) ||
      !T[x.last] ||
      typeof x.name !== "string"
    )
      throw Error();
    if (!confirm("Sostituire i dati locali con questo backup personale?"))
      return;
    let {
      name,
      last,
      notes,
      events,
      history,
      examlog,
      stars,
      mins,
      stats,
      C: c,
      Verilog,
      stdin,
      dark,
    } = x;
    let valid = (t) => Number.isInteger(t) && T[t],
      record = (h) => {
        if (
          !valid(h.id) ||
          !Number.isInteger(h.seed) ||
          !Number.isInteger(h.level) ||
          h.level < 1 ||
          h.level > 7
        )
          throw Error();
        return {
          ...h,
          kind: replay(h).kind,
          seconds: Number(h.seconds),
        };
      };
    let data = {
      name,
      last,
      notes: notes.map((n) => ({ title: String(n.title), body: safe(n.body) })),
      events: events.filter(
        (e) =>
          Number.isInteger(e.co) && C[e.co] && /^\d{4}-\d\d-\d\d$/.test(e.day),
      ),
      history: history.map(record),
      examlog: examlog
        .filter((e) => Number.isInteger(e.co) && C[e.co] && Array.isArray(e.a))
        .map((e) => ({
          ...e,
          tasks: e.tasks.map((t) => {
            const r = record(t);
            return { ...r, q: replay(r).q };
          }),
          score: Number(e.score),
        })),
      level: x.level,
      seen: Array.isArray(x.seen) ? x.seen.slice(0, 240) : [],
      stars: stars.filter((i) => valid(i) || extras.some((t) => t.id === i)),
      mins: Object.fromEntries(
        Object.entries(mins).map(([k, v]) => [k, Number(v)]),
      ),
      cards: x.cards || {},
      stats: stats || {},
      C: c,
      Verilog,
      stdin,
      dark,
      theme: x.theme,
      timer: clockState(x.timer, now()),
    };
    localStorage.axiom = JSON.stringify(data);
    location.reload();
  } catch {
    toast("Backup non valido o spazio insufficiente.");
  }
}
const files = new Promise((res, rej) => {
  let r = indexedDB.open("AxiomFiles", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("docs");
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
async function disk(op, ...args) {
  let base = await files;
  return new Promise((res, rej) => {
    let tx = base.transaction("docs", "readwrite"),
      r = tx.objectStore("docs")[op](...args);
    tx.oncomplete = () => res(r.result);
    tx.onabort = () => rej(tx.error);
  });
}
function docs() {
  return (
    head(
      "Materiali",
      "Importa i tuoi ZIP, PDF o immagini. I documenti restano sul dispositivo.",
      `<label class="file primary">${I("Upload")} Importa<input type="file" multiple accept=".zip,.pdf,.jpg,.jpeg,.png" onchange="addFiles(this.files)"></label>`,
    ) +
    box(
      `<h3>Prove e soluzioni</h3><p>Algebra lineare 2021–24 · sistemi, autospazi e basi. Architettura 2025 · MUX, FSM e routine LC-3. Le prove storiche possono differire dal formato attuale. Le scansioni vanno confrontate con l’originale.</p>${B("Gauss", "drill(0)")} ${B("Multiplexer", "drill(13)")} ${B("LC-3", "drill(21)")}<div id="book"></div>`,
    ) +
    '<div id="files"></div>'
  );
}
let keys = [];
async function listFiles() {
  keys = await disk("getAllKeys");
  if (!$("#files")) return;
  $("#files").innerHTML =
    map(
      keys,
      (k, i) =>
        `<div class="row">${B(I("BookOpen") + esc(k), `openFile(${i})`, "item")}${B(I("Trash2"), `removeFile(${i})`, "", "Rimuovi")}</div>`,
    ) || "<p>Nessun documento importato.</p>";
  let i = keys.findIndex((x) => x.includes("struttura-e-progetto"));
  if (i >= 0)
    $("#book").innerHTML =
      '<h3 class="spaced">Struttura e progetto dei calcolatori</h3>' +
      map(
        [
          ["Aritmetica", 81],
          ["Pipeline", 367],
          ["Gerarchia di memoria", 482],
          ["Logica", 768],
        ],
        ([s, n]) => B(s + " · " + n, `openFile(${i},${n})`),
      );
}
async function removeFile(i) {
  if (confirm("Rimuovere il documento dal dispositivo?")) {
    await disk("delete", keys[i]);
    listFiles();
  }
}
async function addFiles(fs) {
  try {
    toast("Importazione in corso…");
    for (let f of fs) {
      if (f.size > 150e6) throw Error();
      if (/\.zip$/i.test(f.name)) {
        let total = 0;
        let items = unzipSync(new Uint8Array(await f.arrayBuffer()), {
          filter: (e) => {
            if (!/\.(pdf|jpe?g|png)$/i.test(e.name)) return false;
            if ((total += e.originalSize) > 200e6) throw Error();
            return true;
          },
        });
        for (let [k, v] of Object.entries(items))
          await disk("put", new Blob([v]), k);
      } else if (/\.(pdf|jpe?g|png)$/i.test(f.name))
        await disk("put", f, f.name);
    }
    await listFiles();
    toast("Documenti salvati.");
  } catch {
    toast("Controlla il formato, le dimensioni o lo spazio disponibile.");
  }
}
async function openFile(i, n = 1) {
  try {
    activeFile = keys[i];
    let b = await disk("get", activeFile);
    dlg.className = "viewer";
    dlg.innerHTML = `<div class="row spread wrap"><div id="controls"></div>${B(I("X"), "this.closest('dialog').close()", "", "Chiudi")}</div><p>${esc(activeFile)}</p><div id="page"></div>`;
    dlg.showModal();
    if (!/\.pdf$/i.test(activeFile)) {
      let el = new Image();
      el.src = URL.createObjectURL(b);
      el.onload = () => URL.revokeObjectURL(el.src);
      $("#page").append(el);
      return;
    }
    let pdf = await import("./pdf.min.mjs");
    pdf.GlobalWorkerOptions.workerSrc = "./pdf.worker.min.mjs";
    reader = await pdf.getDocument({
      data: await b.arrayBuffer(),
      isEvalSupported: false,
      wasmUrl: new URL("pdf/wasm/", location.href).href,
      standardFontDataUrl: new URL("pdf/standard_fonts/", location.href).href,
      cMapUrl: new URL("pdf/cmaps/", location.href).href,
      cMapPacked: true,
    }).promise;
    await showPage(n);
  } catch (e) {
    if ($("#page"))
      $("#page").textContent = "Impossibile leggere il documento. " + e;
  }
}
async function showPage(n) {
  pg = Math.min(reader.numPages, Math.max(1, Math.trunc(n) || 1));
  $("#controls").innerHTML =
    B("←", "showPage(pg-1)") +
    `<input aria-label="Pagina" type="number" value="${pg}" onchange="showPage(+this.value)"> / ${reader.numPages} ` +
    B("→", "showPage(pg+1)");
  let p = await reader.getPage(pg),
    v = p.getViewport({ scale: 1500 / p.getViewport({ scale: 1 }).width }),
    el = document.createElement("canvas");
  el.width = v.width;
  el.height = v.height;
  $("#page").replaceChildren(el);
  await p.render({ canvasContext: el.getContext("2d"), viewport: v }).promise;
}
dlg.onclose = () => {
  if (dlg.open) return;
  dlg.className = "";
  dlg.removeAttribute("aria-label");
  reader?.loadingTask?.destroy();
  reader = null;
  dlg.innerHTML = "";
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("open");
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    search();
  }
});
Object.assign(window, {
  guide,
  endGuide,
  showFormTable,
  openCalc,
  openTable,
  go,
  save,
  render,
  learn,
  drill,
  star,
  answer,
  openTheory,
  theoryResults,
  readParts,
  clearMark,
  retryParts,
  retryLog,
  pickLevel,
  reveal,
  hint,
  theory,
  filterForms,
  formFavorites,
  turnPage,
  chooseTerm,
  courseExam,
  courseForms,
  randomTopic,
  addEvent,
  begin,
  finish,
  saveExam,
  search,
  match,
  toggle,
  setTimer,
  timerBox,
  applyTheme,
  changeDurations,
  back,
  openLab,
  sourceOut,
  run,
  sample,
  plot,
  rowOp,
  matrixSize,
  newNote,
  format,
  saveNote,
  deleteNote,
  download,
  restore,
  addFiles,
  openFile,
  showPage,
  removeFile,
  db,
  timer,
  $,
});

Object.defineProperties(window, {
  co: { configurable: true, get: () => co, set: (v) => (co = v) },
  id: { configurable: true, get: () => id, set: (v) => (id = v) },
  mode: { configurable: true, get: () => mode, set: (v) => (mode = v) },
  level: { configurable: true, get: () => level, set: (v) => (level = v) },
  seed: { configurable: true, get: () => seed, set: (v) => (seed = v) },
  exam: { configurable: true, get: () => exam, set: (v) => (exam = v) },
  review: { configurable: true, get: () => review, set: (v) => (review = v) },
  stopper: {
    configurable: true,
    get: () => stopper,
    set: (v) => (stopper = v),
  },
  tool: { configurable: true, get: () => tool, set: (v) => (tool = v) },
  A: { configurable: true, get: () => A, set: (v) => (A = v) },
  hist: { configurable: true, get: () => hist, set: (v) => (hist = v) },
  note: { configurable: true, get: () => note, set: (v) => (note = v) },
  session: {
    configurable: true,
    get: () => session,
    set: (v) => (session = v),
  },
  pg: { configurable: true, get: () => pg, set: (v) => (pg = v) },
});

function nextCard() {
  let l = topics(co)
    .filter((t) => t.id !== flash?.id)
    .sort((a, b) => (db.cards?.[a.id] || 0) - (db.cards?.[b.id] || 0));
  flash = l[0];
  render();
}
function flashcard() {
  return (
    head("Flashcard", C[co][0], B("Esci", "go('practice')")) +
    box(
      `<h2>${flash.title}</h2><p>Prova a ricostruire la regola e le sue condizioni. Quando può fallire?</p><details><summary>Mostra il retro</summary>${formula(flash)}<p>${flash.theory}</p><div class="hint">${flash.trap}</div>${B("Da ripassare", "rate(0)")} ${B("La ricordo", "rate(1)", "primary")} ${B("Prova un esercizio", `drill(${flash.id})`)}</details>`,
    )
  );
}
function rate(ok) {
  db.cards ??= {};
  db.cards[flash.id] = ok ? now() + 86400000 : 1;
  save();
  nextCard();
}
function studyPlan() {
  let e = [...db.events]
    .filter((x) => x.day >= date())
    .sort((x, y) => x.day.localeCompare(y.day))[0];
  if (!e)
    return "<p>Aggiungi un appello futuro per calcolare il ritmo di ripasso.</p>";
  let days = Math.max(
    1,
    Math.ceil((Date.parse(e.day) - Date.parse(date())) / 86400000),
  );
  let list = topics(e.co).filter(
    (t) => !master(t) || db.stats[t.id].due <= now(),
  );
  return `<h3>Obiettivo · ${C[e.co][0]}</h3><p>Entro il ${e.day.split("-").reverse().join("/")} · ${list.length} argomenti da affrontare o ripassare. Ritmo suggerito di ${Math.ceil(list.length / days)} al giorno.</p>${list.length ? B("Inizia il piano", `learn(${list[0].id})`, "primary") : ""}<hr>`;
}
const specs = [
  [
    "Somma",
    "Leggi due interi. Stampa la stringa Somma = seguita da uno spazio e dal totale.",
    [
      [12, 8],
      [0, 0],
      [-7, 2],
      [-1, -1],
    ],
    (a, b) => "Somma = " + (a + b),
  ],
  [
    "Massimo comune divisore",
    "Leggi due interi non negativi e stampa solo il loro MCD.",
    [
      [12, 8],
      [0, 18],
      [10, 7],
      [49, 14],
    ],
    (a, b) => {
      while (b) [a, b] = [b, a % b];
      return String(a);
    },
  ],
  [
    "Conteggio dei pari",
    "Leggi N seguito da N numeri interi. Stampa solo il numero dei valori pari, incluso lo zero.",
    [[4, 2, 5, -2, 7], [1, 0], [0], [5, 1, 3, 5, 7, 9]],
    (n, ...a) => String(a.filter((x) => x % 2 === 0).length),
  ],
];
function coding() {
  return `<details><summary>Sfide C · verifica con casi di prova</summary>${select(
    specs.map((x) => x[0]),
    challenge,
    "chooseTest(+this.value)",
  )}<p id="spec">${specs[challenge][1]}</p>${B("Esegui tutti i test", "testCode()")}</details>`;
}
function chooseTest(i) {
  challenge = i;
  $("#spec").textContent = specs[i][1];
}
async function testCode() {
  stopper?.();
  let out = $("#output"),
    s = specs[challenge],
    code = ed.state.doc.toString(),
    w,
    abort = false;
  out.textContent = "Verifica in corso…\n";
  let tm = setTimeout(() => stopper?.(), 40000);
  stopper = () => {
    abort = true;
    clearTimeout(tm);
    w?.terminate();
    out.textContent += "Interrotto.";
    stopper = null;
  };
  for (let args of s[2]) {
    if (abort) return;
    w = new Worker("./cc.js", { type: "module" });
    let r = await new Promise((resolve) => {
      w.onmessage = (e) => resolve(e.data);
      w.onerror = (e) => resolve({ err: [e.message] });
      w.postMessage({ code, input: args.join(" ") + "\n" });
    });
    w.terminate();
    if (r.status !== 0) {
      out.textContent += (r.err || []).join("\n") + " " + (r.out || "");
      break;
    }
    let expected = s[3](...args),
      got = r.out.trim();
    out.textContent +=
      (got === expected ? "✓" : "×") +
      "  " +
      args.join(" ") +
      "   →   " +
      got.slice(0, 200) +
      (got === expected ? "" : "  (atteso " + expected + ")") +
      "\n";
  }
  clearTimeout(tm);
  stopper = null;
}
function english() {
  return `<h3 class="spaced">Ascolto e produzione</h3><p>Ascolta il messaggio. Which day will the workshop take place? Why did it change?</p>${B("Ascolta", "speak()")}<details><summary>Trascrizione e soluzione</summary>${englishText}<p>Friday. The original room was unavailable due to repairs.</p></details><p>Speaking · Argomenta per 90 secondi a favore o contro le lezioni registrate. Porta un esempio e rispondi a una critica.</p><p>Writing · Scrivi una email di 180 parole per proporre un gruppo di studio. Indica scopo, orari e un’alternativa per chi lavora.</p>${B("Scrivi nel quaderno", "newNote()")}`;
}
const englishText =
  "The coding workshop was originally scheduled for Wednesday. Due to repairs in the main lecture hall, we had to postpone it until Friday. Please register by Thursday evening.";
function speak() {
  if (!window.speechSynthesis) return toast("Sintesi vocale non disponibile.");
  let u = new SpeechSynthesisUtterance(englishText);
  u.lang = "en-GB";
  u.rate = 0.88;
  u.onerror = () => toast("Voce inglese non disponibile.");
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
Object.assign(window, { nextCard, rate, testCode, chooseTest, speak });
resumeExam();
render();
setInterval(() => {
  if (!document.hidden && (exam || timer.end)) tick();
}, 250);
setInterval(() => {
  if (!document.hidden && !exam && !timer.end) updateTimer();
}, 30000);
if (location.host === "127.0.0.1:42681") {
  const key = Date.now().toString(36) + Math.random().toString(36).slice(2);
  const path = "./presence?id=" + key;
  const ping = () =>
    fetch(path, { method: "POST", cache: "no-store" }).catch(() => {});
  window.addEventListener("pageshow", ping);
  setInterval(ping, 30000);
  window.addEventListener("pagehide", () =>
    navigator.sendBeacon(path + "&event=close", ""),
  );
}
