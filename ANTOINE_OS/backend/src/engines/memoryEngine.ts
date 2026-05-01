import { Memory } from '../types/models.js';
import { paths, readJson, writeJson } from '../services/storage.js';

const fallback: Memory = {
  identity: 'Créateur multi-front à pensée fractale',
  recurringPatterns: [],
  currentFocus: [],
  goodIdeas: [],
  deadEnds: [],
  notes: [],
  history: []
};

export const readMemory = () => readJson<Memory>(paths.memory, fallback);

export const updateMemory = (patch: Partial<Memory>) => {
  const current = readMemory();
  const merged = { ...current, ...patch };
  merged.history = [
    { timestamp: new Date().toISOString(), summary: summarizeMemory(merged) },
    ...current.history
  ].slice(0, 30);
  writeJson(paths.memory, merged);
  return merged;
};

export const summarizeMemory = (memory: Memory) =>
  `Focus ${memory.currentFocus.slice(0, 2).join(', ') || 'à définir'} | Patterns ${memory.recurringPatterns.length}`;

export const surfacePatterns = (memory: Memory) =>
  memory.recurringPatterns.filter((p) => /->|local|transversal|cristallisation/i.test(p));
