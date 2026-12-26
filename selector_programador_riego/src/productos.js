/* Programadores que recomienda el selector y qué se muestra de cada uno. Es el único archivo que hay que tocar para
   cambiar un producto o una recomendación. Sin precios ni garantías.
   Nombre, enlace y datos salen de la base de datos técnicos de Lab (export de la tienda del 19/12/2026).
   Fotos, faltantes de stock, alimentación del Pro-C y uso del RC2 de 6 y 8: confirmados por Bruno el 26/12/2026.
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
    "lnk2": "01-c110958e14b0dec4f417919848655070-480-0.webp",
    "wand": "01-7c1fb2abdf0e942adf17919848430601-480-0.webp"
  };
  // Sin stock al 26/12/2026. No se actualiza solo: agregá o sacá el id cuando cambie en la tienda.
  const SIN_STOCK = ["rp-2-bt", "rp-kit-210", "rp-kit-213"];
  const PRODUCTOS = {};

  // tipo (canilla o pared) y app (ondas de conexión): arman el dibujo que aparece si la foto no carga.
  function sumar(id, p) {
    PRODUCTOS[id] = Object.assign({ id: id, url: TIENDA + p.slug + "/", foto: CDN + FOTOS[id], sinStock: SIN_STOCK.includes(id) }, p);
  }

  /* ---------- Para canilla ---------- */
  sumar("rp-itv112", {
    marca: "RainPoint", modelo: "ITV112-DLS", tipo: "canilla", zonas: 1, app: false,
    nombre: "Programador de Riego Rainpoint ITV112-DLS 1 Zona con Pantalla Digital, Sin Wi-Fi",
    slug: "programador-de-riego-rainpoint-1-zona-con-pantalla-y-medidor-de-caudal-sin-wi-fi-verde-15rho",
    sirve: "Para regar una zona con horarios fijos, sin depender del celular.",
    manejo: "En el equipo: pantalla digital y 4 botones. Sin Wi-Fi ni Bluetooth",
    alimentacion: "2 pilas AA (no incluidas)",
    ojo: "Permite hasta 3 planes de riego por día."
  });
  sumar("rb-1zeh", {
    marca: "Rain Bird", modelo: "1ZEHTMR", tipo: "canilla", zonas: 1, app: false,
    nombre: "Programador de Canilla Rain Bird 1ZEHTMR a Pilas",
    slug: "controlador-canilla-rain-bird",
    sirve: "Para automatizar una zona que usa bastante agua.",
    manejo: "En el equipo. " + SIN_DATO,
    alimentacion: "2 pilas AA (no incluidas)",
    ojo: "Necesita al menos 19 litros por minuto y 1 bar de presión. Para goteo chico, mirá el RainPoint."
  });
  sumar("rp-2-pantalla", {
    marca: "RainPoint", modelo: "2 zonas con pantalla", tipo: "canilla", zonas: 2, app: false,
    nombre: "Programador de Riego Rainpoint 2 Zonas con Pantalla Digital - Gris/Verde",
    slug: "programador-de-riego-rainpoint-2-zonas-con-pantalla-digital-gris-verde-392bv",
    sirve: "Para regar dos sectores desde una sola canilla, sin usar el celular.",
    manejo: "En el equipo, con pantalla digital. Sin Wi-Fi",
    alimentacion: "Pilas AAA",
    ojo: "Cada riego puede durar hasta 8 horas."
  });
  sumar("rp-itv405", {
    marca: "RainPoint", modelo: "ITV405", tipo: "canilla", zonas: 4, app: false,
    nombre: "Programador de Riego de Canilla Rainpoint 4 Zonas con Pantalla Digital - Gris Oscuro",
    slug: "programador-de-riego-de-canilla-rainpoint-4-zonas-con-pantalla-digital-gris-oscuro-uegqx",
    sirve: "Para regar hasta cuatro sectores independientes desde una sola canilla.",
    manejo: "En el equipo, con pantalla digital. Sin Wi-Fi",
    alimentacion: "A pilas (no incluidas)",
    ojo: "Cada riego puede durar hasta 3 horas y 59 minutos."
  });
  sumar("hu-btt101", {
    marca: "Hunter", modelo: "BTT-101", tipo: "canilla", zonas: 1, app: true,
    nombre: "Programador de Canilla Hunter BTT-101 Bluetooth - 1 Zona",
    slug: "programador-riego-hunter-btt-101-de-canilla-con-bluetooth",
    sirve: "Para programar una zona desde el celular, parado cerca de la canilla.",
    manejo: "Desde el celular por Bluetooth, hasta 10 m. App para iPhone y Android",
    alimentacion: "2 pilas AA (incluidas)",
    ojo: "Viene listo para usar: trae las pilas y un adaptador de acople rápido."
  });
  sumar("rp-157", {
    marca: "RainPoint", modelo: "HTV157B", tipo: "canilla", zonas: 1, app: true,
    nombre: "Programador de Riego Rainpoint HTV157B 1 Zona Bluetooth, Apto Wi-Fi con Hub (No Incluido)",
    slug: "programador-de-riego-rainpoint-htv157b-1-zona-bluetooth-apto-wi-fi-con-hub-no-incluido-1541l",
    sirve: "Para empezar con Bluetooth y dejar abierta la opción de pasar a Wi-Fi.",
    manejo: "Desde el celular por Bluetooth. Wi-Fi si le sumás el hub (no incluido)",
    alimentacion: "3 pilas AAA (no incluidas)",
    ojo: "Cada riego puede durar de 1 minuto a 12 horas."
  });
  sumar("hu-btt201", {
    marca: "Hunter", modelo: "BTT-201", tipo: "canilla", zonas: 2, app: true,
    nombre: "Programador de Canilla Hunter BTT-201 Bluetooth - 2 Zonas",
    slug: "programador-de-canilla-hunter-btt-201-bluetooth-2-zonas",
    sirve: "Para programar dos zonas desde el celular, parado cerca de la canilla.",
    manejo: "Desde el celular por Bluetooth. App para iPhone y Android",
    alimentacion: "A pilas (no incluidas)",
    ojo: "Es solo Bluetooth: la ficha no menciona Wi-Fi."
  });
  sumar("rp-2-bt", {
    marca: "RainPoint", modelo: "2 zonas Bluetooth", tipo: "canilla", zonas: 2, app: true,
    nombre: "Programador de Riego de Canilla Rainpoint 2 Zonas Bluetooth Apto Wi-Fi (Requiere Hub, No Incluido) - Negro",
    slug: "programador-de-riego-de-canilla-rainpoint-2-zonas-bluetooth-negro-140d3",
    sirve: "Para manejar dos zonas por Bluetooth y dejar abierta la opción de pasar a Wi-Fi.",
    manejo: "Desde el celular por Bluetooth. Wi-Fi si le sumás el hub (no incluido)",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Va en canillas de 3/4\" o 1\"."
  });
  sumar("rp-kit-157", {
    marca: "RainPoint", modelo: "Kit HTV157B + Hub", tipo: "canilla", zonas: 1, app: true, hub: true,
    nombre: "Kit Rainpoint HTV157B 1 Zona Bluetooth + Hub",
    slug: "kit-rainpoint-htv157b-1-zona-bluetooth-hub-gxjn7",
    sirve: "Para manejar una zona por Wi-Fi, y también por Bluetooth cuando estás al lado.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido, o por Bluetooth",
    alimentacion: "3 pilas AAA (no incluidas)",
    ojo: HUB
  });
  sumar("rp-kit-113", {
    marca: "RainPoint", modelo: "Kit HTV113FRF + Hub", tipo: "canilla", zonas: 1, app: true, hub: true,
    nombre: "Kit Rainpoint HTV113FRF 1 Zona Wi-Fi + Hub",
    slug: "kit-rainpoint-htv113frf-1-zona-wi-fi-hub-1416k",
    sirve: "Para manejar una zona por Wi-Fi, todo desde la app.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido. No tiene pantalla",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: HUB
  });
  sumar("rp-kit-210", {
    marca: "RainPoint", modelo: "Kit HTV210B + Hub", tipo: "canilla", zonas: 2, app: true, hub: true,
    nombre: "Kit Rainpoint HTV210B 2 Zonas Bluetooth + Hub",
    slug: "kit-rainpoint-htv210b-2-zonas-bluetooth-hub-90pcc",
    sirve: "Para manejar dos zonas por Wi-Fi, y también por Bluetooth cuando estás al lado.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido, o por Bluetooth",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Cada salida tiene sus horarios y días. " + HUB
  });
  sumar("rp-kit-213", {
    marca: "RainPoint", modelo: "Kit HTV213FRF + Hub", tipo: "canilla", zonas: 2, app: true, hub: true,
    nombre: "Kit Rainpoint HTV213FRF 2 Zonas Wi-Fi + Hub",
    slug: "kit-rainpoint-htv213frf-2-zonas-wi-fi-hub-oni35",
    sirve: "Para manejar dos zonas por Wi-Fi con varios horarios distintos en cada una.",
    manejo: "Desde el celular por Wi-Fi, con el hub incluido",
    alimentacion: "4 pilas AA (no incluidas)",
    ojo: "Hasta 6 planes por zona. El hub tiene que quedar a menos de 60 m. " + HUB
  });

  /* ---------- Para riego enterrado: una ficha por cantidad de estaciones ---------- */
  [4, 6, 8].forEach(function (n) {
    sumar("hu-xcore-" + n, {
      marca: "Hunter", modelo: "X-Core de " + n + " estaciones", tipo: "pared", zonas: n, app: false,
      nombre: "Programador de Riego Hunter X-Core XC-" + n + "01i-ARG - " + n + " Estaciones, 220 V",
      slug: "programador-de-riego-hunter-automatico-xcore-" + n + "-estaciones",
      sirve: "Para automatizar el riego enterrado con un equipo de programación clásica.",
      manejo: "En el equipo. " + SIN_DATO,
      alimentacion: "220 V, con transformador externo",
      ojo: "Es para interior. Le podés conectar un sensor de lluvia compatible."
    });
    sumar("rb-rc2-" + n, {
      marca: "Rain Bird", modelo: "RC2 de " + n + " estaciones", tipo: "pared", zonas: n, app: true,
      nombre: "Programador de Riego Wi-Fi Rain Bird RC2 - " + n + " Estaciones",
      slug: "programador-riego-wi-fi-rain-bird-rc2-" + n + "-estaciones",
      sirve: "Para manejar el riego enterrado desde el celular con un equipo que ya es Wi-Fi.",
      manejo: "Desde el celular por Wi-Fi",
      alimentacion: "220 V (la ficha indica 230 V ±10%)",
      ojo: n === 8 ? "Este modelo sirve para interior y exterior." : "Este modelo es para interior."
    });
  });
  [4, 6, 8, 12].forEach(function (n) {
    sumar("rb-tm2-" + n, {
      marca: "Rain Bird", modelo: "ESP-TM2 de " + n + " estaciones", tipo: "pared", zonas: n, app: false,
      nombre: "Programador de Riego Rain Bird ESP-TM2 " + n + " Estaciones 230 V (Wi-Fi con LNK2, No Incluido)",
      slug: n === 12 ? "programador-de-riego-rain-bird-esp-tm2-12-estaciones-230-v-apto-wi-fi-lnk2-1pn73"
        : "controlador-esp-tm2-rain-bird-" + n + "-estaciones-apto-wifi-lnk-modulo-no-incluido",
      sirve: "Para programar en el equipo hoy y poder sumarle Wi-Fi más adelante.",
      manejo: "En el equipo. Wi-Fi si le sumás el módulo LNK2 (no incluido)",
      alimentacion: "220 V (la ficha indica 230 V ±10%)",
      ojo: "El módulo Wi-Fi LNK2 se compra aparte.",
      extra: { texto: "Ver el módulo LNK2", url: TIENDA + "modulo-wifi-rain-bird-lnk-programadores-esp-rzxe/", foto: CDN + FOTOS.lnk2 }
    });
  });
  const X2_WAND = { 4: "y4ylc", 6: "zfvad", 8: "p54j0", 14: "1dnaa" };
  [4, 6, 8, 14].forEach(function (n) {
    sumar("hu-x2-" + n, {
      marca: "Hunter", modelo: "X2 de " + n + " estaciones", tipo: "pared", zonas: n, app: false,
      nombre: "Programador de Riego Hunter X2 X2-" + n + "01 - " + n + " Estaciones (Wi-Fi con WAND, No Incluido)",
      slug: "controlador-de-riego-hunter-x2-de-" + n + "-zonas",
      sirve: "Para programar en el equipo hoy y poder sumarle Wi-Fi más adelante.",
      manejo: "En el equipo. Wi-Fi si le sumás el módulo WAND (no incluido)",
      alimentacion: "220 V (la ficha indica 230 V)",
      ojo: "El módulo Wi-Fi WAND se compra aparte. Le podés conectar un sensor de lluvia compatible.",
      extra: { texto: "Ver el módulo WAND", url: TIENDA + "modulo-wand-hunter-wifi-para-controlador-riego-x2/", foto: CDN + FOTOS.wand }
    });
    sumar("hu-x2w-" + n, {
      marca: "Hunter", modelo: "X2 de " + n + " estaciones + WAND", tipo: "pared", zonas: n, app: true,
      nombre: "Programador de Riego Hunter X2 X2-" + n + "01 - " + n + " Estaciones + Módulo Wi-Fi WAND (Incluido)",
      slug: "programador-de-riego-hunter-x2-x2-" + n + "01-" + n + "-estaciones-modulo-wi-fi-wand-incluido-" + X2_WAND[n],
      sirve: "Para manejar el riego enterrado desde el celular, con el módulo Wi-Fi ya incluido.",
      manejo: "Desde el celular por Wi-Fi, con el módulo WAND incluido",
      alimentacion: "220 V",
      ojo: "El programador y el módulo Wi-Fi vienen juntos: no hay que comprar nada aparte para conectarlo."
    });
  });
  sumar("rp-hic801", {
    marca: "RainPoint", modelo: "HIC801W de 8 zonas", tipo: "pared", zonas: 8, app: true,
    nombre: "Programador de Riego Wi-Fi Rainpoint 8 Zonas - Compatible con Alexa y Google Home - Blanco",
    slug: "programador-de-riego-wi-fi-rainpoint-8-zonas-compatible-con-alexa-y-google-home-blanco-1r1fk",
    sirve: "Para manejar hasta 8 zonas desde el celular, o por voz con Alexa y Google Home.",
    manejo: "Desde el celular por Wi-Fi de 2,4 GHz. No tiene pantalla: trae luces y teclas para riego manual",
    alimentacion: "220 V, con transformador incluido",
    ojo: "Va con electroválvulas de 24 V de corriente alterna. No sirve para válvulas a pilas."
  });
  sumar("hu-proc", {
    marca: "Hunter", modelo: "Pro-C ampliable", tipo: "pared", zonas: 4, zonasTexto: "4 de base, ampliable hasta 23 con módulos", app: false,
    nombre: "Programador de Riego Hunter Pro-C 4 Estaciones Ampliable",
    slug: "programador-riego-hunter-pro-c-p2c-401-e-4-estaciones",
    sirve: "Para jardines grandes: arranca con 4 zonas y suma más con módulos.",
    manejo: "En el equipo. " + SIN_DATO,
    alimentacion: "230 VAC, con salida de 24 VAC (1 A)",
    ojo: "Los módulos se compran aparte. Escribinos y te decimos cuáles necesitás."
  });

  /* ---------- Qué se recomienda para cada combinación de respuestas ----------
     modelos: en orden. diferencia: en qué se distinguen. aviso: si no hay exactamente lo que pidió.
     agotado: reemplaza al resultado mientras todos sus modelos estén en SIN_STOCK. Suma una alternativa y lo avisa. */
  const TRES_WIFI = "Los tres se manejan desde el celular. El Rain Bird RC2 ya es Wi-Fi. El Hunter X2 suma el Wi-Fi con un módulo, que en este caso viene incluido. El RainPoint no tiene pantalla";
  const TRES_CLASICOS = "El Hunter X-Core es la opción directa si no pensás usar el celular. El Rain Bird ESP-TM2 y el Hunter X2 también se programan en el equipo, pero aceptan un módulo Wi-Fi: si algún día querés manejarlos desde el celular, no hay que cambiar el programador.";
  const RESULTADOS = {
    "canilla/1/clasico": { modelos: ["rp-itv112", "rb-1zeh"], diferencia: "La diferencia está en el agua que necesitan. El RainPoint funciona desde 5 litros por minuto; el Rain Bird, desde 19. Si vas a regar con poco caudal, elegí el RainPoint." },
    "canilla/1/bluetooth": { modelos: ["hu-btt101", "rp-157"], diferencia: "Los dos se programan con el celular cerca de la canilla. El Hunter ya trae las pilas. El RainPoint se puede pasar a Wi-Fi más adelante si le sumás el hub." },
    "canilla/1/wifi": { modelos: ["rp-kit-157", "rp-kit-113"], diferencia: "Los dos traen el hub, el aparato que los conecta al Wi-Fi de tu casa. El HTV157B también funciona por Bluetooth, sin pasar por el hub. El HTV113FRF se maneja desde la app y no tiene pantalla." },
    "canilla/2/clasico": { modelos: ["rp-2-pantalla"], diferencia: "Es el modelo de 2 zonas para canilla que se programa en el equipo, sin celular." },
    "canilla/2/bluetooth": { modelos: ["hu-btt201", "rp-2-bt"], diferencia: "Los dos manejan dos zonas con el celular cerca de la canilla. El RainPoint se puede pasar a Wi-Fi más adelante si le sumás el hub. El Hunter es solo Bluetooth." },
    "canilla/2/wifi": { modelos: ["rp-kit-210", "rp-kit-213"], diferencia: "Los dos traen el hub, el aparato que los conecta al Wi-Fi de tu casa. El HTV210B también funciona por Bluetooth, sin pasar por el hub. El HTV213FRF permite hasta 6 planes de riego por zona.",
      agotado: { modelos: ["hu-btt201", "rp-kit-210", "rp-kit-213"], titulo: "Los kits Wi-Fi de 2 zonas están sin stock",
        aviso: "Por ahora no tenemos los dos kits RainPoint que manejan 2 zonas por Wi-Fi. Si necesitás Wi-Fi, consultanos por WhatsApp. Si te alcanza con usar el celular cerca de la canilla, mirá el Hunter BTT-201.",
        diferencia: "El Hunter BTT-201 maneja 2 zonas solo por Bluetooth: no sirve para regar cuando no estás en casa. Los kits RainPoint traen el hub, el aparato que los conecta al Wi-Fi." } },
    "canilla/4/clasico": { modelos: ["rp-itv405"], diferencia: "Es el modelo para canilla que llega a 4 zonas. Si hoy usás 3, te queda una libre." },
    "canilla/4/wifi": { modelos: ["rp-itv405"], aviso: "Para 3 o 4 zonas en canilla no tenemos un modelo que se maneje desde el celular. Este llega a 4 zonas y se programa en el equipo.", diferencia: "Si el celular es importante para vos, escribinos y vemos otra forma de armarlo." },
    "canilla/mas": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Los programadores para canilla llegan a 4 zonas. Contanos qué querés regar y vemos cómo resolverlo. El mensaje ya está escrito." },
    "enterrado/4/clasico": { modelos: ["hu-xcore-4", "rb-tm2-4", "hu-x2-4"], diferencia: TRES_CLASICOS },
    "enterrado/6/clasico": { modelos: ["hu-xcore-6", "rb-tm2-6", "hu-x2-6"], diferencia: TRES_CLASICOS },
    "enterrado/8/clasico": { modelos: ["hu-xcore-8", "rb-tm2-8", "hu-x2-8"], diferencia: TRES_CLASICOS },
    "enterrado/12/clasico": { modelos: ["rb-tm2-12", "hu-x2-14"], diferencia: "Los dos se programan en el equipo y aceptan un módulo Wi-Fi que se compra aparte. El Rain Bird llega a 12 zonas y el Hunter a 14, por si pensás agregar sectores." },
    "enterrado/14/clasico": { modelos: ["hu-x2-14"], diferencia: "Se programa en el equipo y cubre hasta 14 zonas. Si más adelante querés usar el celular, le sumás el módulo Wi-Fi." },
    "enterrado/mas/clasico": { modelos: ["hu-proc"], diferencia: "Es ampliable: la cantidad de zonas depende de los módulos que le agregues. Contanos cuántas tenés y armamos la lista. Si son más de 23, también escribinos." },
    "enterrado/4/wifi": { modelos: ["rb-rc2-4", "hu-x2w-4", "rp-hic801"], diferencia: TRES_WIFI + " y es de 8 zonas: te quedan libres para agregar sectores." },
    "enterrado/6/wifi": { modelos: ["rb-rc2-6", "hu-x2w-6", "rp-hic801"], diferencia: TRES_WIFI + " y es de 8 zonas: te quedan libres para agregar sectores." },
    "enterrado/8/wifi": { modelos: ["rb-rc2-8", "hu-x2w-8", "rp-hic801"], diferencia: TRES_WIFI + " y también se maneja por voz con Alexa y Google Home." },
    "enterrado/12/wifi": { modelos: ["hu-x2w-14", "rb-tm2-12"], diferencia: "El Hunter ya trae el módulo Wi-Fi y llega a 14 zonas. El Rain Bird llega a 12 y necesita el módulo LNK2, que se compra aparte." },
    "enterrado/14/wifi": { modelos: ["hu-x2w-14"], diferencia: "Es el modelo que cubre 13 o 14 zonas con el módulo Wi-Fi incluido." },
    "enterrado/mas/wifi": { modelos: [], titulo: "Tu riego necesita asesoramiento a medida", aviso: "Con más de 14 zonas conviene ver tu caso antes de elegir. Contanos cuántas tenés. El mensaje ya está escrito." }
  };

  const api = { WHATSAPP: "5492254595590", PRODUCTOS: PRODUCTOS, RESULTADOS: RESULTADOS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Productos = api;
})(this);
