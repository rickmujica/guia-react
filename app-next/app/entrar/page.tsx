import type { Metadata } from 'next'
import { Suspense } from 'react'
import { entrar } from '../acciones'

export const metadata: Metadata = { title: 'Entrar' }

export default function Page({ searchParams }: PageProps<'/entrar'>) {
  return (
    <section className="tarjeta">
      <h1>Entrar</h1>
      <p>Es una sesión de mentira: escribí cualquier nombre. Cada nombre tiene sus propias postulaciones.</p>
      {/* searchParams es un dato del pedido: lo que lo lee va en <Suspense> */}
      <Suspense fallback={<p className="esqueleto">Cargando…</p>}>
        <Formulario searchParams={searchParams} />
      </Suspense>
    </section>
  )
}

async function Formulario({ searchParams }: Pick<PageProps<'/entrar'>, 'searchParams'>) {
  const { desde = '/', error } = await searchParams
  return (
    <form action={entrar} className="campos">
      <input type="hidden" name="desde" value={String(desde)} />
      <label>
        Tu nombre
        <input name="nombre" required minLength={2} autoFocus placeholder="ana" />
      </label>
      {error && <p className="error">El nombre tiene que tener al menos 2 letras.</p>}
      <button type="submit">Entrar</button>
    </form>
  )
}
