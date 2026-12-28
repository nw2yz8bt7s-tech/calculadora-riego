# Selector de programador de riego

Página para clientes. Con tres preguntas (canilla o riego por aspersión, cantidad de zonas y manejo), y una cuarta para riego por aspersión (si el equipo va en interior o exterior), recomienda programadores RainPoint, Hunter, Rain Bird y Trebo de la tienda y explica en qué se diferencian. Bruno aprobó publicarla sin `noindex`, con los datos pendientes avisados en la página. Esta versión queda en línea cuando llega a `main`. No muestra precios. Avisa qué modelos están sin stock.

Para verla, abrí `index.html` en el navegador. No necesita servidor ni instalar nada. Las fotos se cargan desde la tienda; sin internet aparece un dibujo.

## Qué recomienda

| Riego | Zonas | En el equipo | Con el celular |
|---|---|---|---|
| Canilla | 1 | RainPoint ITV112-DLS, Rain Bird 1ZEHTMR, Trebo ON1001 | Bluetooth: Hunter BTT-101, RainPoint HTV157B. Wi-Fi: kits RainPoint HTV157B y HTV113FRF con hub |
| Canilla | 2 | RainPoint 2 zonas con pantalla, Trebo ON2002 | Bluetooth: Hunter BTT-201, RainPoint 2 zonas. Wi-Fi: kits RainPoint HTV210B y HTV213FRF con hub (hoy sin stock: lo avisa y deriva a WhatsApp) |
| Canilla | 3 o 4 | RainPoint ITV405, Trebo ON4004 | No hay modelo: lo explica y deriva a WhatsApp |
| Canilla | Más de 4 | WhatsApp | WhatsApp |
| Riego por aspersión | 1 a 4, 5 o 6, 7, 8 | Hunter X-Core, Rain Bird ESP-TM2 y Hunter X2 de 4, 6 u 8, Hunter Pro-HC (de 6 hasta 6 zonas, de 12 para 7 u 8) y Hunter Pro-C con los módulos justos | Rain Bird RC2 y Hunter X2 + WAND de 4, 6 u 8, Hunter Pro-HC (igual que en el equipo) y RainPoint HIC801W de 8 |
| Riego por aspersión | 9 o 10, 11 o 12 | Rain Bird ESP-TM2 de 12, Hunter X2 de 14, Hunter Pro-HC de 12 y Hunter Pro-C con los módulos justos | Hunter X2 de 14 + WAND, Hunter Pro-HC de 12 |
| Riego por aspersión | 13, 14 | Hunter X2 de 14 y Hunter Pro-C con los módulos justos | Hunter X2 de 14 + WAND |
| Riego por aspersión | 15 o 16 | Hunter Pro-C + 1 × PCM-300 + 1 × PCM-900 | WhatsApp |
| Riego por aspersión | 17 a 23 | Hunter Pro-C, con aviso para definir los módulos por WhatsApp | WhatsApp |
| Riego por aspersión | 24 o más | WhatsApp, sin recomendar ningún equipo | WhatsApp, sin recomendar ningún equipo |

La tabla de riego por aspersión vale para interior. **En exterior** aparece solo lo que tiene uso exterior confirmado:

| Zonas | En el equipo | Con el celular |
|---|---|---|
| 1 a 4, 5 o 6 | Hunter X2 de 4 o 6, Hunter Pro-HC de 6 | Rain Bird RC2 de 8, Hunter X2 + WAND de 4 o 6, Hunter Pro-HC de 6 |
| 7, 8 | Hunter X2 de 8, Hunter Pro-HC de 12 | Rain Bird RC2 de 8, Hunter X2 de 8 + WAND, Hunter Pro-HC de 12 |
| 9 o 10, 11 o 12 | Hunter X2 de 14, Hunter Pro-HC de 12 | Hunter X2 de 14 + WAND, Hunter Pro-HC de 12 |
| 13, 14 | Hunter X2 de 14 | Hunter X2 de 14 + WAND |
| 15 a 23 | WhatsApp | WhatsApp |

Con 24 zonas o más no se pregunta el manejo ni el lugar: deriva directo a WhatsApp.

La pregunta de zonas de riego por aspersión tiene 11 opciones. Ninguna mezcla cantidades que lleven distintos módulos del Pro-C, salvo «17 a 23», que se define por WhatsApp.

Los enlaces viejos de las opciones que se separaron abren la pregunta de zonas, con lo que siga en la dirección: «7 u 8» (`#enterrado/8`), «9 a 12» (`#enterrado/12`), «13 o 14» (`#enterrado/14`), «15 a 23» (`#enterrado/23`) y «Más de 14» (`#enterrado/mas`). Por eso `8`, `12`, `14`, `23` y `mas` no se vuelven a usar como id en riego por aspersión. Los enlaces compartidos siguen usando `#enterrado/...`: esa clave interna no cambia.

## Módulos del Hunter Pro-C

