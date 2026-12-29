import { crearApp } from './app.js'

// Simula un front: escucha los eventos de la API mientras otra pestaña crea y mueve postulaciones.
// En el navegador esto es `new EventSource(url)`; acá leemos el stream con fetch para ver los bytes.
const app = await crearApp()
await app.listen(0)
const url = await app.getUrl()

/** Se conecta al stream de eventos e imprime cada uno. Devuelve una función para cortar. */
async function escuchar(nombre: string, ultimoId?: string) {
  const corte = new AbortController()
  const respuesta = await fetch(`${url}/postulaciones/eventos`, {
    headers: ultimoId ? { 'Last-Event-ID': ultimoId } : {},
    signal: corte.signal,
  })
  console.log(`[${nombre}] conectado: ${respuesta.status} ${respuesta.headers.get('content-type')}`)
  const lector = respuesta.body!.pipeThrough(new TextDecoderStream()).getReader()
  void (async () => {
    let pendiente = ''
    try {
      for (let r = await lector.read(); !r.done; r = await lector.read()) {
        pendiente += r.value
        const mensajes = pendiente.split('\n\n')
        pendiente = mensajes.pop() ?? ''
        for (const mensaje of mensajes) console.log(`[${nombre}] ${mensaje.trim().replaceAll('\n', ' | ')}`)
      }
    } catch {} // lo cortamos nosotros
  })()
  return () => corte.abort()
}

const espera = (ms: number) => new Promise((listo) => setTimeout(listo, ms))
// Los pedidos que hace el front, como los haría el navegador desde la misma página
const pedir = (metodo: string, ruta: string, body: unknown) =>
  fetch(`${url}${ruta}`, {
    method: metodo,
    headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
    body: JSON.stringify(body),
  }).then(async (r) => console.log(`${metodo} ${ruta} → ${r.status} ${await r.text()}`))

const cortar = await escuchar('pestaña 1')
await pedir('POST', '/postulaciones', { empresa: 'Pagos Sur', puesto: 'React Native Developer', salarioUsd: 3200 })
await pedir('PATCH', '/postulaciones/1/estado', { estado: 'oferta' })
await espera(50)

console.log('\n— Se corta el wifi de la pestaña 1 (el último id que vio fue 2) —\n')
cortar()
await espera(50)
await pedir('PATCH', '/postulaciones/3/estado', { estado: 'entrevista' })

// EventSource se reconecta solo y manda Last-Event-ID: la API le reenvía lo que se perdió
const cortarDeNuevo = await escuchar('pestaña 1 reconectada', '2')
await espera(50)
cortarDeNuevo()
await espera(50)

// Apagado prolijo: cierra conexiones y corre los hooks de los módulos
await app.close()
console.log('\nAPI cerrada')
