import { connection } from 'next/server'

type Oferta = { id: string; puesto: string; empresa: string; salario: string }

// Simula una API externa de ofertas que a veces falla (como cualquier API de verdad).
// connection(): esto corre en cada pedido real, nunca en el build ni en un prefetch.
async function pedirOfertas(): Promise<Oferta[]> {
  await connection()
  await new Promise((listo) => setTimeout(listo, 700))
  if (Math.random() < 0.3) throw new Error('la API de ofertas respondió 503')
  return [
    { id: 'a1', puesto: 'Senior React Engineer', empresa: 'Andes Labs', salario: 'USD 4500–5500' },
    { id: 'b2', puesto: 'Frontend Developer (Next.js)', empresa: 'Austral Health', salario: 'USD 3800–4600' },
    { id: 'c3', puesto: 'Fullstack TypeScript', empresa: 'Río Fintech', salario: 'USD 3500–4200' },
  ]
}

export async function Recomendadas() {
  const ofertas = await pedirOfertas()
  return (
    <section className="tarjeta">
      <h2>Ofertas recomendadas</h2>
      <ul className="lista">
        {ofertas.map((o) => (
          <li key={o.id}>
            <span>
              <strong>{o.puesto}</strong> · {o.empresa}
            </span>
            <span className="estado">{o.salario}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
