import { paths, readJson, writeJson } from '../services/storage.js';

type Provider = 'none' | 'mock' | 'ollama' | 'openai' | 'anthropic' | 'openrouter';

type LLMConfig = { activeProvider: Provider; providers: Record<string, Record<string, string>> };

const fallback: LLMConfig = {
  activeProvider: 'none',
  providers: {
    ollama: { baseUrl: 'http://localhost:11434', defaultModel: 'llama3.1' },
    openai: { defaultModel: 'gpt' },
    anthropic: { defaultModel: 'claude' },
    openrouter: { defaultModel: 'openrouter/auto' }
  }
};

export class LLMRouter {
  getActiveProvider() { return readJson(paths.llm, fallback).activeProvider; }
  setActiveProvider(provider: Provider) {
    const cfg = readJson(paths.llm, fallback);
    cfg.activeProvider = provider;
    writeJson(paths.llm, cfg);
    return cfg;
  }
  listProviders() { return Object.keys(readJson(paths.llm, fallback).providers); }
  async complete(prompt: string) { return `[${this.getActiveProvider()}] ${prompt.slice(0, 140)}`; }
  async chat(messages: { role: string; content: string }[]) {
    return { mode: this.getActiveProvider(), reply: messages.at(-1)?.content ?? '' };
  }
}
