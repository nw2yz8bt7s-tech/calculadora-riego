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
const regla = (clave) => clave.split("/").slice(0, 3).join("/"); // sin el lugar
const donde = (id) => FINALES.filter((c) => S.recomendar(c, P).productos.some((p) => p.id === id)).sort();
const modelos = (clave) => S.recomendar(clave, P).productos.map((p) => p.marca + " " + p.modelo);
const lugares = (...claves) => claves.flatMap((c) => [c + "/exterior", c + "/interior"]).sort();
const leer = (...partes) => fs.readFileSync(path.join(__dirname, "..", ...partes), "utf8");

// Lo que se espera de cada combinación, escrito aparte de src/productos.js.
const ESPERADO = {
  "canilla/1/clasico": ["RainPoint ITV112-DLS", "Rain Bird 1ZEHTMR", "Trebo ON1001"],
  "canilla/1/bluetooth": ["Hunter BTT-101", "RainPoint HTV157B"],
  "canilla/1/wifi": ["RainPoint Kit HTV157B + Hub", "RainPoint Kit HTV113FRF + Hub"],
  "canilla/2/clasico": ["RainPoint 2 zonas con pantalla", "Trebo ON2002"],
  "canilla/2/bluetooth": ["Hunter BTT-201", "RainPoint 2 zonas Bluetooth"],
  "canilla/2/wifi": ["RainPoint Kit HTV210B + Hub", "RainPoint Kit HTV213FRF + Hub"],
  "canilla/4/clasico": ["RainPoint ITV405", "Trebo ON4004"],
  "canilla/4/wifi": [],
  "canilla/mas": [],
  "enterrado/4/clasico/interior": ["Hunter X-Core de 4 estaciones", "Rain Bird ESP-TM2 de 4 estaciones", "Hunter X2 de 4 estaciones", "Hunter Pro-HC de 6 estaciones", "Hunter Pro-C ampliable"],
  "enterrado/6/clasico/interior": ["Hunter X-Core de 6 estaciones", "Rain Bird ESP-TM2 de 6 estaciones", "Hunter X2 de 6 estaciones", "Hunter Pro-HC de 6 estaciones", "Hunter Pro-C + 1 × PCM-300"],
  "enterrado/solo-7/clasico/interior": ["Hunter X-Core de 8 estaciones", "Rain Bird ESP-TM2 de 8 estaciones", "Hunter X2 de 8 estaciones", "Hunter Pro-HC de 12 estaciones", "Hunter Pro-C + 1 × PCM-300"],
  "enterrado/solo-8/clasico/interior": ["Hunter X-Core de 8 estaciones", "Rain Bird ESP-TM2 de 8 estaciones", "Hunter X2 de 8 estaciones", "Hunter Pro-HC de 12 estaciones", "Hunter Pro-C + 2 × PCM-300"],
  "enterrado/9-o-10/clasico/interior": ["Rain Bird ESP-TM2 de 12 estaciones", "Hunter X2 de 14 estaciones", "Hunter Pro-HC de 12 estaciones", "Hunter Pro-C + 2 × PCM-300"],
  "enterrado/11-o-12/clasico/interior": ["Rain Bird ESP-TM2 de 12 estaciones", "Hunter X2 de 14 estaciones", "Hunter Pro-HC de 12 estaciones", "Hunter Pro-C + 3 × PCM-300"],
  "enterrado/solo-13/clasico/interior": ["Hunter X2 de 14 estaciones", "Hunter Pro-C + 3 × PCM-300"],
  "enterrado/solo-14/clasico/interior": ["Hunter X2 de 14 estaciones", "Hunter Pro-C + 1 × PCM-300 + 1 × PCM-900"],
  "enterrado/16/clasico/interior": ["Hunter Pro-C + 1 × PCM-300 + 1 × PCM-900"],
  "enterrado/17-a-20/clasico/interior": ["Hunter Pro-C + 1 × PCM-1600"],
  "enterrado/21-a-23/clasico/interior": ["Hunter Pro-C + 1 × PCM-300 + 1 × PCM-1600"],
  "enterrado/4/wifi/interior": ["Rain Bird RC2 de 4 estaciones", "Hunter X2 de 4 estaciones + WAND", "Hunter Pro-HC de 6 estaciones", "RainPoint HIC801W de 8 zonas"],
  "enterrado/6/wifi/interior": ["Rain Bird RC2 de 6 estaciones", "Hunter X2 de 6 estaciones + WAND", "Hunter Pro-HC de 6 estaciones", "RainPoint HIC801W de 8 zonas"],
  "enterrado/solo-7/wifi/interior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 8 estaciones + WAND", "Hunter Pro-HC de 12 estaciones", "RainPoint HIC801W de 8 zonas"],
  "enterrado/solo-8/wifi/interior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 8 estaciones + WAND", "Hunter Pro-HC de 12 estaciones", "RainPoint HIC801W de 8 zonas"],
  "enterrado/9-o-10/wifi/interior": ["Hunter X2 de 14 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/11-o-12/wifi/interior": ["Hunter X2 de 14 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/solo-13/wifi/interior": ["Hunter X2 de 14 estaciones + WAND"],
  "enterrado/solo-14/wifi/interior": ["Hunter X2 de 14 estaciones + WAND"],
  "enterrado/16/wifi": [],
  "enterrado/17-a-20/wifi": [],
  "enterrado/21-a-23/wifi": [],
  "enterrado/24-o-mas": [],
  "enterrado/4/clasico/exterior": ["Hunter X2 de 4 estaciones", "Hunter Pro-HC de 6 estaciones"],
  "enterrado/6/clasico/exterior": ["Hunter X2 de 6 estaciones", "Hunter Pro-HC de 6 estaciones"],
  "enterrado/solo-7/clasico/exterior": ["Hunter X2 de 8 estaciones", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/solo-8/clasico/exterior": ["Hunter X2 de 8 estaciones", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/9-o-10/clasico/exterior": ["Hunter X2 de 14 estaciones", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/11-o-12/clasico/exterior": ["Hunter X2 de 14 estaciones", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/solo-13/clasico/exterior": ["Hunter X2 de 14 estaciones"],
  "enterrado/solo-14/clasico/exterior": ["Hunter X2 de 14 estaciones"],
  "enterrado/16/clasico/exterior": [],
  "enterrado/17-a-20/clasico/exterior": [],
  "enterrado/21-a-23/clasico/exterior": [],
  "enterrado/4/wifi/exterior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 4 estaciones + WAND", "Hunter Pro-HC de 6 estaciones"],
  "enterrado/6/wifi/exterior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 6 estaciones + WAND", "Hunter Pro-HC de 6 estaciones"],
  "enterrado/solo-7/wifi/exterior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 8 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/solo-8/wifi/exterior": ["Rain Bird RC2 de 8 estaciones", "Hunter X2 de 8 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/9-o-10/wifi/exterior": ["Hunter X2 de 14 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/11-o-12/wifi/exterior": ["Hunter X2 de 14 estaciones + WAND", "Hunter Pro-HC de 12 estaciones"],
  "enterrado/solo-13/wifi/exterior": ["Hunter X2 de 14 estaciones + WAND"],
  "enterrado/solo-14/wifi/exterior": ["Hunter X2 de 14 estaciones + WAND"],
};

test("se recorren todas las combinaciones y no sobra ninguna regla", () => {
  assert.deepEqual([...FINALES].sort(), Object.keys(ESPERADO).sort());
  assert.deepEqual(Object.keys(P.RESULTADOS).sort(), [...new Set(FINALES.map(regla))].sort());
});

for (const [clave, esperado] of Object.entries(ESPERADO)) {
  test("recomendación: " + clave, () => assert.deepEqual(modelos(clave), esperado));
}

test("cada modelo sirve para el riego, las zonas y el manejo que se pidieron", () => {
  for (const clave of FINALES) {
    const [riego, zonas, manejo] = clave.split("/"), r = S.recomendar(clave, P);
    for (const p of r.productos) {
      assert.equal(p.tipo, riego === "canilla" ? "canilla" : "pared", clave);
      const total = p.zonas + (p.modulos || []).reduce((n, x) => n + x.cantidad * x.modulo.zonas, 0);
      if (!/mas$/.test(zonas) && !p.aConsultar) assert.ok(total >= Number(zonas.match(/\d+$/)[0]), clave + " " + p.modelo);
      if (manejo === "clasico") assert.match(p.manejo, /^En el equipo/, clave);
      else if (manejo === "wifi") assert.equal(p.wifi, true, clave + " " + p.modelo);
      else assert.match(p.manejo, /desde el celular por Bluetooth/i, clave + " " + p.modelo);
    }
    if (!r.productos.length) assert.ok(r.aviso && r.titulo, clave + " tiene que explicar por qué no hay modelos");
    else assert.ok(r.diferencia, clave);
  }
});

// Escrito aparte de src/productos.js: los que se manejan por Wi-Fi tal como se venden, sin comprar un hub ni un módulo.
const CON_WIFI = ["hu-prohc-12", "hu-prohc-6", "hu-x2w-14", "hu-x2w-4", "hu-x2w-6", "hu-x2w-8", "rb-rc2-4", "rb-rc2-6", "rb-rc2-8",
  "rp-hic801", "rp-kit-113", "rp-kit-157", "rp-kit-210", "rp-kit-213"];
test("Wi-Fi: cada producto lo declara con true o false y solo lo tienen los que ya lo traen", () => {
  const productos = Object.values(P.PRODUCTOS);
  for (const p of productos) assert.equal(typeof p.wifi, "boolean", p.id + " sin wifi: true o false");
  assert.deepEqual(productos.filter((p) => p.wifi).map((p) => p.id).sort(), CON_WIFI);
});

test("son 3 preguntas para canilla, 4 para riego por aspersión y todos los productos se recomiendan alguna vez", () => {
  assert.ok(FINALES.every((c) => c.split("/").length <= (c.startsWith("canilla") ? 3 : 4)));
  assert.deepEqual([...new Set(FINALES.flatMap((c) => S.recomendar(c, P).productos.map((p) => p.id)))].sort(), Object.keys(P.PRODUCTOS).sort());
  assert.deepEqual([...new Set(Object.values(P.PRODUCTOS).map((p) => p.marca))].sort(), ["Hunter", "Rain Bird", "RainPoint", "Trebo"]);
});

test("sin stock: los 3 modelos del 26/12, al final y nunca solos sin un aviso que derive a WhatsApp", () => {
  assert.deepEqual(Object.values(P.PRODUCTOS).filter((p) => p.sinStock).map((p) => p.id), ["rp-2-bt", "rp-kit-210", "rp-kit-213"]);
  for (const clave of FINALES) {
    const r = S.recomendar(clave, P), stock = r.productos.map((p) => p.sinStock);
    assert.deepEqual(stock, [...stock].sort(), clave + ": lo que hay va primero");
    if (stock[0]) assert.match(r.aviso || "", /WhatsApp/, clave + " muestra solo modelos sin stock y no lo avisa");
  }
  assert.match(S.recomendar("canilla/2/wifi", P).titulo, /sin stock/);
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

test("Pro-HC: el de 6 en 1 a 6 zonas y el de 12 en 7 a 12, con los datos de su ficha", () => {
  assert.deepEqual(donde("hu-prohc-6"), lugares("enterrado/4/clasico", "enterrado/4/wifi", "enterrado/6/clasico", "enterrado/6/wifi"));
  assert.deepEqual(donde("hu-prohc-12"), lugares(...["solo-7", "solo-8", "9-o-10", "11-o-12"].flatMap((z) => ["enterrado/" + z + "/clasico", "enterrado/" + z + "/wifi"])));
  const ficha = (id) => { const p = P.PRODUCTOS[id]; return [p.nombre, p.url, p.foto, p.alimentacion]; };
  assert.deepEqual(ficha("hu-prohc-6"), ["Programador de Riego Wi-Fi Hunter Pro-HC PHC-601 - 6 Estaciones",
    "https://irrigar.com.ar/productos/programador-riego-automatico-wi-fi-hunter-pro-hc-6-est/",
    "https://acdn-us.mitiendanube.com/stores/001/349/173/products/phc-601-40e1fc4da96bfe4fb817927213147824-480-0.webp", "220 V"]);
  assert.deepEqual(ficha("hu-prohc-12"), ["Programador de Riego Wi-Fi Hunter Pro-HC PHC-1201 - 12 Estaciones",
    "https://irrigar.com.ar/productos/programador-riego-automatico-wi-fi-hunter-pro-hc-12-est/",
    "https://acdn-us.mitiendanube.com/stores/001/349/173/products/phc-1201-698d12c589636d794a17927214033603-480-0.webp", "220 V"]);
  for (const n of [6, 12]) assert.doesNotMatch(JSON.stringify(P.PRODUCTOS["hu-prohc-" + n]), /interior|exterior/i);
});

test("Trebo: cada uno aparece en canilla con sus zonas y los datos de su ficha", () => {
  const ficha = (id) => { const p = P.PRODUCTOS[id]; return [donde(id), p.zonasTexto, p.url, p.foto]; };
  const tienda = "https://irrigar.com.ar/productos/programador-de-riego-trebo-", cdn = "https://acdn-us.mitiendanube.com/stores/001/349/173/products/01-";
  assert.deepEqual(["tr-on1001", "tr-on2002", "tr-on4004"].map(ficha), [
    [["canilla/1/clasico"], "1", tienda + "on1001-1-zona-para-canilla-r1k5a/", cdn + "ee777362f520dfbea917919852478869-480-0.webp"],
    [["canilla/2/clasico"], "2", tienda + "on2002-2-zonas-para-canilla-ib3gr/", cdn + "5a81826d8db7fa427e17919852738311-480-0.webp"],
    [["canilla/4/clasico"], "4", tienda + "on4004-4-zonas-para-canilla-1r6se/", cdn + "e8d22c193f1d269a3117919853240186-480-0.webp"]]);
  for (const id of ["tr-on1001", "tr-on2002", "tr-on4004"]) {
    const p = P.PRODUCTOS[id];
    assert.match(p.manejo, /^En el equipo/);
    assert.equal(p.alimentacion, "2 pilas AA (no incluidas)");
    assert.match(p.ojo, /IP66/);
    assert.doesNotMatch(JSON.stringify(p), /consultanos|a confirmar/i);
  }
});

// Escrito aparte de src/productos.js. Los que no están acá no tienen el dato y no se ofrecen para afuera.
const LUGARES = { "hu-xcore-4": "interior", "hu-xcore-6": "interior", "hu-xcore-8": "interior", "rb-rc2-4": "interior", "rb-rc2-6": "interior",
  "rb-rc2-8": "ambos", "rp-hic801": "interior", "hu-proc": "interior",
  "rb-tm2-4": "interior", "rb-tm2-6": "interior", "rb-tm2-8": "interior", "rb-tm2-12": "interior",
  "hu-x2-4": "ambos", "hu-x2-6": "ambos", "hu-x2-8": "ambos", "hu-x2-14": "ambos",
  "hu-x2w-4": "ambos", "hu-x2w-6": "ambos", "hu-x2w-8": "ambos", "hu-x2w-14": "ambos", "hu-prohc-6": "ambos", "hu-prohc-12": "ambos" };
test("exterior: solo aparecen los de uso exterior confirmado, en todas las zonas y manejos", () => {
  for (const p of Object.values(P.PRODUCTOS)) assert.equal(p.lugar, LUGARES[p.id] || null, p.id);
  const afuera = FINALES.filter((c) => c.endsWith("/exterior"));
  assert.equal(afuera.length, 19);
  for (const c of afuera) {
    const r = S.recomendar(c, P);
    assert.ok(r.productos.every((p) => LUGARES[p.id] === "ambos"), c);
    // Solo quedan sin modelos los casos de 15 a 23 zonas: el Pro-C es de interior.
    assert.equal(r.productos.length === 0, /^enterrado\/(16|17-a-20|21-a-23)\//.test(c), c);
    if (!r.productos.length) assert.match(r.aviso, /[Ee]scribinos/, c);
  }
  // Aunque una regla liste por error uno de interior, el filtro lo saca.
  const RESULTADOS = { "enterrado/6/wifi": { exterior: { modelos: ["rb-rc2-6", "rp-hic801", "rb-tm2-6", "hu-proc", "rb-rc2-8"] } } };
  assert.deepEqual(S.recomendar("enterrado/6/wifi/exterior", { ...P, RESULTADOS }).productos.map((p) => p.id), ["rb-rc2-8"]);
});

test("Pro-C: aparece de 1 a 23 zonas, solo en el equipo y en interior, con 230 V", () => {
  assert.deepEqual(donde("hu-proc"), ["4", "6", "solo-7", "solo-8", "9-o-10", "11-o-12", "solo-13", "solo-14", "16", "17-a-20", "21-a-23"].map((z) => "enterrado/" + z + "/clasico/interior").sort());
  assert.match(P.PRODUCTOS["hu-proc"].alimentacion, /^230 VAC/);
});

// Módulos del Pro-C. Lo esperado sale de la guía de Hunter, escrito aparte de src/productos.js.
const armado = (zonas, datos = P) => { const l = S.modulosPara(zonas, datos); return l && l.map((x) => x.cantidad + " × " + x.modulo.modelo).join(" + "); };
const conCambio = (id, cambio) => ({ ...P, MODULOS: { ...P.MODULOS, [id]: { ...P.MODULOS[id], ...cambio } } });
test("Pro-C: la combinación de módulos para cada cantidad de zonas", () => {
  const hasta = (n) => (n <= 4 ? "" : n <= 7 ? "1 × PCM-300" : n <= 10 ? "2 × PCM-300" : n <= 13 ? "3 × PCM-300" : n <= 16 ? "1 × PCM-300 + 1 × PCM-900" : n <= 20 ? "1 × PCM-1600" : n <= 23 ? "1 × PCM-300 + 1 × PCM-1600" : null);
  for (let n = 1; n <= 30; n++) assert.equal(armado(n), hasta(n), n + " zonas");
});

test("Pro-C: para cada cantidad de 1 a 23 zonas, la tarjeta muestra los módulos justos y nunca el PCM-900 solo", () => {
  const justos = (n) => (n <= 4 ? [] : n <= 7 ? ["1 × PCM-300"] : n <= 10 ? ["2 × PCM-300"] : n <= 13 ? ["3 × PCM-300"] : n <= 16 ? ["1 × PCM-300", "1 × PCM-900"] : n <= 20 ? ["1 × PCM-1600"] : ["1 × PCM-300", "1 × PCM-1600"]);
  for (let n = 1; n <= 23; n++) {
    const r = S.recomendar("enterrado/" + opcionesPara(n)[0] + "/clasico/interior", P), p = r.productos.find((x) => x.id === "hu-proc");
    assert.deepEqual((p.modulos || []).map((x) => x.cantidad + " × " + x.modulo.modelo), justos(n), n + " zonas");
    // El texto de la explicación dice la misma cantidad que la tarjeta.
    const dice = r.diferencia.match(/necesita (uno|dos|tres)/), cantidad = (p.modulos || []).reduce((t, x) => t + x.cantidad, 0);
    if (n >= 5 && n <= 14) assert.equal({ uno: 1, dos: 2, tres: 3 }[dice && dice[1]], cantidad, n + " zonas: " + r.diferencia);
  }
});

test("Pro-C: los módulos llevan el enlace y la foto de su ficha", () => {
  const { productos: [p] } = S.recomendar("enterrado/16/clasico/interior", P), cdn = "https://acdn-us.mitiendanube.com/stores/001/349/173/products/01-";
  assert.deepEqual(p.modulos.map((x) => [x.modulo.url, x.modulo.foto]), [
    ["https://irrigar.com.ar/productos/modulo-expansion-3-zonas-hunter-pcm-900-pro-c-401-e/", cdn + "f11a8d5d18cb393d6517920704559176-480-0.webp"],
    ["https://irrigar.com.ar/productos/modulo-expansion-9-zonas-hunter-pcm-900-pro-c-401e/", cdn + "dd89d3b4a606d10dd317919848338390-480-0.webp"]]);
  assert.equal(p.zonasTexto, "Hasta 16: 4 del programador + 3 del PCM-300 + 9 del PCM-900");
  assert.match(p.ojo, /Es para interior.*El PCM-900 solo funciona junto con un PCM-300/);
});

test("PCM-1600: está publicado con la ficha de la tienda y aparece solo de 17 a 23 zonas en el equipo e interior", () => {
  const m = P.MODULOS["pcm-1600"];
  assert.equal(m.publicado, true);
  assert.equal(m.sinStock, false);
  assert.deepEqual([m.nombre, m.url, m.foto], [
    "Módulo de Expansión Hunter PCM-1600 - 16 Estaciones para Pro-C",
    "https://irrigar.com.ar/productos/modulo-de-expansion-hunter-pcm-1600-16-estaciones-para-pro-c-jmmju/",
    "https://acdn-us.mitiendanube.com/stores/001/349/173/products/pcm1600_oficial-93e264b07fcd73449d17984859459214-480-0.webp"]);
  for (const clave of FINALES) {
    const r = S.recomendar(clave, P), texto = JSON.stringify(r.productos) + (r.titulo || "") + (r.aviso || "") + (r.diferencia || "") + S.mensaje(S.leer("#" + clave), r.productos);
    if (/^enterrado\/(17-a-20|21-a-23)\/clasico\/interior$/.test(clave)) assert.match(texto, /PCM-1600/, clave);
    else assert.doesNotMatch(texto, /PCM-1600/, clave);
  }
  for (const publicado of Object.values(P.MODULOS).filter((x) => x.publicado)) assert.ok(publicado.nombre && publicado.url && publicado.foto, publicado.id + " publicado sin ficha completa");
});

test("PCM-1600: 17 a 20 muestra el módulo solo y 21 a 23 lo muestra junto con el PCM-300, con enlace a la tienda", () => {
  const veinte = S.recomendar("enterrado/17-a-20/clasico/interior", P), [p20] = veinte.productos;
  assert.deepEqual([p20.modelo, veinte.aviso, p20.aConsultar, p20.sinStock], ["Pro-C + 1 × PCM-1600", undefined, undefined, false]);
  assert.deepEqual(p20.modulos.map((x) => [x.cantidad, x.modulo.modelo, x.modulo.url]), [[1, "PCM-1600", P.MODULOS["pcm-1600"].url]]);
  assert.equal(p20.zonasTexto, "Hasta 20: 4 del programador + 16 del PCM-1600");
  assert.match(p20.ojo, /Es para interior.*PCM-1600 es compatible con Pro-C PC-400 fabricados desde febrero de 2020, P2C-400 o HPC/);
  assert.match(veinte.diferencia, /17 a 20 zonas/);
  const mensaje20 = S.mensaje(S.leer("#enterrado/17-a-20/clasico/interior"), veinte.productos);
  assert.match(mensaje20, /Zonas: de 17 a 20 zonas/);
  assert.match(mensaje20, /Hunter Pro-C \+ 1 × PCM-1600/);

  const veintitres = S.recomendar("enterrado/21-a-23/clasico/interior", P), [p23] = veintitres.productos;
  assert.deepEqual([p23.modelo, veintitres.aviso, p23.aConsultar], ["Pro-C + 1 × PCM-300 + 1 × PCM-1600", undefined, undefined]);
  assert.deepEqual(p23.modulos.map((x) => [x.modulo.modelo, x.modulo.url]), [["PCM-300", P.MODULOS["pcm-300"].url], ["PCM-1600", P.MODULOS["pcm-1600"].url]]);
  assert.equal(p23.zonasTexto, "Hasta 23: 4 del programador + 3 del PCM-300 + 16 del PCM-1600");
  assert.match(p23.ojo, /PCM-300 va en la primera ranura y el PCM-1600, en las dos de arriba/);
  assert.match(veintitres.diferencia, /21 a 23 zonas/);
  const mensaje23 = S.mensaje(S.leer("#enterrado/21-a-23/clasico/interior"), veintitres.productos);
  assert.match(mensaje23, /Zonas: de 21 a 23 zonas/);
  assert.match(mensaje23, /Hunter Pro-C \+ 1 × PCM-300 \+ 1 × PCM-1600/);
});

test("PCM-1600: si no está publicado, de 17 a 23 zonas deriva a WhatsApp y no cambia el resto", () => {
  const datos = conCambio("pcm-1600", { publicado: false });
  const nombres = (c, d) => S.recomendar(c, d).productos.map((p) => p.modelo);
  for (const [clave, zonas] of [["enterrado/17-a-20/clasico/interior", 20], ["enterrado/21-a-23/clasico/interior", 23]]) {
    const r = S.recomendar(clave, datos);
    assert.equal(S.modulosPara(zonas, datos), null, clave);
    assert.match(r.aviso, /WhatsApp antes de comprarlo/, clave);
    assert.equal(r.productos[0].aConsultar, true, clave);
    assert.doesNotMatch(JSON.stringify(r.productos), /PCM-1600/, clave);
  }
  for (const c of FINALES.filter((x) => !/^enterrado\/(17-a-20|21-a-23)\/clasico\/interior$/.test(x))) assert.deepEqual(nombres(c, datos), nombres(c, P), c);
});

test("Wi-Fi de 17 a 20 y de 21 a 23: deriva a WhatsApp, igual que antes con 17 a 23", () => {
  for (const [clave, zonas] of [["enterrado/17-a-20/wifi", /17 a 20 zonas/], ["enterrado/21-a-23/wifi", /21 a 23 zonas/]]) {
    const estado = S.leer("#" + clave), r = S.recomendar(clave, P);
    assert.equal(estado.pregunta, null, clave);
    assert.deepEqual(r.productos, [], clave);
    assert.match(r.aviso, zonas);
    assert.match(r.aviso, /WhatsApp|escribinos|Contanos/i);
    assert.doesNotMatch(r.aviso + r.titulo, /PCM-1600|Pro-C/);
  }
});

test("Pro-C: si el PCM-900 no está publicado, 14 a 16 zonas usan el PCM-1600 y no muestran la base de 4", () => {
  const datos = conCambio("pcm-900", { publicado: false });
  assert.equal(armado(14, datos), "1 × PCM-1600");
  const r14 = S.recomendar("enterrado/solo-14/clasico/interior", datos);
  assert.deepEqual(r14.productos.map((p) => p.modelo), ["X2 de 14 estaciones", "Pro-C + 1 × PCM-1600"]);
  assert.ok(r14.productos.every((p) => !p.aConsultar));
  assert.doesNotMatch(JSON.stringify(r14.productos) + r14.diferencia, /PCM-900/);
  const r16 = S.recomendar("enterrado/16/clasico/interior", datos);
  assert.deepEqual(r16.productos.map((p) => p.modelo), ["Pro-C + 1 × PCM-1600"]);
  assert.equal(r16.productos[0].aConsultar, undefined);
  assert.doesNotMatch(r16.productos[0].modelo, /PCM-900/);
  // Con el catálogo publicado, 14 sigue mostrando el Pro-C con PCM-300 y PCM-900.
  assert.deepEqual(S.recomendar("enterrado/solo-14/clasico/interior", P).productos.map((p) => p.modelo),
    ["X2 de 14 estaciones", "Pro-C + 1 × PCM-300 + 1 × PCM-900"]);
});

test("Pro-C: si un módulo no tiene stock, lo avisa y deriva a WhatsApp", () => {
  const datos = conCambio("pcm-900", { sinStock: true }), clave = "enterrado/16/clasico/interior", r = S.recomendar(clave, datos), [p] = r.productos;
  assert.equal(p.sinStock, true);
  assert.match(r.aviso, /WhatsApp/);
  const texto = S.mensaje(S.leer("#" + clave), r.productos, p);
  assert.match(texto, /PCM-900 \(sin stock de PCM-900\)/);
  assert.match(texto, /que figura sin stock de PCM-900\. ¿Saben cuándo vuelve\?$/);
  // En 5 o 6 zonas hay otros modelos: el Pro-C queda al final. Sin módulos, de 1 a 4, no cambia.
  const sin300 = conCambio("pcm-300", { sinStock: true });
  assert.deepEqual(S.recomendar("enterrado/6/clasico/interior", sin300).productos.map((x) => x.sinStock), [false, false, false, false, true]);
  assert.ok(S.recomendar("enterrado/4/clasico/interior", sin300).productos.every((x) => !x.sinStock));
  // Si falta el programador, no se le echa la culpa al módulo.
  const sinBase = { ...datos, PRODUCTOS: { ...P.PRODUCTOS, "hu-proc": { ...P.PRODUCTOS["hu-proc"], sinStock: true } } };
  const s = S.recomendar(clave, sinBase);
  assert.match(S.mensaje(S.leer("#" + clave), s.productos), /PCM-900 \(sin stock\)/);
  assert.match(s.aviso, /WhatsApp/);
});

// Qué opciones de riego por aspersión incluyen esa cantidad, leyendo el texto que ve el cliente («1 a 4», «7», «24 o más»).
const opcionesPara = (n) => S.siguiente(["enterrado"]).opciones.filter((o) => {
  const [desde, hasta = /más/.test(o.texto) ? Infinity : desde] = o.texto.match(/\d+/g).map(Number);
  return n >= desde && n <= hasta;
}).map((o) => o.id);
const finalesPara = (n) => FINALES.filter((c) => c.startsWith("enterrado/" + opcionesPara(n)[0] + "/") || c === "enterrado/" + opcionesPara(n)[0]);

test("zonas de riego por aspersión: cada cantidad entra en una sola opción", () => {
  for (let n = 1; n <= 60; n++) assert.equal(opcionesPara(n).length, 1, n + " zonas");
  assert.deepEqual(S.siguiente(["enterrado"]).opciones.map((o) => o.texto), ["1 a 4", "5 o 6", "7", "8", "9 o 10", "11 o 12", "13", "14", "15 o 16", "17 a 20", "21 a 23", "24 o más"]);
  assert.deepEqual([7, 8, 10, 11, 13, 14, 15, 16, 17, 20, 21, 23, 24].map((n) => opcionesPara(n)[0]), ["solo-7", "solo-8", "9-o-10", "11-o-12", "solo-13", "solo-14", "16", "16", "17-a-20", "17-a-20", "21-a-23", "21-a-23", "24-o-mas"]);
});

test("bordes: 14 zonas lleva al X2 y al Pro-C; 15, 20 y 23, al Pro-C con módulos; 24 o más, a ningún equipo", () => {
  const ids = (n) => [...new Set(finalesPara(n).flatMap((c) => S.recomendar(c, P).productos.map((p) => p.id)))].sort();
  assert.deepEqual([14, 15, 20, 23, 24, 40].map(ids), [["hu-proc", "hu-x2-14", "hu-x2w-14"], ["hu-proc"], ["hu-proc"], ["hu-proc"], [], []]);
});

test("24 zonas o más: termina ahí y deriva a WhatsApp sin nombrar ningún equipo", () => {
  assert.deepEqual(finalesPara(24), ["enterrado/24-o-mas"]);
  for (const hash of ["#enterrado/24-o-mas", "#enterrado/24-o-mas/clasico/interior", "#enterrado/24-o-mas/wifi"]) {
    const estado = S.leer(hash), r = S.recomendar(estado.clave, P), texto = S.mensaje(estado, r.productos);
    assert.equal(estado.pregunta, null, hash);
    assert.deepEqual(r.productos, [], hash);
    assert.match(r.aviso, /Para más de 23 zonas armamos el proyecto a medida: escribinos/);
    assert.match(texto, /24 o más zonas/);
    assert.doesNotMatch(r.titulo + r.aviso + texto, /Hunter|Rain ?Bird|RainPoint|Trebo|Pro-C|módulo/i);
    assert.ok(S.enlace(P.WHATSAPP, texto).startsWith("https://wa.me/5492254595590?text="));
  }
});

test("enlaces viejos de «Más de 14», «15 a 23», «17 a 23», «7 u 8», «9 a 12» y «13 o 14»: abren la pregunta de zonas, nunca el WhatsApp de 24 o más", () => {
  for (const hash of ["#enterrado/mas", "#enterrado/mas/", "#enterrado/mas/clasico", "#enterrado/mas/wifi", "#enterrado/mas/clasico/interior", "#enterrado/mas/clasico/exterior", "#enterrado/mas/wifi/interior", "#enterrado/mas/wifi/exterior",
    "#enterrado/23", "#enterrado/23/clasico/interior", "#enterrado/23/clasico/exterior", "#enterrado/23/wifi",
    "#enterrado/17-a-23", "#enterrado/17-a-23/", "#enterrado/17-a-23/clasico", "#enterrado/17-a-23/wifi", "#enterrado/17-a-23/clasico/interior", "#enterrado/17-a-23/clasico/exterior", "#enterrado/17-a-23/wifi/interior", "#enterrado/17-a-23/wifi/exterior",
    ...["8", "12", "14"].flatMap((z) => ["", "/clasico", "/wifi", "/clasico/interior", "/clasico/exterior", "/wifi/interior", "/wifi/exterior"].map((x) => "#enterrado/" + z + x))]) {
    const estado = S.leer(hash);
    assert.equal(estado.clave, "enterrado", hash);
    assert.equal(estado.pregunta && estado.pregunta.id, "zonas", hash);
    assert.deepEqual(estado.pregunta.opciones.slice(-4).map((o) => o.texto), ["15 o 16", "17 a 20", "21 a 23", "24 o más"], hash);
  }
  assert.ok(!FINALES.some((c) => c.startsWith("enterrado/mas") || c.startsWith("enterrado/17-a-23")));
  // En canilla, «mas» sigue siendo «Más de 4»: no cambió.
  assert.equal(S.leer("#canilla/mas").pregunta, null);
});

test("exterior: la pregunta y todos los X2 aclaran qué pasa con la lluvia directa", () => {
  const q = S.siguiente(["enterrado", "6", "clasico"]);
  assert.match(q.ayuda, /lluvia directa.*condiciones de montaje/);
  assert.doesNotMatch(q.opciones.map((o) => o.detalle).join(" "), /lluvia|intemperie/i);
  const x2 = Object.values(P.PRODUCTOS).filter((p) => p.id.startsWith("hu-x2"));
  assert.equal(x2.length, 8);
  for (const p of x2) assert.match(p.ojo, /IP44 protege contra salpicaduras: si le va a dar la lluvia directa, consultanos antes las condiciones de montaje/, p.id);
});

test("cada producto trae todo lo que muestra la tarjeta", () => {
  for (const p of Object.values(P.PRODUCTOS)) {
    for (const campo of ["marca", "modelo", "nombre", "sirve", "manejo", "alimentacion", "ojo"]) assert.ok(p[campo], p.id + " sin " + campo);
    for (const url of [p.foto, p.extra && p.extra.foto].filter((x) => x !== undefined)) assert.match(url, /^https:\/\/acdn-us\.mitiendanube\.com\/stores\/001\/349\/173\/products\/[a-z0-9_-]+-480-0\.(webp|jpg)$/, p.id);
    for (const url of [p.url, p.extra && p.extra.url].filter((x) => x !== undefined)) assert.match(url, /^https:\/\/irrigar\.com\.ar\/productos\/[a-z0-9-]+\/$/);
  }
});

test("la dirección inválida se corta en la última respuesta buena", () => {
  for (const [hash, clave] of [["", ""], ["#", ""], ["#zeta", ""], ["#canilla/9/wifi", "canilla"], ["#canilla/2/zeta", "canilla/2"],
    ["#canilla/4/bluetooth", "canilla/4"], ["#enterrado/6/bluetooth", "enterrado/6"], ["#canilla/mas/wifi", "canilla/mas"],
    ["#canilla/2/wifi/otra", "canilla/2/wifi"], ["#canilla/2/wifi/exterior", "canilla/2/wifi"], ["#enterrado/6/wifi/zeta", "enterrado/6/wifi"], ["#enterrado/16/wifi/exterior", "enterrado/16/wifi"], ["#enterrado/17-a-20/wifi/exterior", "enterrado/17-a-20/wifi"], ["#enterrado/21-a-23/wifi/interior", "enterrado/21-a-23/wifi"], ["#enterrado/17-a-23/clasico/interior", "enterrado"], ["#enterrado/24-o-mas/clasico/interior", "enterrado/24-o-mas"], ["#constructor", ""], ["#canilla/__proto__", "canilla"]]) {
    assert.equal(S.leer(hash).clave, clave, hash);
  }
});

test("el cliente ve «Riego por aspersión» y los enlaces #enterrado siguen andando", () => {
  const opcion = S.siguiente([]).opciones.find((o) => o.id === "enterrado");
  assert.equal(opcion.texto, "Riego por aspersión");
  assert.equal(opcion.corto, "Riego por aspersión");
  assert.equal(opcion.mensaje, "riego por aspersión, con electroválvulas");
  assert.equal(S.leer("#enterrado").clave, "enterrado");
  assert.equal(S.leer("#enterrado/6/clasico/interior").clave, "enterrado/6/clasico/interior");
  const estado = S.leer("#enterrado/6/clasico/interior"), r = S.recomendar(estado.clave, P);
  assert.match(S.mensaje(estado, r.productos), /Riego: riego por aspersión, con electroválvulas/);
  assert.doesNotMatch(S.mensaje(estado, r.productos), /enterrado/i);
  const visibles = [leer("index.html"), leer("README.md"), ...Object.values(P.PRODUCTOS).map((p) => p.sirve)].join("\n");
  assert.doesNotMatch(visibles, /riego enterrado|Riego enterrado|\bEnterrado\b/);
  assert.match(leer("index.html"), /riego por aspersión/);
  assert.ok(Object.values(P.PRODUCTOS).some((p) => /riego por aspersión/.test(p.sirve)));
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
  assert.equal(S.mensaje(estado, productos, productos[0]), [
    "Hola Irrigar, usé el selector de programadores de riego. Mis respuestas:",
    "- Riego: desde una canilla de jardín", "- Zonas: 2 zonas", "- Manejo: desde el celular, por Wi-Fi", "",
    "Me sugirió:", "- RainPoint Kit HTV210B + Hub (sin stock)", "- RainPoint Kit HTV213FRF + Hub (sin stock)", "",
    "Me interesa el RainPoint Kit HTV210B + Hub, que figura sin stock. ¿Saben cuándo vuelve?"].join("\n"));
  const bt = S.leer("#canilla/2/bluetooth"), conStock = S.recomendar("canilla/2/bluetooth", P).productos;
  assert.match(S.mensaje(bt, conStock, conStock[0]), /Me interesa el Hunter BTT-201\. ¿Me confirman si es el indicado\?$/);
});

test("sin precios, promesas de stock ni garantías; sin noindex, con aclaración de instalación y logo idéntico", () => {
  const html = leer("index.html"), datos = JSON.stringify([P.PRODUCTOS, P.MODULOS, P.RESULTADOS]);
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
    if (p.marca === "Trebo") continue; // sus datos los pasó Grok de la ficha, no salen de la base
    const ficha = fichas.get(p.slug);
    assert.ok(ficha, p.id + ": el enlace no está en la base");
    assert.equal(ficha.producto, p.nombre, p.id);
    assert.equal(ficha.ficha_origen, p.url, p.id);
    if (p.extra) assert.ok(fichas.has(p.extra.url.split("/").at(-2)), p.id + ": enlace extra");
    const datos = base.datos.filter((d) => d.producto_id === p.slug), valor = (re) => datos.filter((d) => re.test(d.dato)).map((d) => d.valor).join(" | ");
    const zonas = valor(/^(zonas|estaciones|salidas independientes)$/i) || ficha.producto;
    assert.ok(new RegExp("(^|\\D)" + p.zonas + "(\\D|$)").test(zonas), p.id + ": zonas " + zonas);
    const energia = valor(/^(alimentación|pilas|entrada de transformador)$/i);
    if (/^hu-proh?c/.test(p.id) && !energia) continue; // la base no la trae: la confirmó Bruno el 26/12 (Pro-C) y el 27/12/2026 (Pro-HC)
    if (/pilas/i.test(p.alimentacion)) {
      assert.match(energia, /pilas/i, p.id);
      const tipo = p.alimentacion.match(/(\d )?pilas (AAA?)/i);
      if (tipo) assert.ok(energia.toLowerCase().includes(tipo[0].toLowerCase()), p.id + ": " + energia);
      assert.equal(/no incluidas/.test(p.alimentacion), /no inclu/i.test(energia), p.id + ": " + energia);
    } else assert.match(energia, /2[23]0 ?V/, p.id);
  }
});
