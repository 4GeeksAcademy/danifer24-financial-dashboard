---
title: Fuente unica de tipos API
description: Mantiene una sola fuente de verdad para tipos de API y evita drift entre specs e implementacion.
scope: frontend
alwaysApply: true
---

# Regla: Fuente unica de tipos API

## Nombre
Fuente unica de tipos API

## Alcance
Aplica al frontend y a especificaciones de contratos en specs.

## Razon
Evitar drift entre implementacion y documentacion, y prevenir errores por tipos duplicados inconsistentes.

## Estandar
1. Definir una sola fuente de verdad para tipos de API usados por la app.
2. Reutilizar esos tipos en codigo de producto y en especificaciones tecnicas.
3. Si se modifica un contrato API, actualizar tipos y consumidores en el mismo cambio.

## Aplicacion en este repo
1. Tomar `frontend/src/lib/financial-types.ts` como fuente primaria de tipos de dominio compartidos.
2. En `frontend/specs/api-types.ts` solo mantener tipos especificos de specs que no existan en la fuente primaria.
3. Evitar redeclarar `OperationType`, `Category` y `BusinessType` en multiples archivos.

## Verificacion operativa
1. Si se cambia un tipo de dominio, revisar en el mismo cambio usos en `src` y `specs`.
2. No introducir una tercera definicion para el mismo dominio.

## Criterios de cumplimiento
- No duplicar definiciones de dominios equivalentes en multiples archivos sin estrategia de sincronizacion.
- Cambios de contrato deben incluir actualizacion de tipado y referencias afectadas.
