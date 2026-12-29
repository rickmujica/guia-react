import { z } from 'zod'

// Los mismos esquemas que la API del tutorial de NestJS: el front y el back validan igual.
export const ESTADOS = ['postulado', 'entrevista', 'oferta', 'rechazado'] as const
export const Estado = z.enum(ESTADOS)
export type Estado = z.infer<typeof Estado>

export const NuevaPostulacion = z.object({
  empresa: z.string().trim().min(2, 'La empresa tiene que tener al menos 2 letras.'),
  puesto: z.string().trim().min(3, 'El puesto tiene que tener al menos 3 letras.'),
  // Del formulario llega un string: '' es "no sé", y si hay algo, tiene que ser un número
  salarioUsd: z
    .string()
    .trim()
    .transform((texto) => (texto === '' ? null : Number(texto)))
    .pipe(z.number().int('Tiene que ser un número entero.').min(1000, 'Al menos USD 1000.').nullable()),
})

export type Nota = { fecha: string; texto: string }

export type Postulacion = {
  id: number
  empresa: string
  puesto: string
  salarioUsd: number | null
  estado: Estado
  creada: string
  historial: Nota[]
}

export const NOMBRE_ESTADO: Record<Estado, string> = {
  postulado: 'Postulado',
  entrevista: 'Entrevista',
  oferta: 'Oferta',
  rechazado: 'Rechazado',
}
