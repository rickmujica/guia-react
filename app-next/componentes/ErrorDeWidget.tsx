'use client'

import { catchError, type ErrorInfo } from 'next/error'

// Next 16.3: catchError() arma un error boundary para cualquier parte de la página, sin un
// error.tsx por ruta. Si un widget falla, solo ese widget muestra el error: el resto sigue andando.
// retry() vuelve a pedir al servidor lo que estaba adentro y lo renderiza de nuevo.
function Fallback({ titulo }: { titulo: string }, { error, retry }: ErrorInfo) {
  const mensaje = error instanceof Error ? error.message : String(error)
  return (
    <section className="tarjeta" role="alert">
      <h2>{titulo}</h2>
      <p className="error">No se pudo cargar: {mensaje}</p>
      <button onClick={() => retry()}>Reintentar</button>
    </section>
  )
}

export const ErrorDeWidget = catchError(Fallback)
