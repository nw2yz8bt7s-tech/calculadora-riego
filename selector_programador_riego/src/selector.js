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
      { id: "enterrado", icono: "enterrado", texto: "Riego por aspersión", detalle: "Tenés cañerías bajo tierra y electroválvulas que abren cada sector.", corto: "Riego por aspersión", mensaje: "riego por aspersión, con electroválvulas" }
    ]
  };
  function zona(id, texto, mensaje) { return { id: id, texto: texto, corto: texto, mensaje: mensaje || texto }; }
  const ZONAS = {
    canilla: {
      id: "zonas", nombre: "Zonas", titulo: "¿Cuántas zonas querés regar?",
      ayuda: "Una zona es un sector que riega en su propio horario. Por ejemplo, el césped y la huerta son dos.",
      opciones: [zona("1", "1 zona"), zona("2", "2 zonas"), zona("4", "3 o 4 zonas"), zona("mas", "Más de 4", "más de 4 zonas")]
    },
    // Cada opción pide una sola combinación de módulos del Pro-C: por eso 7 y 8, 10 y 11, 13 y 14, y 20 y 21 van separados.
    // «8» era «7 u 8», «12» era «9 a 12», «14» era «13 o 14», «23» era «15 a 23», «17-a-23» era «17 a 23» y «mas» era «Más de 14».
    // No reusar esos ids: así un enlace viejo cae en esta pregunta y el cliente elige.
    enterrado: {
      id: "zonas", nombre: "Zonas", titulo: "¿Cuántas zonas tiene tu riego?",
      ayuda: "Contá las electroválvulas: por lo general hay una por zona. Los fabricantes también las llaman estaciones.",
      opciones: [zona("4", "1 a 4", "de 1 a 4 zonas"), zona("6", "5 o 6", "5 o 6 zonas"), zona("solo-7", "7", "7 zonas"), zona("solo-8", "8", "8 zonas"),
        zona("9-o-10", "9 o 10", "9 o 10 zonas"), zona("11-o-12", "11 o 12", "11 o 12 zonas"), zona("solo-13", "13", "13 zonas"), zona("solo-14", "14", "14 zonas"),
        zona("16", "15 o 16", "15 o 16 zonas"), zona("17-a-20", "17 a 20", "de 17 a 20 zonas"), zona("21-a-23", "21 a 23", "de 21 a 23 zonas"), zona("24-o-mas", "24 o más", "24 o más zonas")]
    }
  };
  const CLASICO = { id: "clasico", icono: "equipo", texto: "En el equipo", detalle: "Programación clásica: cargás los horarios en el mismo programador.", corto: "En el equipo", mensaje: "con programación clásica en el equipo" };
  const BLUETOOTH = { id: "bluetooth", icono: "bluetooth", texto: "Con el celular, estando cerca", detalle: "Por Bluetooth: lo manejás a unos metros de la canilla. No necesita internet.", corto: "Bluetooth", mensaje: "desde el celular, por Bluetooth" };
  const WIFI = { id: "wifi", icono: "wifi", texto: "Con el celular, desde cualquier lugar", detalle: "Por Wi-Fi: también cuando no estás en casa. Necesita internet donde va el equipo.", corto: "Wi-Fi", mensaje: "desde el celular, por Wi-Fi" };
  const CELULAR = Object.assign({}, WIFI, { icono: "celular", texto: "Con el celular", detalle: "Por Wi-Fi o Bluetooth, desde una app.", corto: "Celular", mensaje: "desde el celular" });

  // Solo para riego por aspersión: hay equipos que no pueden ir afuera. Que uno pueda no quiere decir que aguante lluvia directa.
  const LUGAR = {
    id: "lugar", nombre: "Lugar", titulo: "¿Dónde va a ir el programador?",
    ayuda: "Si le va a dar la lluvia directa, consultanos antes de elegir: hay que ver las condiciones de montaje de cada modelo.",
    opciones: [
      { id: "interior", icono: "interior", texto: "En un interior", detalle: "Adentro de casa, en un garaje o en un quincho cerrado.", corto: "Interior", mensaje: "el programador va en un interior" },
      { id: "exterior", icono: "exterior", texto: "En el exterior", detalle: "Afuera de casa, por ejemplo en una galería o en una pared del jardín.", corto: "Exterior", mensaje: "el programador va en el exterior" }
    ]
  };

  function manejo(riego, zonas) {
    const opciones = riego === "enterrado" ? [WIFI, CLASICO] : zonas === "4" ? [CELULAR, CLASICO] : [BLUETOOTH, WIFI, CLASICO];
    return { id: "manejo", nombre: "Manejo", titulo: "¿Cómo lo querés manejar?", opciones: opciones };
  }

  // Finales que derivan a WhatsApp con cualquier respuesta: no hace falta seguir preguntando.
  const DERIVAN = ["canilla/mas", "enterrado/24-o-mas", "enterrado/16/wifi", "enterrado/17-a-20/wifi", "enterrado/21-a-23/wifi"];

  // Pregunta que sigue después de esas respuestas, o null si ya alcanza para recomendar.
  function siguiente(ids) {
    if (!ids.length) return RIEGO;
    if (DERIVAN.includes(ids.join("/"))) return null;
    if (ids.length === 1) return ZONAS[ids[0]];
    if (ids.length === 2) return manejo(ids[0], ids[1]);
    if (ids.length === 3 && ids[0] === "enterrado") return LUGAR;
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

  // Módulos que hay que sumarle al Pro-C para llegar a esas zonas, con las reglas de Hunter que están en productos.js. Solo usa los
  // publicados y elige la combinación más chica que alcanza. Devuelve [] si alcanza con la base y null si no hay cómo llegar.
  function modulosPara(zonas, datos) {
    const base = datos.PRO_C_BASE, publicados = Object.values(datos.MODULOS).filter((m) => m.publicado);
    let mejor = null;
    (function probar(desde, lista, total, libres) {
      if (total > base.maximo) return;
      const completa = lista.every((x) => !x.modulo.pide || lista.some((y) => y.modulo.id === x.modulo.pide));
      if (total >= zonas && completa && (!mejor || total < mejor.total)) mejor = { lista: lista, total: total };
      for (let i = desde; i < publicados.length; i++) {
        const m = publicados[i];
        for (let n = 1; n * m.ranuras <= libres; n++) probar(i + 1, lista.concat({ modulo: m, cantidad: n }), total + n * m.zonas, libres - n * m.ranuras);
      }
    })(0, [], base.zonas, base.ranuras);
    return mejor && mejor.lista;
  }

  // El Pro-C con los módulos que pide esa cantidad de zonas. Si falta alguno, el conjunto figura sin stock.
  function conModulos(p, lista) {
    if (!lista || !lista.length) return p;
    const partes = lista.map((x) => x.cantidad + " × " + x.modulo.modelo), total = lista.reduce((n, x) => n + x.cantidad * x.modulo.zonas, p.zonas);
    const faltan = lista.filter((x) => x.modulo.sinStock).map((x) => x.modulo.modelo);
    const pide = lista.find((x) => x.modulo.pide), varios = lista.length > 1 || lista[0].cantidad > 1;
    const pcm1600 = lista.some((x) => x.modulo.id === "pcm-1600"), pcm300 = lista.some((x) => x.modulo.id === "pcm-300");
    let ojo = "Es para interior.";
    if (pide) ojo += " El " + pide.modulo.modelo + " solo funciona junto con un " + pide.modulo.pide.toUpperCase() + ": por eso necesitás los dos.";
    if (pcm1600) {
      ojo += " El PCM-1600 es compatible con Pro-C PC-400 fabricados desde febrero de 2020, P2C-400 o HPC.";
      ojo += pcm300 ? " El PCM-300 va en la primera ranura y el PCM-1600, en las dos de arriba." : " El PCM-1600 ocupa las dos ranuras de expansión de arriba.";
    }
    return Object.assign({}, p, {
      modelo: ["Pro-C"].concat(partes).join(" + "), modulos: lista, faltan: faltan, baseSinStock: p.sinStock, sinStock: p.sinStock || faltan.length > 0,
      sirve: "Para llegar a " + total + " zonas con un equipo que se amplía: el programador y " + (varios ? "los módulos" : "el módulo") + " se compran por separado.",
      zonasTexto: "Hasta " + total + ": " + [p.zonas + " del programador"].concat(lista.map((x) => x.cantidad * x.modulo.zonas + (x.cantidad > 1 ? " de los " : " del ") + x.modulo.modelo)).join(" + "),
      ojo: ojo
    });
  }

  function recomendar(clave, datos) {
    const partes = clave.split("/"), afuera = partes[3] === "exterior";
    // Afuera solo va lo que tiene uso exterior confirmado, aunque una regla liste otra cosa.
    // El id de las zonas termina en la cantidad máxima de esa opción («6», «solo-8», «17-a-20», «21-a-23»).
    const zonas = partes[0] === "enterrado" && /\d+$/.test(partes[1]) ? Number(partes[1].match(/\d+$/)[0]) : 0;
    const modulos = zonas ? modulosPara(zonas, datos) : null;
    // Si los módulos publicados no alcanzan, el Pro-C no se muestra como base de 4: o se consulta, o quedan los otros equipos.
    const alcanza = (p) => !p.ampliable || modulos !== null;
    const buscar = (x, consulta) => x.modelos.map((id) => datos.PRODUCTOS[id]).filter((p) => (!afuera || p.lugar === "ambos") && (consulta || alcanza(p)))
      .map((p) => (p.ampliable && modulos !== null ? conModulos(p, modulos) : p));
    let r = datos.RESULTADOS[partes.slice(0, 3).join("/")];
    if (afuera) r = r.exterior || datos.SIN_EXTERIOR;
    const faltanModulos = zonas > 0 && modulos === null;
    const aConsultar = !!r.sinModulos && faltanModulos && !buscar(r, false).length;
    if (aConsultar) r = r.sinModulos;
    else if (faltanModulos && r.diferenciaSinProC) r = Object.assign({}, r, { diferencia: r.diferenciaSinProC });
    if (r.agotado && buscar(r, aConsultar).every((p) => p.sinStock)) r = r.agotado;
    // Lo que está sin stock va al final.
    return Object.assign({}, r, { productos: buscar(r, aConsultar).map((p) => (aConsultar ? Object.assign({}, p, { aConsultar: true }) : p)).sort((a, b) => a.sinStock - b.sinStock) });
  }

  // interes: el producto de la tarjeta que tocó, si tocó una.
  function mensaje(estado, productos, interes) {
    // Del Pro-C con módulos aclara qué falta, porque lo demás puede estar.
    const falta = (p) => (p.faltan && p.faltan.length && !p.baseSinStock ? "sin stock de " + p.faltan.join(" y ") : "sin stock");
    const lineas = ["Hola Irrigar, usé el selector de programadores de riego. Mis respuestas:"];
    estado.respuestas.forEach((r) => lineas.push("- " + r.pregunta.nombre + ": " + r.opcion.mensaje));
    if (productos.length) {
      lineas.push("", "Me sugirió:");
      productos.forEach((p) => lineas.push("- " + p.marca + " " + p.modelo + (p.sinStock ? " (" + falta(p) + ")" : "")));
    }
    lineas.push("", interes ? "Me interesa el " + interes.marca + " " + interes.modelo + (interes.sinStock ? ", que figura " + falta(interes) + ". ¿Saben cuándo vuelve?" : ". ¿Me confirman si es el indicado?")
      : productos.length > 1 ? "¿Me ayudan a elegir?" : productos.length ? "¿Me confirman si es el indicado?" : "¿Qué me recomiendan?");
    return lineas.join("\n");
  }

  function enlace(numero, texto) { return "https://wa.me/" + numero + "?text=" + encodeURIComponent(texto); }

  const api = { leer: leer, siguiente: siguiente, recomendar: recomendar, modulosPara: modulosPara, mensaje: mensaje, enlace: enlace };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Selector = api;
})(this);
