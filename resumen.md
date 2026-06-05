# Resumen del proyecto: Financial Dashboard

## 1) Resumen general
Este repositorio implementa un dashboard financiero full-stack con dos capas principales:
- Frontend: aplicacion React + TypeScript que presenta KPIs y graficos.
- Backend: API en FastAPI que entrega metricas financieras (mock) con filtros.

La ejecucion local recomendada se hace con Docker Compose, levantando ambos servicios para trabajar de forma integrada.

## 2) Carpetas clave

### Raiz
- `docker-compose.yml`: orquesta servicios frontend y backend.
- `README.md` y `README.es.md`: guias de arranque y contexto del proyecto.

### Backend (`backend/`)
- `app/main.py`: inicializacion de FastAPI y registro del router.
- `app/routes.py`: modelos, logica de negocio y endpoints de metricas.
- `tests/test_routes.py`: pruebas de endpoints y funciones de filtrado.
- `Dockerfile`: imagen y comando de arranque del backend.

### Frontend (`frontend/`)
- `src/main.tsx`: punto de entrada de React.
- `src/App.tsx`: composicion principal de la vista y consumo de API.
- `src/components/dashboard/`: componentes visuales del dashboard (header, KPIs, charts).
- `src/lib/financial-utils.ts`: transformaciones de datos (KPIs, agregacion mensual, formateos).
- `src/lib/financial-utils.test.ts`: pruebas unitarias de utilidades.
- `vite.config.ts`: configuracion de Vite y proxy para `/api`.
- `package.json`: scripts de desarrollo, build, lint y test.

## 3) Servicios
Los servicios definidos en `docker-compose.yml` son:

1. `frontend`
- Construye desde `./frontend`.
- Expone el puerto `5173`.
- Depende de `backend`.

2. `backend`
- Construye desde `./backend`.
- Expone `8000` para API y `5678` para debug.

Comando de arranque:

```bash
docker compose up --build
```

Direcciones esperadas:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- Docs API: `http://localhost:8000/docs`

## 4) Entry points clave

### Backend
1. `backend/app/main.py`
- Crea la app FastAPI.
- Configura CORS.
- Incluye el router de rutas.

2. `backend/Dockerfile`
- Ejecuta Uvicorn sobre `app.main:app` con recarga y soporte de debug.

### Frontend
1. `frontend/src/main.tsx`
- Monta la aplicacion React sobre el nodo `root`.

2. `frontend/src/App.tsx`
- Ejecuta la carga inicial de datos (`/api/metrics`).
- Calcula KPIs y datos mensuales para graficos.
- Renderiza layout principal, estado de carga y errores.

3. `frontend/vite.config.ts`
- Define proxy de desarrollo para que `/api` apunte al backend.

## 5) Flujo funcional del proyecto
1. El usuario abre el frontend en `5173`.
2. El frontend consulta endpoints del backend bajo `/api/...`.
3. El backend genera y filtra movimientos financieros mock.
4. El frontend transforma esos datos en indicadores y visualizaciones.
5. La UI muestra KPIs, evolucion mensual y estados de error/carga.

## 6) Ejemplos de codigo representativos

Ejemplo backend (entry point de la API):

```python
app = FastAPI(title="Financial Metrics API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
app.include_router(router)
```

Ejemplo frontend (entrada y carga de datos):

```ts
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const response = await fetch(`${API_BASE_URL}/api/metrics`)
```

## 7) Conclusiones
- Proyecto pensado para desarrollo guiado por datos financieros y visualizacion.
- Arquitectura clara de 2 servicios y separacion frontend/backend.
- Entry points y estructura de carpetas bien definidos para extender funcionalidades.
- Base de pruebas en ambas capas para evolucionar con menor riesgo.
