export type TaskRisk = 'safe' | 'sensitive';

export interface TaskContext {
  rootDir: string;
  dataDir: string;
  outputsDir: string;
  logsDir: string;
}

export interface TaskModule {
  id: string;
  name: string;
  category: string;
  description: string;
  risk: TaskRisk;
  run: (params: Record<string, unknown>, ctx: TaskContext) => Promise<TaskResult>;
}

export interface TaskResult {
  success: boolean;
  summary: string;
  preview?: unknown;
  output?: unknown;
  warnings?: string[];
}

export interface TaskRunRecord {
  id: string;
  taskId: string;
  status: 'success' | 'failed' | 'preview';
  params: Record<string, unknown>;
  result: TaskResult;
  createdAt: string;
}

export interface CommandPlan {
  taskId: string;
  params: Record<string, unknown>;
  confidence: number;
}
