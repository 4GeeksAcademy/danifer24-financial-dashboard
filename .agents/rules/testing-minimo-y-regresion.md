---
title: Testing minimo por capa y regresion
description: Exige pruebas por capa y casos de regresion para cambios funcionales y de contratos.
scope: fullstack
alwaysApply: true
---

# Regla: Testing minimo por capa y regresion

## Nombre
Testing minimo por capa y regresion

## Alcance
Aplica a frontend y backend en cualquier cambio funcional o de contratos.

## Razon
Reducir defectos en produccion y detectar regresiones en filtros, agregaciones y estados de UI.

## Estandar
1. Backend: todo endpoint nuevo o modificado debe tener test de caso feliz y al menos un caso borde.
2. Frontend: ademas de utilidades, debe haber pruebas de integracion para estados loading, error y success en vistas clave.
3. Cambios en filtros (fechas, categoria, business_type) requieren pruebas de regresion obligatorias.

## Aplicacion en este repo
1. Backend: agregar o actualizar pruebas en `backend/tests/test_routes.py` o modulo equivalente.
2. Frontend: mantener utilidades en `frontend/src/lib/*.test.ts` y cubrir flujo visible de `frontend/src/App.tsx` cuando se modifique comportamiento de carga/error.

## Verificacion operativa
1. Backend: ejecutar `pytest` en `backend/` sin fallos.
2. Frontend: ejecutar `npm run test` en `frontend/` sin fallos.
3. Si se tocan filtros o contratos, debe existir al menos un test nuevo o modificado que lo evidencie.

## Criterios de cumplimiento
- No aprobar PRs con funcionalidad nueva sin tests relacionados.
- Validar al menos un test para comportamiento observable de API y uno para comportamiento observable de UI cuando aplique.
