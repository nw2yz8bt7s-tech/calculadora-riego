# Selector de programador de riego

Página para clientes. Con tres preguntas (canilla o riego enterrado, cantidad de zonas y manejo) recomienda programadores RainPoint, Hunter y Rain Bird de la tienda y explica en qué se diferencian. Bruno aprobó publicarla sin `noindex` el 26/12/2026. Queda en línea cuando esta carpeta llega a `main`. No muestra precios. Avisa qué modelos están sin stock.

Viene de `selector_programador_riego` en `irrigar-herramientas` (PR 24). Si cambiás algo, hacelo en los dos lugares.

Para verla, abrí `index.html` en el navegador. No necesita servidor ni instalar nada. Las fotos se cargan desde la tienda; sin internet aparece un dibujo.

## Qué recomienda

| Riego | Zonas | En el equipo | Con el celular |
|---|---|---|---|
| Canilla | 1 | RainPoint ITV112-DLS, Rain Bird 1ZEHTMR | Bluetooth: Hunter BTT-101, RainPoint HTV157B. Wi-Fi: kits RainPoint HTV157B y HTV113FRF con hub |
| Canilla | 2 | RainPoint 2 zonas con pantalla | Bluetooth: Hunter BTT-201, RainPoint 2 zonas. Wi-Fi: kits RainPoint HTV210B y HTV213FRF con hub (hoy sin stock: suma el Hunter BTT-201 y lo avisa) |
| Canilla | 3 o 4 | RainPoint ITV405 | No hay modelo: lo avisa y muestra el ITV405 |
| Canilla | Más de 4 | WhatsApp | WhatsApp |
| Enterrado | 1 a 4, 5 o 6, 7 u 8 | Hunter X-Core, Rain Bird ESP-TM2 y Hunter X2 de 4, 6 u 8 | Rain Bird RC2 y Hunter X2 + WAND de 4, 6 u 8, y RainPoint HIC801W de 8 |
| Enterrado | 9 a 12 | Rain Bird ESP-TM2 de 12, Hunter X2 de 14 | Hunter X2 de 14 + WAND, Rain Bird ESP-TM2 de 12 (el módulo LNK2 va aparte) |
| Enterrado | 13 o 14 | Hunter X2 de 14 | Hunter X2 de 14 + WAND |
| Enterrado | Más de 14 | Hunter Pro-C ampliable | WhatsApp |

Los datos salen de la base de datos técnicos de Lab (export de la tienda del 19/12/2026, entregada en el PR 22). Las fotos, los faltantes de stock, la alimentación del Pro-C y el uso interior o exterior del RC2 de 6 y 8 los confirmó Bruno el 26/12/2026 en el PR 24. Lo que la ficha no trae, la página lo dice.

## Falta verificar

- Abrir los enlaces «Ver en la tienda», ver que cada foto sea la del modelo y volver a revisar el stock.
- Que Bruno confirme estos modelos pedidos en la ficha, que no están en la base: Hunter a pila (Nodo), Rain Bird ESP-ME3 y WPX, y un RainPoint de canilla de 4 zonas con Bluetooth o Wi-Fi. No se incluyeron.
- Completar en la ficha: si el X-Core y el Rain Bird 1ZEHTMR tienen conexión.
- Definir si se suma el Hunter Pro-HC (Wi-Fi, 6 y 12 estaciones). Está en la tienda, pero la ficha no indica la alimentación.

## Cambiar un producto o una recomendación

Todo está en `src/productos.js`: arriba los programadores y abajo `RESULTADOS`, con los modelos y la explicación de cada combinación. Las preguntas están en `src/selector.js`. Los tests tienen su propia lista de lo esperado: si cambiás una recomendación, actualizala también ahí.

**El stock no se actualiza solo.** Los modelos agotados están en `SIN_STOCK`, en el mismo archivo. Van al final, con el cartel «Sin stock por ahora» y el botón para consultar por WhatsApp. Si se agotan todos los de una combinación, hay que darle un `agotado` con una alternativa, como en `canilla/2/wifi`: los tests fallan si falta.

## Tests

```bash
npm test
node scripts/recorrido.js capturas
```

`npm test` revisa todas las combinaciones. Si está la base de Lab (ver el README de `asistente_tienda`), también compara nombres, enlaces, zonas y alimentación; si no está, saltea esa prueba y lo informa.

El recorrido pide Playwright con Chromium. Toca todas las respuestas en 390 y 1280 px y revisa errores de consola, textos cortados, fotos (con una imagen de prueba, sin salir a internet), botones de 44 px como mínimo, enlaces, teclado y botón Atrás. Las capturas están en `capturas/`.
