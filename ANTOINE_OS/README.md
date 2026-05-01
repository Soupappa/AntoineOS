# ANTOINE OS (V1)

Cockpit local de pilotage multi-fronts: dashboard, fronts, mémoire, fractal map, priorisation quotidienne et couche LLM router prête pour V2.

## Architecture
- `frontend/`: React + Vite UI (dark minimal).
- `backend/`: Express + TypeScript, moteurs métiers (memory/fronts/fractal/priority), API locale.
- `fronts/`, `memory/`, `data/`: stockage JSON local offline-first.
- `outputs/`: classement des actifs publiables.
- `config/llm.json`: abstraction provider (none/mock/ollama/openai/anthropic/openrouter).
- `docs/architecture.md`: design V1->V3 (Archive Engine, FS adapter, Repo adapter, permissions layer).

## Run
```bash
cd backend && npm i && npm run dev
# new terminal
cd frontend && npm i && npm run dev
```
Backend: `http://localhost:4321`, Frontend: `http://localhost:5173`.

## API clés
- `GET /api/dashboard`
- `GET/POST/PUT /api/fronts`
- `POST /api/fronts/:id/archive`
- `GET/PUT /api/memory`
- `GET /api/fractal`
- `GET/PUT /api/settings/llm`

## V2
- branchement Ollama réel via `LLMRouter`.
- Archive Engine + indexation fichiers locaux (type, état, potentiel, liens multi-fronts).
- Action proposal/execution avec confirmation explicite utilisateur.
