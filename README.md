# Guías de repaso

Guías interactivas para repasar el stack de front end y algo de back end. Es una app de Vite con aspecto de documentación: cada capítulo explica un tema, muestra una **demo funcionando** y, debajo, el **código fuente real** de esa demo. El snippet que ves en la página es el mismo archivo de `src/demos/` que se está ejecutando, así que podés leerlo en la guía o en tu editor, y si lo cambiás, cambian los dos.

La home muestra todas las guías con su progreso. Cada guía recuerda **el último capítulo que abriste** (y hasta dónde bajaste) y **los capítulos que marcaste como leídos**, así que con **Continuar** retomás donde dejaste. Pasar al capítulo siguiente lo marca como leído.

| Guía | Estado | PDF para el celular |
| --- | --- | --- |
| React moderno (hooks, React 19 a 19.3, React Compiler, puente a Next.js) | Lista | [`docs/guia-react-moderno.pdf`](docs/guia-react-moderno.pdf) |
| TypeScript para React (el lenguaje y cómo tipar cada pieza de React, con ejemplos chequeados por el compilador) | Lista | [`docs/guia-typescript-react.pdf`](docs/guia-typescript-react.pdf) |
| Redux, Redux Toolkit, Redux Saga y Zustand (con RTK Query y una comparación de las cuatro) | Lista | [`docs/guia-estado-global.pdf`](docs/guia-estado-global.pdf) |
| MySQL, de cero a intermedio (con resultados de un MySQL real y un playground en el navegador) | Lista | [`docs/guia-mysql.pdf`](docs/guia-mysql.pdf) |
| Node.js y Express (el runtime, Express 5, Zod, JWT y tests, con salidas de ejecuciones reales) | Lista | [`docs/guia-node-express.pdf`](docs/guia-node-express.pdf) |
| Next.js 16.5 (App Router, Cache Components, Server Actions, prefetch y errores, con un tutorial que construye una app real en `app-next/`) | Lista | [`docs/guia-nextjs.pdf`](docs/guia-nextjs.pdf) |
| NestJS 12.8 (módulos, inyección de dependencias, guards, pipes, validación con Zod, JWT, tests y un tutorial con eventos en vivo, con salidas de ejecuciones reales) | Lista | [`docs/guia-nestjs.pdf`](docs/guia-nestjs.pdf) |
| React Native con Expo (componentes, navegación, librerías, y cómo publicar en App Store y Google Play, con una app de ejemplo para el celular) | Lista | [`docs/guia-react-native.pdf`](docs/guia-react-native.pdf) |

## Guía de React moderno

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Cómo usar la guía · Qué cambió desde el React "legacy" |
| 1 · Fundamentos | Componentes, JSX y props · useState · Estado derivado y levantar el estado |
| 2 · Hooks a fondo | useEffect · useRef · useContext · useReducer · Custom hooks · memo, useMemo y useCallback · useTransition y useDeferredValue · Suspense, lazy y Error Boundaries · useId, useLayoutEffect, portales y más |
| 3 · React 19 a fondo | Actions · useActionState · Formularios con action y useFormStatus · useOptimistic · use() · ref como prop y `<Context>` · Metadatos · Errores y migración |
| 4 · React 19.1 → 19.3 | `<Activity>` · useEffectEvent · `<ViewTransition>` y addTransitionType · Fragment refs · React Compiler · Otras novedades |
| 5 · Puente a Next.js | Next.js hoy: versión 16.5 · Server Components · Server Functions y formularios · Chuleta y preguntas de entrevista |

## Guía de Next.js

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Funcionalidades de la nueva versión (Next.js 16.5.3) · Cómo usar esta guía |
| 1 · El App Router | Rutas, layouts y páginas |
| 2 · Datos, caché y navegación | Cache Components · Server Actions y revalidación · Prefetch y navegación instantánea · Errores: error.tsx y catchError |
| 3 · Tutorial: tablero de postulaciones | El proyecto, los datos y la sesión · El tablero y la lista · Formularios y updateTag · El detalle, navigation() y prefetch="navigation" |
| 4 · Repaso | Chuleta, migración y preguntas de entrevista |

