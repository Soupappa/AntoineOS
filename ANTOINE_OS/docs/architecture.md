# Antoine OS - Architecture

## V1 (implémenté)
- Cockpit multi-fronts utilisable sans IA.
- Engines séparés: Fronts, Memory, Fractal, Priority.
- LLM Router abstrait, provider actif configurable.

## Préparation V2/V3 agentique
- `Archive Engine`: indexe créations et statut (draft, ready, archive, demo, product, recyclable).
- `File System Adapter`: lecture/écriture sécurisée sur répertoires locaux.
- `Repo Adapter`: opérations Git (analyse, branches, préparation release).
- `Action Permissions Layer`: proposal -> preview -> explicit confirm -> execute.

Ce découpage évite les appels directs destructifs et garde une mémoire opérable, traçable, réversible.
