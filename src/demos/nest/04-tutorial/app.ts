import { ConsoleLogger, Module, StandardSchemaValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { ExpressAdapter } from '@nestjs/platform-express'
import { PostulacionesModule } from './postulaciones.js'

@Module({ imports: [PostulacionesModule] })
class AppModule {}

export async function crearApp() {
  // Nest 12.6: el tipo de la app sale del adaptador. `app` ya es NestExpressApplication,
  // sin escribir NestFactory.create<NestExpressApplication>(…)
  const app = await NestFactory.create(AppModule, new ExpressAdapter(), {
    // En producción: new ConsoleLogger({ json: true }) y cada log sale como una línea de JSON
    logger: new ConsoleLogger({ colors: false }),
  })

  // Solo existe en la app de Express: por eso importa que el tipo se infiera bien
  app.useBodyParser('json', { limit: '10kb' })

  // Nest 12.1: cabeceras de seguridad (las mismas que helmet) sin instalar nada
  app.useSecurityHeaders()
  // Nest 12.1: rechaza POST, PATCH y DELETE que el navegador marca como de otro sitio (CSRF).
  // Los fronts de desarrollo son de confianza: Next (3000) y Vite (5173). La API va en el 4000.
  const fronts = ['http://localhost:3000', 'http://localhost:5173']
  app.enableCsrfProtection({ trustedOrigins: fronts })
  app.enableCors({ origin: fronts, credentials: true })

  // Nest 12: valida con el esquema de Zod de cada parámetro ({ schema })
  app.useGlobalPipes(new StandardSchemaValidationPipe())
  app.enableShutdownHooks()
  return app
}