El código del tutorial es una app de Next.js 16.5 de verdad, en `app-next/` (un tablero para llevar tu búsqueda laboral). La guía muestra sus archivos con `<Source path="app-next/..." />`. Para correrla:

```bash
cd app-next
npm install
npm run dev        # o npm run build && npm start, para ver los prefetch
```

Para entrar, cualquier nombre. Los datos se guardan en `app-next/.datos/` (ignorado por git). La app no es parte del build de la guía: tiene su propio `package.json` y su propio `node_modules`.

## Guía de TypeScript para React

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Cómo usar la guía |
| 1 · El lenguaje | Tipos básicos e inferencia · Objetos: type e interface · Uniones y narrowing · Funciones · Genéricos · Utility types y tipos calculados · Módulos, tsconfig y declaraciones |
| 2 · TypeScript en React | Componentes y props · Estado y eventos · Refs y el DOM · Context, useReducer y custom hooks · Componentes genéricos · React 19 con TypeScript · Datos de APIs con Zod |
| 3 · Repaso | Chuleta y preguntas de entrevista |

Los snippets son archivos reales en `src/demos/typescript/ejemplos/` y se chequean con su propio `tsconfig.ejemplos.json` en cada `npm run build`. Las líneas con `// @ts-expect-error` tienen que dar error: si dejan de darlo, el build falla.

## Guía de estado global

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Qué estado necesita una librería y cuál no |
| 1 · Redux clásico | Store, acciones y reducers · React Redux: hooks y connect · Middleware y thunks |
| 2 · Redux Toolkit | configureStore y createSlice · createAsyncThunk y compañía · RTK Query |
| 3 · Redux Saga | Generadores y efectos · Patrones: race, fork y cancel |
| 4 · Zustand | Zustand |
| 5 · Comparar y decidir | Las cuatro, lado a lado · Chuleta y preguntas de entrevista |

Cada demo crea su propio store (salvo Zustand, que es global como en una app real) y usa una API falsa con demoras (`src/demos/estado/api.ts`).

## Guía de MySQL

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Cómo usar la guía |
| 1 · Lo básico | Crear tablas · Insertar, actualizar y borrar · SELECT, WHERE y ORDER BY · Funciones y NULL · Agrupar: GROUP BY y HAVING · JOINs |
| 2 · Intermedio | Subconsultas y CTE · Funciones de ventana · Índices y EXPLAIN · Transacciones y concurrencia · Diseño de tablas · Vistas, procedimientos, triggers y JSON · MySQL desde Node |
| 3 · Repaso | Chuleta y ejercicios de entrevista |

Toda la guía usa una base de ejemplo de una búsqueda laboral (`src/demos/mysql/schema.sql` y `datos.sql`). Cada consulta se escribe en el MDX así:

````mdx
<Consulta>

```sql
SELECT nombre FROM empresas WHERE pais = 'PY';
```

</Consulta>
````

y debajo se muestra **lo que devolvió MySQL**. Esos resultados están en `src/content/mysql/resultados.json` y los genera `npm run sql`, que corre cada consulta contra un MySQL 8 de verdad, sobre la base recién cargada. Con `<Consulta error>` la consulta tiene que fallar (el script avisa si no falla). El script también la corre en SQLite: si da lo mismo, la página ofrece **Probar en el navegador**, un editor que la ejecuta con SQLite compilado a WebAssembly (`sql.js`). `<Consulta soloMysql>` saca ese botón cuando la coincidencia es engañosa.

Después de agregar o cambiar una consulta:

```bash
brew services start mysql   # si no está corriendo
npm run sql                 # como root sin contraseña; si no: MYSQL_USER=yo MYSQL_PASSWORD=… npm run sql
```

El script importa un archivo `.ts` directamente, así que necesita Node 22.18 o superior.

