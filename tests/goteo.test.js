import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { armarPedido, indexarCatalogo, sugerirTipoGoteo } from "../src/app.js";

const catalogo = indexarCatalogo(JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8")));

const MICROGOTEO = "tubo-microgoteo-hunter-riego-rollo-30-metros-macetas-huertas-dypf7";
const EURODRIP = "manguera-cano-riego-goteo-4-litros-hora-x-100mts-eurodrip";
const CONECTOR_16 = "conector-inicial-1-2-16-mm-aro-goma-riego-polietileno";
const CONECTORES_4 = "conectores-microtubo";
const ESTACAS = "estacas-microaspersion-j63px";
const TOBERA = "tobera-hunter-psu-04-con-boquilla-a-eleccion";
const TOBERA_RB = "tobera-aspersor-rain-bird-van-regulable-a-eleccion";
const ROTOR = "rotor-aspersor-hunter-pgj-04-ultra";

function pedido(parcial) {
  return armarPedido(catalogo, {
    lawnM2: 0,
    dripMeters: 0,
    pots: 0,
    microSprayStakes: 0,
    system: "canilla",
    water: "red-buena",
    ...parcial,
  });
}

function ids(order) {
  return order.lines.map((line) => line.productId);
}

function tieneCesped(order) {
  return order.lines.some((line) => [TOBERA, TOBERA_RB, ROTOR, "difusor-emergente-hunter-pro-spray-pros-04-de-4-pulgadas-10-cm"].includes(line.productId));
}

function avisosCesped(order) {
  return (order.notices || []).filter((n) => /césped|cesped|aspersor|tobera|rotor/i.test(n));
}

test("solo goteo con Microgoteo 4 mm arma una zona sin aspersores de césped", () => {
  const order = pedido({ lawnM2: 0, dripMeters: 25, dripType: "micro4mm" });
  assert.equal(order.ready, true);
  assert.equal(order.inputs.lawnM2, 0);
  assert.equal(order.inputs.dripType, "micro4mm");
  assert.equal(order.summary.lawnHeads, 0);
  assert.equal(order.summary.lawnZones, 0);
  assert.equal(order.summary.dripZones, 1);
  assert.equal(order.summary.totalZones, 1);
  assert.ok(ids(order).includes(MICROGOTEO));
  assert.ok(ids(order).includes(CONECTORES_4));
  assert.equal(ids(order).includes(EURODRIP), false);
  assert.equal(tieneCesped(order), false);
  assert.equal(avisosCesped(order).length, 0);
  assert.ok(order.groups.some((g) => g.id === "control" && g.lines.length > 0));
  const micro = order.lines.find((l) => l.productId === MICROGOTEO);
  assert.match(micro.variantLabel, /30\s*cm/i);
  assert.equal(micro.qty, 1);
});

test("solo goteo con Eurodrip 16 mm se puede pedir aunque el tramo sea corto", () => {
  const order = pedido({ lawnM2: 0, dripMeters: 25, dripType: "eurodrip16mm" });
  assert.equal(order.ready, true);
  assert.equal(order.inputs.dripType, "eurodrip16mm");
  assert.equal(order.summary.totalZones, 1);
  assert.ok(ids(order).includes(EURODRIP));
  assert.ok(ids(order).includes(CONECTOR_16));
  assert.equal(ids(order).includes(MICROGOTEO), false);
  assert.equal(tieneCesped(order), false);
  assert.equal(avisosCesped(order).length, 0);
  const rollo = order.lines.find((l) => l.productId === EURODRIP);
  assert.equal(rollo.qty, 1);
});

test("si el usuario no elige tipo, 25 m sugiere 4 mm y 80 m sugiere Eurodrip 16 mm", () => {
  assert.equal(sugerirTipoGoteo(25), "micro4mm");
  assert.equal(sugerirTipoGoteo(80), "eurodrip16mm");
  const corto = pedido({ dripMeters: 25 });
  const largo = pedido({ dripMeters: 80 });
  assert.equal(corto.inputs.dripType, "micro4mm");
  assert.equal(largo.inputs.dripType, "eurodrip16mm");
  assert.ok(ids(corto).includes(MICROGOTEO));
  assert.ok(ids(largo).includes(EURODRIP));
});

test("solo estacas de microaspersión cotiza sin césped ni metros de goteo", () => {
  const order = pedido({ lawnM2: 0, dripMeters: 0, pots: 0, microSprayStakes: 8, microSprayAngle: "180°" });
  assert.equal(order.ready, true);
  assert.equal(order.inputs.microSprayStakes, 8);
  assert.equal(order.inputs.microSprayAngle, "180°");
  assert.equal(order.summary.lawnHeads, 0);
  assert.equal(order.summary.totalZones, 1);
  assert.equal(tieneCesped(order), false);
  assert.equal(avisosCesped(order).length, 0);
  const estacas = order.lines.find((l) => l.productId === ESTACAS);
  assert.ok(estacas, "faltan las estacas de microaspersión");
  assert.equal(estacas.qty, 8);
  assert.equal(estacas.variantLabel, "180°");
  assert.equal(estacas.url, "https://irrigar.com.ar/productos/estacas-microaspersion-j63px/");
  assert.ok(estacas.image);
  assert.ok(estacas.unitPrice > 0);
  assert.ok(order.groups.some((g) => g.id === "control" && g.lines.length > 0));
});

test("combinado césped + Eurodrip 16 mm + estacas de microaspersión", () => {
  const order = pedido({
    lawnM2: 80,
    dripMeters: 25,
    dripType: "eurodrip16mm",
    microSprayStakes: 6,
    microSprayAngle: "360°",
    system: "multizona",
  });
  assert.equal(order.ready, true);
  assert.ok(order.summary.lawnHeads > 0);
  assert.ok(order.summary.lawnZones >= 1);
  assert.equal(order.summary.dripZones, 1);
  assert.equal(order.summary.totalZones, order.summary.lawnZones + 1);
  assert.ok(tieneCesped(order));
  assert.ok(ids(order).includes(EURODRIP));
  assert.ok(ids(order).includes(CONECTOR_16));
  assert.equal(ids(order).includes(MICROGOTEO), false);
  const estacas = order.lines.find((l) => l.productId === ESTACAS);
  assert.ok(estacas);
  assert.equal(estacas.qty, 6);
  assert.equal(estacas.variantLabel, "360°");
  assert.ok(order.lines.some((l) => l.productId === "electrovalvula-hunter-pgv-100-1"));
});

test("solo goteo en Multizona suma electroválvula y no muestra aspersores de césped", () => {
  const order = pedido({ lawnM2: 0, dripMeters: 25, pots: 4, microSprayStakes: 3, dripType: "micro4mm", system: "multizona" });
  assert.equal(order.ready, true);
  assert.equal(order.summary.totalZones, 1);
  assert.equal(tieneCesped(order), false);
  assert.equal(avisosCesped(order).length, 0);
  assert.ok(order.lines.some((l) => l.productId === "electrovalvula-hunter-pgv-100-1"));
  assert.ok(order.groups.some((g) => g.id === "control"));
});

test("el ángulo por defecto de las estacas es 360°", () => {
  const order = pedido({ microSprayStakes: 4 });
  assert.equal(order.inputs.microSprayAngle, "360°");
  const estacas = order.lines.find((l) => l.productId === ESTACAS);
  assert.equal(estacas.variantLabel, "360°");
});

test("el catálogo tiene foto, precio y URL de estacas, microgoteo y Eurodrip", () => {
  for (const id of [ESTACAS, MICROGOTEO, EURODRIP, CONECTOR_16, CONECTORES_4]) {
    const p = catalogo.products.find((x) => x.id === id);
    assert.ok(p, "falta " + id);
    assert.ok(p.url.startsWith("https://irrigar.com.ar/productos/"));
    assert.ok(p.variants[0].effectivePrice > 0);
    assert.ok(p.image, "sin foto " + id);
  }
  const estacas = catalogo.products.find((x) => x.id === ESTACAS);
  assert.deepEqual(estacas.variants.map((v) => v.label), ["90°", "180°", "360°"]);
});
