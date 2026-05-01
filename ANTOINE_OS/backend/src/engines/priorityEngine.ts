import { DailyPriority, Front } from '../types/models.js';
import { detectStagnation, suggestNextMove } from './frontsEngine.js';

export const computeDailyPriority = (fronts: Front[]): DailyPriority => {
  const active = fronts.filter((f) => !f.archived);
  const byMomentum = [...active].sort((a, b) => b.momentum - a.momentum);
  const byCompletion = [...active].sort((a, b) => (a.nextCrystal ? 1 : 0) - (b.nextCrystal ? 1 : 0));
  const stagnating = active.find(detectStagnation) ?? null;

  return {
    mostPromisingFront: byMomentum[0] ?? null,
    finishNowFront: byCompletion[0] ?? null,
    ignoreTodayFront: byMomentum.at(-1) ?? null,
    quickWin20min: byMomentum[0] ? suggestNextMove(byMomentum[0]) : 'Créer un front prioritaire',
    dispersionRisk: stagnating ? `${stagnating.name} stagne` : 'Risque faible'
  };
};
