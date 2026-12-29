import {
  Body,
  ConflictException,
  Controller,
  Get,
  Headers,
  HttpCode,
  Injectable,
  Logger,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  Sse,
  SseSignal,
  type MessageEvent,
} from '@nestjs/common'
import { Observable, Subject, filter, map, merge, from } from 'rxjs'
import { z } from 'zod'

// ── Esquemas: la validación y los tipos salen del mismo lugar ─────────────────────────────
export const Estado = z.enum(['postulado', 'entrevista', 'oferta', 'rechazado'])
export type Estado = z.infer<typeof Estado>

export const NuevaPostulacion = z.strictObject({
  empresa: z.string().trim().min(2, 'La empresa tiene que tener al menos 2 letras'),
  puesto: z.string().trim().min(3, 'El puesto tiene que tener al menos 3 letras'),
  salarioUsd: z.number().int().min(1000, 'El salario tiene que ser de al menos USD 1000').nullable().default(null),
})
export type NuevaPostulacion = z.infer<typeof NuevaPostulacion>

const CambioDeEstado = z.strictObject({ estado: Estado })
const Id = z.coerce.number().int().positive()
const Filtros = z.object({ estado: Estado.optional() })

export type Postulacion = NuevaPostulacion & { id: number; estado: Estado }

// Lo que viaja por el canal de eventos: cada cambio, con un número que crece
type Evento = { secuencia: number; tipo: 'creada' | 'estado'; postulacion: Postulacion }

// ── Servicio: datos en memoria y un Subject de RxJS que avisa cada cambio ────────────────────
@Injectable()
export class PostulacionesService {
  private readonly logger = new Logger(PostulacionesService.name)
  private readonly postulaciones: Postulacion[] = [
    { id: 1, empresa: 'Nubelia', puesto: 'Frontend React Senior', salarioUsd: 4000, estado: 'entrevista' },
    { id: 2, empresa: 'Delta Pay', puesto: 'Senior Frontend Engineer', salarioUsd: 6000, estado: 'postulado' },
  ]
  private readonly historial: Evento[] = []
  private readonly cambios = new Subject<Evento>()

  listar(estado?: Estado) {
    return estado ? this.postulaciones.filter((p) => p.estado === estado) : this.postulaciones
  }

  crear(datos: NuevaPostulacion) {
    const repetida = this.postulaciones.some(
      (p) => p.empresa.toLowerCase() === datos.empresa.toLowerCase() && p.puesto.toLowerCase() === datos.puesto.toLowerCase(),
    )
    if (repetida) {
      // Nest 12: errorCode viaja en el JSON del error, para que el front decida qué mostrar
      throw new ConflictException(`Ya te postulaste a ${datos.puesto} en ${datos.empresa}`, {
        errorCode: 'POSTULACION_REPETIDA',
      })
    }
    const postulacion: Postulacion = { id: this.postulaciones.length + 1, estado: 'postulado', ...datos }
    this.postulaciones.push(postulacion)
    // Nest 12: un objeto al final del log son parámetros estructurados (en JSON, van en "params")
    this.logger.log('Postulación creada', { id: postulacion.id, empresa: postulacion.empresa })
    this.avisar('creada', postulacion)
    return postulacion
  }

  cambiarEstado(id: number, estado: Estado) {
    const postulacion = this.postulaciones.find((p) => p.id === id)
    if (!postulacion) throw new NotFoundException(`No existe la postulación ${id}`, { errorCode: 'NO_EXISTE' })
    postulacion.estado = estado
    this.avisar('estado', postulacion)
    return postulacion
  }

  /** Los eventos posteriores a `desde` (lo que el cliente se perdió) y después, los nuevos. */
  eventos(desde: number): Observable<Evento> {
    const perdidos = this.historial.filter((e) => e.secuencia > desde)
    return merge(from(perdidos), this.cambios.pipe(filter((e) => e.secuencia > desde)))
  }

  private avisar(tipo: Evento['tipo'], postulacion: Postulacion) {
    const evento = { secuencia: this.historial.length + 1, tipo, postulacion: { ...postulacion } }
    this.historial.push(evento)
    this.cambios.next(evento)
  }
}

// ── Controlador ────────────────────────────────────────────────────────────────────────────
@Controller('postulaciones')
export class PostulacionesController {
  private readonly logger = new Logger(PostulacionesController.name)

  constructor(private readonly servicio: PostulacionesService) {}

  @Get()
  listar(@Query({ schema: Filtros }) { estado }: z.infer<typeof Filtros>) {
    return this.servicio.listar(estado)
  }

  @Post()
  crear(@Body({ schema: NuevaPostulacion }) datos: NuevaPostulacion) {
    return this.servicio.crear(datos)
  }

  @Patch(':id/estado')
  @HttpCode(200)
  cambiarEstado(@Param('id', { schema: Id }) id: number, @Body({ schema: CambioDeEstado }) { estado }: z.infer<typeof CambioDeEstado>) {
    return this.servicio.cambiarEstado(id, estado)
  }

  // Server-Sent Events: el navegador se conecta con `new EventSource('/postulaciones/eventos')`.
  // Si se corta, EventSource se reconecta solo y manda el header Last-Event-ID con el último id
  // que recibió: con eso le mandamos lo que se perdió. Nest 12.8 respeta el `id` que ponemos.
  @Sse('eventos')
  eventos(@Headers('last-event-id') ultimoId: string | undefined, @SseSignal() senal: AbortSignal): Observable<MessageEvent> {
    const desde = Number(ultimoId ?? 0) || 0
    this.logger.log('Cliente conectado', { desde })
    // La señal se aborta cuando el cliente se va: el lugar para liberar recursos
    senal.addEventListener('abort', () => this.logger.log('Cliente desconectado'), { once: true })
    return this.servicio.eventos(desde).pipe(
      map((e) => ({ id: String(e.secuencia), type: e.tipo, data: e.postulacion })),
    )
  }
}

@Module({ controllers: [PostulacionesController], providers: [PostulacionesService] })
export class PostulacionesModule {}
