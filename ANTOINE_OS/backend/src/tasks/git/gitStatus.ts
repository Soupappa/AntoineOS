import { execSync } from 'node:child_process';
import type { TaskModule } from '../../types/models.js';

export const task: TaskModule = {
  id: 'gitStatus',
  name: 'Git status',
  category: 'git',
  description: 'Get repository status.',
  risk: 'safe',
  async run(params) {
    const repoPath = String(params.repoPath || process.cwd());
    const output = execSync('git status --short --branch', { cwd: repoPath }).toString();
    return { success: true, summary: 'Git status fetched', output };
  }
};
