'use server'

import type { Route } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_USUARIO } from '@/lib/sesion'

// Server Actions de la sesión. 'use server' arriba del archivo: cada función exportada
// se puede llamar desde el navegador (por ejemplo, como action de un <form>).

export async function entrar(formData: FormData) {
  const nombre = String(formData.get('nombre') ?? '').trim().toLowerCase()
  const desde = String(formData.get('desde') ?? '/')
  if (nombre.length < 2) redirect('/entrar?error=nombre')
  ;(await cookies()).set(COOKIE_USUARIO, nombre, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 })
  // Solo rutas internas: que nadie use ?desde= para mandarte a otro sitio
  redirect((desde.startsWith('/') && !desde.startsWith('//') ? desde : '/') as Route)
}

export async function salir() {
  ;(await cookies()).delete(COOKIE_USUARIO)
  redirect('/entrar')
}
