import { readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { TaskModule } from '../types/models.js';

export async function loadTasks(tasksRoot: string): Promise<TaskModule[]> {
  const files = walk(tasksRoot).filter((f) => f.endsWith('.ts') || f.endsWith('.js'));
  const modules = await Promise.all(files.map(async (file) => {
    const mod = await import(pathToFileURL(file).href);
    return mod.task as TaskModule;
  }));
  return modules.filter(Boolean);
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return [full];
  });
}
