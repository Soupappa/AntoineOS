import { mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { TaskModule } from '../../types/models.js';

export const task: TaskModule = {
  id: 'archiveMonth',
  name: 'Archive month exports',
  category: 'archive',
  description: 'Copy files matching YYYY-MM from source to archive folder.',
  risk: 'sensitive',
  async run(params, ctx) {
    const sourceDir = String(params.sourceDir || ctx.outputsDir);
    const month = String(params.month || new Date().toISOString().slice(0, 7));
    const target = path.join(ctx.dataDir, 'archives', month);
    mkdirSync(target, { recursive: true });
    const copied: string[] = [];
    for (const name of readdirSync(sourceDir)) {
      if (name.includes(month)) {
        copyFileSync(path.join(sourceDir, name), path.join(target, name));
        copied.push(name);
      }
    }
    return { success: true, summary: `${copied.length} file(s) archived`, output: { target, copied } };
  }
};
