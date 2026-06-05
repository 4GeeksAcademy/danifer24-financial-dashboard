---
title: Naming consistente y mapeo en frontera
description: Define convenciones de nombres y mapeo explicito entre payloads API y estado interno UI.
scope: fullstack
alwaysApply: true
---

# Regla: Naming consistente y mapeo en frontera

## Nombre
Naming consistente y mapeo en frontera

## Alcance
Aplica a payloads de API, estado interno de frontend y nuevas estructuras de datos.

## Razon
Mejorar legibilidad y reducir errores de conversion entre backend y frontend.

## Estandar
1. Payloads de API mantienen snake_case cuando el contrato lo define asi.
2. Estado y logica interna de frontend usan camelCase.
3. La conversion entre formatos debe ocurrir en una frontera explicita (adaptador o mapper), no dispersa en toda la UI.

## Aplicacion en este repo
1. Evitar mapear nombres directamente dentro de componentes de `frontend/src/components/`.
2. Centralizar conversiones API -> UI en utilidades de `frontend/src/lib/` (por ejemplo, mappers dedicados cuando se necesiten).

## Verificacion operativa
1. Los componentes deben consumir datos ya adaptados o tipados para UI.
2. Si se agrega una respuesta nueva de API con snake_case, documentar el punto de mapeo.

## Criterios de cumplimiento
- No mezclar convenciones de nombres en el mismo nivel de abstraccion.
- Cualquier nueva integracion API debe declarar donde se hace el mapeo de nombres.
