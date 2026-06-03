# Frontend Specs

## Especificación funcional (3 funcionalidades)

### Funcionalidad 1: Filtro de rango de fechas en dashboard principal

Objetivo: filtrar todos los bloques visibles del dashboard (KPIs y gráficos) por `start_date` y `end_date` en formato `YYYY-MM-DD`.

Endpoints:
- `GET /api/metrics/facets` para obtener `min_date` y `max_date` del dataset.
- `GET /api/metrics` y/o `GET /api/metrics/summary` para aplicar el rango de fechas a los datos mostrados.

Tipos:
- `DateRangeFilter` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts).
- `FacetsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).

Parámetros válidos:
- `start_date?: string` (`YYYY-MM-DD`).
- `end_date?: string` (`YYYY-MM-DD`).
- Ambos son opcionales.

Edge cases mínimos:
- Caso 1: ambos inputs vacíos.
	Resultado esperado: no se envían `start_date` ni `end_date`; la vista muestra todo el histórico.
- Caso 2: solo `start_date` informado.
	Resultado esperado: se envía únicamente `start_date` y se filtra desde esa fecha hacia adelante.
- Caso 3: solo `end_date` informado.
	Resultado esperado: se envía únicamente `end_date` y se filtra hasta esa fecha.
- Caso 4: `start_date > end_date`.
	Resultado esperado: bloquear consulta o mostrar error de validación en UI antes de consultar API.

### Funcionalidad 2: Tabla de alertas de anomalías

Objetivo: mostrar periodos donde el gasto (`outcome`) supera el umbral configurado sobre la media móvil de periodos anteriores.

Endpoint:
- `GET /api/metrics/alerts`

Tipos:
- `AlertParams` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts).
- `AlertsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).

Parámetros válidos:
- `threshold?: number` (producto: `0.01` a `1.0`, default `0.3`; backend acepta `>= 0`).
- `group_by?: 'day' | 'week' | 'month'` (default `month`).
- `start_date?: string` (`YYYY-MM-DD`).
- `end_date?: string` (`YYYY-MM-DD`).
- `business_type?: 'B2B' | 'B2C'`.

Edge cases mínimos:
- Caso 1: respuesta vacía (`[]`) para el umbral/rango actual.
	Resultado esperado: renderizar estado vacío explícito en la tabla (no ocultar el módulo).
- Caso 2: `threshold` fuera de rango de producto (por ejemplo `0` o `1.5`).
	Resultado esperado: bloquear envío y mostrar feedback en UI; no disparar request inválida.
- Caso 3: datos insuficientes para baseline (muy pocos periodos tras filtrar fechas).
	Resultado esperado: respuesta vacía o pocas alertas; la tabla debe manejarlo sin error.
- Caso 4: error de red/API.
	Resultado esperado: mostrar estado de error diferenciado del estado vacío.

### Funcionalidad 3: Vista comparativa B2B vs B2C

Objetivo: comparar ingresos entre líneas de negocio con dos paneles (B2B y B2C) y un gráfico agregado final.

Endpoints:
- `GET /api/metrics/categories/top?operation_type=income&limit=5` (una llamada por `business_type`: `B2B` y `B2C`).
- `GET /api/metrics/facets` para soporte de metadatos y rango de fechas.

Tipos:
- `TopCategoriesParams` en [frontend/specs/param-types.ts](frontend/specs/param-types.ts).
- `TopCategoriesResponse` y `FacetsResponse` en [frontend/specs/api-types.ts](frontend/specs/api-types.ts).

Parámetros válidos:
- `operation_type: 'income'` (fijo para esta vista).
- `limit: 5` (backend permite `1..20`, producto fija 5).
- `business_type: 'B2B' | 'B2C'`.
- `start_date?: string` (`YYYY-MM-DD`).
- `end_date?: string` (`YYYY-MM-DD`).

Edge cases mínimos:
- Caso 1: top-5 vacío en B2B y con datos en B2C.
	Resultado esperado: panel B2B muestra estado vacío explícito y panel B2C mantiene su render normal.
- Caso 2: top-5 vacío en B2C y con datos en B2B.
	Resultado esperado: panel B2C muestra estado vacío explícito y panel B2B mantiene su render normal.
- Caso 3: ambos paneles vacíos por filtro de fechas.
	Resultado esperado: ambos paneles muestran estado vacío y el gráfico comparativo muestra estado sin datos.
- Caso 4: `limit` inválido (`0` o `>20`) en llamadas manuales.
	Resultado esperado: backend responde error de validación; frontend no debería generar ese request.