## Guía de Node.js y Express

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Cómo usar la guía |
| 1 · Node.js | Módulos, npm y TypeScript · El event loop · Callbacks, promesas y async/await · Archivos, rutas y streams · Eventos y el proceso · HTTP sin frameworks |
| 2 · Express | Express: rutas y respuestas · Middlewares · Diseñar una API REST · Validar con Zod · Capas y base de datos · Autenticación y seguridad · Tests con node:test · A producción |
| 3 · Repaso | Chuleta y preguntas de entrevista |

Los ejemplos son archivos `.ts` en `src/demos/node/` que Node ejecuta directamente, sin compilar. En el MDX se usan de dos formas:

````mdx
<Salida archivo="node/01-node/event-loop/orden.ts" />

<Api archivo="node/02-express/api-rest.ts">

```http
GET /ofertas?modalidad=remoto
POST /ofertas {"titulo": "Backend Node", "empresa": "Delta Pay", "modalidad": "remoto"}
```

</Api>
````

`<Salida>` muestra el archivo y lo que imprimió al ejecutarlo (con `args`, `flags` como `--test` o `--env-file=…`, y `error` si tiene que terminar con error). `<Api>` levanta la app de Express del archivo en un puerto libre, le hace esos pedidos con `fetch` y muestra cada respuesta, con lo que la app escribió en la consola. Un pedido puede usar un dato de una respuesta anterior: `{token}` se reemplaza por el `token` que devolvió el login.

Esas salidas están en `src/content/node/salidas.json` y las genera:

```bash
npm run salidas
```

Necesita Node 24 o superior. Los ejemplos se chequean con su propio `tsconfig.node-ejemplos.json` en cada `npm run build`.

## Guía de NestJS

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Funcionalidades de la nueva versión (NestJS 12.8.0) · Node, Express y Nest |
| 1 · Fundamentos | Crear un proyecto · Controladores y rutas · Providers e inyección de dependencias · Módulos |
| 2 · El ciclo del pedido | El ciclo de un pedido · Pipes y validación · Excepciones y filtros · Guards y autenticación · Interceptores |
| 3 · Una app de verdad | Configuración · Capas y base de datos · Tests · A producción · El resto del ecosistema |
| 4 · Tutorial: API de postulaciones en vivo | La API, validada y segura · Notificaciones en vivo con SSE |
| 5 · Repaso | Chuleta y preguntas de entrevista |

Los ejemplos están en `src/demos/nest/` y se usan en el MDX con los mismos `<Salida>` y `<Api>` de la guía de Node (las apps exportan `crearApp()`, que devuelve la app de `NestFactory.create`). La diferencia: Nest necesita decoradores con metadatos de tipos (`experimentalDecorators` y `emitDecoratorMetadata`), que Node no ejecuta borrando los tipos, así que los ejemplos **se compilan** con `tsc` (`tsconfig.nest.json`) antes de ejecutarlos, como en un proyecto de `nest new`. Usan módulos ES con imports `.js`, como los proyectos nuevos de Nest 12.

Las salidas están en `src/content/nest/salidas.json` y las genera:

```bash
npm run salidas:nest
```

El script compila `src/demos/nest` a `node_modules/.tmp/nest`, ejecuta el JavaScript compilado y guarda lo que imprime y responde. Necesita Node 24 o superior. `npm run build` chequea los tipos de estos ejemplos con `tsconfig.nest.json`.

## Guía de React Native con Expo

| Parte | Capítulos |
| --- | --- |
| Empezá acá | Cómo usar la guía · Cómo funciona React Native |
| 1 · Fundamentos | Crear un proyecto con Expo · Los componentes básicos · Estilos y layout · Listas · Formularios y teclado · Toques, gestos y animaciones |
| 2 · Una app de verdad | Navegación con Expo Router · Datos del servidor · Estado y almacenamiento · Login y sesión · Cámara, notificaciones y más · Las librerías más usadas |
| 3 · Calidad | Buenas prácticas y rendimiento · Tests y depuración |
| 4 · Publicar | Builds con EAS · Subir a App Store y Google Play · Lo que piden las tiendas · Actualizaciones OTA y CI/CD |
| 5 · Repaso | Chuleta y preguntas de entrevista |

