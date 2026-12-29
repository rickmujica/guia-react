import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { leerPostulaciones } from './db'
import { ESTADOS, type Estado } from './esquemas'

// Las lecturas, cacheadas con 'use cache' (Next 16). El usuario llega como argumento, así que
// es parte de la clave de la caché: cada usuario tiene sus entradas.
// Todas llevan la etiqueta `postulaciones-<usuario>`: cuando una Server Action cambia algo,
// updateTag() con esa etiqueta las vence a todas juntas.
export const etiqueta = (usuario: string) => `postulaciones-${usuario}`

export async function getPostulaciones(usuario: string, estado?: Estado) {
  'use cache'
  cacheLife('hours')
  cacheTag(etiqueta(usuario))
  const lista = await leerPostulaciones(usuario)
  return (estado ? lista.filter((p) => p.estado === estado) : lista).toSorted((a, b) => b.creada.localeCompare(a.creada))
}

export async function getPostulacion(usuario: string, id: number) {
  'use cache'
  cacheLife('hours')
  cacheTag(etiqueta(usuario), `${etiqueta(usuario)}-${id}`)
  const lista = await leerPostulaciones(usuario)
  return lista.find((p) => p.id === id) ?? null
}

/** Cuántas hay en cada estado, para el tablero. */
export async function getResumen(usuario: string) {
  'use cache'
  cacheLife('hours')
  cacheTag(etiqueta(usuario))
  const lista = await leerPostulaciones(usuario)
  return Object.fromEntries(ESTADOS.map((e) => [e, lista.filter((p) => p.estado === e).length])) as Record<Estado, number>
}
