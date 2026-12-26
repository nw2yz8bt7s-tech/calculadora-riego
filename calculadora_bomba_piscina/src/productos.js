/* Bombas que recomienda la calculadora. Es el único archivo que hay que tocar para cambiar un producto.
   hasta: litros máximos del rango, según el filtro que Vulcano recomienda con cada bomba.
   conStock: false muestra «Consultá disponibilidad por WhatsApp». No se actualiza solo.
   caudal (litros por hora) y altura (metros) son los máximos de cada ficha. Salen, igual que los HP, de la base de
   datos técnicos de Lab, hecha con el export de la tienda del 19/12/2026.
   clave: para qué conviene mirarla. DIFERENCIAS: qué cambia entre las bombas del mismo rango.
   Nombre, enlace, foto y stock tomados de las fichas de irrigar.com.ar el 23/12/2026. Sin precios ni costos. */
(function (raiz) {
  "use strict";
  var TIENDA = "https://irrigar.com.ar/productos/";
  var FOTOS = "https://acdn-us.mitiendanube.com/stores/001/349/173/products/";
  var api = {
    WHATSAPP: "5492254595590",
    DIFERENCIAS: {
      50000: "Las dos tienen 1/2 HP y la misma altura máxima. Cambia el caudal: la BAE 50 mueve hasta 4.100 litros más por hora.",
      80000: "Para este tamaño hay un solo modelo.",
      130000: "Las tres tienen 1 HP y la misma altura máxima. Cambia el caudal: la BAT 100 mueve menos agua. La BAE 100 y la BAP 100 rinden casi igual: hay 300 litros por hora de diferencia."
    },
    PRODUCTOS: [
      { modelo: "BAS 50", hp: "1/2 HP", hasta: 50000, caudal: 12600, altura: 11, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAS 50 Autocebante 1/2 HP 220 V",
        clave: "Es la de menor caudal de las dos. Mirala si tu filtro trabaja con menos agua por hora.",
        url: TIENDA + "bomba-para-piscina-y-pileta-vulcano-bas-50-autocebante-1-2-hp-220-v-qoh85/",
        foto: FOTOS + "01_bas-050_fondo-blanco-1b188b23d359218bbe17946661984413-640-0.webp" },
      { modelo: "BAE 50", hp: "1/2 HP", hasta: 50000, caudal: 16700, altura: 11, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAE 50 Autocebante 1/2 HP",
        clave: "Mueve más agua por hora. Mirala si tu filtro admite ese caudal.",
        url: TIENDA + "bomba-pileta-vulcano-bae-50-autocebante-1-2-hp/",
        foto: FOTOS + "01-4ed73f35de2441f01b17919812854429-640-0.webp" },
      { modelo: "BAE 75", hp: "3/4 HP", hasta: 80000, caudal: 19300, altura: 13, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAE 75 Autocebante 3/4 HP",
        clave: "Tiene más potencia y mueve más agua que las de 1/2 HP.",
        url: TIENDA + "bomba-pileta-vulcano-bae-75-autocebante-3-4-hp/",
        foto: FOTOS + "01-7d8e35a9e558a9a4bb17919812489908-640-0.webp" },
      { modelo: "BAT 100", hp: "1 HP", hasta: 130000, caudal: 18300, altura: 14, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAT 100 Autocebante 1 HP",
        clave: "Es la de menor caudal de las tres. Mirala si tu filtro trabaja con menos agua por hora.",
        url: TIENDA + "bomba-pileta-vulcano-bat-100-autocebante-1-hp/",
        foto: FOTOS + "01-73eba1db0946d18c8117919815320981-640-0.webp" },
      { modelo: "BAE 100", hp: "1 HP", hasta: 130000, caudal: 21800, altura: 14, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAE 100 Autocebante 1 HP 220 V",
        clave: "Mueve más agua que la BAT 100 y casi lo mismo que la BAP 100.",
        url: TIENDA + "bomba-pileta-vulcano-bae-100-autocebante-1-hp/",
        foto: FOTOS + "01-2e041eefab8802f33017919811761134-640-0.webp" },
      { modelo: "BAP 100", hp: "1 HP", hasta: 130000, caudal: 22100, altura: 14, conStock: true, nombre: "Bomba para Piscina y Pileta Vulcano BAP 100 Autocebante 1 HP 220 V",
        clave: "Es la de mayor caudal de las tres, apenas por encima de la BAE 100.",
        url: TIENDA + "bomba-para-piscina-y-pileta-vulcano-bap-100-autocebante-1-hp-220-v-yopms/",
        foto: FOTOS + "01_bap-100_fondo-blanco-56158ce5cffc9cf45c17946667685558-640-0.webp" }
    ]
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Productos = api;
})(this);
