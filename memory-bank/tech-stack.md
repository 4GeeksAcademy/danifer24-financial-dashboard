# Tech Stack

## Frontend
- Framework: React 19 con TypeScript.
- Bundler y dev server: Vite.
- UI y visualizacion: Recharts, lucide-react, utilidades de estilos.
- Testing: Vitest.
- Linting: ESLint con configuracion TypeScript.

## Evidencia frontend
- Dependencias y scripts en [frontend/package.json](frontend/package.json).
- Punto de entrada en [frontend/src/main.tsx](frontend/src/main.tsx).
- Pantalla principal en [frontend/src/App.tsx](frontend/src/App.tsx).
- Proxy de desarrollo a backend en [frontend/vite.config.ts](frontend/vite.config.ts).

## Backend
- Framework: FastAPI.
- Servidor ASGI: Uvicorn.
- Debug remoto: debugpy.
- Testing: pytest con soporte de cobertura.

## Evidencia backend
- Dependencias en [backend/requirements.txt](backend/requirements.txt).
- Inicializacion de app en [backend/app/main.py](backend/app/main.py).
- Endpoints y logica de dominio en [backend/app/routes.py](backend/app/routes.py).
- Suite de pruebas en [backend/tests/test_routes.py](backend/tests/test_routes.py).
- Comando de arranque en [backend/Dockerfile](backend/Dockerfile).

## Infraestructura y tooling
- Orquestacion local: Docker Compose con servicios frontend y backend.
- Puertos: frontend 5173, backend 8000, debug backend 5678.
- Volumenes montados para desarrollo en caliente.

## Evidencia infraestructura
- Servicios y puertos en [docker-compose.yml](docker-compose.yml).
- Guia de arranque en [README.md](README.md) y [README.es.md](README.es.md).

## Dependencias clave
- Front runtime: react, react-dom, recharts, lucide-react.
- Front dev: vite, typescript, vitest, eslint, tailwindcss.
- Back runtime: fastapi, uvicorn, debugpy.
- Back test: pytest, pytest-cov, httpx.

## Observaciones tecnicas
- En backend las versiones no estan fijadas de forma estricta en requirements.
- No hay workflows de CI visibles en el repositorio al momento de este documento.
