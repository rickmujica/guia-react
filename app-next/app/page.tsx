import Link from 'next/link'
import { Suspense } from 'react'
import { ErrorDeWidget } from '@/componentes/ErrorDeWidget'
import { Recomendadas } from '@/componentes/Recomendadas'
import { getResumen } from '@/lib/datos'
import { NOMBRE_ESTADO, ESTADOS } from '@/lib/esquemas'
import { requerirUsuario } from '@/lib/sesion'

// Tres tipos de contenido en una página (Cache Components):
// 1. Estático: el título y el link. Va en el HTML del build.
// 2. Cacheado: el resumen ('use cache' en getResumen). Rápido, y se vence con updateTag.
// 3. Dinámico: las recomendadas, que se piden en cada visita y llegan por streaming.
export default function Tablero() {
  return (
    <>
      <h1>Tu búsqueda</h1>
      <Suspense fallback={<ResumenCargando />}>
        <Resumen />
      </Suspense>
      <p>
        <Link href="/postulaciones/nueva">+ Agregar una postulación</Link>
      </p>
      <ErrorDeWidget titulo="Ofertas recomendadas">
        <Suspense fallback={<p className="tarjeta esqueleto">Buscando ofertas para vos…</p>}>
          <Recomendadas />
        </Suspense>
      </ErrorDeWidget>
    </>
  )
}

async function Resumen() {
  const usuario = await requerirUsuario() // cookie: dato del pedido
  const resumen = await getResumen(usuario) // cacheado por usuario
  return (
    <div className="grilla">
      {ESTADOS.map((estado) => (
        <Link key={estado} href={`/postulaciones?estado=${estado}`} className="tarjeta">
          <div className="numero">{resumen[estado]}</div>
          {NOMBRE_ESTADO[estado]}
        </Link>
      ))}
    </div>
  )
}

function ResumenCargando() {
  return (
    <div className="grilla">
      {ESTADOS.map((estado) => (
        <div key={estado} className="tarjeta esqueleto">
          <div className="numero">·</div>
          {NOMBRE_ESTADO[estado]}
        </div>
      ))}
    </div>
  )
}
