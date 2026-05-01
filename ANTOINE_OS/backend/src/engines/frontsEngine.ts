import { nanoid } from 'nanoid';
import { Front } from '../types/models.js';
import { paths, readJson, writeJson } from '../services/storage.js';

export const getFronts = () => readJson<Front[]>(paths.fronts, []);

export const createFront = (front: Omit<Front, 'id' | 'momentum' | 'updatedAt'>) => {
  const fronts = getFronts();
  const newFront: Front = {
    ...front,
    id: nanoid(),
    momentum: calculateMomentum(front),
    updatedAt: new Date().toISOString()
  };
  fronts.push(newFront);
  writeJson(paths.fronts, fronts);
  return newFront;
};

export const updateFront = (id: string, patch: Partial<Front>) => {
  const fronts = getFronts();
  const idx = fronts.findIndex((f) => f.id === id);
  if (idx === -1) return null;
  const merged = { ...fronts[idx], ...patch };
  merged.momentum = calculateMomentum(merged);
  merged.updatedAt = new Date().toISOString();
  fronts[idx] = merged;
  writeJson(paths.fronts, fronts);
  return merged;
};

export const archiveFront = (id: string) => updateFront(id, { archived: true, state: 'archived' });

export const calculateMomentum = (front: Partial<Front>) => {
  const ready = front.readyAssets?.length ?? 0;
  const blockers = front.blockers?.length ?? 0;
  const threads = front.openThreads?.length ?? 0;
  const priority = front.priority ?? 3;
  return Math.max(0, Math.min(100, 40 + ready * 12 - blockers * 10 + threads * 4 + priority * 6));
};

export const detectStagnation = (front: Front) => {
  const lastUpdate = new Date(front.updatedAt).getTime();
  const days = (Date.now() - lastUpdate) / (1000 * 3600 * 24);
  return days > 10 || front.momentum < 35;
};

export const suggestNextMove = (front: Front) => {
  if (front.blockers.length) return `Débloquer: ${front.blockers[0]}`;
  if (front.nextCrystal) return `Cristalliser: ${front.nextCrystal}`;
  return `Produire un actif publiable en 20 min pour ${front.name}`;
};