Todo el código de esta guía es una app de Expo de verdad, en `app-expo/` (ver [su README](app-expo/README.md)): una app de búsqueda de empleo con login, ofertas, guardadas, perfil y una pestaña con las demos. Se abre en el celular con Expo Go.

- Las **demos** están en `app-expo/src/demos/` e importan solo de `react` y `react-native`. En la guía se ven dentro de un celular dibujado con `<DemoNativa file="listas/ListaOfertas" />`: Vite reemplaza `react-native` por **react-native-web** (`resolve.alias` en `vite.config.ts`, y `src/lib/react-native-web.ts`, que cambia `Modal` por uno que se abre adentro del celular). Se cargan con `lazy()`, así react-native-web no pesa en las otras guías.
- Los **snippets** que no son demos (gestos, SQLite, notificaciones, cámara…) están en `app-expo/src/ejemplos/` y se muestran con `<Source path="app-expo/src/ejemplos/notificaciones.ts" />`. Pasan el chequeo de tipos de la app (`cd app-expo && npm run typecheck`).
- La guía no necesita instalar `app-expo`: `npm install` en la raíz alcanza. Para correr la app o sus tests, `cd app-expo && npm install`.

## Cómo correrla

Necesitás Node.js 20.19 o superior (o 22.12+).

```bash
npm install
npm run dev
```

Abrí http://localhost:5173. La app siempre usa ese puerto: el progreso de lectura se guarda en el navegador y es distinto para cada dirección, así que si el puerto está ocupado, cerrá la otra app en lugar de cambiarlo.

Para verla en el celular, conectado a la misma red Wi-Fi:

```bash
npm run dev -- --host
```

y abrí desde el teléfono la dirección `Network` que aparece en la terminal. El celular lleva su propio progreso.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga instantánea. |
| `npm run build` | Chequeo de tipos y build de producción en `dist/`. |
| `npm run preview` | Sirve el build de `dist/`. |
| `npm run lint` | Revisa el código con oxlint. |
| `npm run pdf` | Build + genera el PDF de cada guía en `docs/` (`npm run pdf -- react` para una sola). |
| `npm run sql` | Corre las consultas de la guía de MySQL contra tu MySQL local y guarda los resultados. |
| `npm run salidas` | Ejecuta los ejemplos de la guía de Node y guarda lo que imprimen y lo que responden sus APIs. |
| `npm run salidas:nest` | Compila y ejecuta los ejemplos de la guía de NestJS y guarda sus salidas. |

## Publicarla en Vercel

La guía es un sitio estático (Vite genera `dist/`, y las rutas van en el hash de la URL: `#/react/use-state`), así que se publica en Vercel sin servidor ni configuración extra. `vercel.json` ya tiene el comando de build, la carpeta de salida y la caché de los archivos con hash.

La primera vez:

