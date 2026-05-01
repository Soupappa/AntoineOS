import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), '..');

export const paths = {
  fronts: path.join(root, 'fronts', 'fronts.json'),
  memory: path.join(root, 'memory', 'memory.json'),
  archive: path.join(root, 'data', 'archive.json'),
  llm: path.join(root, 'config', 'llm.json')
};

const ensure = (filePath: string, fallback: unknown) => {
  if (!fs.existsSync(filePath)) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
  }
};

export const readJson = <T>(filePath: string, fallback: T): T => {
  ensure(filePath, fallback);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
};

export const writeJson = <T>(filePath: string, payload: T) => {
  fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
};
