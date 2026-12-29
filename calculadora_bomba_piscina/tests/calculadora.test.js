const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const K = require("../src/calcular.js");
const { PRODUCTOS, WHATSAPP, DIFERENCIAS } = require("../src/productos.js");

function probar(largo, ancho, profundidad) {
  const v = K.validar({ largo, ancho, profundidad });
  assert.deepEqual(v.errores, {});
  const r = K.calcular(v.medidas, PRODUCTOS);
  return { litros: r.litros, litrosTexto: r.litrosTexto, caudal: r.caudal, limite: r.enLimite, modelos: r.bombas.map((b) => b.modelo).join(), texto: K.mensaje(v.medidas, r) };
}

test("casos de la especificación", () => {
  [["8", "4", "1,4", 44800, "BAS 50,BAE 50", false], ["10", "5", "1,0", 50000, "BAS 50,BAE 50", true],
    ["10", "5", "1.6", 80000, "BAE 75", true], ["10", "5", "2,6", 130000, "BAT 100,BAE 100,BAP 100", true],
    ["12", "6", "2,0", 144000, "", false]].forEach(([l, a, p, litros, modelos, limite]) => {
    const r = probar(l, a, p);
    assert.deepEqual([r.litros, r.modelos, r.limite], [litros, modelos, limite], `${l} × ${a} × ${p}`);
  });
  assert.equal(probar("8", "4", "1,4").caudal, 5600);
});

test("apenas pasado cada límite cambia de rango y no avisa", () => {
  assert.deepEqual([50001, 80001, 130001].map((x) => K.calcular({ largo: x / 1000, ancho: 1, profundidad: 1 }, PRODUCTOS))
    .map((r) => [r.bombas.map((b) => b.modelo).join(), r.enLimite]), [["BAE 75", false], ["BAT 100,BAE 100,BAP 100", false], ["", false]]);
});

test("una fracción de litro sobre el límite ya es el rango siguiente", () => {
  [["1,000008", 50000, "BAE 75"], ["1,600008", 80000, "BAT 100,BAE 100,BAP 100"], ["2,600008", 130000, ""]].forEach(([p, litros, modelos]) => {
    const r = probar("10", "5", p);
    assert.deepEqual([r.litros, r.modelos, r.limite], [litros, modelos, false], p);
  });
  assert.deepEqual([probar("10", "5", "2,599992").modelos, probar("10", "5", "2,599992").limite], ["BAT 100,BAE 100,BAP 100", false]);
});

test("si el redondeo oculta el exceso, dice «más de» en pantalla y en WhatsApp", () => {
  [["1", "50.000"], ["1,6", "80.000"], ["2,6", "130.000"]].forEach(([p, limite]) => {
    const pasado = probar("10", "5", p.includes(",") ? p + "00008" : p + ",000008");
    assert.equal(pasado.litrosTexto, "más de " + limite);
    assert.ok(pasado.texto.includes(" más de " + limite + " litros"), pasado.texto);
    assert.ok(!pasado.texto.includes("unos más"), pasado.texto);
    const exacto = probar("10", "5", p);
    assert.equal(exacto.litrosTexto, limite);
    assert.ok(!exacto.texto.includes("más de"), exacto.texto);
  });
  // Apenas abajo del límite no hay exceso; con un litro de más, el número ya lo muestra.
  assert.equal(probar("10", "5", "2,599992").litrosTexto, "130.000");
  assert.equal(probar("10", "5", "2,60002").litrosTexto, "130.001");
  assert.equal(probar("10", "5", "2,600008").texto, "Hola Irrigar, mi pileta mide 10 × 5 × 2,6 m (profundidad media), más de 130.000 litros. ¿Qué bomba me recomiendan?");
});

test("el límite exacto se reconoce con cualquier combinación de medidas", () => {
  [50, 80, 130].forEach((m3) => {
    for (let l = 1; l <= 300; l++) for (let a = 1; a <= 300; a++) {
      const prof = (m3 * 10000) / (l * a); // en centímetros
      if (!Number.isInteger(prof) || prof > 400) continue;
      const medidas = { largo: l / 10, ancho: a / 10, profundidad: prof / 100 };
      assert.ok(K.calcular(medidas, PRODUCTOS).enLimite, JSON.stringify(medidas));
    }
  });
});

test("medidas: coma o punto; vacío, 0, negativo y texto dan error en su campo", () => {
  assert.equal(K.leerMedida(" 8,5 "), 8.5);
  assert.equal(K.leerMedida("8.5"), 8.5);
  assert.equal(K.leerMedida(",5"), 0.5);
  ["", "0", "0,0", "-3", "ocho", "8 m", "1.000,5", "1e3", "Infinity", null].forEach((x) => assert.equal(K.leerMedida(x), null, String(x)));
  const v = K.validar({ largo: "", ancho: "-4", profundidad: "1,4" });
  assert.deepEqual(Object.keys(v.errores), ["largo", "ancho"]);
});

test("pide confirmar metros solo por encima de 30 m o 4 m de profundidad", () => {
  assert.deepEqual(K.validar({ largo: "30", ancho: "30", profundidad: "4" }).dudas, []);
  assert.deepEqual(K.validar({ largo: "800", ancho: "30,1", profundidad: "4,1" }).dudas, ["largo", "ancho", "profundidad"]);
});

