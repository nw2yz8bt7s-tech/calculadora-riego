import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { armarPedido, indexarCatalogo, mensajeWhatsApp } from "../src/app.js";

const catalogo = indexarCatalogo(JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8")));
const ESTACAS = "estacas-microaspersion-j63px";

const pedido = (parcial) => armarPedido(catalogo, { system: "canilla", water: "red-buena", ...parcial });
const estacas = (order) => order.lines.filter((l) => l.productId === ESTACAS).map((l) => [l.variantLabel, l.qty]);

test("cada ángulo con cantidad va en su propia línea y con su variante", () => {
  const order = pedido({ microSprayByAngle: { "90°": 2, "180°": 2 } });
  assert.deepEqual(estacas(order), [["90°", 2], ["180°", 2]]);
  assert.equal(order.inputs.microSprayStakes, 4);
  assert.deepEqual(estacas(pedido({ microSprayByAngle: { "360°": 3, "90°": 1, "180°": 2 } })), [["90°", 1], ["180°", 2], ["360°", 3]]);
});

test("microtubo y conectores salen del total de estacas, no de cada ángulo", () => {
  const resto = (order) => order.lines.filter((l) => l.productId !== ESTACAS);
  const mezcla = pedido({ microSprayByAngle: { "90°": 15, "180°": 14, "360°": 11 } });
  const unSolo = pedido({ microSprayByAngle: { "360°": 40 } });
  assert.deepEqual(resto(mezcla), resto(unSolo));
  assert.deepEqual(mezcla.consult, unSolo.consult);
  // 40 estacas piden 60 m: 2 rollos, entre lo que hay en stock y lo que queda a consultar.
  const rollos = [...mezcla.lines, ...mezcla.consult].filter((l) => l.productId === "rollo-de-microtubo-x-50-mts");
  assert.equal(rollos.reduce((n, l) => n + l.qty, 0), 2);
});

test("el stock se controla por ángulo", () => {
  const stock = catalogo.byId.get(ESTACAS).variants.find((v) => v.label === "90°").stock;
  const order = pedido({ microSprayByAngle: { "90°": stock + 5, "180°": 1 } });
  assert.deepEqual(estacas(order), [["90°", stock], ["180°", 1]]);
  const falta = order.consult.filter((c) => c.productId === ESTACAS);
  assert.deepEqual(falta.map((c) => [c.variantLabel, c.qty]), [["90°", 5]]);
});

test("el tope de 200 es sobre el total", () => {
  const order = pedido({ microSprayByAngle: { "90°": 150, "180°": 150, "360°": 10 } });
  assert.deepEqual(order.inputs.microSprayByAngle, { "90°": 150, "180°": 50, "360°": 0 });
  assert.equal(order.inputs.microSprayStakes, 200);
});

test("todas las cantidades en cero no arman pedido", () => {
  assert.equal(pedido({ microSprayByAngle: { "90°": 0, "180°": 0, "360°": 0 } }).ready, false);
});

test("el WhatsApp detalla las cantidades por ángulo", () => {
  const linea = (microSprayByAngle) => mensajeWhatsApp(pedido({ microSprayByAngle })).match(/^- Estacas de microaspersión: .*$/m)[0];
  assert.equal(linea({ "360°": 4 }), "- Estacas de microaspersión: 4 (360°)");
  assert.equal(linea({ "90°": 2, "180°": 2 }), "- Estacas de microaspersión: 4 (2 de 90° y 2 de 180°)");
  assert.equal(linea({ "90°": 1, "180°": 2, "360°": 3 }), "- Estacas de microaspersión: 6 (1 de 90°, 2 de 180° y 3 de 360°)");
});
