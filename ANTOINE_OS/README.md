# ANTOINE BUTLER (V1)

Application locale Windows pour piloter la logistique créative (fichiers, scripts, git, archivage, commandes naturelles).

## Architecture

```
ANTOINE_OS/
  frontend/        # React + Vite dashboard
  backend/         # Node + TypeScript API locale
    src/tasks/     # tâches modulaires auto-loadées
  config/          # config locale
  data/            # historique, archives, base JSON
  logs/            # logs d'exécution
  outputs/         # exports
```

## MVP inclus

- Task Engine modulaire (auto-loader + registry)
- Tâches MVP:
  - `findFiles`
  - `runScript`
  - `gitStatus`
  - `archiveMonth`
- Command Bar avec interprétation naturelle via Ollama (`/api/generate`) + fallback heuristique
- Historique local JSON (`data/task-history.json`)
- Prévisualisation forcée pour tâches sensibles (`runScript`, `archiveMonth`)

## Lancer en local (Windows)

### 1) Backend
```powershell
cd ANTOINE_OS\backend
npm install
npm run dev
```

### 2) Frontend
```powershell
cd ANTOINE_OS\frontend
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4321

## Brancher tes vrais dossiers/scripts

- Dans l'UI, passe `baseDir`/`sourceDir`/`repoPath` dans les params API pour pointer sur tes chemins Windows.
- Pour un script existant:
  - tâche `runScript`
  - paramètre `command`: ex `powershell -File "D:\\Studio\\scripts\\publish.ps1"`

## Ajouter une nouvelle tâche

1. Créer un fichier dans `backend/src/tasks/<categorie>/maTache.ts`
2. Exporter `task` avec interface `TaskModule`
3. Relancer `npm run dev`
4. La tâche apparaît automatiquement dans Task Center

Exemple squelette:

```ts
import type { TaskModule } from '../../types/models.js';

export const task: TaskModule = {
  id: 'prepareClientDelivery',
  name: 'Prepare client delivery',
  category: 'workflow',
  description: 'Assemble assets and generate delivery package.',
  risk: 'sensitive',
  async run(params, ctx) {
    return { success: true, summary: 'Delivery prepared', output: { params, ctx } };
  }
};
```
