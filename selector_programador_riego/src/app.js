/* Pantalla del selector. Las preguntas están en selector.js y los programadores en productos.js. */
(function () {
  "use strict";
  const S = window.Selector, P = window.Productos;
  const $ = (id) => document.getElementById(id);
  const PASOS = ["Riego", "Zonas", "Manejo", "Lugar"];
  const INICIO = { titulo: $("titulo").textContent, bajada: $("bajada").textContent };

  // Trazos de los íconos, en una grilla de 48 × 48.
  const ONDAS = '<path d="M15 21c5-5 13-5 18 0M19 26c3-3 7-3 10 0"/><circle class="lleno" cx="24" cy="31" r="1.8"/>';
  const ICONOS = {
    canilla: '<path d="M8 17h16c7 0 11 4 11 11v3h-8v-3c0-2-1-3-3-3H8zM20 17v-6M13 11h14"/><path class="agua" d="M31 36c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5z"/>',
    enterrado: '<path d="M5 31h38M24 31v-9M20 22h8M24 31v9M11 40h26"/><path class="agua" d="M19 18C16 13 11 11 6 13M29 18c3-5 8-7 13-5M24 16V8"/>',
    celular: '<rect x="14" y="6" width="20" height="36" rx="4"/><path d="M21 37h6"/>',
    bluetooth: '<rect x="8" y="6" width="20" height="36" rx="4"/><path d="M15 37h6"/><path class="agua" d="M33 19c3 3 3 7 0 10M38 15c5 5 5 13 0 18"/>',
    wifi: '<path d="M7 24 24 9l17 15M12 20v20h24V20"/><path class="agua" d="M17 27c4-4 10-4 14 0M20.5 31c2-2 5-2 7 0"/><circle class="gota" cx="24" cy="35" r="1.6"/>',
    interior: '<path d="M6 23 24 8l18 15M11 20v20h26V20"/><rect class="agua" x="18" y="23" width="12" height="10" rx="2"/>',
    exterior: '<rect x="15" y="22" width="18" height="18" rx="3"/><path d="M20 29h8M20 34h4"/><path class="agua" d="M12 7v6M20 5v8M28 5v8M36 7v6"/>',
    equipo: '<rect x="7" y="9" width="34" height="30" rx="4"/><rect class="agua" x="13" y="15" width="14" height="9" rx="1.5"/><circle cx="34" cy="20" r="3"/><path d="M13 32h4M22 32h4M31 32h4"/>'
  };

  function crear(etiqueta, clase, texto) {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  // Igual que crear, pero «1 × PCM-300» no se parte entre dos renglones.
  function crearEntero(etiqueta, clase, texto) {
    const e = crear(etiqueta, clase);
    e.append(...texto.split(/((?:\d+ × )?PCM-\d+)/).filter(Boolean).map((t) => (/PCM-\d+$/.test(t) ? crear("span", "entero", t) : t)));
    return e;
  }

  function svg(caja, dibujo, clase) {
    const t = document.createElement("template");
    t.innerHTML = '<svg class="' + clase + '" viewBox="0 0 ' + caja + '" aria-hidden="true">' + dibujo + "</svg>";
    return t.content.firstChild;
  }

  function boton(texto, url, clase, etiqueta) {
    const a = crear("a", "boton " + (clase || ""), texto);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    if (etiqueta) a.setAttribute("aria-label", texto + ": " + etiqueta);
    return a;
  }

  // Dibujo de reemplazo, por si la foto no carga: muestra si va en canilla o en pared, cuántas salidas tiene y si se conecta al celular.
  function dibujar(p) {
    let d = "";
    if (p.tipo === "canilla") {
      const paso = 18, desde = 80 - ((p.zonas - 1) * paso) / 2, ancho = Math.max(56, p.zonas * paso + 14);
      d = '<path d="M80 26V12M66 12h28"/><rect class="cuerpo" x="' + (80 - ancho / 2) + '" y="26" width="' + ancho + '" height="46" rx="10"/>';
      for (let i = 0; i < p.zonas; i++) d += '<path d="M' + (desde + i * paso) + ' 72v10"/><path class="agua" d="M' + (desde + i * paso) + ' 88v8"/>';
      if (!p.app) d += '<rect class="pantalla" x="64" y="36" width="32" height="16" rx="3"/><path d="M68 61h4M78 61h4M88 61h4"/>';
      if (p.hub) d += '<rect class="cuerpo" x="126" y="60" width="26" height="14" rx="4"/><path d="M139 74v8"/><path class="agua" d="M131 52c4-4 12-4 16 0"/>';
    } else {
      d = '<rect class="cuerpo" x="34" y="14" width="92" height="66" rx="8"/>';
      const porFila = p.zonas > 8 ? 7 : p.zonas, paso = Math.min(12, 72 / porFila);
      for (let i = 0; i < p.zonas; i++) d += '<circle class="gota" cx="' + (80 - ((Math.min(porFila, p.zonas) - 1) * paso) / 2 + (i % porFila) * paso) + '" cy="' + (62 + Math.floor(i / porFila) * 9) + '" r="2.6"/>';
      d += '<path d="M66 80v14M80 80v14M94 80v14"/>';
      if (!p.app) d += '<rect class="pantalla" x="46" y="24" width="40" height="24" rx="3"/><circle cx="106" cy="36" r="10"/><path d="M106 36v-6"/>';
    }
    if (p.app) d += '<g transform="translate(56 ' + (p.tipo === "canilla" ? 23 : 12) + ')">' + ONDAS + "</g>";
    return svg("160 100", d, "dibujo");
  }

  function imagen(url, alt, lado, siFalla) {
    const img = crear("img");
    img.alt = alt;
    img.width = img.height = lado;
    img.addEventListener("error", () => siFalla(img));
    img.src = url;
    return img;
  }

  // Los módulos que hay que sumarle al Pro-C: cantidad, foto y enlace de cada uno.
  function listaModulos(p) {
    const caja = crear("div", "modulos"), ul = crear("ul");
    caja.append(crear("p", "modulos-titulo", "Módulos que necesitás"), ul);
    p.modulos.forEach(({ modulo: m, cantidad: n }) => {
      const li = crear("li"), a = crear("a", "modulo"), texto = crear("span", "modulo-texto");
      a.href = m.url;
      a.target = "_blank";
      a.rel = "noopener";
      texto.append(crear("strong", "", n + " × " + m.modelo), " ", crear("span", "", "Suma " + m.zonas + " zonas" + (n > 1 ? " cada uno" : "")), " ",
        m.sinStock ? crear("span", "modulo-falta", "Sin stock por ahora") : crear("span", "modulo-ver", "Ver en la tienda"));
      a.append(imagen(m.foto, "", 64, (img) => img.remove()), texto);
      li.appendChild(a);
      ul.appendChild(li);
    });
    return caja;
  }

  function tarjeta(p, estado, productos) {
    const li = crear("li", "tarjeta"), cabeza = crear("div", "cabeza"), marco = crear("div", "marco"), nombre = p.marca + " " + p.modelo;
    if (p.foto) marco.appendChild(imagen(p.foto, p.nombre, 480, (img) => {
      marco.classList.add("sin-foto");
      img.replaceWith(dibujar(p));
    }));
    else {
      marco.classList.add("sin-foto");
      marco.appendChild(dibujar(p));
    }
    const h = crearEntero("h2", "", p.modelo);
    h.prepend(crear("span", "marca", p.marca + " "));
    if (p.sinStock) cabeza.appendChild(crear("p", "sin-stock", p.faltan && p.faltan.length && !p.baseSinStock ? "Sin stock de " + p.faltan.join(" y ") : "Sin stock por ahora"));
    cabeza.append(h, crear("p", "sirve", p.sirve));
    const dl = crear("dl", "ficha");
    [["Zonas", p.zonasTexto || (p.zonas === 1 ? "1" : p.tipo === "canilla" ? p.zonas + " independientes" : "Hasta " + p.zonas)], ["Se maneja", p.manejo], ["Alimentación", p.alimentacion], ["A tener en cuenta", p.ojo]].forEach(([k, v]) => {
      const fila = crear("div");
      fila.append(crear("dt", "", k), crearEntero("dd", "", v));
      dl.appendChild(fila);
    });
    const acciones = crear("div", "acciones");
    // Sin stock, o si falta definir los módulos, lo principal es consultar.
    const antes = p.sinStock || p.aConsultar;
    const ver = p.url && boton(p.modulos ? "Ver el Pro-C en la tienda" : "Ver en la tienda", p.url, antes ? "ver sec" : "ver", p.modulos ? "" : nombre);
    const consultar = boton(p.sinStock ? "Consultar disponibilidad" : "Consultar por WhatsApp", S.enlace(P.WHATSAPP, S.mensaje(estado, productos, p)), antes || !p.url ? "wa" : "wa sec", nombre + (p.sinStock ? ", por WhatsApp" : ""));
    acciones.append(...(antes ? [consultar, ver] : [ver, consultar]).filter(Boolean));
    if (p.modulos) acciones.prepend(listaModulos(p));
    if (p.extra) {
      const extra = boton(p.extra.texto, p.extra.url, "texto");
      extra.prepend(imagen(p.extra.foto, "", 56, (img) => img.remove()));
      acciones.appendChild(extra);
    }
    li.append(marco, cabeza, dl, acciones);
    return li;
  }

  // Barra de pasos: muestra el avance y deja corregir cualquier respuesta.
  function pintarPasos(estado) {
    $("pasos").replaceChildren(...PASOS.map((nombre, i) => {
      const r = estado.respuestas[i], li = crear("li", r ? "hecho" : i === estado.ids.length && estado.pregunta ? "actual" : "");
      const caja = crear(r ? "a" : "span", "paso");
      caja.append(crear("span", "paso-nombre", nombre), crear("span", "paso-valor", r ? r.opcion.corto : ""));
      if (r) {
        caja.href = "#" + estado.ids.slice(0, i).join("/");
        caja.setAttribute("aria-label", "Cambiar " + nombre.toLowerCase() + ": " + r.opcion.corto);
      } else if (li.className) li.setAttribute("aria-current", "step");
      li.appendChild(caja);
      return li;
    }));
    $("pasos").children[2].hidden = !estado.pregunta && estado.ids.length < 3;
    $("pasos").children[3].hidden = estado.ids[0] !== "enterrado" || (!estado.pregunta && estado.ids.length < 4);
  }

  function pintarPregunta(estado) {
    const q = estado.pregunta, n = estado.ids.length;
    $("cuenta").textContent = "Pregunta " + (n + 1) + (n ? " de " + (estado.ids[0] === "enterrado" ? 4 : 3) : "");
    $("tituloPregunta").textContent = q.titulo;
    $("ayuda").textContent = q.ayuda || "";
    $("ayuda").hidden = !q.ayuda;
    $("opciones").className = "opciones " + (q.id === "zonas" ? "cortas " : "") + "de-" + q.opciones.length;
    $("opciones").replaceChildren(...q.opciones.map((o) => {
      const li = crear("li"), a = crear("a", "opcion"), t = crear("span", "opcion-texto");
      a.href = "#" + estado.ids.concat(o.id).join("/");
      if (o.icono) a.appendChild(svg("48 48", ICONOS[o.icono], "icono"));
      t.appendChild(crear("strong", "", o.texto));
      if (o.detalle) t.append(" ", crear("span", "", o.detalle));
      a.appendChild(t);
      li.appendChild(a);
      return li;
    }));
    $("volver").hidden = !n;
    $("volver").href = "#" + estado.ids.slice(0, -1).join("/");
    $("waDuda").href = S.enlace(P.WHATSAPP, n ? S.mensaje(estado, []) : "Hola Irrigar, necesito un programador de riego y no sé cuál me sirve. ¿Me ayudan?");
  }

  function pintarResultado(estado) {
    const r = S.recomendar(estado.clave, P), hay = r.productos.length;
    $("titulo").textContent = r.titulo || (hay > 1 ? "Estos programadores van con tu riego" : r.aviso ? "Esto es lo más parecido a lo que buscás" : "Este programador va con tu riego");
    $("aviso").textContent = r.aviso || "";
    $("aviso").hidden = !r.aviso;
    $("diferencia").hidden = !r.diferencia;
    $("diferenciaTitulo").textContent = hay > 1 ? "¿En qué se diferencian?" : "¿Por qué este?";
    $("diferenciaTitulo").hidden = !!r.aviso && hay < 2;
    $("diferenciaTexto").textContent = r.diferencia || "";
    $("modelos").className = "modelos de-" + hay;
    $("modelos").replaceChildren(...r.productos.map((p) => tarjeta(p, estado, r.productos)));
    $("nota220").hidden = !(hay && estado.ids[0] === "enterrado");
    $("notaFotos").hidden = !hay;
    $("cierreTitulo").textContent = hay ? "¿Tenés dudas antes de elegir?" : "Escribinos y lo vemos juntos";
    $("cierreTexto").textContent = "El mensaje ya lleva tus respuestas" + (hay ? " y los modelos sugeridos." : ".");
    $("waResumen").href = S.enlace(P.WHATSAPP, S.mensaje(estado, r.productos));
  }

  function mostrar(alCambiar) {
    const estado = S.leer(location.hash), fin = !estado.pregunta;
    pintarPasos(estado);
    $("titulo").textContent = INICIO.titulo;
    $("bajada").hidden = fin;
    $("cuestionario").hidden = fin;
    $("resultado").hidden = !fin;
    document.body.classList.toggle("fin", fin);
    if (fin) pintarResultado(estado); else pintarPregunta(estado);
    if (!alCambiar) return;
    // Lleva la vista y el lector de pantalla a lo nuevo.
    (fin ? $("titulo") : $("tituloPregunta")).focus({ preventScroll: true });
    window.scrollTo(0, fin || !estado.ids.length ? 0 : Math.max(0, $("pasos").getBoundingClientRect().top + window.scrollY - 12));
  }

  window.addEventListener("hashchange", () => mostrar(true));
  mostrar(false);
})();
