# Product Overview

## Proposito del producto
El repositorio implementa un dashboard financiero full-stack para visualizar ingresos, egresos, margen y tendencias por periodo, con filtros y cortes por tipo de negocio.

## Evidencia verificable
- Definicion del producto y modo de ejecucion local en [README.md](README.md).
- Render principal del dashboard con KPIs y graficos en [frontend/src/App.tsx](frontend/src/App.tsx).
- Endpoints de metricas, summary, alerts, comparison y variantes B2B/B2C en [backend/app/routes.py](backend/app/routes.py).

## Flujo funcional actual
1. El frontend consume datos desde la API mediante la ruta de metricas.
2. El backend genera un dataset mock reproducible y aplica filtros por fecha, categoria, operacion y business_type.
3. El frontend transforma la respuesta en KPIs y series mensuales para visualizacion.

## Alcance funcional confirmado
- Salud de servicio con endpoint health.
- Lectura de metricas base con filtros.
- Facetas para filtros disponibles.
- Agregacion temporal por dia, semana y mes.
- Top categorias por tipo de operacion.
- Comparativa de periodo actual vs periodo previo.
- Alertas por incremento de egresos sobre baseline.
- Segmentacion B2B y B2C.

## Limites actuales del producto
- La data es mock, no hay persistencia ni integracion con fuente real.
- Parte de funcionalidades avanzadas en specs todavia no esta integrada en la UI principal.
- La logica backend esta concentrada mayormente en un solo modulo.

## Referencias clave
- [frontend/src/App.tsx](frontend/src/App.tsx)
- [backend/app/routes.py](backend/app/routes.py)
- [backend/tests/test_routes.py](backend/tests/test_routes.py)
- [frontend/specs/README.md](frontend/specs/README.md)
