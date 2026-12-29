import { NextResponse, type NextRequest } from 'next/server'

// Next 16: lo que antes era middleware.ts ahora es proxy.ts, y corre en Node.js.
// Corre antes de cada pedido: ideal para chequeos rápidos y optimistas, como "¿tiene la cookie?".
// No es el lugar para validar la sesión contra la base: eso va en el servidor, cerca de los datos.
export function proxy(request: NextRequest) {
  const tieneSesion = request.cookies.has('usuario')
  if (!tieneSesion) {
    const entrar = new URL('/entrar', request.url)
    entrar.searchParams.set('desde', request.nextUrl.pathname)
    return NextResponse.redirect(entrar)
  }
  return NextResponse.next()
}

export const config = {
  // Todo menos /entrar, los archivos de Next y los estáticos
  matcher: ['/((?!entrar|_next/static|_next/image|favicon.ico).*)'],
}
