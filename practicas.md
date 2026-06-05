# Practicas del proyecto

## Objetivo
Identificar 5 buenas practicas y 5 malas practicas del repositorio, agrupadas por categoria, y proponer reglas que mitiguen riesgos sin perder patrones utiles.

## Hallazgos por categoria

### 1) Arquitectura

Buena practica 1/5:
- Separacion clara frontend/backend y contratos API definidos.
- Evidencia: `frontend/` y `backend/` bien delimitados; API centralizada en `backend/app/routes.py`; tipos en `frontend/src/lib/financial-types.ts`.

Mala practica 1/5:
- Concentracion excesiva de responsabilidades en `backend/app/routes.py` (modelos, generacion de datos, filtros, agregaciones y endpoints en un solo modulo).
- Riesgo: archivo tipo "god module", baja mantenibilidad y mayor probabilidad de regresiones al escalar.

### 2) Testing

Buena practica 2/5:
- Cobertura base de backend con pruebas de endpoints y filtros clave.
- Evidencia: `backend/tests/test_routes.py` valida `/health`, filtros por fecha, filtros por categoria/tipo y endpoints B2B/B2C.

Mala practica 2/5:
- Cobertura frontend centrada casi solo en utilidades; falta prueba de integracion de `App` y componentes de dashboard con estados de carga/error.
- Evidencia: existe `frontend/src/lib/financial-utils.test.ts`, pero no hay tests equivalentes para `frontend/src/App.tsx` ni para `frontend/src/components/dashboard/*`.

### 3) Naming y modelado de tipos

Buena practica 3/5:
- Uso de tipos de dominio restringidos (unions) para categorias y tipos de operacion, reduciendo errores de valores invalidos.
- Evidencia: `OperationType`, `Category`, `BusinessType` en `frontend/src/lib/financial-types.ts` y en `frontend/specs/api-types.ts`.

Mala practica 3/5:
- Duplicacion de tipos de dominio en dos zonas (`frontend/specs` y `frontend/src/lib`) sin una fuente unica de verdad.
- Riesgo: deriva de contratos y bugs por inconsistencias silenciosas entre especificacion e implementacion.

### 4) Documentacion

Buena practica 4/5:
- README en dos idiomas con pasos claros de arranque local y URLs operativas.
- Evidencia: `README.md` y `README.es.md` con `docker compose up --build`, puertos y ruta de docs API.

Mala practica 4/5:
- Desalineacion parcial entre especificaciones funcionales y estado implementado.
- Evidencia: `frontend/specs/README.md` define funcionalidades (filtros avanzados, alertas y vista comparativa) que no se observan completas en `frontend/src/App.tsx` actual.
- Riesgo: deuda de producto/documentacion y expectativas equivocadas para nuevos contributors.

### 5) DX (Developer Experience) y operacion

Buena practica 5/5:
- DX consistente en frontend: scripts estandar, linting y proxy de desarrollo para API.
- Evidencia: `frontend/package.json` (`dev`, `build`, `lint`, `test`) y `frontend/vite.config.ts` con proxy `/api`.

Mala practica 5/5:
- Dependencias backend sin version fija y sin pipeline CI visible en repo.
- Evidencia: `backend/requirements.txt` no fija versiones; no se encontraron workflows en `.github/workflows`.
- Riesgo: builds no reproducibles y deteccion tardia de errores de integracion.

## Reglas propuestas (mitigar riesgos y preservar patrones utiles)

### Reglas de arquitectura
1. Dividir `backend/app/routes.py` por capas en modulos: `schemas`, `services`, `repositories` (o `data_sources`) y `routers`.
2. Mantener router HTTP delgado: solo validacion de request/response y delegacion de logica.
3. Preservar el patron util actual: separacion frontend/backend y uso de contratos tipados.

### Reglas de testing
4. Definir umbral minimo de cobertura por capa:
- Backend: endpoints criticos + logica de negocio pura.
- Frontend: utilidades + al menos pruebas de `App` (loading/error/success).
5. Incluir casos de regresion obligatorios para filtros de fecha, categoria y business_type.
6. Preservar el patron util actual: tests de backend que validan comportamiento observable de API.

### Reglas de tipos y naming
7. Establecer una sola fuente de verdad para tipos de API del frontend:
- O bien `frontend/src/lib/api-types.ts` reutilizado por specs.
- O bien generar tipos desde OpenAPI y consumirlos en app y specs.
8. Definir convencion explicita de nombres:
- `snake_case` solo para payloads API.
- `camelCase` para estado y logica interna UI.
- Mapear en frontera (adapter/mapper).

### Reglas de documentacion
9. Agregar estado de implementacion por funcionalidad en specs (Planned, In Progress, Done).
10. Exigir actualizacion sincronizada de docs en PRs que cambien flujo funcional o contratos.
11. Preservar el patron util actual: README bilingue con pasos de arranque simples.

### Reglas de DX/operacion
12. Fijar versiones en `backend/requirements.txt` (o lockfile equivalente) para reproducibilidad.
13. Agregar CI minima con pasos: lint + tests frontend + tests backend.
14. Mantener experiencia local actual con Docker Compose y proxy de Vite para acelerar onboarding.

## Prioridad recomendada de implementacion
1. CI minima y versionado de dependencias backend.
2. Separacion de responsabilidades en backend (romper `routes.py`).
3. Cobertura de integracion frontend en `App` y dashboard.
4. Unificacion de tipos API para evitar drift.
5. Etiquetado de estado en specs para alinear expectativas.
