# Calculadora de bomba para piscina

Página para clientes. Con el largo, el ancho y la profundidad media de una pileta rectangular calcula los litros y muestra las bombas Vulcano de ese rango. Bruno aprobó publicarla sin `noindex` el 26/12/2026. Queda en línea cuando esta carpeta llega a `main`.

Viene de `calculadora_bomba_piscina` en `irrigar-herramientas` (PR 15). Si cambiás algo, hacelo en los dos lugares.

Para verla, abrí `index.html` en el navegador. No necesita servidor ni instalar nada. Las fotos se cargan desde la tienda.

| Litros | Bombas |
|---|---|
| Hasta 50.000 | BAS 50 y BAE 50 |
| Más de 50.000 y hasta 80.000 | BAE 75 |
| Más de 80.000 y hasta 130.000 | BAT 100, BAE 100 y BAP 100 |
| Más de 130.000 | Ninguna: deriva a WhatsApp |

- **Litros:** largo × ancho × profundidad media × 1.000. El caudal de referencia es litros ÷ 8. El rango se elige con el volumen sin redondear; se redondea solo para mostrarlo. Si el redondeo oculta que se pasó un límite, la pantalla y el mensaje de WhatsApp dicen «más de 130.000 litros» (o 50.000, u 80.000).
- **En el límite exacto** queda en el rango de abajo y aparece el aviso para consultar.
- **Más de 30 m, o de 4 m de profundidad:** pide confirmar que la medida está en metros.

## De dónde salen los datos

| Bomba | Potencia | Caudal máximo | Altura máxima |
|---|---|---|---|
| BAS 50 | 1/2 HP | 12.600 l/h (12,6 m³/h) | 11 m |
| BAE 50 | 1/2 HP | 16.700 l/h (16,7 m³/h) | 11 m |
| BAE 75 | 3/4 HP | 19.300 l/h (19,3 m³/h) | 13 m |
| BAT 100 | 1 HP | 18.300 l/h (18,3 m³/h) | 14 m |
| BAE 100 | 1 HP | 21.800 l/h (21,8 m³/h) | 14 m |
| BAP 100 | 1 HP | 22.100 l/h (22,1 m³/h) | 14 m |

Son los valores de las fichas de la tienda, tomados de la base de datos técnicos de Lab (export del 19/12/2026, entregada en el PR 22). Las fichas publican unas el caudal en l/h y otras en m³/h; acá van siempre los dos.

## Falta verificar

- Ver que la foto de cada bomba sea la correcta: se carga desde la tienda y en las capturas aparece el dibujo de reemplazo.
- Abrir los seis enlaces «Ver en la tienda» y revisar el stock.
- Confirmar los litros de cada rango contra la tabla de filtros de Vulcano. El modelo de filtro no está en la base, así que la página no lo nombra.

## Cambiar un producto

Todo está en `src/productos.js`, sin precios ni costos. Si cambiás un caudal, revisá también `clave` y `DIFERENCIAS`, que explican qué cambia entre un modelo y otro. **El stock no se actualiza solo:** si una bomba se queda sin stock, poné `conStock: false`. La tarjeta sigue apareciendo, con «Consultá disponibilidad por WhatsApp».

## Tests

```bash
npm test
```
