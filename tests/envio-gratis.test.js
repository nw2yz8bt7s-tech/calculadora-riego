import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { armarPedido, indexarCatalogo, mensajeWhatsApp } from "../src/app.js";

const leer = (ruta) => readFileSync(new URL(ruta, import.meta.url), "utf8");
// Mismo pedido siempre, con todos los precios iguales: el subtotal se fija por el precio de cada unidad.
const pedidoDe = (subtotal) => {
  const con = (precio) => {
    const catalogo = JSON.parse(leer("../data/catalog.json"));
    for (const p of catalogo.products) for (const v of p.variants) Object.assign(v, { price: precio, promoPrice: null, effectivePrice: precio });
    return armarPedido(indexarCatalogo(catalogo), { lawnM2: 50, system: "canilla" });
  };
  return con(subtotal / (con(1000).totals.subtotal / 1000));
};

test("envío gratis desde $150.000", () => {
  for (const [monto, gratis] of [[150000, true], [170000, true], [149000, false]]) {
    const pedido = pedidoDe(monto), { subtotal, shipping } = pedido.totals;
    assert.ok(Math.abs(subtotal - monto) < 10, `${subtotal} no llega a ${monto}`); // el redondeo por línea mueve algún peso
    assert.equal(shipping.free, gratis);
    assert.equal(shipping.missing, gratis ? 0 : 150000 - subtotal);
    assert.match(mensajeWhatsApp(pedido), gratis ? /Envío gratis incluido/ : /Te faltan \$\S+ para el envío gratis/);
  }
});

test("la página no muestra el monto anterior", () => {
  for (const ruta of ["../index.html", "../src/app.js"]) {
    assert.ok(leer(ruta).includes("nvío gratis desde $150.000"), ruta);
    assert.ok(!leer(ruta).includes("$200.000"), ruta);
  }
});
