/* Programadores que recomienda el selector y qué se muestra de cada uno. Es el único archivo que hay que tocar para
   cambiar un producto o una recomendación. Sin precios ni garantías.
   Nombre, enlace y datos salen de la base de datos técnicos de Lab (export de la tienda del 19/12/2026).
   Fotos, faltantes de stock, alimentación del Pro-C y uso del RC2 de 6 y 8: confirmados por Bruno el 26/12/2026.
   Hunter Pro-HC: nombre, enlace, foto y datos de la ficha de la tienda, pasados por Grok el 27/12/2026; 220 V confirmado por Bruno.
   HIC801W para interior: revisión de Grok del PR 25 (27/12/2026).
   Trebo (enlace, foto, zonas, alimentación e IP66) y uso exterior de X2, ESP-TM2 y Pro-HC: fichas de la tienda y Hunter,
   pasados por Grok el 27/12/2026. Bruno aclaró que los ESP-TM2 que vende Irrigar son de interior.
   Pro-C de interior: Grok, 28/12/2026. PCM-300 y PCM-900: nombre, enlace, foto y stock de sus fichas de la tienda, leídas el 28/12/2026.
   PCM-1600: nombre, enlace, foto y stock de su ficha de la tienda, leída el 28/12/2026.
   Si la ficha no trae un dato, el texto lo dice: no se completa de memoria. */
