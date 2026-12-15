# Cosalka · Nutragen

Tienda online de Nutragen (Cosalka International): landing con hero de video y frasco 3D, tienda, fichas de producto, carrito, checkout y confirmación de pedido.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 · Radix UI · framer-motion · Lenis (smooth scroll)
- three.js / @react-three/fiber + drei (frasco 3D en `public/models/white_mesh.glb`)
- zustand (carrito persistido en `localStorage`)

## Desarrollo

```bash
bun install      # o npm install
bun run dev      # http://localhost:3000
bun run build && bun run start
```

## Rutas

| Ruta | Componente |
| --- | --- |
| `/` | `components/cosalka/LandingPage` |
| `/tienda` | `components/store/StoreHome` |
| `/producto/[slug]` | `components/store/StoreProduct` |
| `/nosotros`, `/faq`, `/contacto` | `StoreAbout`, `StoreFaq`, `StoreContact` |
| `/carrito`, `/checkout`, `/confirmacion` | `StoreCart`, `StoreCheckout`, `StoreConfirm` |
| `GET /api/products` | catálogo en `src/lib/catalog-seed.ts` |
| `GET/POST /api/orders` | recalcula el total en servidor y devuelve un `orderId` |

Los textos de la marca están centralizados en `src/lib/cosalka/content.ts` y la lógica de envíos en `src/lib/cosalka/store.ts`.

## Pendiente para producción

- `/api/orders` no persiste pedidos (contador en memoria): conectar una base de datos.
- Los métodos de pago (Google Pay / Apple Pay / tarjeta) son hojas de demostración (`components/store/payments/DemoSheets.tsx`): integrar una pasarela real.
