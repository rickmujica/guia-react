import type { Metadata } from 'next'
import { Formulario } from './Formulario'

export const metadata: Metadata = { title: 'Nueva postulación' }

// Toda la página es estática: el formulario es un Client Component que llama a una Server Action.
export default function Page() {
  return (
    <section className="tarjeta">
      <h1>Nueva postulación</h1>
      <Formulario />
    </section>
  )
}
