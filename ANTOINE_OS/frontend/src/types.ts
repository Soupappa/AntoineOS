export interface TaskModule { id: string; name: string; category: string; description: string; risk: 'safe'|'sensitive' }
export interface TaskRunRecord { id: string; taskId: string; status: string; params: Record<string, unknown>; result: {summary:string; output?:unknown}; createdAt: string }
export interface CommandPlan { taskId: string; params: Record<string, unknown>; confidence: number }
