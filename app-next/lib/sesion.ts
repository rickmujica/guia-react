import 'server-only'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Una "sesión" de mentira: el nombre que escribiste al entrar, en una cookie.
// Alcanza para ver cómo se combinan datos por usuario con la caché.
// Para auth de verdad: Auth.js, Clerk, Better Auth o una cookie firmada por tu backend.
export const COOKIE_USUARIO = 'usuario'

/** Lee la cookie. Es un dato del pedido: el componente que la llame va dentro de <Suspense>. */
export async function getUsuario(): Promise<string | null> {
  return (await cookies()).get(COOKIE_USUARIO)?.value ?? null
}

/** Para las páginas y acciones que necesitan sesión. proxy.ts ya hizo un chequeo rápido, pero
 * el chequeo de verdad va acá, cerca de los datos (el proxy se puede saltear con un matcher mal escrito). */
export async function requerirUsuario(): Promise<string> {
  const usuario = await getUsuario()
  if (!usuario) redirect('/entrar')
  return usuario
}
