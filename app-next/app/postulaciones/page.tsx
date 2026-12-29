import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { getPostulaciones } from '@/lib/datos'
import { Estado, ESTADOS, NOMBRE_ESTADO } from '@/lib/esquemas'
import { requerirUsuario } from '@/lib/sesion'

export const metadata: Metadata = { title: 'Postulaciones' }

export default function Page({ searchParams }: PageProps<'/postulaciones'>) {
  return (
    <>
      <h1>Postulaciones</h1>
      {/* El título va en el App Shell (se precarga). La lista depende de la cookie y de ?estado= */}
      <Suspense fallback={<p className="tarjeta esqueleto">Cargando postulaciones…</p>}>
        <Lista searchParams={searchParams} />
      </Suspense>
    </>
  )
}

async function Lista({ searchParams }: Pick<PageProps<'/postulaciones'>, 'searchParams'>) {
  const usuario = await requerirUsuario()
  const { estado } = await searchParams
  const filtro = Estado.safeParse(estado).data // un estado inválido en la URL = sin filtro
  const postulaciones = await getPostulaciones(usuario, filtro)

  return (
    <>
      <nav className="filtros" aria-label="Filtrar por estado">
        <Link href="/postulaciones" aria-current={!filtro ? 'page' : undefined}>
          Todas
        </Link>
        {ESTADOS.map((e) => (
          <Link key={e} href={`/postulaciones?estado=${e}`} aria-current={filtro === e ? 'page' : undefined}>
            {NOMBRE_ESTADO[e]}
          </Link>
        ))}
      </nav>
      <section className="tarjeta">
        {postulaciones.length === 0 ? (
          <p>No hay postulaciones acá todavía.</p>
        ) : (
          <ul className="lista">
            {postulaciones.map((p) => (
              <li key={p.id}>
                <Link href={`/postulaciones/${p.id}`}>
                  <strong>{p.puesto}</strong> · {p.empresa}
                </Link>
                <span className={`estado estado--${p.estado}`}>{NOMBRE_ESTADO[p.estado]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
