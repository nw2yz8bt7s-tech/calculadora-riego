"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const S = require("../src/selector.js");
const P = require("../src/productos.js");

// Todos los finales posibles, recorriendo las preguntas como lo haría una persona.
function finales(ids = []) {
  const q = S.siguiente(ids);
  return q ? q.opciones.flatMap((o) => finales([...ids, o.id])) : [ids.join("/")];
}
const FINALES = finales();
const modelos = (clave) => S.recomendar(clave, P).productos.map((p) => p.marca + " " + p.modelo);
const leer = (...partes) => fs.readFileSync(path.join(__dirname, "..", ...partes), "utf8");

// Lo que se espera de cada combinación, escrito aparte de src/productos.js.
const ESPERADO = {
  "canilla/1/clasico": ["RainPoint ITV112-DLS", "Rain Bird 1ZEHTMR"],
  "canilla/1/bluetooth": ["Hunter BTT-101", "RainPoint HTV157B"],
  "canilla/1/wifi": ["RainPoint Kit HTV157B + Hub", "RainPoint Kit HTV113FRF + Hub"],
  "canilla/2/clasico": ["RainPoint 2 zonas con pantalla"],
  "canilla/2/bluetooth": ["Hunter BTT-201", "RainPoint 2 zonas Bluetooth"],
  "canilla/2/wifi": ["Hunter BTT-201", "RainPoint Kit HTV210B + Hub", "RainPoint Kit HTV213FRF + Hub"],
  "canilla/4/clasico": ["RainPoint ITV405"],
  "canilla/4/wifi": ["RainPoint ITV405"],
  "canilla/mas": [],
  "enterrado/4/clasico": ["Hunter X-Core de 4 estaciones", "Rain Bird ESP-TM2 de 4 estaciones", "Hunter X2 de 4 estaciones"],
  "enterrado/6/clasico": ["Hunter X-Core de 6 estaciones", "Rain Bird ESP-TM2 de 6 estaciones", "Hunter X2 de 6 estaciones"],
  "enterrado/8/clasico": ["Hunter X-Core de 8 estaciones", "Rain Bird ESP-TM2 de 8 estaciones", "Hunter X2 de 8 estaciones"],
  "enterrado/12/clasico": ["Rain Bird ESP-TM2 de 12 estaciones", "Hunter X2 de 14 estaciones"],
  "enterrado/14/clasico": ["Hunter X2 de 14 estaciones"],
  "enterrado/mas/clasico": ["Hunter Pro-C ampliable"],
  "enterrado/4/wifi": ["Rain Bird RC2 de 4 estaciones", "Hunter X2 de 4 estaciones + WAND", "RainPoint HIC801W de 8 zonas"],
  "enterrado/6/wifi": ["Rain Bird RC2 de 6 estaciones", "Hunter X2 de 6 estaciones + WAND", "RainPoint HIC801W de 8 zonas"],
  "enterrado/8/wifi": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 8 estaciones + WAND", "RainPoint HIC801W de 8 zonas"],
  "enterrado/12/wifi": ["Hunter X2 de 14 estaciones + WAND", "Rain Bird ESP-TM2 de 12 estaciones"],
  "enterrado/14/wifi": ["Hunter X2 de 14 estaciones + WAND"],
  "enterrado/mas/wifi": [],
};

test("se recorren todas las combinaciones y no sobra ninguna regla", () => {
  assert.deepEqual([...FINALES].sort(), Object.keys(ESPERADO).sort());
  assert.deepEqual(Object.keys(P.RESULTADOS).sort(), [...FINALES].sort());
});

for (const [clave, esperado] of Object.entries(ESPERADO)) {
  test("recomendación: " + clave, () => assert.deepEqual(modelos(clave), esperado));
}

test("cada modelo sirve para el riego, las zonas y el manejo que se pidieron", () => {
  for (const clave of FINALES) {
    const [riego, zonas, manejo] = clave.split("/"), r = S.recomendar(clave, P);
    for (const p of r.productos) {
      assert.equal(p.tipo, riego === "canilla" ? "canilla" : "pared", clave);
      if (zonas !== "mas") assert.ok(p.zonas >= Number(zonas), clave + " " + p.modelo);
      if (manejo === "clasico") assert.match(p.manejo, /^En el equipo/, clave);
      else if (!r.aviso) assert.match(p.manejo, manejo === "wifi" ? /Wi-Fi/ : /Bluetooth/, clave + " " + p.modelo);
    }
    if (!r.productos.length) assert.ok(r.aviso && r.titulo, clave + " tiene que explicar por qué no hay modelos");
    else assert.ok(r.diferencia, clave);
  }
});

