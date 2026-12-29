'use client'

import { startTransition, useOptimistic } from 'react'
import { cambiarEstado } from '../acciones'
import { ESTADOS, NOMBRE_ESTADO, type Estado } from '@/lib/esquemas'

// useOptimistic (React 19): el select muestra el estado nuevo al instante, mientras la Server
// Action guarda. Cuando termina, updateTag() trae los datos nuevos del servidor y el valor
// optimista se reemplaza por el real (si falla, vuelve solo al anterior).
export function CambiarEstado({ id, estado }: { id: number; estado: Estado }) {
  const [optimista, setOptimista] = useOptimistic(estado)

  function cambiar(nuevo: Estado) {
    startTransition(async () => {
      setOptimista(nuevo)
      await cambiarEstado(id, nuevo)
    })
  }

  return (
    <label className={optimista !== estado ? 'pendiente' : undefined}>
      Estado
      <select value={optimista} onChange={(e) => cambiar(e.target.value as Estado)}>
        {ESTADOS.map((e) => (
          <option key={e} value={e}>
            {NOMBRE_ESTADO[e]}
          </option>
        ))}
      </select>
    </label>
  )
}
