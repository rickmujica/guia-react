import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="tarjeta">
      <h1>No existe</h1>
      <p>
        Esa postulación no está en tu tablero. <Link href="/postulaciones">Ver todas</Link>
      </p>
    </section>
  )
}