(function (raiz) {
  "use strict";
  const TIENDA = "https://irrigar.com.ar/productos/";
  const CDN = "https://acdn-us.mitiendanube.com/stores/001/349/173/products/";
  const SIN_DATO = "La ficha no menciona Wi-Fi ni Bluetooth";
  const HUB = "El hub se enchufa aparte (USB-C) y usa Wi-Fi de 2,4 GHz.";
  // Foto principal de cada ficha de la tienda. lnk2 y wand son los módulos Wi-Fi que se venden aparte.
  const FOTOS = {
    "rp-itv112": "itv112_dls_cerrado_blanco-1eb7d34569efd0184b17972581667724-480-0.webp",
    "rb-1zeh": "01-72c65972b150d2f2ad17919833325063-480-0.webp",
    "rp-2-pantalla": "01-e63c7675a7e9b4d6ab17920736573204-480-0.webp",
    "rp-itv405": "01-7caf4202e1d43747d517920739627008-480-0.webp",
    "hu-btt101": "01-4153a92cb78d0a733617919853906383-480-0.webp",
    "rp-157": "htv157b_blanco-62d75d22a81b3e003517972582535711-480-0.webp",
    "hu-btt201": "btt-201_portada-8e3a76b207acc3314717921567152885-480-0.webp",
    "rp-2-bt": "01_portada-2e51f1537418b1d04417920941232053-480-0.webp",
    "rp-kit-157": "kit_htv157b_hub_blanco-3e8c7688a9ccfaa7ba17972583852088-480-0.webp",
    "rp-kit-113": "01_portada_kit_htv113frf-d4c5db1e66a822215017962213225356-480-0.webp",
    "rp-kit-210": "01_portada_kit_htv210b-218c235d263c0d709a17962215135311-480-0.webp",
    "rp-kit-213": "01_portada_kit_htv213frf-183dfac8189d2ec50117962214231978-480-0.webp",
    "hu-xcore-4": "01-f074a4b736c51ee5e417919850546391-480-0.webp",
    "rb-rc2-4": "01-fdc86d765db3045efa17919855029970-480-0.webp",
    "hu-xcore-6": "01-a6d53053a847da9d0417919850696969-480-0.webp",
    "rb-rc2-6": "01-3c3b8d95e2fca3a3c417920671518275-480-0.jpg",
    "hu-xcore-8": "01-fff51b1cb8cb40392817919852248110-480-0.webp",
    "rb-rc2-8": "01-f9b0f7f69dd9cbe47f17920677499213-480-0.jpg",
    "rb-tm2-4": "01-f6b930e0afb56b76c317919834593474-480-0.webp",
    "rb-tm2-6": "01-7c5a56d1689ba87e7317919834807316-480-0.webp",
    "rb-tm2-8": "01-770bcd80417d49222617919835073420-480-0.webp",
    "rb-tm2-12": "01_front-6d2cb2aa44737568d517932156946101-480-0.webp",
    "hu-x2-4": "x2_suelta_muestra_v2-75b0019b3c9ed1145217934912504456-480-0.webp",
    "hu-x2w-4": "combo_x2_x2-401_wand_portada_v3-42a6a1e64969f8bac917934917787046-480-0.webp",
    "hu-x2-6": "x2_suelta_muestra_v2-b88992675596ef986417934912777770-480-0.webp",
    "hu-x2w-6": "combo_x2_x2-601_wand_portada_v3-cbbee48f3f930dd5cf17934918364223-480-0.webp",
    "hu-x2-8": "x2_suelta_muestra_v2-3670b0c80e7571104917934913046782-480-0.webp",
    "hu-x2w-8": "combo_x2_x2-801_wand_portada_v3-867c9dbd168a34bcd417934918868372-480-0.webp",
    "hu-x2-14": "x2_suelta_muestra_v2-75bd60b0c2ed8ebbbc17934913335722-480-0.webp",
    "hu-x2w-14": "combo_x2_x2-1401_wand_portada_v3-8627bc9fff4b64a85717934919383405-480-0.webp",
    "rp-hic801": "72-4d99de2f58dd55760417920744090942-480-0.webp",
    "hu-proc": "proc-b64da17c79fe35372317573607612871-480-0.webp",
    "hu-prohc-6": "phc-601-40e1fc4da96bfe4fb817927213147824-480-0.webp",
    "hu-prohc-12": "phc-1201-698d12c589636d794a17927214033603-480-0.webp",
    "tr-on1001": "01-ee777362f520dfbea917919852478869-480-0.webp",
    "tr-on2002": "01-5a81826d8db7fa427e17919852738311-480-0.webp",
    "tr-on4004": "01-e8d22c193f1d269a3117919853240186-480-0.webp",
    "lnk2": "01-c110958e14b0dec4f417919848655070-480-0.webp",
    "wand": "01-7c1fb2abdf0e942adf17919848430601-480-0.webp",
    "pcm-300": "01-f11a8d5d18cb393d6517920704559176-480-0.webp",
    "pcm-900": "01-dd89d3b4a606d10dd317919848338390-480-0.webp",
    "pcm-1600": "pcm1600_oficial-93e264b07fcd73449d17984859459214-480-0.webp"
  };
  // Sin stock al 26/12/2026. No se actualiza solo: agregá o sacá el id cuando cambie en la tienda. Vale también para los módulos («pcm-300»).
  const SIN_STOCK = ["rp-2-bt", "rp-kit-210", "rp-kit-213"];
  // Dónde se puede colocar cada programador de riego por aspersión: "interior" o "ambos" (interior y exterior). null: la ficha no
  // lo aclara o falta confirmarlo. Si la persona elige exterior, solo aparecen los "ambos": uno en null nunca se ofrece para afuera.
  const LUGAR = {
    "hu-xcore-4": "interior", "hu-xcore-6": "interior", "hu-xcore-8": "interior",
    "rb-rc2-4": "interior", "rb-rc2-6": "interior", "rb-rc2-8": "ambos",
    "rp-hic801": "interior",
    "rb-tm2-4": "interior", "rb-tm2-6": "interior", "rb-tm2-8": "interior", "rb-tm2-12": "interior",
    "hu-x2-4": "ambos", "hu-x2-6": "ambos", "hu-x2-8": "ambos", "hu-x2-14": "ambos",
    "hu-x2w-4": "ambos", "hu-x2w-6": "ambos", "hu-x2w-8": "ambos", "hu-x2w-14": "ambos",
    "hu-prohc-6": "ambos", "hu-prohc-12": "ambos",
    "hu-proc": "interior"
  };
  const PRODUCTOS = {};

  /* Módulos del Hunter Pro-C. Reglas de Hunter (hunterirrigation.com, «Pro-C - Installing Station Modules»): la base trae 4
     zonas y 3 ranuras; el PCM-300 ocupa una; el PCM-900 ocupa las dos de arriba y pide un PCM-300 en la primera.
     El PCM-1600 suma 16 zonas, ocupa las dos ranuras de arriba y es compatible con Pro-C PC-400 (desde feb 2020), P2C-400 o HPC.
     Así se llega a 7, 10 o 13 zonas con PCM-300, a 16 con PCM-300 + PCM-900, a 20 con PCM-1600 y a 23, el máximo, con PCM-300 + PCM-1600.
     Uno con publicado: false no se usa ni se muestra. */
  const PRO_C_BASE = { zonas: 4, ranuras: 3, maximo: 23 };
  const MODULOS = {};
  [{ id: "pcm-300", modelo: "PCM-300", zonas: 3, ranuras: 1, pide: null, publicado: true,
    nombre: "Módulo de Expansión Hunter PCM-300 - 3 Estaciones para Pro-C", slug: "modulo-expansion-3-zonas-hunter-pcm-900-pro-c-401-e" },
  { id: "pcm-900", modelo: "PCM-900", zonas: 9, ranuras: 2, pide: "pcm-300", publicado: true,
    nombre: "Módulo de Expansión Hunter PCM-900 - 9 Estaciones para Pro-C", slug: "modulo-expansion-9-zonas-hunter-pcm-900-pro-c-401e" },
  { id: "pcm-1600", modelo: "PCM-1600", zonas: 16, ranuras: 2, pide: null, publicado: true,
    nombre: "Módulo de Expansión Hunter PCM-1600 - 16 Estaciones para Pro-C", slug: "modulo-de-expansion-hunter-pcm-1600-16-estaciones-para-pro-c-jmmju" }].forEach(function (m) {
    MODULOS[m.id] = Object.assign({ url: m.slug ? TIENDA + m.slug + "/" : null, foto: FOTOS[m.id] ? CDN + FOTOS[m.id] : null, sinStock: SIN_STOCK.includes(m.id) }, m);
  });

  // tipo (canilla o pared) y app (ondas de conexión): arman el dibujo que aparece si la foto no carga.
  // wifi: true solo si se maneja desde el celular por Wi-Fi tal como se vende. Va en false si necesita un hub o módulo aparte,
  // si es solo Bluetooth o si la ficha no menciona Wi-Fi. No se muestra: los tests lo usan para revisar las recomendaciones.
  // Sin slug no hay enlace a la tienda y sin foto va el dibujo.
  function sumar(id, p) {
    PRODUCTOS[id] = Object.assign({ id: id, url: p.slug ? TIENDA + p.slug + "/" : null, foto: FOTOS[id] ? CDN + FOTOS[id] : null,
      sinStock: SIN_STOCK.includes(id), lugar: LUGAR[id] || null }, p);
  }

  /* ---------- Para canilla ---------- */
  sumar("rp-itv112", {
    marca: "RainPoint", modelo: "ITV112-DLS", tipo: "canilla", zonas: 1, app: false, wifi: false,
    nombre: "Programador de Riego Rainpoint ITV112-DLS 1 Zona con Pantalla Digital, Sin Wi-Fi",
    slug: "programador-de-riego-rainpoint-1-zona-con-pantalla-y-medidor-de-caudal-sin-wi-fi-verde-15rho",
    sirve: "Para regar una zona con horarios fijos, sin depender del celular.",
    manejo: "En el equipo: pantalla digital y 4 botones. Sin Wi-Fi ni Bluetooth",
    alimentacion: "2 pilas AA (no incluidas)",
    ojo: "Permite hasta 3 planes de riego por día."
  });
  sumar("rb-1zeh", {
    marca: "Rain Bird", modelo: "1ZEHTMR", tipo: "canilla", zonas: 1, app: false, wifi: false,
    nombre: "Programador de Canilla Rain Bird 1ZEHTMR a Pilas",
    slug: "controlador-canilla-rain-bird",
    sirve: "Para automatizar una zona que usa bastante agua.",
    manejo: "En el equipo. " + SIN_DATO,
    alimentacion: "2 pilas AA (no incluidas)",
    ojo: "Necesita al menos 19 litros por minuto y 1 bar de presión. Para goteo chico, mirá el RainPoint."
  });
  sumar("rp-2-pantalla", {
    marca: "RainPoint", modelo: "2 zonas con pantalla", tipo: "canilla", zonas: 2, app: false, wifi: false,
    nombre: "Programador de Riego Rainpoint 2 Zonas con Pantalla Digital - Gris/Verde",
    slug: "programador-de-riego-rainpoint-2-zonas-con-pantalla-digital-gris-verde-392bv",
    sirve: "Para regar dos sectores desde una sola canilla, sin usar el celular.",
    manejo: "En el equipo, con pantalla digital. Sin Wi-Fi",
    alimentacion: "Pilas AAA",
    ojo: "Cada riego puede durar hasta 8 horas."
  });
  sumar("rp-itv405", {
    marca: "RainPoint", modelo: "ITV405", tipo: "canilla", zonas: 4, app: false, wifi: false,
    nombre: "Programador de Riego de Canilla Rainpoint 4 Zonas con Pantalla Digital - Gris Oscuro",
    slug: "programador-de-riego-de-canilla-rainpoint-4-zonas-con-pantalla-digital-gris-oscuro-uegqx",
    sirve: "Para regar hasta cuatro sectores independientes desde una sola canilla.",
    manejo: "En el equipo, con pantalla digital. Sin Wi-Fi",
    alimentacion: "A pilas (no incluidas)",
    ojo: "Cada riego puede durar hasta 3 horas y 59 minutos."
  });
  sumar("hu-btt101", {
    marca: "Hunter", modelo: "BTT-101", tipo: "canilla", zonas: 1, app: true, wifi: false,
    nombre: "Programador de Canilla Hunter BTT-101 Bluetooth - 1 Zona",
    slug: "programador-riego-hunter-btt-101-de-canilla-con-bluetooth",
    sirve: "Para programar una zona desde el celular, parado cerca de la canilla.",
    manejo: "Desde el celular por Bluetooth, hasta 10 m. App para iPhone y Android",
    alimentacion: "2 pilas AA (incluidas)",
    ojo: "Viene listo para usar: trae las pilas y un adaptador de acople rápido."
  });
  sumar("rp-157", {
    marca: "RainPoint", modelo: "HTV157B", tipo: "canilla", zonas: 1, app: true, wifi: false,
    nombre: "Programador de Riego Rainpoint HTV157B 1 Zona Bluetooth, Apto Wi-Fi con Hub (No Incluido)",
    slug: "programador-de-riego-rainpoint-htv157b-1-zona-bluetooth-apto-wi-fi-con-hub-no-incluido-1541l",
    sirve: "Para empezar con Bluetooth y dejar abierta la opción de pasar a Wi-Fi.",
    manejo: "Desde el celular por Bluetooth. Wi-Fi si le sumás el hub (no incluido)",
    alimentacion: "3 pilas AAA (no incluidas)",
    ojo: "Cada riego puede durar de 1 minuto a 12 horas."
  });
  sumar("hu-btt201", {
    marca: "Hunter", modelo: "BTT-201", tipo: "canilla", zonas: 2, app: true, wifi: false,
    nombre: "Programador de Canilla Hunter BTT-201 Bluetooth - 2 Zonas",
    slug: "programador-de-canilla-hunter-btt-201-bluetooth-2-zonas",
    sirve: "Para programar dos zonas desde el celular, parado cerca de la canilla.",
    manejo: "Desde el celular por Bluetooth. App para iPhone y Android",
    alimentacion: "A pilas (no incluidas)",
    ojo: "Es solo Bluetooth: la ficha no menciona Wi-Fi."
  });
  sumar("rp-2-bt", {
    marca: "RainPoint", modelo: "2 zonas Bluetooth", tipo: "canilla", zonas: 2, app: true, wifi: false,
    nombre: "Programador de Riego de Canilla Rainpoint 2 Zonas Bluetooth Apto Wi-Fi (Requiere Hub, No Incluido) - Negro",
    slug: "programador-de-riego-de-canilla-rainpoint-2-zonas-bluetooth-negro-140d3",
    sirve: "Para manejar dos zonas por Bluetooth y dejar abierta la opción de pasar a Wi-Fi.",
    manejo: "Desde el celular por Bluetooth. Wi-Fi si le sumás el hub (no incluido)",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Va en canillas de 3/4\" o 1\"."
  });
  sumar("rp-kit-157", {
    marca: "RainPoint", modelo: "Kit HTV157B + Hub", tipo: "canilla", zonas: 1, app: true, wifi: true, hub: true,
    nombre: "Kit Rainpoint HTV157B 1 Zona Bluetooth + Hub",
    slug: "kit-rainpoint-htv157b-1-zona-bluetooth-hub-gxjn7",
    sirve: "Para manejar una zona por Wi-Fi, y también por Bluetooth cuando estás al lado.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido, o por Bluetooth",
    alimentacion: "3 pilas AAA (no incluidas)",
    ojo: HUB
  });
  sumar("rp-kit-113", {
    marca: "RainPoint", modelo: "Kit HTV113FRF + Hub", tipo: "canilla", zonas: 1, app: true, wifi: true, hub: true,
    nombre: "Kit Rainpoint HTV113FRF 1 Zona Wi-Fi + Hub",
    slug: "kit-rainpoint-htv113frf-1-zona-wi-fi-hub-1416k",
    sirve: "Para manejar una zona por Wi-Fi, todo desde la app.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido. No tiene pantalla",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: HUB
  });
  sumar("rp-kit-210", {
    marca: "RainPoint", modelo: "Kit HTV210B + Hub", tipo: "canilla", zonas: 2, app: true, wifi: true, hub: true,
    nombre: "Kit Rainpoint HTV210B 2 Zonas Bluetooth + Hub",
    slug: "kit-rainpoint-htv210b-2-zonas-bluetooth-hub-90pcc",
    sirve: "Para manejar dos zonas por Wi-Fi, y también por Bluetooth cuando estás al lado.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido, o por Bluetooth",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Cada salida tiene sus horarios y días. " + HUB
  });
  sumar("rp-kit-213", {
    marca: "RainPoint", modelo: "Kit HTV213FRF + Hub", tipo: "canilla", zonas: 2, app: true, wifi: true, hub: true,
    nombre: "Kit Rainpoint HTV213FRF 2 Zonas Wi-Fi + Hub",
    slug: "kit-rainpoint-htv213frf-2-zonas-wi-fi-hub-oni35",
    sirve: "Para manejar dos zonas por Wi-Fi con varios horarios distintos en cada una.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Hasta 6 planes por zona. El hub tiene que quedar a menos de 60 m. " + HUB
  });

  // Trebo: los tres son digitales, a pilas y se programan en el equipo.
  [{ n: 1, modelo: "ON1001", slug: "programador-de-riego-trebo-on1001-1-zona-para-canilla-r1k5a", sirve: "Para automatizar el riego de una zona desde la canilla." },
    { n: 2, modelo: "ON2002", slug: "programador-de-riego-trebo-on2002-2-zonas-para-canilla-ib3gr", sirve: "Para regar dos sectores desde una sola canilla." },
    { n: 4, modelo: "ON4004", slug: "programador-de-riego-trebo-on4004-4-zonas-para-canilla-1r6se", sirve: "Para regar hasta cuatro sectores desde una sola canilla." }].forEach(function (t) {
    sumar("tr-" + t.modelo.toLowerCase(), {
      marca: "Trebo", modelo: t.modelo, tipo: "canilla", zonas: t.n, zonasTexto: String(t.n), app: false, wifi: false, slug: t.slug,
      nombre: "Programador a canilla Trebo " + t.modelo,
      sirve: t.sirve,
      manejo: "En el equipo. " + SIN_DATO,
      alimentacion: "2 pilas AA (no incluidas)",
      ojo: "Es digital y tiene protección IP66 contra el polvo y el agua."
    });
  });

  /* ---------- Para riego por aspersión: una ficha por cantidad de estaciones ---------- */
  [4, 6, 8].forEach(function (n) {
    sumar("hu-xcore-" + n, {
      marca: "Hunter", modelo: "X-Core de " + n + " estaciones", tipo: "pared", zonas: n, app: false, wifi: false,
      nombre: "Programador de Riego Hunter X-Core XC-" + n + "01i-ARG - " + n + " Estaciones, 220 V",
      slug: "programador-de-riego-hunter-automatico-xcore-" + n + "-estaciones",
      sirve: "Para automatizar el riego por aspersión con un equipo de programación clásica.",
      manejo: "En el equipo. " + SIN_DATO,
      alimentacion: "220 V, con transformador externo",
      ojo: "Es para interior. Le podés conectar un sensor de lluvia compatible."
    });
    sumar("rb-rc2-" + n, {
      marca: "Rain Bird", modelo: "RC2 de " + n + " estaciones", tipo: "pared", zonas: n, app: true, wifi: true,
      nombre: "Programador de Riego Wi-Fi Rain Bird RC2 - " + n + " Estaciones",
      slug: "programador-riego-wi-fi-rain-bird-rc2-" + n + "-estaciones",
      sirve: "Para manejar el riego por aspersión desde el celular con un equipo que ya es Wi-Fi.",
      manejo: "Desde el celular por Wi-Fi",
      alimentacion: "220 V (la ficha indica 230 V ±10%)",
      ojo: n === 8 ? "Este modelo sirve para interior y exterior." : "Este modelo es para interior."
    });
  });
  [4, 6, 8, 12].forEach(function (n) {
    sumar("rb-tm2-" + n, {
      marca: "Rain Bird", modelo: "ESP-TM2 de " + n + " estaciones", tipo: "pared", zonas: n, app: false, wifi: false,
      nombre: "Programador de Riego Rain Bird ESP-TM2 " + n + " Estaciones 230 V (Wi-Fi con LNK2, No Incluido)",
      slug: n === 12 ? "programador-de-riego-rain-bird-esp-tm2-12-estaciones-230-v-apto-wi-fi-lnk2-1pn73"
        : "controlador-esp-tm2-rain-bird-" + n + "-estaciones-apto-wifi-lnk-modulo-no-incluido",
      sirve: "Para programar en el equipo hoy y poder sumarle Wi-Fi más adelante.",
      manejo: "En el equipo. Wi-Fi si le sumás el módulo LNK2 (no incluido)",
      alimentacion: "220 V (la ficha indica 230 V ±10%)",
      ojo: "Es para interior. El módulo Wi-Fi LNK2 se compra aparte.",
      extra: { texto: "Ver el módulo LNK2", url: TIENDA + "modulo-wifi-rain-bird-lnk-programadores-esp-rzxe/", foto: CDN + FOTOS.lnk2 }
    });
  });
  // IP44 acredita protección contra salpicaduras, no contra cualquier exposición. Las condiciones de montaje están sin confirmar.
  const X2_LUGAR = "Sirve para interior y exterior. Su gabinete IP44 protege contra salpicaduras: si le va a dar la lluvia directa, consultanos antes las condiciones de montaje.";
  const X2_WAND = { 4: "y4ylc", 6: "zfvad", 8: "p54j0", 14: "1dnaa" };
  [4, 6, 8, 14].forEach(function (n) {
    sumar("hu-x2-" + n, {
      marca: "Hunter", modelo: "X2 de " + n + " estaciones", tipo: "pared", zonas: n, app: false, wifi: false,
      nombre: "Programador de Riego Hunter X2 X2-" + n + "01 - " + n + " Estaciones (Wi-Fi con WAND, No Incluido)",
      slug: "controlador-de-riego-hunter-x2-de-" + n + "-zonas",
      sirve: "Para programar en el equipo hoy y poder sumarle Wi-Fi más adelante.",
      manejo: "En el equipo. Wi-Fi si le sumás el módulo WAND (no incluido)",
      alimentacion: "220 V (la ficha indica 230 V)",
      ojo: X2_LUGAR + " El módulo Wi-Fi WAND se compra aparte. Le podés conectar un sensor de lluvia compatible.",
      extra: { texto: "Ver el módulo WAND", url: TIENDA + "modulo-wand-hunter-wifi-para-controlador-riego-x2/", foto: CDN + FOTOS.wand }
    });
    sumar("hu-x2w-" + n, {
      marca: "Hunter", modelo: "X2 de " + n + " estaciones + WAND", tipo: "pared", zonas: n, app: true, wifi: true,
      nombre: "Programador de Riego Hunter X2 X2-" + n + "01 - " + n + " Estaciones + Módulo Wi-Fi WAND (Incluido)",
      slug: "programador-de-riego-hunter-x2-x2-" + n + "01-" + n + "-estaciones-modulo-wi-fi-wand-incluido-" + X2_WAND[n],
      sirve: "Para manejar el riego por aspersión desde el celular, con el módulo Wi-Fi ya incluido.",
      manejo: "Desde el celular por Wi-Fi, con el módulo WAND incluido",
      alimentacion: "220 V",
      ojo: X2_LUGAR + " El programador y el módulo Wi-Fi vienen juntos: no hay que comprar nada aparte para conectarlo."
    });
  });
  [6, 12].forEach(function (n) {
    sumar("hu-prohc-" + n, {
      marca: "Hunter", modelo: "Pro-HC de " + n + " estaciones", tipo: "pared", zonas: n, app: true, wifi: true,
      nombre: "Programador de Riego Wi-Fi Hunter Pro-HC PHC-" + n + "01 - " + n + " Estaciones",
      slug: "programador-riego-automatico-wi-fi-hunter-pro-hc-" + n + "-est",
      sirve: "Para programar en la pantalla táctil o desde el celular, con un equipo que ya es Wi-Fi.",
      manejo: "En el equipo, con pantalla táctil, o desde el celular por Wi-Fi con la app Hydrawise",
      alimentacion: "220 V",
      ojo: "Usa Wi-Fi de 2,4 GHz: la señal tiene que llegar hasta donde va el equipo."
    });
  });
  sumar("rp-hic801", {
    marca: "RainPoint", modelo: "HIC801W de 8 zonas", tipo: "pared", zonas: 8, app: true, wifi: true,
    nombre: "Programador de Riego Wi-Fi Rainpoint 8 Zonas - Compatible con Alexa y Google Home - Blanco",
    slug: "programador-de-riego-wi-fi-rainpoint-8-zonas-compatible-con-alexa-y-google-home-blanco-1r1fk",
    sirve: "Para manejar hasta 8 zonas desde el celular, o por voz con Alexa y Google Home.",
    manejo: "Desde el celular por Wi-Fi de 2,4 GHz. No tiene pantalla: trae luces y teclas para riego manual",
    alimentacion: "220 V, con transformador incluido",
    ojo: "Es para interior. Va con electroválvulas de 24 V de corriente alterna. No sirve para válvulas a pilas."
  });
  sumar("hu-proc", {
    marca: "Hunter", modelo: "Pro-C ampliable", tipo: "pared", zonas: 4, ampliable: true, zonasTexto: "4, ampliable con módulos", app: false, wifi: false,
    nombre: "Programador de Riego Hunter Pro-C 4 Estaciones Ampliable",
    slug: "programador-riego-hunter-pro-c-p2c-401-e-4-estaciones",
    sirve: "Para un riego que puede crecer: arranca con 4 zonas y suma más con módulos.",
    manejo: "En el equipo. " + SIN_DATO,
    alimentacion: "230 VAC, con salida de 24 VAC (1 A)",
    ojo: "Es para interior. Los módulos se compran aparte."
  });

  /* ---------- Qué se recomienda para cada combinación de respuestas ----------
     modelos: en orden. diferencia: en qué se distinguen. aviso: si no hay exactamente lo que pidió.
     exterior: lo que se recomienda si el equipo va afuera. Si falta, vale SIN_EXTERIOR.
     sinModulos: reemplaza al resultado mientras los módulos publicados del Pro-C no alcancen para esas zonas.
     agotado: reemplaza al resultado mientras todos sus modelos estén en SIN_STOCK. Lo avisa y deriva a WhatsApp.
     Con Wi-Fi van solo modelos que se manejan por Wi-Fi tal como se venden: nunca uno solo Bluetooth ni uno que pida un módulo aparte. */
  const CUATRO_WIFI = "Los cuatro se manejan desde el celular. El Rain Bird RC2 y el Hunter Pro-HC ya son Wi-Fi, y el Pro-HC también se programa en su pantalla táctil. El Hunter X2 suma el Wi-Fi con un módulo, que en este caso viene incluido. El RainPoint no tiene pantalla";
  const CUATRO_CLASICOS = "El Hunter X-Core es la opción directa si no pensás usar el celular. El Rain Bird ESP-TM2 y el Hunter X2 también se programan en el equipo, pero aceptan un módulo Wi-Fi: si algún día querés manejarlos desde el celular, no hay que cambiar el programador. El Hunter Pro-HC tiene pantalla táctil y ya es Wi-Fi: lo podés programar en el equipo y también desde el celular";
  // Exterior: solo modelos "ambos" en LUGAR.
  const DOS_AFUERA = "Los dos pueden ir en el exterior y se programan en el equipo. El Hunter X2 acepta un módulo Wi-Fi que se compra aparte, por si más adelante querés usar el celular. El Hunter Pro-HC tiene pantalla táctil y ya es Wi-Fi: lo podés programar en el equipo y también desde el celular";
  const TRES_AFUERA = "Los tres pueden ir en el exterior y se manejan desde el celular. El Rain Bird RC2 ya es Wi-Fi. El Hunter X2 trae incluido el módulo que le suma el Wi-Fi. El Hunter Pro-HC ya es Wi-Fi y también se programa en su pantalla táctil";
  const SIN_EXTERIOR = { modelos: [], titulo: "Te ayudamos a elegir uno para exterior",
    aviso: "Con estas respuestas no tenemos un modelo con uso exterior confirmado. Escribinos y vemos cuál puede ir afuera. El mensaje ya está escrito." };
  const PRO_C = " El Hunter Pro-C trae 4 zonas y se amplía con módulos que se compran aparte";
  const PRO_C_A_CONSULTAR = { modelos: ["hu-proc"], titulo: "Te ayudamos a armar el equipo para tus zonas",
    aviso: "El Hunter Pro-C puede manejar esa cantidad de zonas, pero hay que definir con qué módulos. Escribinos por WhatsApp antes de comprarlo. El mensaje ya está escrito.",
    diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte." };
  // De 7 a 14 zonas hay opciones que comparten los modelos y solo cambian los módulos del Pro-C.
  const OCHO_CLASICO = { modelos: ["hu-xcore-8", "rb-tm2-8", "hu-x2-8", "hu-prohc-12"], diferencia: CUATRO_CLASICOS + " y es de 12 estaciones.",
    exterior: { modelos: ["hu-x2-8", "hu-prohc-12"], diferencia: DOS_AFUERA + " y es de 12 estaciones." } };
  const DOCE_CLASICO = { modelos: ["rb-tm2-12", "hu-x2-14", "hu-prohc-12"], diferencia: "Los tres se programan en el equipo. El Rain Bird llega a 12 zonas y el Hunter X2 a 14, por si pensás agregar sectores: los dos aceptan un módulo Wi-Fi que se compra aparte. El Hunter Pro-HC llega a 12, tiene pantalla táctil y ya es Wi-Fi.",
    exterior: { modelos: ["hu-x2-14", "hu-prohc-12"], diferencia: DOS_AFUERA + ". El X2 llega a 14 zonas y el Pro-HC, a 12." } };
  const CATORCE_CLASICO = { modelos: ["hu-x2-14"], diferencia: "Se programa en el equipo y cubre hasta 14 zonas. Si más adelante querés usar el celular, le sumás el módulo Wi-Fi.",
    exterior: { modelos: ["hu-x2-14"], diferencia: "Puede ir en el exterior, se programa en el equipo y cubre hasta 14 zonas. Si más adelante querés usar el celular, le sumás el módulo Wi-Fi." } };
  const OCHO_WIFI = { modelos: ["rb-rc2-8", "hu-x2w-8", "hu-prohc-12", "rp-hic801"], diferencia: CUATRO_WIFI + " y también se maneja por voz con Alexa y Google Home. El Pro-HC es de 12 estaciones, por si pensás agregar sectores.",
    exterior: { modelos: ["rb-rc2-8", "hu-x2w-8", "hu-prohc-12"], diferencia: TRES_AFUERA + " y es de 12 estaciones, por si pensás agregar sectores." } };
  const DOCE_WIFI = { modelos: ["hu-x2w-14", "hu-prohc-12"], diferencia: "El Hunter X2 trae el módulo Wi-Fi incluido y llega a 14 zonas. El Hunter Pro-HC ya es Wi-Fi, llega a 12 y también se programa en su pantalla táctil.",
    exterior: { modelos: ["hu-x2w-14", "hu-prohc-12"], diferencia: "Los dos pueden ir en el exterior y se manejan desde el celular. El Hunter X2 trae el módulo Wi-Fi incluido y llega a 14 zonas. El Hunter Pro-HC ya es Wi-Fi, llega a 12 y también se programa en su pantalla táctil." } };
  const CATORCE_WIFI = { modelos: ["hu-x2w-14"], diferencia: "Es el modelo que cubre hasta 14 zonas con el módulo Wi-Fi incluido.",
    exterior: { modelos: ["hu-x2w-14"], diferencia: "Puede ir en el exterior y cubre hasta 14 zonas con el módulo Wi-Fi incluido." } };
  // Suma el Pro-C al final, solo para interior: «exterior» queda como estaba.
  // Si los módulos publicados no alcanzan, diferenciaSinProC vuelve al texto de los otros equipos y sinModulos deriva a WhatsApp cuando no queda ninguno.
  function conProC(r, extra) {
    const intro = r.modelos.length === 1 ? "Los dos se programan en el equipo. El Hunter X2 cubre hasta 14 zonas tal como viene. Si más adelante querés usar el celular, le sumás el módulo Wi-Fi."
      : r.diferencia.replace(/^Los tres se programan/, "Todos se programan");
    const diferencia = intro + PRO_C + extra;
    return Object.assign({}, r, { modelos: r.modelos.concat("hu-proc"), diferencia: diferencia, diferenciaSinProC: r.diferencia, sinModulos: PRO_C_A_CONSULTAR });
  }
  const RESULTADOS = {
    "canilla/1/clasico": { modelos: ["rp-itv112", "rb-1zeh", "tr-on1001"], diferencia: "La diferencia está en el agua que necesitan. El RainPoint funciona desde 5 litros por minuto; el Rain Bird, desde 19. Si vas a regar con poco caudal, elegí el RainPoint. Del Trebo todavía no confirmamos cuánta agua necesita: si tu canilla tira poco, escribinos antes de elegirlo." },
    "canilla/1/bluetooth": { modelos: ["hu-btt101", "rp-157"], diferencia: "Los dos se programan con el celular cerca de la canilla. El Hunter ya trae las pilas. El RainPoint se puede pasar a Wi-Fi más adelante si le sumás el hub." },
    "canilla/1/wifi": { modelos: ["rp-kit-157", "rp-kit-113"], diferencia: "Los dos traen el hub, el aparato que los conecta al Wi-Fi de tu casa. El HTV157B también funciona por Bluetooth, sin pasar por el hub. El HTV113FRF se maneja desde la app y no tiene pantalla." },
    "canilla/2/clasico": { modelos: ["rp-2-pantalla", "tr-on2002"], diferencia: "Los dos riegan 2 zonas desde una canilla y se programan en el equipo, sin celular. El RainPoint usa pilas AAA. El Trebo usa 2 pilas AA y tiene protección IP66 contra el polvo y el agua." },
    "canilla/2/bluetooth": { modelos: ["hu-btt201", "rp-2-bt"], diferencia: "Los dos manejan dos zonas con el celular cerca de la canilla. El RainPoint se puede pasar a Wi-Fi más adelante si le sumás el hub. El Hunter es solo Bluetooth." },
    "canilla/2/wifi": { modelos: ["rp-kit-210", "rp-kit-213"], diferencia: "Los dos traen el hub, el aparato que los conecta al Wi-Fi de tu casa. El HTV210B también funciona por Bluetooth, sin pasar por el hub. El HTV213FRF permite hasta 6 planes de riego por zona.",
      agotado: { modelos: ["rp-kit-210", "rp-kit-213"], titulo: "Los kits Wi-Fi de 2 zonas están sin stock",
        aviso: "Por ahora no tenemos los dos kits RainPoint que manejan 2 zonas por Wi-Fi. Te los mostramos para que los conozcas: consultanos por WhatsApp cuándo vuelven.",
        diferencia: "Los dos traen el hub, el aparato que los conecta al Wi-Fi de tu casa. El HTV210B también funciona por Bluetooth, sin pasar por el hub. El HTV213FRF permite hasta 6 planes de riego por zona." } },
    "canilla/4/clasico": { modelos: ["rp-itv405", "tr-on4004"], diferencia: "Los dos llegan a 4 zonas y se programan en el equipo: si hoy usás 3, te queda una libre. En el RainPoint, cada riego puede durar hasta 3 horas y 59 minutos. El Trebo usa 2 pilas AA y tiene protección IP66 contra el polvo y el agua." },
    "canilla/4/wifi": { modelos: [], titulo: "No tenemos un modelo de canilla para 3 o 4 zonas con celular", aviso: "El que llega a 4 zonas se programa en el equipo: si te sirve, cambiá tu respuesta en «Manejo». Si el celular es importante para vos, escribinos y vemos otra forma de armarlo. El mensaje ya está escrito." },
    "canilla/mas": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Los programadores para canilla llegan a 4 zonas. Contanos qué querés regar y vemos cómo resolverlo. El mensaje ya está escrito." },
    "enterrado/4/clasico": { modelos: ["hu-xcore-4", "rb-tm2-4", "hu-x2-4", "hu-prohc-6", "hu-proc"], diferencia: CUATRO_CLASICOS + " y es de 6 estaciones." + PRO_C + ".",
      exterior: { modelos: ["hu-x2-4", "hu-prohc-6"], diferencia: DOS_AFUERA + " y es de 6 estaciones." } },
    "enterrado/6/clasico": { modelos: ["hu-xcore-6", "rb-tm2-6", "hu-x2-6", "hu-prohc-6", "hu-proc"], diferencia: CUATRO_CLASICOS + "." + PRO_C + ": para 5 o 6 zonas necesita uno, y te mostramos cuál.",
      diferenciaSinProC: CUATRO_CLASICOS + ".", sinModulos: PRO_C_A_CONSULTAR,
      exterior: { modelos: ["hu-x2-6", "hu-prohc-6"], diferencia: DOS_AFUERA + "." } },
    "enterrado/solo-7/clasico": conProC(OCHO_CLASICO, ": para 7 zonas necesita uno, y te mostramos cuál."),
    "enterrado/solo-8/clasico": conProC(OCHO_CLASICO, ": para 8 zonas necesita dos, y te mostramos cuáles."),
    "enterrado/9-o-10/clasico": conProC(DOCE_CLASICO, ": para 9 o 10 zonas necesita dos, y te mostramos cuáles."),
    "enterrado/11-o-12/clasico": conProC(DOCE_CLASICO, ": para 11 o 12 zonas necesita tres, y te mostramos cuáles."),
    "enterrado/solo-13/clasico": conProC(CATORCE_CLASICO, ": para 13 zonas necesita tres, y te mostramos cuáles."),
    "enterrado/solo-14/clasico": conProC(CATORCE_CLASICO, ": para 14 zonas necesita dos, y te mostramos cuáles."),
    "enterrado/16/clasico": { modelos: ["hu-proc"], diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con los que te mostramos acá cubrís 15 o 16 zonas.",
      sinModulos: PRO_C_A_CONSULTAR,
      agotado: { modelos: ["hu-proc"], titulo: "Hoy no tenemos todo lo que necesitás", aviso: "El Hunter Pro-C con sus módulos va con tu riego, pero falta stock de alguna de las partes. Consultanos por WhatsApp cuándo vuelve antes de comprar el resto.",
        diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con los que te mostramos acá cubrís 15 o 16 zonas." } },
    "enterrado/17-a-20/clasico": { modelos: ["hu-proc"], diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con el que te mostramos acá cubrís 17 a 20 zonas.",
      sinModulos: PRO_C_A_CONSULTAR,
      agotado: { modelos: ["hu-proc"], titulo: "Hoy no tenemos todo lo que necesitás", aviso: "El Hunter Pro-C con sus módulos va con tu riego, pero falta stock de alguna de las partes. Consultanos por WhatsApp cuándo vuelve antes de comprar el resto.",
        diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con el que te mostramos acá cubrís 17 a 20 zonas." } },
    "enterrado/21-a-23/clasico": { modelos: ["hu-proc"], diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con los que te mostramos acá cubrís 21 a 23 zonas, el máximo del equipo.",
      sinModulos: PRO_C_A_CONSULTAR,
      agotado: { modelos: ["hu-proc"], titulo: "Hoy no tenemos todo lo que necesitás", aviso: "El Hunter Pro-C con sus módulos va con tu riego, pero falta stock de alguna de las partes. Consultanos por WhatsApp cuándo vuelve antes de comprar el resto.",
        diferencia: "Trae 4 zonas y se amplía con módulos que se compran aparte. Con los que te mostramos acá cubrís 21 a 23 zonas, el máximo del equipo." } },
    "enterrado/4/wifi": { modelos: ["rb-rc2-4", "hu-x2w-4", "hu-prohc-6", "rp-hic801"], diferencia: CUATRO_WIFI + " y es de 8 zonas: te quedan libres para agregar sectores.",
      exterior: { modelos: ["rb-rc2-8", "hu-x2w-4", "hu-prohc-6"], diferencia: TRES_AFUERA + " y es de 6 estaciones. El RC2 es de 8: te quedan zonas libres para agregar sectores." } },
    "enterrado/6/wifi": { modelos: ["rb-rc2-6", "hu-x2w-6", "hu-prohc-6", "rp-hic801"], diferencia: CUATRO_WIFI + " y es de 8 zonas: te quedan libres para agregar sectores.",
      exterior: { modelos: ["rb-rc2-8", "hu-x2w-6", "hu-prohc-6"], diferencia: TRES_AFUERA + ". El RC2 es de 8 zonas: te quedan libres para agregar sectores." } },
    "enterrado/solo-7/wifi": OCHO_WIFI,
    "enterrado/solo-8/wifi": OCHO_WIFI,
    "enterrado/9-o-10/wifi": DOCE_WIFI,
    "enterrado/11-o-12/wifi": DOCE_WIFI,
    "enterrado/solo-13/wifi": CATORCE_WIFI,
    "enterrado/solo-14/wifi": CATORCE_WIFI,
    "enterrado/16/wifi": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Con 15 o 16 zonas y manejo desde el celular conviene ver tu caso antes de elegir. Escribinos por WhatsApp. El mensaje ya está escrito." },
    "enterrado/17-a-20/wifi": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Con 17 a 20 zonas y manejo desde el celular conviene ver tu caso antes de elegir. Contanos cuántas tenés. El mensaje ya está escrito." },
    "enterrado/21-a-23/wifi": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Con 21 a 23 zonas y manejo desde el celular conviene ver tu caso antes de elegir. Contanos cuántas tenés. El mensaje ya está escrito." },
    "enterrado/24-o-mas": { modelos: [], titulo: "Tu riego necesita un proyecto a medida", aviso: "Para más de 23 zonas armamos el proyecto a medida: escribinos. El mensaje ya está escrito." }
  };

  const api = { WHATSAPP: "5492254595590", PRODUCTOS: PRODUCTOS, PRO_C_BASE: PRO_C_BASE, MODULOS: MODULOS, RESULTADOS: RESULTADOS, SIN_EXTERIOR: SIN_EXTERIOR };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Productos = api;
})(this);
