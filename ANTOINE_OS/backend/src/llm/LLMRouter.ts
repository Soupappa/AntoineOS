import type { CommandPlan } from '../types/models.js';

export class LLMRouter {
  async planFromCommand(command: string): Promise<CommandPlan> {
    try {
      const response = await fetch('http://127.0.0.1:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama3.1',
          stream: false,
          prompt: `Return ONLY JSON: {"taskId":"...","params":{},"confidence":0-1}. Command: ${command}`
        })
      });
      const data = await response.json() as { response?: string };
      if (data.response) return JSON.parse(data.response) as CommandPlan;
    } catch {
      // fallback heuristics
    }
    return heuristic(command);
  }
}

function heuristic(command: string): CommandPlan {
  const text = command.toLowerCase();
  if (text.includes('svg')) return { taskId: 'findFiles', params: { extension: 'svg', keyword: text.includes('fink') ? 'fink' : '' }, confidence: 0.52 };
  if (text.includes('git')) return { taskId: 'gitStatus', params: {}, confidence: 0.4 };
  return { taskId: 'findFiles', params: { keyword: text.split(' ').slice(-1)[0] }, confidence: 0.2 };
}
