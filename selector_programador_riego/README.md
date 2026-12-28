# Selector de programador de riego

Página para clientes, en versión de prueba. Con tres preguntas (canilla o riego enterrado, cantidad de zonas y manejo), y una cuarta para riego enterrado (si el equipo va en interior o exterior), recomienda programadores RainPoint, Hunter, Rain Bird y Trebo de la tienda y explica en qué se diferencian. No está publicada: lleva `noindex` hasta que Bruno apruebe publicarla. No muestra precios. Avisa qué modelos están sin stock.

Para verla, abrí `index.html` en el navegador. No necesita servidor ni instalar nada. Las fotos se cargan desde la tienda; sin internet aparece un dibujo.

## Qué recomienda

| Riego | Zonas | En el equipo | Con el celular |
|---|---|---|---|
| Canilla | 1 | RainPoint ITV112-DLS, Rain Bird 1ZEHTMR, Trebo ON1001 | Bluetooth: Hunter BTT-101, RainPoint HTV157B. Wi-Fi: kits RainPoint HTV157B y HTV113FRF con hub |
| Canilla | 2 | RainPoint 2 zonas con pantalla, Trebo ON2002 | Bluetooth: Hunter BTT-201, RainPoint 2 zonas. Wi-Fi: kits RainPoint HTV210B y HTV213FRF con hub (hoy sin stock: lo avisa y deriva a WhatsApp) |
| Canilla | 3 o 4 | RainPoint ITV405, Trebo ON4004 | No hay modelo: lo explica y deriva a WhatsApp |
| Canilla | Más de 4 | WhatsApp | WhatsApp |
| Enterrado | 1 a 4, 5 o 6, 7 u 8 | Hunter X-Core, Rain Bird ESP-TM2 y Hunter X2 de 4, 6 u 8, y Hunter Pro-HC (de 6 hasta 6 zonas, de 12 para 7 u 8). Hunter Pro-C ampliable hasta 6 zonas | Rain Bird RC2 y Hunter X2 + WAND de 4, 6 u 8, Hunter Pro-HC (igual que en el equipo) y RainPoint HIC801W de 8 |
| Enterrado | 9 a 12 | Rain Bird ESP-TM2 de 12, Hunter X2 de 14, Hunter Pro-HC de 12 | Hunter X2 de 14 + WAND, Hunter Pro-HC de 12 |
| Enterrado | 13 o 14 | Hunter X2 de 14 | Hunter X2 de 14 + WAND |
| Enterrado | 15 a 23 | Hunter Pro-C ampliable con módulos | WhatsApp |
| Enterrado | 24 o más | WhatsApp, sin recomendar ningún equipo | WhatsApp, sin recomendar ningún equipo |

La tabla de riego enterrado vale para interior. **En exterior** aparece solo lo que tiene uso exterior confirmado:

| Zonas | En el equipo | Con el celular |
|---|---|---|
| 1 a 4, 5 o 6 | Hunter X2 de 4 o 6, Hunter Pro-HC de 6 | Rain Bird RC2 de 8, Hunter X2 + WAND de 4 o 6, Hunter Pro-HC de 6 |
| 7 u 8 | Hunter X2 de 8, Hunter Pro-HC de 12 | Rain Bird RC2 de 8, Hunter X2 de 8 + WAND, Hunter Pro-HC de 12 |
| 9 a 12 | Hunter X2 de 14, Hunter Pro-HC de 12 | Hunter X2 de 14 + WAND, Hunter Pro-HC de 12 |
| 13 o 14 | Hunter X2 de 14 | Hunter X2 de 14 + WAND |
| 15 a 23 | WhatsApp | WhatsApp |

Con 24 zonas o más no se pregunta el manejo ni el lugar: deriva directo a WhatsApp.

Los enlaces viejos de «Más de 14» (`#enterrado/mas` y lo que siga) abren la pregunta de zonas, para elegir entre «15 a 23» y «24 o más». Por eso «24 o más» usa el id `24-o-mas` y `mas` no se vuelve a usar en riego enterrado.

El Rain Bird ESP-TM2 es de interior. El dato de cada modelo está en `LUGAR` (`src/productos.js`): `"interior"`, `"ambos"` o `null` si falta confirmarlo. Uno en `null` se ofrece para interior, nunca para exterior.

Los datos salen de la base de datos técnicos de Lab (export de la tienda del 19/12/2026, entregada en el PR 22). Las fotos, los faltantes de stock, la alimentación del Pro-C y el uso interior o exterior del RC2 de 6 y 8 los confirmó Bruno el 26/12/2026 en el PR 24. El nombre, el enlace, la foto y los datos del Hunter Pro-HC son los de su ficha de la tienda, pasados por Grok el 27/12/2026; los 220 V los confirmó Bruno. Los datos de los Trebo y el uso exterior del Hunter X2 (IP44, según la ficha) y del Pro-HC (según Hunter) también los pasó Grok el 27/12/2026; que los ESP-TM2 son de interior lo aclaró Bruno. Lo que la ficha no trae, la página lo dice.

## Falta antes de publicar

- Confirmar con Hunter las condiciones de montaje del X2 en exterior. IP44 acredita protección contra salpicaduras; si puede recibir lluvia directa está sin verificar. Mientras tanto, la pregunta del lugar y las fichas del X2 piden consultar antes.
- Confirmar si el Hunter Pro-C va en exterior: la ficha no lo dice. Mientras tanto no se ofrece para afuera.
- Confirmar cuánta agua necesita el Trebo ON1001: el dato no vino con los de la ficha y la página avisa que falta confirmarlo. Y ver que carguen las tres fotos de Trebo: el final de la dirección (`-480-0.webp`) se completó como en las demás.
- Seguir de cerca el stock de los Trebo: al 27/12/2026 había 2 del ON1001 y 1 del ON2002 y del ON4004. Si se agotan, van a `SIN_STOCK`.
- Abrir los enlaces «Ver en la tienda», ver que cada foto sea la del modelo y volver a revisar el stock.
- Que Bruno confirme estos modelos pedidos en la ficha, que no están en la base: Hunter a pila (Nodo), Rain Bird ESP-ME3 y WPX, y un RainPoint de canilla de 4 zonas con Bluetooth o Wi-Fi. No se incluyeron.
- Completar en la ficha: si el X-Core y el Rain Bird 1ZEHTMR tienen conexión.
- El OK de Bruno para publicar y sacar el `noindex`.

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
