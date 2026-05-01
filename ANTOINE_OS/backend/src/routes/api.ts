import { Router } from 'express';
import { archiveFront, createFront, getFronts, updateFront } from '../engines/frontsEngine.js';
import { buildFractalLinks, detectCommonPatterns } from '../engines/fractalEngine.js';
import { readMemory, surfacePatterns, updateMemory } from '../engines/memoryEngine.js';
import { computeDailyPriority } from '../engines/priorityEngine.js';
import { LLMRouter } from '../llm/LLMRouter.js';

const llm = new LLMRouter();
export const api = Router();

api.get('/dashboard', (_req, res) => {
  const fronts = getFronts();
  res.json({ fronts, priority: computeDailyPriority(fronts), fractal: buildFractalLinks(fronts) });
});
api.get('/fronts', (_req, res) => res.json(getFronts()));
api.post('/fronts', (req, res) => res.json(createFront(req.body)));
api.put('/fronts/:id', (req, res) => res.json(updateFront(req.params.id, req.body)));
api.post('/fronts/:id/archive', (req, res) => res.json(archiveFront(req.params.id)));

api.get('/memory', (_req, res) => {
  const memory = readMemory();
  res.json({ ...memory, surfaced: surfacePatterns(memory) });
});
api.put('/memory', (req, res) => res.json(updateMemory(req.body)));

api.get('/fractal', (_req, res) => {
  const fronts = getFronts();
  res.json({ links: buildFractalLinks(fronts), patterns: detectCommonPatterns(fronts) });
});

api.get('/settings/llm', (_req, res) => res.json({ activeProvider: llm.getActiveProvider(), providers: llm.listProviders() }));
api.put('/settings/llm/:provider', (req, res) => res.json(llm.setActiveProvider(req.params.provider as never)));
