---
title: Arquitectura modular de backend
description: Separa responsabilidades en backend para evitar acoplamiento y mejorar mantenibilidad.
scope: backend
alwaysApply: true
---

# Regla: Arquitectura modular de backend

## Nombre
Arquitectura modular de backend

## Alcance
Aplica a todo cambio en `backend/app/routes.py` y a nuevos modulos del backend.

## Razon
Evitar la concentracion de responsabilidades en un solo modulo y reducir regresiones por acoplamiento.

## Estandar
1. Los routers HTTP deben contener solo validacion de entrada, delegacion y serializacion de salida.
2. La logica de negocio debe vivir en servicios.
3. Los modelos y contratos de datos deben vivir en modulos de esquemas.
4. El acceso a datos (aunque sea mock) debe aislarse en una capa dedicada.

## Aplicacion en este repo
1. Evitar crecimiento adicional de logica en `backend/app/routes.py`.
2. Cuando se cree o modifique un endpoint, extraer calculos/filtros a funciones de servicio en `backend/app/services/`.
3. Si se agregan nuevos modelos de respuesta/request, ubicarlos en `backend/app/schemas/`.

## Verificacion operativa
1. Un cambio de endpoint no debe introducir bloques largos de negocio en el handler.
2. Toda nueva ruta debe llamar al menos a una funcion fuera del router.
3. Si el cambio agrega logica de dominio, debe existir archivo nuevo o reutilizado en `services`.

## Criterios de cumplimiento
- No agregar logica compleja directamente en handlers de rutas.
- Cada endpoint nuevo debe delegar al menos a un servicio o funcion de dominio separada.
- Nuevos modulos deben mantener nombres por responsabilidad: routers, services, schemas, data_sources.
