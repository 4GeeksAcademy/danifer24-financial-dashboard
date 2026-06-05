---
title: Documentacion sincronizada con implementacion
description: Obliga a mantener docs y specs actualizadas con los cambios funcionales y de contrato.
scope: docs
alwaysApply: true
---

# Regla: Documentacion sincronizada con implementacion

## Nombre
Documentacion sincronizada con implementacion

## Alcance
Aplica a README, specs funcionales y cualquier cambio de comportamiento visible.

## Razon
Evitar expectativas incorrectas en onboarding y reducir deuda de documentacion.

## Estandar
1. Todo cambio funcional debe actualizar documentacion relacionada en el mismo ciclo.
2. Las specs deben reflejar estado de implementacion por funcionalidad: Planned, In Progress o Done.
3. Cambios en contratos de API deben reflejarse en docs de uso y ejemplos.

## Aplicacion en este repo
1. Cambios de arranque o puertos: actualizar `README.md` y `README.es.md`.
2. Cambios de alcance funcional: actualizar `frontend/specs/README.md` y/o `frontend/specs/components.md`.
3. Cambios de contrato API: actualizar tipos y ejemplos en specs tecnicas.

## Verificacion operativa
1. Todo PR funcional debe incluir al menos un archivo de documentacion modificado o justificar por que no aplica.
2. Las funcionalidades listadas en specs deben indicar estado de implementacion.

## Criterios de cumplimiento
- No cerrar tareas funcionales con docs desactualizadas.
- Las especificaciones deben permitir distinguir claramente entre objetivo y estado actual.
