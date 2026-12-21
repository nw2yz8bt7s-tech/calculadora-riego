import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BAR_A_METROS,
  PERDIDAS_M,
  demandaHidraulica,
  alturaNecesaria,
  elegirBomba,
  caudalEnAltura,
  BOMBAS_SUPERFICIE,
  BOMBAS_POZO_MONO,
  BOMBAS_POZO_TRI,
} from "../src/bombas.js";

const catalogo = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));

function demanda(parcial) {
  return demandaHidraulica({
    water: "tanque",
    wellDepth: "hasta-15",
    wellPhase: "mono",
    lawnKind: null,
    lawnHeads: 0,
    lawnZones: 0,
    system: "canilla",
    dripMeters: 0,
    pots: 0,
    lawnM2: 0,
    ...parcial,
  });
}

test("la altura usa una sola zona, presión del emisor y 8 m de pérdidas", () => {
  const d = demanda({ dripMeters: 40 });
  assert.equal(d.puntos.length, 1);
  assert.equal(d.puntos[0].presionBar, 1.2);
  const h = alturaNecesaria({ water: "tanque", wellDepth: "hasta-15" }, 1.2);
  assert.equal(h, 0 + 1.2 * BAR_A_METROS + PERDIDAS_M);
});

test("más zonas no aumentan el caudal de diseño", () => {
  const chico = demanda({ lawnKind: "spray", lawnHeads: 4, lawnZones: 1, lawnM2: 50, system: "canilla" });
  const grande = demanda({ lawnKind: "spray", lawnHeads: 16, lawnZones: 4, lawnM2: 200, system: "canilla" });
  assert.equal(chico.caudalM3h, grande.caudalM3h);
});

test("goteo con tanque no cae en Vasser QC 75", () => {
  const r = elegirBomba(catalogo, demanda({ dripMeters: 40 }));
  assert.equal(r.ok, true);
  assert.notEqual(r.product.id, "bomba-centrifuga-qc-75-075-hp-vasser");
  assert.match(r.product.name, /BC 75 M|QC 75|BC-100|ACm65/i);
});

test("toberas con tanque no recomiendan Vasser QC 75", () => {
  const r = elegirBomba(catalogo, demanda({ lawnKind: "spray", lawnHeads: 4, lawnZones: 1, lawnM2: 50 }));
  assert.equal(r.ok, true);
  assert.notEqual(r.product.id, "bomba-centrifuga-qc-75-075-hp-vasser");
  assert.ok(r.pump.hMax >= 2.0 * BAR_A_METROS);
  assert.match(r.product.name, /BC-150|BC-100|ACm65|ACm110|CP158|CP170/i);
});

test("rotores con tanque no recomiendan Vasser QC 75", () => {
  const r = elegirBomba(catalogo, demanda({ lawnKind: "rotor", lawnHeads: 6, lawnZones: 3, lawnM2: 280, system: "multizona" }));
  assert.notEqual(r.product?.id, "bomba-centrifuga-qc-75-075-hp-vasser");
  if (r.ok) {
    assert.match(r.product.name, /BC-150|ACm110|CP170|CP158|ACm65/i);
  } else {
    assert.equal(r.consultar, true);
  }
});

test("QC 75 solo entra si el goteo es chico, la altura es baja y el caudal es bajo", () => {
  const qc = BOMBAS_SUPERFICIE.find((b) => b.id.includes("qc-75"));
  assert.ok(qc);
  assert.equal(qc.soloGoteoBajo, true);
  const alto = demanda({ lawnKind: "spray", lawnHeads: 4, lawnZones: 1, lawnM2: 50 });
  const r = elegirBomba(catalogo, alto);
  assert.notEqual(r.product?.id, qc.id);
});

test("pozo monofásico 15 m recomienda una sumergible aprobada con stock", () => {
  const r = elegirBomba(catalogo, demanda({ water: "pozo", wellPhase: "mono", wellDepth: "hasta-15", dripMeters: 40 }));
  assert.equal(r.ok, true);
  assert.ok(BOMBAS_POZO_MONO.some((b) => b.id === r.product.id));
  assert.ok(!/LEO 1 HP 2 Alambres|LEO 1,5 HP 2 Alambres/i.test(r.product.name));
});

test("pozo monofásico 40 m pide más altura que el de 15 m", () => {
  const bajo = elegirBomba(catalogo, demanda({ water: "pozo", wellPhase: "mono", wellDepth: "hasta-15", lawnKind: "spray", lawnHeads: 4, lawnZones: 1, lawnM2: 50 }));
  const alto = elegirBomba(catalogo, demanda({ water: "pozo", wellPhase: "mono", wellDepth: "35-60", lawnKind: "spray", lawnHeads: 4, lawnZones: 1, lawnM2: 50 }));
  assert.equal(bajo.ok, true);
  if (alto.ok) {
    assert.ok(alto.pump.hMax >= bajo.pump.hMax);
    assert.ok(alto.alturaM > bajo.alturaM);
  } else {
    assert.equal(alto.consultar, true);
  }
});

test("pozo trifásico usa solo trifásicas con stock real", () => {
  const r = elegirBomba(catalogo, demanda({ water: "pozo", wellPhase: "tri", wellDepth: "hasta-15", dripMeters: 30 }));
  assert.equal(r.ok, true);
  assert.ok(BOMBAS_POZO_TRI.some((b) => b.id === r.product.id));
  const prod = catalogo.products.find((p) => p.id === r.product.id);
  assert.equal(prod.variants[0].available, true);
  assert.ok(prod.variants[0].stock > 0);
});

test("si la altura supera las bombas con stock, no recomienda una bomba corta", () => {
  const r = elegirBomba(catalogo, demanda({
    water: "pozo",
    wellPhase: "mono",
    wellDepth: "mas-60",
    lawnKind: "rotor",
    lawnHeads: 8,
    lawnZones: 2,
    lawnM2: 400,
    system: "multizona",
  }));
  if (!r.ok) {
    assert.equal(r.consultar, true);
    assert.equal(r.product, null);
  } else {
    assert.ok(r.pump.hMax >= r.alturaM);
  }
});

test("red con buena presión no elige bomba", () => {
  const r = elegirBomba(catalogo, demanda({ water: "red-buena", dripMeters: 40 }));
  assert.equal(r.needed, false);
});

test("las bombas de pozo aprobadas tienen curva y las LEO de 2 alambres quedan afuera", () => {
  assert.ok(BOMBAS_POZO_MONO.every((b) => b.curva.length >= 2 && b.hMax > 0));
  assert.ok(!BOMBAS_POZO_MONO.some((b) => /leo-1-hp-2a|leo-1-5-hp-2a/.test(b.id)));
  const q = caudalEnAltura(BOMBAS_SUPERFICIE.find((b) => b.id.includes("qc-75")), 14);
  assert.ok(q < 2);
});

test("el catálogo tiene foto, precio y URL de las bombas recomendables", () => {
  const ids = [...BOMBAS_SUPERFICIE, ...BOMBAS_POZO_MONO, ...BOMBAS_POZO_TRI].map((b) => b.id);
  for (const id of ids) {
    const p = catalogo.products.find((x) => x.id === id);
    assert.ok(p, "falta " + id);
    assert.ok(p.url.startsWith("https://irrigar.com.ar/productos/"));
    assert.ok(p.variants[0].effectivePrice > 0);
    assert.ok(p.image, "sin foto " + id);
  }
});
