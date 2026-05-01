import type { CommandPlan, TaskModule, TaskRunRecord } from '../types';
const API = 'http://localhost:4321/api';
export const getTasks = async (): Promise<TaskModule[]> => fetch(`${API}/tasks`).then((r) => r.json());
export const getHistory = async (): Promise<TaskRunRecord[]> => fetch(`${API}/history`).then((r) => r.json());
export const planCommand = async (command: string): Promise<CommandPlan> => fetch(`${API}/command/plan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ command }) }).then((r) => r.json());
export const runTask = async (taskId: string, params: Record<string, unknown>, previewOnly = false): Promise<TaskRunRecord | { preview: unknown; summary: string }> => fetch(`${API}/tasks/${taskId}/run`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ params, previewOnly }) }).then((r) => r.json());
