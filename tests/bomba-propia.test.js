import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { armarPedido, indexarCatalogo, mensajeWhatsApp } from "../src/app.js";

const catalogo = indexarCatalogo(JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8")));
const PRESSCONTROL = "controlador-automatico-presion-c-cable-motorarg-inteligente";

function pedido(parcial) {
  return armarPedido(catalogo, { lawnM2: 50, system: "canilla", ...parcial });
}

const esBomba = (line) => /^bomba-/.test(line.productId);
const sinBomba = (order) => !order.lines.some(esBomba) && !order.consult.some((c) => /bomba/i.test(c.name));

test("tanque con bomba propia: saca solo la bomba y deja el Presscontrol", () => {
  const con = pedido({ water: "tanque" });
  const propia = pedido({ water: "tanque", hasPump: true });
  const bomba = con.lines.find(esBomba);
  assert.ok(bomba);
  assert.ok(sinBomba(propia));
  assert.deepEqual(propia.lines, con.lines.filter((l) => !esBomba(l)));
  assert.equal(propia.lines.filter((l) => l.productId === PRESSCONTROL).length, 1);
  assert.equal(propia.totals.subtotal, con.totals.subtotal - bomba.lineTotal);
});

test("pozo con bomba propia: sin bomba, sin Presscontrol y sin grupo de bombeo", () => {
  const con = pedido({ water: "pozo" });
  const propia = pedido({ water: "pozo", hasPump: true });
  const bomba = con.lines.find(esBomba);
  assert.ok(bomba);
  assert.ok(sinBomba(propia));
  assert.equal(propia.lines.some((l) => l.productId === PRESSCONTROL), false);
  assert.equal(propia.groups.some((g) => g.id === "bombeo"), false);
  assert.equal(propia.totals.subtotal, con.totals.subtotal - bomba.lineTotal);
});

test("con bomba propia no se pide asesoramiento por falta de una bomba apta", () => {
  const exigente = { lawnM2: 2000, water: "pozo", wellDepth: "mas-60", system: "multizona" };
  assert.equal(pedido(exigente).pumpHelp?.help, true);
  const propia = pedido({ ...exigente, hasPump: true });
  assert.equal(propia.pumpHelp, null);
  assert.ok(sinBomba(propia));
  assert.equal(propia.notices.some((n) => /supera/i.test(n)), false);
});

test("el WhatsApp avisa que ya hay bomba y no la lista", () => {
  for (const water of ["tanque", "pozo"]) {
    const bomba = pedido({ water }).lines.find(esBomba);
    const texto = mensajeWhatsApp(pedido({ water, hasPump: true }));
    assert.match(texto, /^- Bomba: ya tengo$/m);
    assert.equal(texto.includes(bomba.name), false);
    assert.doesNotMatch(texto, /Alimentación:|Profundidad del agua:/);
  }
  assert.doesNotMatch(mensajeWhatsApp(pedido({ water: "tanque" })), /ya tengo/);
});

test("con agua de red la opción no tiene efecto", () => {
  for (const water of ["red-buena", "red-poca"]) {
    assert.deepEqual(pedido({ water, hasPump: true }), pedido({ water }));
  }
});
