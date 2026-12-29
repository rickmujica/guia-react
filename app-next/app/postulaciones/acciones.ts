'use server'

import { refresh, updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { etiqueta } from '@/lib/datos'
import { modificarPostulaciones } from '@/lib/db'
import { Estado, NuevaPostulacion, type Postulacion } from '@/lib/esquemas'
import { requerirUsuario } from '@/lib/sesion'

// Server Actions: corren en el servidor, se llaman desde el navegador.
// Cada una valida lo que llega (es un endpoint público, aunque no lo parezca),
// chequea la sesión, cambia los datos y avisa a la caché.

export type EstadoFormulario = {
  errores?: Partial<Record<'empresa' | 'puesto' | 'salarioUsd', string[]>>
  valores?: Record<string, string>
  mensaje?: string
}

export async function crearPostulacion(_anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const usuario = await requerirUsuario()
  const valores = {
    empresa: String(formData.get('empresa') ?? ''),
    puesto: String(formData.get('puesto') ?? ''),
    salarioUsd: String(formData.get('salarioUsd') ?? ''),
  }
  const resultado = NuevaPostulacion.safeParse(valores)
  if (!resultado.success) {
    // Devolvemos los errores y lo que escribió, para no borrarle el formulario
    return { errores: z.flattenError(resultado.error).fieldErrors, valores }
  }

  let nueva: Postulacion | undefined
  await modificarPostulaciones(usuario, (lista) => {
    const ahora = new Date().toISOString()
    nueva = {
      id: Math.max(0, ...lista.map((p) => p.id)) + 1,
      ...resultado.data,
      estado: 'postulado',
      creada: ahora,
      historial: [{ fecha: ahora, texto: 'Postulación cargada en el tablero' }],
    }
    return [...lista, nueva]
  })

  // Next 16: updateTag vence YA todo lo cacheado con esa etiqueta (la lista, el resumen…).
  // La página a la que redirigimos lee los datos nuevos: "read your own writes".
  updateTag(etiqueta(usuario))
  redirect(`/postulaciones/${nueva!.id}`)
}

export async function cambiarEstado(id: number, estado: Estado) {
  const usuario = await requerirUsuario()
  const valido = Estado.parse(estado)
  await modificarPostulaciones(usuario, (lista) =>
    lista.map((p) =>
      p.id === id && p.estado !== valido
        ? { ...p, estado: valido, historial: [...p.historial, { fecha: new Date().toISOString(), texto: `Pasó a ${valido}` }] }
        : p,
    ),
  )
  updateTag(etiqueta(usuario))
}

export async function agregarNota(id: number, formData: FormData) {
  const usuario = await requerirUsuario()
  const texto = String(formData.get('texto') ?? '').trim()
  if (!texto) return
  await modificarPostulaciones(usuario, (lista) =>
    lista.map((p) => (p.id === id ? { ...p, historial: [...p.historial, { fecha: new Date().toISOString(), texto }] } : p)),
  )
  updateTag(`${etiqueta(usuario)}-${id}`)
  // refresh() vuelve a renderizar la página actual sin tocar otras entradas de la caché
  refresh()
}
