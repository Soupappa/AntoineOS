import { readdirSync } from 'node:fs';
import path from 'node:path';
import type { TaskModule } from '../../types/models.js';

function scan(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return scan(full);
    return [full];
  });
}

export const task: TaskModule = {
  id: 'findFiles',
  name: 'Find files',
  category: 'filesystem',
  description: 'Search files by keyword and extension.',
  risk: 'safe',
  async run(params, ctx) {
    const baseDir = String(params.baseDir || ctx.rootDir);
    const keyword = String(params.keyword || '').toLowerCase();
    const extension = String(params.extension || '').toLowerCase();
    const files = scan(baseDir)
      .filter((f) => (!extension || f.toLowerCase().endsWith(`.${extension}`)) && (!keyword || path.basename(f).toLowerCase().includes(keyword)))
      .slice(0, 200);
    return { success: true, summary: `${files.length} file(s) found`, output: files };
  }
};
