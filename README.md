# Sushi Maki — menú y pedidos en línea

Menú digital de Sushi Maki (Calpulalpan, Tlax.). El cliente elige sucursal, arma su carrito y el pedido se envía por WhatsApp al número de esa sucursal, para recoger en el restaurante o con entrega a domicilio.

Hecho con Next.js 16, React 19 y Tailwind CSS 4.

## Desarrollo

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## Dónde cambiar los datos

| Qué | Archivo |
| --- | --- |
| Sucursales (nombre, dirección, mapa, WhatsApp) y datos de transferencia | `utils/sucursales.ts` |
| Tarifas de envío por colonia y horario | `utils/delivery.ts` |
| Menú (categorías, platillos, precios) | `mock/menu.json` |
| Redes sociales | `components/SocialMedia.tsx` |

### Tarifas de envío

`utils/delivery.ts` define dos horarios (1:00–6:00 p.m. y 6:00–8:00 p.m.) y el costo de cada colonia. Cada colonia tiene un costo `day` y, si cambia por la noche, un costo `night`; sin `night` se cobra el de día. El horario vigente se calcula con la hora de la Ciudad de México. Fuera de horario se cobra la tarifa de día y se avisa al cliente. Si la colonia no está en la lista, el cliente puede escribirla y el envío queda "por confirmar" en el mensaje.

## Rutas

- `/` — selección de sucursal.
- `/[sucursal]` — menú y carrito (`/centro`, `/calvario`), generadas en build desde `utils/sucursales.ts`.
