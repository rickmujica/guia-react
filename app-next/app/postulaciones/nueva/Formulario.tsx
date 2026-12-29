'use client'

import { useActionState } from 'react'
import { crearPostulacion, type EstadoFormulario } from '../acciones'

// useActionState (React 19): la Server Action recibe el estado anterior y el FormData,
// y lo que devuelve es el estado nuevo (acá, los errores). pendiente = se está enviando.
// Funciona sin JavaScript: el <form> hace un POST común y Next corre la acción igual.
export function Formulario() {
  const [estado, accion, pendiente] = useActionState<EstadoFormulario, FormData>(crearPostulacion, {})

  return (
    <form action={accion} className="campos">
      <label>
        Empresa
        <input name="empresa" defaultValue={estado.valores?.empresa} required />
        {estado.errores?.empresa && <span className="error">{estado.errores.empresa[0]}</span>}
      </label>
      <label>
        Puesto
        <input name="puesto" defaultValue={estado.valores?.puesto} required />
        {estado.errores?.puesto && <span className="error">{estado.errores.puesto[0]}</span>}
      </label>
      <label>
        Salario mensual en USD (opcional)
        <input name="salarioUsd" inputMode="numeric" defaultValue={estado.valores?.salarioUsd} />
        {estado.errores?.salarioUsd && <span className="error">{estado.errores.salarioUsd[0]}</span>}
      </label>
      <button type="submit" disabled={pendiente}>
        {pendiente ? 'Guardando…' : 'Guardar'}
      </button>
    </form>
  )
}
