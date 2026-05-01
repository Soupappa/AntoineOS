import { Router } from 'express';
import { nanoid } from 'nanoid';
import path from 'node:path';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { loadTasks } from '../engine/taskRegistry.js';
import { LLMRouter } from '../llm/LLMRouter.js';
import type { TaskModule, TaskRunRecord } from '../types/models.js';

const root = path.resolve(process.cwd(), '..');
const ctx = { rootDir: root, dataDir: path.join(root, 'data'), outputsDir: path.join(root, 'outputs'), logsDir: path.join(root, 'logs') };
mkdirSync(ctx.dataDir, { recursive: true });
const historyPath = path.join(ctx.dataDir, 'task-history.json');
const llm = new LLMRouter();
export const api = Router();
let registry: TaskModule[] = [];

loadTasks(path.join(process.cwd(), 'src/tasks')).then((tasks) => { registry = tasks; });

function readHistory(): TaskRunRecord[] {
  if (!existsSync(historyPath)) return [];
  return JSON.parse(readFileSync(historyPath, 'utf-8'));
}
function writeHistory(rows: TaskRunRecord[]) { writeFileSync(historyPath, JSON.stringify(rows, null, 2)); }

api.get('/tasks', (_req, res) => res.json(registry));
api.get('/history', (_req, res) => res.json(readHistory().slice(-50).reverse()));
api.post('/command/plan', async (req, res) => res.json(await llm.planFromCommand(req.body.command || '')));

api.post('/tasks/:id/run', async (req, res) => {
  const task = registry.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'task-not-found' });
  const previewOnly = Boolean(req.body.previewOnly);
  const params = (req.body.params || {}) as Record<string, unknown>;
  if (task.risk === 'sensitive' && previewOnly) {
    return res.json({ success: true, summary: 'Preview generated', preview: { taskId: task.id, params } });
  }
  const result = await task.run(params, ctx);
  const record: TaskRunRecord = { id: nanoid(), taskId: task.id, status: result.success ? 'success' : 'failed', params, result, createdAt: new Date().toISOString() };
  const rows = readHistory(); rows.push(record); writeHistory(rows);
  res.json(record);
});
