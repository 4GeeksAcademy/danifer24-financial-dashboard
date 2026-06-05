# Estado actual

## Features implementadas
1. Dashboard principal con carga inicial de metricas, estado de loading y manejo de error.
2. KPIs de ingresos, egresos, profit y profit percent calculados en frontend.
3. Graficos de ingresos vs egresos y porcentaje de profit.
4. API con endpoints para health, metrics, facets, summary, top categories, comparison, alerts, b2b y b2c.
5. Pruebas backend cubriendo filtros, facetas, summary, alerts, comparison y segmentos B2B/B2C.
6. Pruebas frontend de utilidades financieras y formateadores.

## Evidencia verificable
- UI principal en [frontend/src/App.tsx](frontend/src/App.tsx).
- Utilidades de negocio en [frontend/src/lib/financial-utils.ts](frontend/src/lib/financial-utils.ts).
- Endpoints y reglas de filtro en [backend/app/routes.py](backend/app/routes.py).
- Cobertura backend en [backend/tests/test_routes.py](backend/tests/test_routes.py).
- Cobertura frontend de utilidades en [frontend/src/lib/financial-utils.test.ts](frontend/src/lib/financial-utils.test.ts).

## Gaps conocidos
1. Funcionalidades definidas en specs no completamente integradas en la UI actual.
- Ejemplo: filtro de rango de fechas global y tabla de alertas como modulo visible en dashboard.
2. Duplicacion de tipos de dominio entre specs y codigo de app.
3. Logica backend concentrada en un solo modulo de rutas.
4. Dependencias backend sin pin estricto de versiones.
5. CI no visible en el repositorio.

## Evidencia de gaps
- Especificaciones objetivo en [frontend/specs/README.md](frontend/specs/README.md).
- Implementacion actual en [frontend/src/App.tsx](frontend/src/App.tsx).
- Tipos duplicados en [frontend/specs/api-types.ts](frontend/specs/api-types.ts) y [frontend/src/lib/financial-types.ts](frontend/src/lib/financial-types.ts).
- Convergencia de logica y endpoints en [backend/app/routes.py](backend/app/routes.py).
- Dependencias backend en [backend/requirements.txt](backend/requirements.txt).

## Siguientes prioridades
1. Reproducibilidad y validacion automatizada
- Fijar versiones de dependencias backend.
- Agregar pipeline CI minima con lint y tests front/back.

2. Evolucion de arquitectura backend
- Separar responsabilidades de rutas, servicios y esquemas para reducir acoplamiento.

3. Cierre de brecha entre specs y producto
- Implementar en UI el filtro global de fechas.
- Implementar modulo de alertas y vista comparativa B2B vs B2C segun specs.

4. Unificacion de contratos tipados
- Definir fuente unica de tipos API para evitar drift entre specs y app.

5. Asegurar regresion en frontend
- Añadir pruebas de integracion para estados loading, error y success en vistas principales.
