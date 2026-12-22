// El campo de cantidad de estacas en pantalla: qué muestra y qué cotiza al salir del campo o tocar +.
// Usa un DOM mínimo, sin dependencias, con los manejadores reales de src/app.js.
import { before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const catalogo = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
const nodos = new Map();
let filas; // ángulo -> { fila, campo, mas, menos }

function nodo(extra) {
  const clases = new Set(), manejadores = {};
  return {
    value: "", innerHTML: "", textContent: "", hidden: false, disabled: false, open: false, dataset: {}, manejadores,
    style: { setProperty() {} },
    classList: {
      add: (c) => clases.add(c),
      contains: (c) => clases.has(c),
      toggle: (c, si = !clases.has(c)) => { clases[si ? "add" : "delete"](c); return si; },
    },
    addEventListener: (tipo, fn) => { (manejadores[tipo] ||= []).push(fn); },
    setAttribute() {}, focus() {}, scrollIntoView() {},
    querySelectorAll: () => [],
    matches: () => false,
    closest: () => null,
    ...extra,
  };
}

function buscar(selector) {
  if (!nodos.has(selector)) nodos.set(selector, nodo());
  return nodos.get(selector);
}

// Las filas salen del HTML que dibuja la app: si cambia un ángulo o un botón, el test se entera.
function armarFilas() {
  const html = buscar("#stakes-list").innerHTML;
  return Object.fromEntries(html.split('data-angle="').slice(1).map((trozo) => {
    const angulo = trozo.slice(0, trozo.indexOf('"'));
    assert.match(trozo, /<input type="number"/);
    assert.match(trozo, /data-step="-1"/);
    assert.match(trozo, /data-step="1"/);
    const fila = nodo({ dataset: { angle: angulo } });
    const enFila = (selector) => (selector === "[data-angle]" ? fila : null);
    const campo = nodo({ matches: (s) => s === "input", closest: enFila });
    const boton = (paso) => {
      const b = nodo({ dataset: { step: paso }, closest: (s) => (s === "[data-step]" ? b : enFila(s)) });
      return b;
    };
    const mas = boton("1"), menos = boton("-1");
    fila.querySelector = (s) => ({ input: campo, '[data-step="1"]': mas, '[data-step="-1"]': menos })[s];
    return [angulo, { fila, campo, mas, menos }];
  }));
}

const disparar = (tipo, target) => buscar("#stakes-list").manejadores[tipo].forEach((fn) => fn({ type: tipo, target }));
const escribir = (angulo, texto) => { filas[angulo].campo.value = texto; disparar("input", filas[angulo].campo); };
const salir = (angulo) => disparar("focusout", filas[angulo].campo);
// En el navegador, tocar un botón con el campo activo primero saca el foco del campo.
const tocarMas = (angulo) => { salir(angulo); disparar("click", filas[angulo].mas); };
const muestra = (angulo) => filas[angulo].campo.value;

// Lo que se cotiza, leído del link de WhatsApp del presupuesto en pantalla.
function cotiza() {
  const link = /id="wa-btn" href="([^"]+)"/.exec(buscar("#summary").innerHTML);
  if (!link) return null;
  const mensaje = new URL(link[1].replaceAll("&amp;", "&")).searchParams.get("text");
  return /^- Estacas de microaspersión: (.*)$/m.exec(mensaje)?.[1] ?? null;
}

before(async () => {
  globalThis.document = {
    body: nodo(),
    querySelector: buscar,
    querySelectorAll: (s) => (s === "#stakes-list [data-angle]" && filas ? Object.values(filas).map((f) => f.fila) : []),
  };
  globalThis.fetch = async () => ({ json: async () => catalogo });
  await import("../src/app.js");
  for (let i = 0; i < 50 && !buscar("#stakes-list").manejadores.focusout; i++) await new Promise((ok) => setImmediate(ok));
  assert.ok(buscar("#stakes-list").manejadores.focusout, "la app no llegó a iniciar");
  filas = armarFilas();
  assert.deepEqual(Object.keys(filas), ["90°", "180°", "360°"]);
});

beforeEach(() => {
  for (const angulo of Object.keys(filas)) { escribir(angulo, ""); salir(angulo); }
  assert.equal(cotiza(), null);
});

test("al salir del campo, los decimales quedan redondeados como se cotizan", () => {
  escribir("90°", "1.6");
  salir("90°");
  assert.equal(muestra("90°"), "2");
  assert.equal(cotiza(), "2 (90°)");

  escribir("90°", "1.4");
  salir("90°");
  assert.equal(muestra("90°"), "1");
  assert.equal(cotiza(), "1 (90°)");
});

// Con 0 el campo queda vacío y se ve el «0» del placeholder.
test("0,4 y los negativos quedan en 0", () => {
  assert.match(buscar("#stakes-list").innerHTML, /placeholder="0"/);
  for (const texto of ["0.4", "-5"]) {
    escribir("180°", "3");
    escribir("180°", texto);
    salir("180°");
    assert.equal(muestra("180°"), "", texto);
    assert.equal(cotiza(), null, texto);
  }
});

test("el cupo de 200 se comparte entre los ángulos", () => {
  escribir("90°", "150");
  salir("90°");
  escribir("180°", "80");
  salir("180°");
  assert.equal(muestra("90°"), "150");
  assert.equal(muestra("180°"), "50");
  assert.equal(cotiza(), "200 (150 de 90° y 50 de 180°)");
  assert.equal(filas["360°"].mas.disabled, true);
});

test("tocar + después de escribir 1,6 llega a 3", () => {
  escribir("360°", "1.6");
  tocarMas("360°");
  assert.equal(muestra("360°"), "3");
  assert.equal(cotiza(), "3 (360°)");
});
