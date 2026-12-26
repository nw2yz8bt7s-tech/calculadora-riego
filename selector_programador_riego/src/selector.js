/* Preguntas, recorrido y mensaje de WhatsApp. No toca la pantalla.
   Las respuestas viven en la dirección de la página («#canilla/2/wifi»): así funcionan el botón Atrás, recargar y
   compartir el resultado. */
(function (raiz) {
  "use strict";
  // corto: cómo se ve en la barra de pasos. mensaje: cómo se escribe en WhatsApp.
  const RIEGO = {
    id: "riego", nombre: "Riego", titulo: "¿Qué querés automatizar?",
    opciones: [
      { id: "canilla", icono: "canilla", texto: "Una canilla de jardín", detalle: "Regás con manguera, aspersor o goteo conectado a la canilla.", corto: "Canilla", mensaje: "desde una canilla de jardín" },
      { id: "enterrado", icono: "enterrado", texto: "Riego enterrado", detalle: "Tenés cañerías bajo tierra y electroválvulas que abren cada sector.", corto: "Enterrado", mensaje: "enterrado, con electroválvulas" }
    ]
  };
  function zona(id, texto, mensaje) { return { id: id, texto: texto, corto: texto, mensaje: mensaje || texto }; }
  const ZONAS = {
    canilla: {
      id: "zonas", nombre: "Zonas", titulo: "¿Cuántas zonas querés regar?",
      ayuda: "Una zona es un sector que riega en su propio horario. Por ejemplo, el césped y la huerta son dos.",
      opciones: [zona("1", "1 zona"), zona("2", "2 zonas"), zona("4", "3 o 4 zonas"), zona("mas", "Más de 4", "más de 4 zonas")]
    },
    enterrado: {
      id: "zonas", nombre: "Zonas", titulo: "¿Cuántas zonas tiene tu riego?",
      ayuda: "Contá las electroválvulas: por lo general hay una por zona. Los fabricantes también las llaman estaciones.",
      opciones: [zona("4", "1 a 4", "de 1 a 4 zonas"), zona("6", "5 o 6", "5 o 6 zonas"), zona("8", "7 u 8", "7 u 8 zonas"),
        zona("12", "9 a 12", "de 9 a 12 zonas"), zona("14", "13 o 14", "13 o 14 zonas"), zona("mas", "Más de 14", "más de 14 zonas")]
    }
  };
  const CLASICO = { id: "clasico", icono: "equipo", texto: "En el equipo", detalle: "Programación clásica: cargás los horarios en el mismo programador.", corto: "En el equipo", mensaje: "con programación clásica en el equipo" };
  const BLUETOOTH = { id: "bluetooth", icono: "bluetooth", texto: "Con el celular, estando cerca", detalle: "Por Bluetooth: lo manejás a unos metros de la canilla. No necesita internet.", corto: "Bluetooth", mensaje: "desde el celular, por Bluetooth" };
  const WIFI = { id: "wifi", icono: "wifi", texto: "Con el celular, desde cualquier lugar", detalle: "Por Wi-Fi: también cuando no estás en casa. Necesita internet donde va el equipo.", corto: "Wi-Fi", mensaje: "desde el celular, por Wi-Fi" };
  const CELULAR = Object.assign({}, WIFI, { icono: "celular", texto: "Con el celular", detalle: "Por Wi-Fi o Bluetooth, desde una app.", corto: "Celular", mensaje: "desde el celular" });

  function manejo(riego, zonas) {
    const opciones = riego === "enterrado" ? [WIFI, CLASICO] : zonas === "4" ? [CELULAR, CLASICO] : [BLUETOOTH, WIFI, CLASICO];
    return { id: "manejo", nombre: "Manejo", titulo: "¿Cómo lo querés manejar?", opciones: opciones };
  }

  // Pregunta que sigue después de esas respuestas, o null si ya alcanza para recomendar.
  function siguiente(ids) {
    if (!ids.length) return RIEGO;
    if (ids.length === 1) return ZONAS[ids[0]];
    if (ids.length === 2 && ids.join("/") !== "canilla/mas") return manejo(ids[0], ids[1]);
    return null;
  }

  // Lee la dirección. Se queda con las respuestas válidas y descarta desde la primera que no lo sea.
  function leer(hash) {
    const respuestas = [], partes = String(hash || "").replace(/^#/, "").split("/");
    for (const parte of partes) {
      const pregunta = siguiente(respuestas.map((r) => r.opcion.id));
      const opcion = pregunta && pregunta.opciones.find((o) => o.id === parte);
      if (!opcion) break;
      respuestas.push({ pregunta: pregunta, opcion: opcion });
    }
    const ids = respuestas.map((r) => r.opcion.id);
    return { respuestas: respuestas, ids: ids, clave: ids.join("/"), pregunta: siguiente(ids) };
  }

  function recomendar(clave, datos) {
    const buscar = (x) => x.modelos.map((id) => datos.PRODUCTOS[id]);
    let r = datos.RESULTADOS[clave];
    if (r.agotado && buscar(r).every((p) => p.sinStock)) r = r.agotado;
    // Lo que está sin stock va al final.
    return Object.assign({}, r, { productos: buscar(r).sort((a, b) => a.sinStock - b.sinStock) });
  }

  // interes: el producto de la tarjeta que tocó, si tocó una.
  function mensaje(estado, productos, interes) {
    const lineas = ["Hola Irrigar, usé el selector de programadores de riego. Mis respuestas:"];
    estado.respuestas.forEach((r) => lineas.push("- " + r.pregunta.nombre + ": " + r.opcion.mensaje));
    if (productos.length) {
      lineas.push("", "Me sugirió:");
      productos.forEach((p) => lineas.push("- " + p.marca + " " + p.modelo + (p.sinStock ? " (sin stock)" : "")));
    }
    lineas.push("", interes ? "Me interesa el " + interes.marca + " " + interes.modelo + (interes.sinStock ? ", que figura sin stock. ¿Saben cuándo vuelve?" : ". ¿Me confirman si es el indicado?")
      : productos.length > 1 ? "¿Me ayudan a elegir?" : productos.length ? "¿Me confirman si es el indicado?" : "¿Qué me recomiendan?");
    return lineas.join("\n");
  }

  function enlace(numero, texto) { return "https://wa.me/" + numero + "?text=" + encodeURIComponent(texto); }

  const api = { leer: leer, siguiente: siguiente, recomendar: recomendar, mensaje: mensaje, enlace: enlace };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Selector = api;
})(this);
