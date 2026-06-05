---
title: DX local estable y onboarding rapido
description: Preserva un flujo de desarrollo local simple y consistente para reducir friccion de onboarding.
scope: dx
alwaysApply: true
---

# Regla: DX local estable y onboarding rapido

## Nombre
DX local estable y onboarding rapido

## Alcance
Aplica a scripts de desarrollo, entorno local y flujo de inicio de proyecto.

## Razon
Preservar los patrones utiles actuales que reducen friccion para nuevos contribuidores.

## Estandar
1. Mantener arranque local de referencia con Docker Compose.
2. Mantener proxy de frontend para rutas API en entorno de desarrollo.
3. Mantener comandos simples y consistentes para dev, build, lint y test.

## Aplicacion en este repo
1. Preservar `docker compose up --build` como camino principal de arranque.
2. Preservar proxy `/api` en `frontend/vite.config.ts` hacia `http://backend:8000` salvo decision explicita de arquitectura.
3. Mantener scripts base en `frontend/package.json` y documentarlos en ambos README.

## Verificacion operativa
1. Un cambio de DX no debe romper el arranque de frontend en `5173` y backend en `8000`.
2. Si se modifica flujo local, actualizar en el mismo cambio `README.md` y `README.es.md`.

## Criterios de cumplimiento
- Evitar cambios que rompan flujo local sin documentacion alternativa.
- Cualquier ajuste de arranque debe actualizar README en ambos idiomas.