1. Entrá a [vercel.com](https://vercel.com) con tu cuenta de GitHub.
2. **Add New → Project** e importá el repo `guia-react` (si no aparece, dale acceso a Vercel desde **Adjust GitHub App Permissions**).
3. Dejá todo como viene (Framework: Vite, Root Directory: `./`) y apretá **Deploy**.

Desde ahí, cada push a `main` publica la versión nueva, y cada pull request tiene su propia URL de prueba. El progreso de lectura se guarda en el navegador, así que en el sitio publicado empieza de cero (y es distinto en cada dispositivo).

Desde la terminal también se puede: `npx vercel` (una vista previa) y `npx vercel --prod` (producción).

## Los PDF

Cada guía tiene su PDF en `docs/`, con páginas de 104 × 185 mm (proporción de celular), índice con links a cada capítulo y marcadores para navegar desde el lector de PDF. Las demos no se pueden tocar en el PDF, pero todo el código está.

Para regenerarlo después de cambiar algo:

```bash
npx playwright install chromium   # solo la primera vez: descarga el navegador
npm run pdf
```

El script (`scripts/export-pdf.mjs`) abre cada guía con `?print=<guía>` (por ejemplo `?print=react`) en un Chromium automático y la imprime. Esa misma versión imprimible está en el link **Versión imprimible** de la app, por si preferís usar Imprimir → Guardar como PDF del navegador.

## Estructura

```text
src/
  guides/        Una guía por archivo (índice: partes, capítulos, títulos) + el registro en index.ts
  content/       Los capítulos en MDX (Markdown + JSX): una carpeta por guía y una por parte
  demos/         Una carpeta por parte y un archivo por demo: el código para practicar
  components/    Home, layout, bloques de código, <Demo>, recuadros y la versión imprimible
  lib/           Rutas, progreso de lectura, lectura de los archivos fuente, tema, modo impresión
  App.tsx        Router mínimo con el hash de la URL (#/guía/capítulo) y <ViewTransition> entre páginas
scripts/
  export-pdf.mjs      Genera los PDF
  sql-resultados.mjs  Corre las consultas de la guía de MySQL y guarda sus resultados
  node-salidas.mjs    Ejecuta los ejemplos de la guía de Node y guarda sus salidas
  nest-salidas.mjs    Compila y ejecuta los ejemplos de la guía de NestJS y guarda sus salidas
  node-api.mjs        Levanta una app de Express o de Nest de ejemplo y le hace los pedidos de un <Api>
docs/            Un PDF por guía
app-expo/        La app de Expo de la guía de React Native: sus demos y ejemplos se muestran en la guía
app-next/        La app de Next.js del tutorial de la guía de Next: sus archivos se muestran en la guía
.claude/skills/  Las skills oficiales de Next.js (vercel/next.js) y NestJS (nestjs/agent-skills) para Claude Code
vite.config.ts   Vite con MDX, el React Compiler en modo "annotation" y el alias react-native → react-native-web
```

## Skills para agentes

`.claude/skills/` tiene las skills oficiales de Next.js y de NestJS, para que Claude Code (u otro agente) las use al trabajar en este repo. Se instalaron y se actualizan con la CLI de skills (`skills-lock.json` guarda la versión de cada una):

```bash
npx skills add vercel/next.js -p -a claude-code --skill next-dev-loop next-performance next-bundle-optimizer next-cache-components-adoption next-cache-components-optimizer next-partial-prefetching-adoption next-partial-prefetching-optimizer
npx skills add nestjs/agent-skills -p -a claude-code --skill '*'
npx skills update -p   # traer las versiones nuevas
```

## Agregar una demo o un capítulo

1. Creá la demo en `src/demos/<parte>/MiDemo.tsx`, con un `export default` del componente.
2. Usala en el capítulo:

   ```mdx
   <Demo file="hooks/MiDemo" title="Qué muestra" highlight="5,8-12" />
   ```

   `highlight` resalta líneas del archivo. Con `extra={['hooks/otro-archivo.ts']}` se muestran más archivos en pestañas.

3. Para un capítulo nuevo, creá el `.mdx` en `src/content/<guía>/` y agregalo en el índice de la guía (`src/guides/<guía>.ts`).

Para una guía nueva, creá `src/guides/<guía>.ts` con su `GuideDef` y sumala a la lista `guides` de `src/guides/index.ts`. Los links entre capítulos del MDX (`[texto](#/slug)`) apuntan a la misma guía; para ir a otra, usá `#/<guía>/<slug>`.

## Versiones

Escrita en octubre y noviembre de 2026 con React 19.3, Vite 8, TypeScript 7 y React Compiler 1.0. Los resultados de la guía de MySQL son de MySQL 8.0, las salidas de la guía de Node, de Node 24 con Express 5.3, las de la guía de NestJS, de Node 24 con NestJS 12.8 (actualizada el 29/12/2026), la guía de Next.js y su app usan Next.js 16.5.3, y la guía de React Native usa Expo SDK 58 (React Native 0.88).