test("mensajes de WhatsApp", () => {
  assert.equal(probar("8", "4", "1,4").texto, "Hola Irrigar, calculé mi pileta de 8 × 4 × 1,4 m (profundidad media): 44.800 litros. La calculadora me recomendó BAS 50 o BAE 50. ¿Me confirmás cuál me conviene?");
  assert.match(probar("10", "5", "1,5").texto, /me recomendó BAE 75\. ¿Me confirmás si me conviene\?$/);
  assert.match(probar("10", "5", "2,6").texto, /BAT 100, BAE 100 o BAP 100\./);
  assert.equal(probar("12", "6", "2").texto, "Hola Irrigar, mi pileta mide 12 × 6 × 2 m (profundidad media), unos 144.000 litros. ¿Qué bomba me recomiendan?");
  assert.equal(new URL(K.enlace(WHATSAPP, "a & b ¿?")).searchParams.get("text"), "a & b ¿?");
});

test("si la pantalla muestra varias bombas, WhatsApp las nombra todas con «o»", () => {
  assert.equal(probar("10", "3", "1").modelos, "BAS 50,BAE 50");
  assert.equal(probar("10", "3", "1").texto, "Hola Irrigar, calculé mi pileta de 10 × 3 × 1 m (profundidad media): 30.000 litros. La calculadora me recomendó BAS 50 o BAE 50. ¿Me confirmás cuál me conviene?");
  [["5", "3", "1", "15.000"], ["10", "5", "1", "50.000"]].forEach(([l, a, p, litros]) => {
    const r = probar(l, a, p);
    assert.equal(r.modelos, "BAS 50,BAE 50", litros);
    assert.match(r.texto, /me recomendó BAS 50 o BAE 50\. ¿Me confirmás cuál me conviene\?$/, r.texto);
    assert.ok(!r.texto.includes("BAS 50 y BAE 50"), r.texto);
  });
  // 50.400 L ya pasa el rango de 50.000: la pantalla y WhatsApp quedan en BAE 75 sola.
  const pasado = probar("10", "5", "1,008");
  assert.deepEqual([pasado.litros, pasado.modelos], [50400, "BAE 75"]);
  assert.equal(pasado.texto, "Hola Irrigar, calculé mi pileta de 10 × 5 × 1,008 m (profundidad media): 50.400 litros. La calculadora me recomendó BAE 75. ¿Me confirmás si me conviene?");
  // BAE 75 no se muestra junto a otra bomba. El otro grupo es el de 1 HP.
  assert.equal(probar("10", "5", "1,5").modelos, "BAE 75");
  const tres = probar("10", "5", "2");
  assert.equal(tres.modelos, "BAT 100,BAE 100,BAP 100");
  assert.match(tres.texto, /me recomendó BAT 100, BAE 100 o BAP 100\. ¿Me confirmás cuál me conviene\?$/, tres.texto);
});

test("los productos son solo bombas Vulcano y no llevan precio ni costo", () => {
  PRODUCTOS.forEach((p) => {
    assert.match(p.nombre, /^Bomba .*Vulcano /);
    assert.ok(p.nombre.includes(p.modelo));
    assert.deepEqual(Object.keys(p).sort(), ["altura", "caudal", "clave", "conStock", "foto", "hasta", "hp", "modelo", "nombre", "url"]);
  });
  const pagina = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  assert.ok(!/\$\s?\d|precio/i.test(pagina));
});

test("130.000,4 litros superan el máximo: ninguna bomba, sin aviso de límite y deriva a WhatsApp", () => {
  const m = { largo: 10, ancho: 5, profundidad: 2.600008 };
  assert.ok(m.largo * m.ancho * m.profundidad * 1000 > 130000);
  const r = K.calcular(m, PRODUCTOS);
  assert.deepEqual([r.litros, r.tope, r.enLimite, r.bombas], [130000, null, false, []]);
  assert.match(K.mensaje(m, r), /¿Qué bomba me recomiendan\?$/);
});

test("potencia, caudal y altura son los de las fichas", () => {
  assert.deepEqual(PRODUCTOS.map((p) => [p.modelo, p.hp, p.caudal, p.altura]), [
    ["BAS 50", "1/2 HP", 12600, 11], ["BAE 50", "1/2 HP", 16700, 11], ["BAE 75", "3/4 HP", 19300, 13],
    ["BAT 100", "1 HP", 18300, 14], ["BAE 100", "1 HP", 21800, 14], ["BAP 100", "1 HP", 22100, 14]]);
});

test("cada rango explica en qué se diferencian sus bombas, con las cuentas bien hechas", () => {
  const caudal = (m) => PRODUCTOS.find((p) => p.modelo === m).caudal;
  assert.deepEqual(Object.keys(DIFERENCIAS).map(Number), [...new Set(PRODUCTOS.map((p) => p.hasta))]);
  assert.ok(DIFERENCIAS[50000].includes(K.numero(caudal("BAE 50") - caudal("BAS 50")) + " litros más por hora"));
  assert.ok(DIFERENCIAS[130000].includes(K.numero(caudal("BAP 100") - caudal("BAE 100")) + " litros por hora de diferencia"));
});

test("la página se puede indexar: no lleva noindex", () => {
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname, "../index.html"), "utf8"), /noindex/i);
});
