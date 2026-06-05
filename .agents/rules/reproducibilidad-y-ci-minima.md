---
title: Reproducibilidad de dependencias y CI minima
description: Exige versionado reproducible de dependencias y validaciones automaticas minimas antes de merge.
scope: devops
alwaysApply: true
---

# Regla: Reproducibilidad de dependencias y CI minima

## Nombre
Reproducibilidad de dependencias y CI minima

## Alcance
Aplica al backend, frontend y proceso de integracion continua.

## Razon
Prevenir builds no reproducibles y detectar fallos antes de integrar a rama principal.

## Estandar
1. Dependencias de runtime deben estar versionadas de forma explicita o con lockfile.
2. Toda contribucion debe pasar una CI minima: lint + tests frontend + tests backend.
3. Fallos de CI bloquean merge hasta su resolucion.

## Aplicacion en este repo
1. Backend: fijar versiones en `backend/requirements.txt`.
2. Frontend: mantener lockfile y scripts de validacion existentes (`lint`, `test`, `build`).
3. Mientras no exista `.github/workflows`, adjuntar en PR evidencia local de ejecucion de checks.

## Verificacion operativa
1. No agregar dependencias backend sin version.
2. Ejecutar localmente `npm run lint && npm run test` en `frontend/` y `pytest` en `backend/` antes de merge.
3. Al introducir CI, convertir estos checks en jobs obligatorios.

## Criterios de cumplimiento
- No introducir dependencias nuevas sin estrategia de versionado.
- No permitir merge si falta validacion automatizada basica.
