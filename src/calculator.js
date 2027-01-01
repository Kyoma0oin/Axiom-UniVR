// Real numbers only. Parse a small mathematical grammar, never JavaScript.
export function calculate(source, degrees = false, ans = 0) {
  const scale = degrees ? Math.PI / 180 : 1;
  const factorial = (n) => {
    if (!Number.isInteger(n) || n < 0 || n > 170)
      throw Error("Per n! usa un intero tra 0 e 170.");
    let x = 1;
    for (let i = 2; i <= n; i++) x *= i;
    return x;
  };
  const f = {
    sin: (x) => Math.sin(scale * x),
    cos: (x) => Math.cos(scale * x),
    tan: (x) => {
      if (Math.abs(Math.cos(scale * x)) < 1e-14)
        throw Error("Tangente non definita per questo angolo.");
      return Math.tan(scale * x);
    },
    asin: (x) => Math.asin(x) / scale,
    acos: (x) => Math.acos(x) / scale,
    atan: (x) => Math.atan(x) / scale,
    log: Math.log10,
    ln: Math.log,
    log2: Math.log2,
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    exp: Math.exp,
    abs: Math.abs,
  };
  const constants = { pi: Math.PI, e: Math.E, ans };
  if (!source.trim()) throw Error("Inserisci un’espressione.");
  if (source.length > 180) throw Error("Espressione troppo lunga.");
  const tokens =
    source
      .toLowerCase()
      .replaceAll("π", " pi ")
      .replaceAll("√", " sqrt ")
      .replaceAll("∛", " cbrt ")
      .replaceAll("−", "-")
      .replaceAll("×", "*")
      .replaceAll("÷", "/")
      .replaceAll(",", ".")
      .match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|log2|[a-z]+|\S/g) || [];
  let i = 0;
  const take = (x) => tokens[i] === x && !!++i;
  const close = () => {
    if (!take(")")) throw Error("Controlla le parentesi.");
  };
  function atom() {
    const t = tokens[i++];
    let x;
    if (t === "(") {
      x = sum();
      close();
    } else if (Object.hasOwn(constants, t)) x = constants[t];
    else if (Object.hasOwn(f, t)) {
      if (!take("(")) throw Error("Usa le parentesi per le funzioni.");
      x = f[t](sum());
      close();
    } else if (t && /^[\d.]/.test(t) && !Number.isNaN(+t)) x = +t;
    else throw Error("Controlla i numeri e gli operatori.");
    while (true) {
      if (take("!")) x = factorial(x);
      else if (take("%")) x /= 100;
      else break;
    }
    if (!Number.isFinite(x))
      throw Error("Valore fuori dal dominio reale o troppo grande.");
    return x;
  }
  function power() {
    if (take("+")) return power();
    if (take("-")) return -power();
    const base = atom();
    return take("^") ? base ** power() : base;
  }
  function product() {
    let x = power();
    while (true) {
      if (take("*")) x *= power();
      else if (take("/")) {
        const y = power();
        if (y === 0) throw Error("Non puoi dividere per zero.");
        x /= y;
      } else if (
        tokens[i] &&
        (/^[a-z(]/.test(tokens[i]) ||
          (tokens[i - 1] === ")" && /^\d/.test(tokens[i])))
      )
        x *= power();
      else return x;
    }
  }
  function sum() {
    let x = product();
    while (true) {
      if (take("+")) x += product();
      else if (take("-")) x -= product();
      else return x;
    }
  }
  const value = sum();
  if (i !== tokens.length)
    throw Error("Controlla le parentesi e gli operatori.");
  if (!Number.isFinite(value))
    throw Error("Risultato non reale o troppo grande.");
  return value;
}
export const fmt = (x) => String(Number(x.toPrecision(14))).replace(".", ",");
