import 'server-only'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Postulacion } from './esquemas'

// Una "base de datos" en un archivo JSON, una lista por usuario, para no instalar nada.
// En un proyecto real esto sería Postgres con Prisma o Drizzle, o la API de NestJS del otro tutorial.
// La demora simula la red: así se ve qué partes de la página esperan datos y cuáles no.
const carpeta = join(process.cwd(), '.datos')
const archivo = join(carpeta, 'postulaciones.json')
const demora = (ms: number) => new Promise((listo) => setTimeout(listo, ms))

type Base = Record<string, Postulacion[]>

async function leerBase(): Promise<Base> {
  try {
    return JSON.parse(await readFile(archivo, 'utf8'))
  } catch {
    return {}
  }
}

async function guardarBase(base: Base) {
  await mkdir(carpeta, { recursive: true })
  await writeFile(archivo, JSON.stringify(base, null, 2))
}

/** Las postulaciones de un usuario. Un usuario nuevo arranca con las de ejemplo. */
export async function leerPostulaciones(usuario: string): Promise<Postulacion[]> {
  await demora(400)
  const base = await leerBase()
  if (base[usuario]) return base[usuario]
  const semilla: Postulacion[] = JSON.parse(await readFile(join(process.cwd(), 'datos/semilla.json'), 'utf8'))
  return semilla
}

/** Aplica un cambio a las postulaciones de un usuario y lo guarda. */
export async function modificarPostulaciones(usuario: string, cambio: (lista: Postulacion[]) => Postulacion[]) {
  await demora(300)
  const base = await leerBase()
  base[usuario] = cambio(base[usuario] ?? (await leerPostulaciones(usuario)))
  await guardarBase(base)
  return base[usuario]
}
