/* Pantalla de la calculadora. Las cuentas están en calcular.js y las bombas en productos.js. */
(function () {
  "use strict";
  var K = window.Calcular, P = window.Productos;
  var $ = function (id) { return document.getElementById(id); };
  var form = $("formulario"), confirmado = false;

  function crear(etiqueta, clase, texto) {
    var e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  function boton(texto, url, clase) {
    var a = crear("a", "boton " + (clase || ""), texto);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function valores() {
    var v = {};
    K.CAMPOS.forEach(function (c) { v[c.id] = $(c.id).value; });
    return v;
  }

  function pintarError(id, texto) {
    $("error-" + id).textContent = texto || "";
    if (texto) $(id).setAttribute("aria-invalid", "true"); else $(id).removeAttribute("aria-invalid");
  }

  function ficha(b) {
    var dl = crear("dl", "ficha");
    [["Potencia", b.hp], ["Caudal máximo", K.numero(b.caudal) + " l/h", K.numero(b.caudal / 1000, 1) + " m³/h"],
      ["Altura máxima", b.altura + " m"], ["Filtro recomendado", "Para piletas de hasta " + K.numero(b.hasta) + " litros"]].forEach(function (f) {
      var fila = crear("div"), dd = crear("dd", "", f[1]);
      if (f[2]) dd.appendChild(crear("span", "", f[2]));
      fila.appendChild(crear("dt", "", f[0]));
      fila.appendChild(dd);
      dl.appendChild(fila);
    });
    return dl;
  }

  function tarjeta(b, whatsapp) {
    var li = crear("li", "tarjeta"), foto = crear("div", "foto"), img = crear("img");
    img.alt = b.nombre;
    img.width = img.height = 320;
    img.addEventListener("error", function () { img.remove(); foto.classList.add("sin-foto"); foto.appendChild($("dibujo").content.cloneNode(true)); });
    img.src = b.foto;
    foto.appendChild(img);
    var datos = crear("div", "datos"), h = crear("h3", "", "Vulcano " + b.modelo);
    datos.appendChild(h);
    datos.appendChild(crear("p", "clave", b.clave));
    var acciones = crear("div", "acciones"), ver = boton("Ver en la tienda", b.url), wa;
    ver.setAttribute("aria-label", "Ver en la tienda la bomba Vulcano " + b.modelo);
    acciones.appendChild(ver);
    if (!b.conStock) {
      wa = boton("Consultá disponibilidad por WhatsApp", whatsapp, "sec");
      wa.setAttribute("aria-label", wa.textContent + ": Vulcano " + b.modelo);
      acciones.appendChild(wa);
    }
    li.appendChild(foto);
    li.appendChild(datos);
    li.appendChild(ficha(b));
    li.appendChild(acciones);
    return li;
  }

  function mostrar(medidas) {
    var r = K.calcular(medidas, P.PRODUCTOS), hay = r.bombas.length > 0;
    var whatsapp = K.enlace(P.WHATSAPP, K.mensaje(medidas, r));
    $("litros").textContent = r.litrosTexto;
    $("caudal").textContent = K.numero(r.caudal);
    $("caudalM3").textContent = K.numero(r.caudal / 1000, 2);
    $("tituloBombas").textContent = !hay ? "Tu pileta necesita asesoramiento a medida"
      : r.bombas.length > 1 ? "Estas bombas son para tu pileta" : "Esta bomba es para tu pileta";
    $("limite").hidden = !r.enLimite;
    $("limite").textContent = r.enLimite ? "Tu pileta queda justo en el límite de este rango: " + K.numero(r.tope) + " litros. Consultanos antes de elegir." : "";
    $("tituloAyuda").textContent = r.bombas.length > 1 ? "¿No sabés cuál elegir?" : "¿Querés confirmarlo antes de comprar?";
    $("diferencias").textContent = hay ? P.DIFERENCIAS[r.tope] : "";
    $("bombas").textContent = "";
    r.bombas.forEach(function (b) { $("bombas").appendChild(tarjeta(b, whatsapp)); });
    $("bombas").className = "bombas de-" + r.bombas.length;
    $("bombas").hidden = $("diferencias").hidden = $("aclaracion").hidden = $("ayuda").hidden = !hay;
    $("sinBomba").hidden = hay;
    $("waGrande").href = $("waResumen").href = whatsapp;
    $("espera").hidden = true;
    $("resultado").hidden = false;
    $("resultado").focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 859px)").matches) {
      $("resultado").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  function ocultar() {
    $("resultado").hidden = $("confirmar").hidden = true;
    $("espera").hidden = false;
  }

  function enviar() {
    var r = K.validar(valores()), primero = null;
    K.CAMPOS.forEach(function (c) {
      pintarError(c.id, r.errores[c.id]);
      if (r.errores[c.id] && !primero) primero = $(c.id);
    });
    ocultar();
    if (primero) return primero.focus();
    if (r.dudas.length && !confirmado) {
      $("confirmarQue").textContent = "Pusiste " + r.dudas.map(function (id) {
        var c = K.CAMPOS.filter(function (x) { return x.id === id; })[0];
        return K.numero(r.medidas[id], 3) + " m en " + c.nombre;
      }).join(" y ") + ".";
      $("confirmar").hidden = false;
      $("confirmarSi").focus();
      return;
    }
    mostrar(r.medidas);
  }

  form.addEventListener("submit", function (ev) { ev.preventDefault(); enviar(); });
  // Al cambiar una medida, el resultado anterior ya no vale.
  form.addEventListener("input", function (ev) {
    confirmado = false;
    if (ev.target.id) pintarError(ev.target.id, "");
    ocultar();
  });
  $("confirmarSi").addEventListener("click", function () { confirmado = true; enviar(); });
  $("confirmarNo").addEventListener("click", function () {
    var id = K.validar(valores()).dudas[0];
    $("confirmar").hidden = true;
    $(id).focus();
    $(id).select();
  });
  $("waForma").href = K.enlace(P.WHATSAPP, "Hola Irrigar, tengo una pileta redonda u ovalada. ¿Qué bomba me recomiendan?");
})();
