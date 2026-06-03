# Desglose de componentes

## Funcionalidad 1 - Filtro de rango de fechas en dashboard principal

### 1) DashboardDateRangeFilter
- Objetivo: Gestionar el filtro de fechas del dashboard principal con fecha inicio/fin, mostrar el rango valido del dataset y aplicar el filtro a todos los datos visibles.
- Alcance: Incluye dos inputs de fecha opcionales, texto de referencia con `min_date` y `max_date` desde facetas, serializacion de params `start_date`/`end_date` y refresco coordinado de KPIs y graficos.
- Restricciones:
	- Debe enviar fechas en formato `YYYY-MM-DD`.
	- Ambos inputs son opcionales; vacios implica sin filtro de fechas.
	- Debe consultar `GET /api/metrics/facets` para mostrar rango disponible.
	- Debe mantener estados de loading/error existentes y comportamiento actual cuando no hay filtros.
- Criterios de aceptacion:
	- Con ambos campos vacios, se muestra todo el historico disponible.
	- Con uno o ambos campos informados, toda la pagina usa el mismo filtro de fechas.
	- Si solo hay fecha de inicio, se envia solo `start_date` y el filtro aplica desde esa fecha en adelante.
	- Si solo hay fecha de fin, se envia solo `end_date` y el filtro aplica hasta esa fecha.
	- Se muestra el rango valido (`min_date` a `max_date`) cerca de los inputs.
	- Si facetas falla, se muestra fallback explicito sin romper el dashboard.
- Contexto:
	- Usa `DateRangeFilter` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts) y `FacetsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).
	- Se integra con la vista principal en [frontend/src/App.tsx](frontend/src/App.tsx) y con los componentes de metricas actuales.

## Funcionalidad 2 - Tabla de alertas de anomalias

### 2) DashboardAnomalyAlertsTable
- Objetivo: Mostrar en el dashboard principal una tabla de anomalias de gasto con umbral configurable y estado vacio explicito.
- Alcance: Incluye input numerico de `threshold` (`0.01` a `1.0`, default `0.3`), consulta a `GET /api/metrics/alerts`, render de columnas `period`, `outcome_total`, `baseline_average`, `increase_ratio`, y mensaje vacio cuando no hay resultados.
- Restricciones:
	- Debe enviar `threshold` valido y bloquear valores fuera de rango.
	- Debe respetar el `start_date`/`end_date` activo de la funcionalidad 1.
	- Debe diferenciar estado vacio (sin anomalias) de estado error (fallo de red/API).
	- Debe mantener formato consistente de montos y porcentaje.
- Criterios de aceptacion:
	- Carga inicial con `threshold=0.3`.
	- Cambios de umbral refrescan la tabla con los nuevos resultados.
	- Si la API responde lista vacia, se muestra mensaje explicito y el modulo no desaparece.
	- Si hay filtro de fechas activo, los resultados corresponden al rango filtrado.
- Contexto:
	- Usa `AlertParams` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts) y `AlertsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).
	- Se renderiza debajo de los graficos en la pagina principal.

## Funcionalidad 3 - Vista comparativa B2B vs B2C

### 3) B2BvsB2CIncomeComparisonView
- Objetivo: Implementar una nueva vista para comparar ingresos B2B vs B2C con dos tablas de top categorias y un grafico agregado final.
- Alcance: Incluye filtro de rango de fechas opcional (`YYYY-MM-DD`), consulta de categorias top por `business_type` con `operation_type=income` y `limit=5`, calculo de porcentaje sobre total por grupo, y grafico comparativo de total ingresos B2B vs B2C.
- Restricciones:
	- Debe existir como pagina separada de la vista principal.
	- Debe aplicar exactamente el mismo filtro temporal a ambas lineas de negocio.
	- Debe apoyarse en `GET /api/metrics/facets` para datos de referencia del filtro/categorias.
	- Debe manejar estados vacios y de error sin romper la comparativa.
- Criterios de aceptacion:
	- Se renderizan dos secciones paralelas (B2B y B2C) con su top 5 de categorias de ingreso.
	- Cada fila muestra categoria, total de ingresos y porcentaje sobre total del grupo.
	- Si el top-5 de B2B esta vacio, el panel B2B muestra un estado vacio explicito y el panel B2C mantiene su render normal.
	- Si el top-5 de B2C esta vacio, el panel B2C muestra un estado vacio explicito y el panel B2B mantiene su render normal.
	- Debajo de ambas secciones se muestra un grafico unico con total B2B vs total B2C.
	- El filtro de fechas actualiza tablas y grafico de manera sincronizada.
- Contexto:
	- Usa `TopCategoriesParams` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts) y `TopCategoriesResponse`/`FacetsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).
	- Endpoint principal: `GET /api/metrics/categories/top?operation_type=income&limit=5` (por cada `business_type`).