test("son 3 preguntas como máximo y todos los productos se recomiendan alguna vez", () => {
  assert.ok(FINALES.every((c) => c.split("/").length <= 3));
  assert.deepEqual([...new Set(FINALES.flatMap((c) => P.RESULTADOS[c].modelos))].sort(), Object.keys(P.PRODUCTOS).sort());
  assert.deepEqual([...new Set(Object.values(P.PRODUCTOS).map((p) => p.marca))].sort(), ["Hunter", "Rain Bird", "RainPoint"]);
});

test("sin stock: los 3 modelos del 26/12, al final y nunca solos sin una alternativa o un aviso", () => {
  assert.deepEqual(Object.values(P.PRODUCTOS).filter((p) => p.sinStock).map((p) => p.id), ["rp-2-bt", "rp-kit-210", "rp-kit-213"]);
  for (const clave of FINALES) {
    const r = S.recomendar(clave, P), stock = r.productos.map((p) => p.sinStock);
    assert.deepEqual(stock, [...stock].sort(), clave + ": lo que hay va primero");
    assert.ok(!r.productos.length || !stock[0], clave + " muestra solo modelos sin stock");
  }
  assert.match(S.recomendar("canilla/2/wifi", P).aviso, /Bluetooth|WhatsApp/);
});

test("cuando vuelve un kit Wi-Fi de 2 zonas, se recomiendan los kits y desaparece el aviso", () => {
  const PRODUCTOS = { ...P.PRODUCTOS, "rp-kit-213": { ...P.PRODUCTOS["rp-kit-213"], sinStock: false } };
  const r = S.recomendar("canilla/2/wifi", { ...P, PRODUCTOS });
  assert.deepEqual([r.productos.map((p) => p.id), r.aviso], [["rp-kit-213", "rp-kit-210"], undefined]);
});

test("Pro-C y RC2 llevan los datos que confirmó Bruno", () => {
  assert.equal(P.PRODUCTOS["hu-proc"].alimentacion, "230 VAC, con salida de 24 VAC (1 A)");
  assert.deepEqual([4, 6, 8].map((n) => P.PRODUCTOS["rb-rc2-" + n].ojo),
    ["Este modelo es para interior.", "Este modelo es para interior.", "Este modelo sirve para interior y exterior."]);
});

test("cada producto trae todo lo que muestra la tarjeta", () => {
  for (const p of Object.values(P.PRODUCTOS)) {
    for (const campo of ["marca", "modelo", "nombre", "sirve", "manejo", "alimentacion", "ojo"]) assert.ok(p[campo], p.id + " sin " + campo);
    for (const url of [p.foto, p.extra && p.extra.foto].filter((x) => x !== undefined)) assert.match(url, /^https:\/\/acdn-us\.mitiendanube\.com\/stores\/001\/349\/173\/products\/[a-z0-9_-]+-480-0\.(webp|jpg)$/, p.id);
    for (const url of [p.url, p.extra && p.extra.url].filter(Boolean)) assert.match(url, /^https:\/\/irrigar\.com\.ar\/productos\/[a-z0-9-]+\/$/);
  }
});

test("la dirección inválida se corta en la última respuesta buena", () => {
  for (const [hash, clave] of [["", ""], ["#", ""], ["#zeta", ""], ["#canilla/9/wifi", "canilla"], ["#canilla/2/zeta", "canilla/2"],
    ["#canilla/4/bluetooth", "canilla/4"], ["#enterrado/6/bluetooth", "enterrado/6"], ["#canilla/mas/wifi", "canilla/mas"],
    ["#canilla/2/wifi/otra", "canilla/2/wifi"], ["#constructor", ""], ["#canilla/__proto__", "canilla"]]) {
    assert.equal(S.leer(hash).clave, clave, hash);
  }
});

