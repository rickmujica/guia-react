import type { Metadata } from 'next'
import { navigation } from 'next/cache'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { agregarNota } from '../acciones'
import { CambiarEstado } from './CambiarEstado'
import { getPostulacion, getPostulaciones } from '@/lib/datos'
import { requerirUsuario } from '@/lib/sesion'

export const metadata: Metadata = { title: 'Postulación' }

type Params = PageProps<'/postulaciones/[id]'>['params']

export default function Page({ params }: PageProps<'/postulaciones/[id]'>) {
  return (
    <>
      <p>
        <Link href="/postulaciones">← Todas</Link>
      </p>
      <Suspense fallback={<p className="tarjeta esqueleto">Cargando postulación…</p>}>
        <Detalle params={params} />
      </Suspense>
      {/* Este fallback entra en el prefetch; el historial, no (ver navigation() abajo) */}
      <Suspense fallback={<p className="tarjeta esqueleto">Cargando historial…</p>}>
        <Historial params={params} />
      </Suspense>
      <Suspense fallback={null}>
        <SiguientePendiente params={params} />
      </Suspense>
    </>
  )
}

async function leerId(params: Params) {
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()
  return id
}

async function Detalle({ params }: { params: Params }) {
  const usuario = await requerirUsuario()
  const postulacion = await getPostulacion(usuario, await leerId(params))
  if (!postulacion) notFound()
  return (
    <section className="tarjeta">
      <h1>
        {postulacion.puesto} · {postulacion.empresa}
      </h1>
      <p>{postulacion.salarioUsd ? `USD ${postulacion.salarioUsd} por mes` : 'Salario sin informar'}</p>
      <CambiarEstado id={postulacion.id} estado={postulacion.estado} />
    </section>
  )
}

// Next 16.4: navigation() deja lo que sigue AFUERA de los prefetch de los <Link>.
// El historial puede ser largo y casi nadie lo mira: que se pida recién cuando entrás a la página.
// (Un <Link prefetch="navigation">, Next 16.5, sí lo precarga: ver SiguientePendiente.)
async function Historial({ params }: { params: Params }) {
  await navigation()
  const usuario = await requerirUsuario()
  const id = await leerId(params)
  const postulacion = await getPostulacion(usuario, id)
  if (!postulacion) return null
  return (
    <section className="tarjeta">
      <h2>Historial</h2>
      <ul className="lista historial">
        {postulacion.historial.toReversed().map((nota) => (
          <li key={nota.fecha + nota.texto}>
            <time dateTime={nota.fecha}>{new Date(nota.fecha).toLocaleString('es-PY', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Asuncion' })}</time>
            {nota.texto}
          </li>
        ))}
      </ul>
      {/* bind: la acción recibe el id primero y el FormData después */}
      <form action={agregarNota.bind(null, id)} className="campos">
        <label>
          Agregar una nota
          <input name="texto" placeholder="Ej.: me escribió el recruiter" required />
        </label>
        <button type="submit">Agregar</button>
      </form>
    </section>
  )
}

// El botón que casi seguro vas a tocar después: prefetch="navigation" (Next 16.5) precarga
// TODO lo de la página siguiente, incluso lo que está detrás de await navigation().
async function SiguientePendiente({ params }: { params: Params }) {
  const usuario = await requerirUsuario()
  const id = await leerId(params)
  const pendientes = await getPostulaciones(usuario, 'postulado')
  const siguiente = pendientes.find((p) => p.id !== id)
  if (!siguiente) return null
  return (
    <Link href={`/postulaciones/${siguiente.id}`} prefetch="navigation" className="siguiente">
      Siguiente sin respuesta: {siguiente.puesto} · {siguiente.empresa} →
    </Link>
  )
}
