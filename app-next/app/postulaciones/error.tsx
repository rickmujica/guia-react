'use client'

// error.tsx: el error boundary de toda la ruta /postulaciones (y sus hijas).
// Next 16.3: retry() vuelve a pedir los datos al servidor; reset() solo re-renderiza.
export default function ErrorDePostulaciones({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="tarjeta" role="alert">
      <h1>Algo salió mal</h1>
      <p className="error">{error instanceof Error ? error.message : 'Error desconocido'}</p>
      <button onClick={() => retry()}>Reintentar</button>
    </section>
  )
}