El Pro-C es de interior. La base trae 4 zonas y 3 ranuras, y `modulosPara` (`src/selector.js`) elige la combinación más chica que alcanza para las zonas, con las [reglas de Hunter](https://www.hunterirrigation.com/support/pro-c-installing-station-modules):

| Zonas | Módulos |
|---|---|
| 1 a 4 | Ninguno |
| 5 a 7 | 1 × PCM-300 |
| 8 a 10 | 2 × PCM-300 |
| 11 a 13 | 3 × PCM-300 |
| 14 a 16 | 1 × PCM-300 + 1 × PCM-900 |
| 17 a 23 | 1 × PCM-300 + 1 × PCM-1600 (todavía no se muestra) |

El PCM-300 ocupa una ranura. El PCM-900 y el PCM-1600 ocupan dos y piden un PCM-300 en la primera. El máximo es 23 zonas. De 7 a 14 zonas el Pro-C va al final, después de los equipos que llegan sin módulos. Se ofrece solo para interior y con manejo en el equipo.

Si los módulos publicados no alcanzan para esas zonas, el Pro-C no se muestra como base de 4. Si quedan otros equipos, se recomiendan esos. Si el Pro-C era el único, deriva a WhatsApp igual que «17 a 23».

**Para sumar el PCM-1600** cuando esté en la tienda, en `src/productos.js`: completar su `nombre` y su `slug` en `MODULOS`, agregar la foto en `FOTOS` como `"pcm-1600"` y pasar `publicado` a `true`. Con eso, «17 a 23» lo recomienda solo. Después hay que actualizar los tests que controlan que no aparezca, la revisión de `scripts/recorrido.js` y estas tablas.

Un módulo sin stock va a `SIN_STOCK` con su id (`"pcm-300"`, `"pcm-900"`): el Pro-C que lo necesita queda con el cartel y el botón para consultar por WhatsApp.

El Rain Bird ESP-TM2 es de interior. El dato de cada modelo está en `LUGAR` (`src/productos.js`): `"interior"`, `"ambos"` o `null` si falta confirmarlo. Uno en `null` se ofrece para interior, nunca para exterior.

Los datos salen de la base de datos técnicos de Lab (export de la tienda del 19/12/2026, entregada en el PR 22). Las fotos, los faltantes de stock, la alimentación del Pro-C y el uso interior o exterior del RC2 de 6 y 8 los confirmó Bruno el 26/12/2026 en el PR 24. El nombre, el enlace, la foto y los datos del Hunter Pro-HC son los de su ficha de la tienda, pasados por Grok el 27/12/2026; los 220 V los confirmó Bruno. Los datos de los Trebo y el uso exterior del Hunter X2 (IP44, según la ficha) y del Pro-HC (según Hunter) también los pasó Grok el 27/12/2026; que los ESP-TM2 son de interior lo aclaró Bruno. Que el Pro-C es de interior lo pasó Grok el 28/12/2026. El nombre, el enlace, la foto y el stock del PCM-300 y el PCM-900 son los de sus fichas de la tienda, leídas ese día. Lo que la ficha no trae, la página lo dice.

## Pendiente de confirmar

- Confirmar con Hunter las condiciones de montaje del X2 en exterior. IP44 acredita protección contra salpicaduras; si puede recibir lluvia directa está sin verificar. Mientras tanto, la pregunta del lugar y las fichas del X2 piden consultar antes.
- Confirmar cuánta agua necesita el Trebo ON1001: el dato no vino con los de la ficha y la página avisa que falta confirmarlo. Y ver que carguen las tres fotos de Trebo: el final de la dirección (`-480-0.webp`) se completó como en las demás.
- Seguir de cerca el stock de los Trebo: al 27/12/2026 había 2 del ON1001 y 1 del ON2002 y del ON4004. Si se agotan, van a `SIN_STOCK`.
- Abrir los enlaces «Ver en la tienda», ver que cada foto sea la del modelo y volver a revisar el stock.
- Que Bruno confirme estos modelos pedidos en la ficha, que no están en la base: Hunter a pila (Nodo), Rain Bird ESP-ME3 y WPX, y un RainPoint de canilla de 4 zonas con Bluetooth o Wi-Fi. No se incluyeron.
- Completar en la ficha: si el X-Core y el Rain Bird 1ZEHTMR tienen conexión.

## Cambiar un producto o una recomendación

Todo está en `src/productos.js`: arriba los programadores y abajo `RESULTADOS`, con los modelos y la explicación de cada combinación. Las preguntas están en `src/selector.js`. Con Wi-Fi van solo modelos que se manejan por Wi-Fi tal como se venden: nunca uno solo Bluetooth ni uno que necesite un módulo aparte. Cada producto lo declara con `wifi: true` o `wifi: false`, y los tests se guían por ese dato, no por el texto. Los tests tienen su propia lista de lo esperado: si cambiás una recomendación, actualizala también ahí.

**El stock no se actualiza solo.** Los modelos agotados están en `SIN_STOCK`, en el mismo archivo. Van al final, con el cartel «Sin stock por ahora» y el botón para consultar por WhatsApp. Si se agotan todos los de una combinación, hay que darle un `agotado` con un aviso que derive a WhatsApp, como en `canilla/2/wifi`: los tests fallan si falta.

## Tests

```bash
npm test
node scripts/recorrido.js capturas
```

`npm test` revisa todas las combinaciones. Si está la base de Lab (ver el README de `asistente_tienda`), también compara nombres, enlaces, zonas y alimentación; si no está, saltea esa prueba y lo informa.

El recorrido pide Playwright con Chromium. Toca todas las respuestas en 390 y 1280 px y revisa errores de consola, textos cortados, fotos (con una imagen de prueba, sin salir a internet), botones de 44 px como mínimo, enlaces, teclado y botón Atrás. Las capturas están en `capturas/`.
