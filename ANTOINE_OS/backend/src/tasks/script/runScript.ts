import { spawn } from 'node:child_process';
import type { TaskModule } from '../../types/models.js';

export const task: TaskModule = {
  id: 'runScript',
  name: 'Run existing script',
  category: 'script',
  description: 'Execute PowerShell, CMD, or Node script.',
  risk: 'sensitive',
  async run(params) {
    const command = String(params.command || '');
    if (!command) return { success: false, summary: 'Missing command' };
    const output = await new Promise<string>((resolve, reject) => {
      const proc = spawn(command, { shell: true });
      let data = '';
      proc.stdout.on('data', (chunk) => data += chunk.toString());
      proc.stderr.on('data', (chunk) => data += chunk.toString());
      proc.on('close', () => resolve(data.slice(0, 8000)));
      proc.on('error', reject);
    });
    return { success: true, summary: 'Script finished', output };
  }
};
