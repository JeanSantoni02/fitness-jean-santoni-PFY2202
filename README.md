# FitTrack Santoni — Seguimiento de entrenamientos

Desarrollo Frontend II (PFY2202) · Experiencia 3 · Semana 8 — _Desarrollando componentes frontend con calidad en el código_ (sumativa).

Aplicación en **React + React Router + Tailwind CSS** donde los usuarios exploran entrenamientos, ven el detalle de
cada uno (ejercicios, repeticiones y calorías) y **registran y siguen su plan de ejercicio** (plan, historial de
sesiones y estadísticas de progreso). Los datos vienen de un **backend mock** con una **API REST** y una **API GraphQL**.

La calidad del código se asegura con:

| Herramienta                      | Uso                                                                   |
| -------------------------------- | --------------------------------------------------------------------- |
| **Jest + React Testing Library** | Pruebas unitarias de componentes, páginas, contexto, hooks y APIs     |
| **MSW (Mock Service Worker)**    | Respuestas mock de **todas** las llamadas al backend (REST y GraphQL) |
| **Cobertura de Jest**            | Umbral mínimo de 70% en sentencias, funciones y líneas                |
| **Cypress**                      | 9 pruebas E2E que simulan acciones del usuario en el sitio completo   |
| **ESLint + Prettier**            | Linting y formato consistente según estándares de React               |

## Cómo ejecutar

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

> Con npm 11 o superior, si `npm install` avisa de scripts de instalación pendientes, ejecutar
> `npm approve-scripts --allow-scripts-pending` y luego `npm rebuild` (necesario para descargar el binario de Cypress).

`npm run dev` levanta **los dos servidores a la vez**:

| Servidor                            | URL                                      |
| ----------------------------------- | ---------------------------------------- |
| Frontend React (Vite)               | http://localhost:5173                    |
| Backend mock REST                   | http://localhost:4000/api/entrenamientos |
| Backend mock GraphQL (con GraphiQL) | http://localhost:4000/graphql            |

**NetBeans**: File → Open Project → esta carpeta; luego clic derecho en `package.json` → _npm Scripts_.
**Visual Studio Code**: abrir la carpeta y usar la vista _NPM Scripts_ o la terminal integrada.

## Scripts de calidad

| Comando                 | Qué hace                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------- |
| `npm test`              | Ejecuta las pruebas unitarias (Jest + React Testing Library + MSW)                  |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura (texto + HTML en `coverage/lcov-report`) |
| `npm run lint`          | ESLint sobre todo el proyecto (falla con cualquier error o advertencia)             |
| `npm run lint:fix`      | Corrige automáticamente los problemas de lint que se puedan                         |
| `npm run format:check`  | Verifica el formato con Prettier (`npm run format` lo corrige)                      |
| `npm run e2e`           | Levanta backend + frontend y ejecuta las pruebas E2E de Cypress en modo headless    |
| `npm run e2e:open`      | Igual que el anterior, pero abre la interfaz gráfica de Cypress                     |

## Resultados obtenidos

**Pruebas unitarias** — 10 suites, 54 pruebas, todas aprobadas.

```
Statements   : 100% ( 198/198 )
Branches     : 97.45% ( 115/118 )
Functions    : 100% ( 83/83 )
Lines        : 100% ( 169/169 )
```

El umbral de 70% está configurado en `jest.config.js` (`coverageThreshold`), por lo que `npm run test:coverage`
falla si la cobertura baja de ese mínimo.

**Pruebas E2E (Cypress)** — 4 archivos, 9 pruebas, todas aprobadas:

| Archivo                        | Pruebas que simulan al usuario                                                          |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| `cypress/e2e/navegacion.cy.js` | Carga del inicio con destacados · recorrido por el menú y página 404                    |
| `cypress/e2e/listado.cy.js`    | Listado completo (REST) · filtro por categoría reflejado en la URL · búsqueda por texto |
| `cypress/e2e/detalle.cy.js`    | Detalle con ejercicios/repeticiones/calorías (GraphQL) · entrenamiento inexistente      |
| `cypress/e2e/plan.cy.js`       | Agregar al plan y registrar sesión · progreso persistente, quitar y reiniciar           |

