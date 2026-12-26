/* Cuentas de la calculadora: medidas, litros, rango y mensajes de WhatsApp. Sin red ni dependencias. */
(function (raiz) {
  "use strict";
  var HORAS = 8;
  var CAMPOS = [
    { id: "largo", nombre: "el largo", tope: 30 },
    { id: "ancho", nombre: "el ancho", tope: 30 },
    { id: "profundidad", nombre: "la profundidad media", tope: 4 }
  ];

  // Acepta coma o punto. Devuelve null si no es un número mayor que cero.
  function leerMedida(texto) {
    var s = String(texto === undefined || texto === null ? "" : texto).trim();
    if (!/^(\d+([.,]\d+)?|[.,]\d+)$/.test(s)) return null;
    var n = Number(s.replace(",", "."));
    return n > 0 && isFinite(n) ? n : null;
  }

  function numero(n, decimales) {
    return n.toLocaleString("es-AR", { maximumFractionDigits: decimales === undefined ? 0 : decimales });
  }

  // { errores: { campo: texto }, dudas: [campo], medidas }. Con errores no se calcula; las dudas piden confirmar.
  function validar(v) {
    var errores = {}, dudas = [], medidas = {};
    CAMPOS.forEach(function (c) {
      var texto = String(v[c.id] || "").trim(), n = leerMedida(texto);
      if (!texto) errores[c.id] = "Escribí " + c.nombre + ".";
      else if (n === null) errores[c.id] = "Escribí " + c.nombre + " con un número mayor que 0. Ejemplo: " + (c.id === "profundidad" ? "1,4" : "8,5");
      else {
        medidas[c.id] = n;
        if (n > c.tope) dudas.push(c.id);
      }
    });
    return { errores: errores, dudas: dudas, medidas: medidas };
  }

  // bombas vacío: pasa del último rango y se deriva a WhatsApp.
  function calcular(m, productos) {
    // Sin redondear: una fracción sobre el límite ya es el rango siguiente. Se redondea solo para mostrar.
    var litros = m.largo * m.ancho * m.profundidad * 1000;
    var topes = productos.map(function (p) { return p.hasta; }).filter(function (t) { return t >= litros; });
    var tope = topes.length ? Math.min.apply(null, topes) : null;
    // Si el redondeo cae justo en un límite que se pasó por una fracción, se aclara: si no, parece el límite exacto.
    var redondo = Math.round(litros), oculta = litros > redondo && productos.some(function (p) { return p.hasta === redondo; });
    return {
      litros: redondo, excesoOculto: oculta, litrosTexto: (oculta ? "más de " : "") + numero(redondo), caudal: Math.round(litros / HORAS), tope: tope, enLimite: litros === tope,
      bombas: productos.filter(function (p) { return p.hasta === tope; })
    };
  }

  function unir(lista) {
    return lista.length < 2 ? lista.join("") : lista.slice(0, -1).join(", ") + " y " + lista[lista.length - 1];
  }

  function mensaje(m, r) {
    var medidas = [m.largo, m.ancho, m.profundidad].map(function (n) { return numero(n, 3); }).join(" × ") + " m (profundidad media)";
    return r.bombas.length
      ? "Hola Irrigar, calculé mi pileta de " + medidas + ": " + r.litrosTexto + " litros. La calculadora me recomendó " +
        unir(r.bombas.map(function (b) { return b.modelo; })) + ". ¿Me confirmás " + (r.bombas.length > 1 ? "cuál" : "si") + " me conviene?"
      : "Hola Irrigar, mi pileta mide " + medidas + ", " + (r.excesoOculto ? "" : "unos ") + r.litrosTexto + " litros. ¿Qué bomba me recomiendan?";
  }

  function enlace(telefono, texto) { return "https://wa.me/" + telefono + "?text=" + encodeURIComponent(texto); }

  var api = { CAMPOS: CAMPOS, leerMedida: leerMedida, numero: numero, validar: validar, calcular: calcular, mensaje: mensaje, enlace: enlace };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Calcular = api;
})(this);
