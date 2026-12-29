import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Next 16: Cache Components. Todo es dinámico salvo lo que marcás con 'use cache',
  // y lo que lee datos del pedido (cookies, searchParams…) va adentro de <Suspense>.
  cacheComponents: true,
  // Next 16.3: los <Link> precargan solo el "App Shell" de cada ruta (lo estático y lo cacheado).
  // create-next-app ya lo trae activado.
  partialPrefetching: true,
  // Rutas tipadas: un <Link href="/postulacionez"> no compila.
  typedRoutes: true,
  // Esta app vive dentro del repo de la guía, que tiene su propio package-lock.json:
  // le decimos a Turbopack que la raíz es esta carpeta.
  turbopack: { root: process.cwd() },
  experimental: {
    // Next 16.5: en `next dev`, las DevTools muestran en qué se fue el tiempo de cada pedido.
    requestInsights: true,
  },
}

export default nextConfig