**Linting** — `npm run lint` y `npm run format:check` sin errores ni advertencias.

## Requisitos de la actividad y dónde se cumplen

| Requisito                                                                 | Implementación                                                                                                                                                  |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API REST mock para listar entrenamientos con título, duración y categoría | `mock-server/server.js` (`GET /api/entrenamientos`, `GET /api/entrenamientos/:id`), datos en `mock-server/data/entrenamientos.json`. Cliente: `src/api/rest.js` |
| API GraphQL mock con ejercicios, repeticiones y calorías quemadas         | `mock-server/server.js` (query `detalleEntrenamiento(id)`), datos en `mock-server/data/detalles.json`. Cliente: `src/api/graphql.js`                            |
| Listar entrenamientos y ver el detalle individual                         | `src/pages/Entrenamientos.jsx` → `src/pages/DetalleEntrenamiento.jsx`                                                                                           |
| Registrar y seguir el plan de ejercicio                                   | `src/pages/MiPlan.jsx` + estado global en `src/context/PlanContext.jsx` (persistido en `localStorage`)                                                          |
| Jest y React Testing Library                                              | `jest.config.js`, `babel.config.cjs`, `jest.setup.js` y archivos `src/**/*.test.{js,jsx}`                                                                       |
| MSW para todas las integraciones con el backend                           | `src/mocks/handlers.js` (handlers REST `http.get` y GraphQL `graphql.query`), `src/mocks/server.js` (`setupServer`), iniciado en `jest.setup.js`                |
| Cobertura ≥ 70% en Stmts, Funcs y Lines                                   | 100% / 100% / 100% (ver arriba). Umbral en `jest.config.js`                                                                                                     |
| Cypress con al menos 4 pruebas E2E                                        | `cypress.config.js`, `cypress/support/commands.js` y 9 pruebas en `cypress/e2e/`                                                                                |
| Linting para verificar la consistencia del código                         | `eslint.config.js` (React, Hooks, Jest, Testing Library, Cypress) + `.prettierrc.json` + `.editorconfig`                                                        |

## API REST

```
GET /api/entrenamientos                    -> todos los entrenamientos
GET /api/entrenamientos?categoria=Fuerza   -> filtrados por categoría (Cardio, Fuerza, HIIT, Flexibilidad)
GET /api/entrenamientos?q=yoga             -> búsqueda por título o descripción
GET /api/entrenamientos/3                  -> un entrenamiento
```

## API GraphQL — ejemplo de consulta

```graphql
query DetalleEntrenamiento($id: ID!) {
  detalleEntrenamiento(id: $id) {
    titulo
    objetivo
    equipamiento
    totalEjercicios
    totalSeries
    caloriasQuemadas
    ejercicios {
      nombre
      series
      repeticiones
      duracionSegundos
      descansoSegundos
      calorias
      musculos
    }
  }
}
```

Variables: `{ "id": "3" }`

## Estructura

```
mock-server/            Backend mock (Express + GraphQL Yoga)
  data/                 entrenamientos.json (REST) y detalles.json (GraphQL)
  server.js             API REST + API GraphQL
src/
  api/                  config.js, rest.js y graphql.js (clientes de las APIs) + pruebas
  components/           Layout, tarjetas, filtros, tabla de ejercicios, estadísticas, estados + pruebas
  context/              PlanContext (estado global) y planLogica (reducer y estadísticas) + pruebas
  mocks/                handlers.js y server.js de MSW
  pages/                Inicio, Entrenamientos, DetalleEntrenamiento, MiPlan, NoEncontrada + pruebas
  utils/                formato, categorías y hook useAsync + pruebas
  test-utils.jsx        utilidades para renderizar con router y contexto en las pruebas
cypress/
  e2e/                  pruebas E2E (navegacion, listado, detalle, plan)
  support/              comandos personalizados (espiarApis, abrirEntrenamiento)
```
