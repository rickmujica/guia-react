# Tablero de postulaciones

La app del tutorial de la [guía de Next.js](../README.md#guía-de-nextjs): un tablero para llevar tu búsqueda laboral, hecho con **Next.js 16.5** (React 19.3, App Router, Turbopack) y Zod.

Usa lo nuevo de Next 16: Cache Components (`'use cache'`, `cacheLife`, `cacheTag`), Server Actions con `updateTag` y `refresh()`, `proxy.ts`, `catchError` (16.3), `navigation()` (16.4), `<Link prefetch="navigation">` y Request Insights (16.5).

## Correrla

Necesitás Node 20.9 o superior.

```bash
npm install
npm run dev                  # http://localhost:3000, con recarga
npm run build && npm start   # producción: acá funcionan los prefetch
```

Para entrar, **cualquier nombre**. Cada nombre tiene sus propias postulaciones: arranca con las de `datos/semilla.json`, y lo que cambiás se guarda en `.datos/postulaciones.json` (ignorado por git; borralo para empezar de cero).

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. Con `experimental.requestInsights`, las DevTools de Next muestran en qué se fue el tiempo de cada pedido |
| `npm run build` / `npm start` | Build y servidor de producción |
| `npm run analizar` | Build con el reporte de bundles (`next build --analyze`) |
| `npm run typecheck` | Genera los tipos de las rutas y chequea con TypeScript |

## Estructura

```text
proxy.ts                     Manda a /entrar a quien no tiene la cookie de sesión
next.config.ts               cacheComponents, partialPrefetching, typedRoutes, requestInsights
lib/
  esquemas.ts                Tipos y validación con Zod
  db.ts                      La "base": un JSON en .datos/, con demora a propósito
  datos.ts                   Lecturas cacheadas con 'use cache' y cacheTag
  sesion.ts                  getUsuario() y requerirUsuario() (cookie)
componentes/
  Recomendadas.tsx           Un widget que a veces falla (API simulada)
  ErrorDeWidget.tsx          Su error boundary, con catchError()
app/
  layout.tsx                 Layout estático; el nombre del usuario en <Suspense>
  page.tsx                   El tablero: estático, cacheado y dinámico en una página
  acciones.ts                Entrar y salir (Server Actions)
  entrar/page.tsx
  postulaciones/
    page.tsx                 La lista, con filtros en la URL
    error.tsx                Error boundary de la ruta, con retry()
    acciones.ts              crearPostulacion, cambiarEstado, agregarNota (updateTag, refresh)
    nueva/                   El formulario (useActionState)
    [id]/                    El detalle: navigation(), prefetch="navigation" y useOptimistic
```

`AGENTS.md` lo crea `create-next-app` (y lo mantiene `next dev`): le indica a los agentes de IA que lean la documentación de esta versión en `node_modules/next/dist/docs/`.