test("mensaje de WhatsApp: lleva las respuestas y los modelos en todas las combinaciones", () => {
  for (const clave of FINALES) {
    const estado = S.leer("#" + clave), r = S.recomendar(clave, P), texto = S.mensaje(estado, r.productos);
    estado.respuestas.forEach((x) => assert.ok(texto.includes(x.opcion.mensaje), clave));
    modelos(clave).forEach((m) => assert.ok(texto.includes(m), clave + " " + m));
    const url = new URL(S.enlace(P.WHATSAPP, texto));
    assert.equal(url.origin + url.pathname, "https://wa.me/5492254595590");
    assert.equal(url.searchParams.get("text"), texto);
  }
  const estado = S.leer("#canilla/2/wifi"), { productos } = S.recomendar("canilla/2/wifi", P);
  assert.equal(S.mensaje(estado, productos, productos[1]), [
    "Hola Irrigar, usé el selector de programadores de riego. Mis respuestas:",
    "- Riego: desde una canilla de jardín", "- Zonas: 2 zonas", "- Manejo: desde el celular, por Wi-Fi", "",
    "Me sugirió:", "- Hunter BTT-201", "- RainPoint Kit HTV210B + Hub (sin stock)", "- RainPoint Kit HTV213FRF + Hub (sin stock)", "",
    "Me interesa el RainPoint Kit HTV210B + Hub, que figura sin stock. ¿Saben cuándo vuelve?"].join("\n"));
  assert.match(S.mensaje(estado, productos, productos[0]), /Me interesa el Hunter BTT-201\. ¿Me confirman si es el indicado\?$/);
});

test("sin precios, promesas de stock ni garantías; sin noindex, aclaración de instalación y logo idéntico", () => {
  const html = leer("index.html"), datos = JSON.stringify([P.PRODUCTOS, P.RESULTADOS]);
  assert.doesNotMatch(datos + html, /\$ ?\d|precio|cuotas|en stock|garant[ií]a|oferta/i);
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /No hacemos instalaciones/);
  assert.equal(leer("logo_irrigar.svg"), leer("..", "logo_irrigar.svg"));
});

// La base de Lab no se sube al repo. Para tenerla: README de asistente_tienda, «Cargar la base de Lab».
const BASE = path.join(__dirname, "../../asistente_tienda/datos/base_datos_tecnicos.json");
test("nombres, enlaces, zonas y alimentación coinciden con la base de Lab", { skip: !fs.existsSync(BASE) && "falta la base de Lab" }, () => {
  const base = JSON.parse(fs.readFileSync(BASE, "utf8"));
  const fichas = new Map(base.productos.map((p) => [p.producto_id, p]));
  for (const p of Object.values(P.PRODUCTOS)) {
    const ficha = fichas.get(p.slug);
    assert.ok(ficha, p.id + ": el enlace no está en la base");
    assert.equal(ficha.producto, p.nombre, p.id);
    assert.equal(ficha.ficha_origen, p.url, p.id);
    if (p.extra) assert.ok(fichas.has(p.extra.url.split("/").at(-2)), p.id + ": enlace extra");
    const datos = base.datos.filter((d) => d.producto_id === p.slug), valor = (re) => datos.filter((d) => re.test(d.dato)).map((d) => d.valor).join(" | ");
    const zonas = valor(/^(zonas|estaciones|salidas independientes)$/i) || ficha.producto;
    assert.ok(new RegExp("(^|\\D)" + p.zonas + "(\\D|$)").test(zonas), p.id + ": zonas " + zonas);
    const energia = valor(/^(alimentación|pilas|entrada de transformador)$/i);
    if (p.id === "hu-proc" && !energia) continue; // la base no la trae: la confirmó Bruno el 26/12/2026
    if (/pilas/i.test(p.alimentacion)) {
      assert.match(energia, /pilas/i, p.id);
      const tipo = p.alimentacion.match(/(\d )?pilas (AAA?)/i);
      if (tipo) assert.ok(energia.toLowerCase().includes(tipo[0].toLowerCase()), p.id + ": " + energia);
      assert.equal(/no incluidas/.test(p.alimentacion), /no inclu/i.test(energia), p.id + ": " + energia);
    } else assert.match(energia, /2[23]0 ?V/, p.id);
  }
});
