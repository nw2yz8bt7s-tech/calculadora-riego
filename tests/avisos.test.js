import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { armarPedido, indexarCatalogo, mensajeWhatsApp, SIN_CANO, textoTanque } from "../src/app.js";

const catalogo = indexarCatalogo(JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8")));

test("el WhatsApp aclara una sola vez que el presupuesto no incluye caño", () => {
  assert.equal(SIN_CANO, "El presupuesto no incluye caño. No hacemos envíos de caños, por eso no los vendemos por la web.");
  for (const parcial of [{ lawnM2: 50, system: "canilla" }, { lawnM2: 300, system: "multizona", water: "tanque", hasPump: true }, { pots: 4 }]) {
    assert.equal(mensajeWhatsApp(armarPedido(catalogo, parcial)).split(SIN_CANO).length, 2);
  }
  assert.equal(mensajeWhatsApp(null).includes(SIN_CANO), false);
});

test("la tarjeta de tanque nombra la bomba solo si se va a sumar", () => {
  assert.equal(textoTanque(false), "Suma bomba y Presscontrol.");
  assert.equal(textoTanque(true), "Suma Presscontrol.");
});
