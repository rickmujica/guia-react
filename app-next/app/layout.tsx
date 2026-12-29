import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { salir } from './acciones'
import { getUsuario } from '@/lib/sesion'
import './globals.css'

export const metadata: Metadata = {
  title: { template: '%s · Tablero de postulaciones', default: 'Tablero de postulaciones' },
  description: 'La app del tutorial de Next.js 16.5 de la guía.',
}

// El layout es estático: entra en el "App Shell" que se precarga. Lo único que depende del
// pedido (el nombre, de la cookie) va en <Suspense>, así no vuelve dinámico todo el layout.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es">
      <body>
        <header className="barra">
          <Link href="/" className="marca">
            📋 Tablero
          </Link>
          <nav>
            <Link href="/postulaciones">Postulaciones</Link>
            <Link href="/postulaciones/nueva">Nueva</Link>
          </nav>
          <Suspense fallback={<span className="usuario">…</span>}>
            <Usuario />
          </Suspense>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}

async function Usuario() {
  const usuario = await getUsuario()
  if (!usuario) return null
  return (
    <form action={salir} className="usuario">
      Hola, <strong>{usuario}</strong> <button type="submit">Salir</button>
    </form>
  )
}
