import type { GuideDef, PartDef } from './types'

import Novedades from '../content/next/00-empeza-aca/novedades.mdx'
import Bienvenida from '../content/next/00-empeza-aca/bienvenida.mdx'
import Rutas from '../content/next/01-app-router/rutas.mdx'
import CacheComponents from '../content/next/02-datos/cache-components.mdx'
import Mutaciones from '../content/next/02-datos/mutaciones.mdx'
import Navegacion from '../content/next/02-datos/navegacion.mdx'
import Errores from '../content/next/02-datos/errores.mdx'
import TutorialProyecto from '../content/next/03-tutorial/tutorial-proyecto.mdx'
import TutorialListas from '../content/next/03-tutorial/tutorial-listas.mdx'
import TutorialFormularios from '../content/next/03-tutorial/tutorial-formularios.mdx'
import TutorialDetalle from '../content/next/03-tutorial/tutorial-detalle.mdx'
import Chuleta from '../content/next/04-repaso/chuleta.mdx'

const partDefs: PartDef[] = [
  {
    id: 'empeza-aca',
    title: 'Empezá acá',
    intro: 'Qué trae la última versión de Next.js, y cómo está armada la guía y su app de ejemplo.',
    chapters: [
      {
        slug: 'novedades',
        title: 'Funcionalidades de la nueva versión',
        summary: 'Next.js 16.5.3 (17/12/2026): builds más rápidos, caché entre deploys, prefetch="navigation", Request Insights, y lo de la 16.0 a la 16.4.',
        since: 'Next 16.5',
        Content: Novedades,
      },
      {
        slug: 'bienvenida',
        title: 'Cómo usar esta guía',
        summary: 'Por qué Next.js, la app del tutorial y cómo correrla.',
        Content: Bienvenida,
      },
    ],
  },
  {
    id: 'app-router',
    title: 'Parte 1 · El App Router',
    intro: 'Carpetas que son rutas, layouts, páginas, links, metadatos y proxy.ts.',
    chapters: [
      {
        slug: 'rutas',
        title: 'Rutas, layouts y páginas',
        summary: 'Los archivos especiales, rutas dinámicas, params como promesa, PageProps, Link y proxy.ts.',
        since: 'Next 16.0',
        Content: Rutas,
      },
    ],
  },
  {
    id: 'datos',
    title: 'Parte 2 · Datos, caché y navegación',
    intro: 'El modelo de Next 16: contenido estático, cacheado y dinámico, cómo se actualiza y qué se precarga.',
    chapters: [
      {
        slug: 'cache-components',
        title: 'Cache Components',
        summary: "Estático, cacheado y dinámico: 'use cache', cacheLife, cacheTag, Suspense y Partial Prerendering.",
        since: 'Next 16.0',
        Content: CacheComponents,
      },
      {
        slug: 'mutaciones',
        title: 'Server Actions y revalidación',
        summary: 'updateTag, revalidateTag, revalidatePath y refresh, formularios con useActionState y bind.',
        since: 'Next 16.0',
        Content: Mutaciones,
      },
      {
        slug: 'navegacion',
        title: 'Prefetch y navegación instantánea',
        summary: 'Partial Prefetching, navigation(), prefetch="navigation", prefetch(), connection() e instant.',
        since: 'Next 16.5',
        Content: Navegacion,
      },
      {
        slug: 'errores',
        title: 'Errores: error.tsx y catchError',
        summary: 'notFound(), error boundaries por ruta y por componente, y retry().',
        since: 'Next 16.3',
        Content: Errores,
      },
    ],
  },
  {
    id: 'tutorial',
    title: 'Parte 3 · Tutorial: tablero de postulaciones',
    intro: 'Una app real, paso a paso, con lo nuevo de Next 16: el código es el de app-next/.',
    chapters: [
      {
        slug: 'tutorial-proyecto',
        title: 'Tutorial 1: el proyecto, los datos y la sesión',
        summary: 'create-next-app, next.config, la capa de datos, la sesión con cookies, proxy.ts y un layout estático.',
        since: 'Next 16.5',
        Content: TutorialProyecto,
      },
      {
        slug: 'tutorial-listas',
        title: 'Tutorial 2: el tablero y la lista',
        summary: "Lecturas cacheadas por usuario, los tres tipos de contenido en una página y un widget con catchError.",
        since: 'Next 16.3',
        Content: TutorialListas,
      },
      {
        slug: 'tutorial-formularios',
        title: 'Tutorial 3: formularios y updateTag',
        summary: 'Server Actions con Zod, useActionState, formularios sin JavaScript y useOptimistic.',
        since: 'Next 16.0',
        Content: TutorialFormularios,
      },
      {
        slug: 'tutorial-detalle',
        title: 'Tutorial 4: el detalle, navigation() y prefetch="navigation"',
        summary: 'Diferir el historial al clic, precargar el "siguiente" completo, refresh() y medir con --analyze.',
        since: 'Next 16.5',
        Content: TutorialDetalle,
      },
    ],
  },
  {
    id: 'repaso',
    title: 'Parte 4 · Repaso',
    intro: 'Todo junto para repasar antes de una entrevista.',
    chapters: [
      {
        slug: 'chuleta',
        title: 'Chuleta, migración y preguntas de entrevista',
        summary: 'Next 16 en una página, qué cambió desde Next 14 y 15, y preguntas frecuentes.',
        Content: Chuleta,
      },
    ],
  },
]

export const nextGuide: GuideDef = {
  id: 'next',
  title: 'Next.js',
  description:
    'El framework de React: App Router, Cache Components, Server Actions, prefetch y errores, con un tutorial que construye una app real. Actualizada a Next.js 16.5.',
  badge: 'Next.js 16.5',
  icon: 'N',
  color: '#171717',
  pdf: 'guia-nextjs.pdf',
  parts: partDefs,
}
