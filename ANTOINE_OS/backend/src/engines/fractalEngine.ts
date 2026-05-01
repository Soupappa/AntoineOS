import { Front } from '../types/models.js';

export const detectCommonPatterns = (fronts: Front[]) => {
  const tokens = ['improvisation', 'cristallisation', 'système', 'transversal', 'chaos', 'compression'];
  return tokens.filter((t) => fronts.some((f) => `${f.description} ${f.vision}`.toLowerCase().includes(t)));
};

export const suggestRecycling = (front: Front, all: Front[]) =>
  all
    .filter((f) => f.id !== front.id && f.category === front.category)
    .map((f) => `Réutiliser un actif de ${front.name} vers ${f.name}`)
    .slice(0, 3);

export const buildFractalLinks = (fronts: Front[]) =>
  fronts.flatMap((f) => f.linkedFronts.map((target) => ({ source: f.id, target })));
