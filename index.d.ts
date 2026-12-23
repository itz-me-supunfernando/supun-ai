import { Router } from 'express';

export type SupportedLanguage = 'auto' | 'si' | 'singlish' | 'en';
export type AgentProvider = 'pollinations' | 'duckai';

export interface SupunAIOptions {
  model?: string;
  provider?: AgentProvider;
  language?: SupportedLanguage;
  system?: string;
  maxHistory?: number;
}

export interface AgentResult {
  intent: 'ytdl' | 'scrape' | 'music' | 'image' | 'search' | 'code' | 'math' | 'chat';
  language: 'si' | 'singlish' | 'en';
  answer: string;
  tool: string;
  data?: any;
}

export class SupunAI {
  name: string;
  version: string;
  website: string;
  creator: string;
  model: string;
  provider: AgentProvider;
  language: SupportedLanguage;
  system: string;
  maxHistory: number;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;

  constructor(options?: SupunAIOptions);
  resetHistory(): void;
  ask(prompt: string, options?: Record<string, any>): Promise<AgentResult>;
  chat(prompt: string, options?: Record<string, any>): Promise<any>;
  code(prompt: string, options?: Record<string, any>): Promise<any>;
  duckai(query: string, model?: string): Promise<any>;
  search(query: string, options?: Record<string, any>): Promise<any>;
  google(query: string, options?: { hl?: string; gl?: string; kl?: string; timeout?: number }): Promise<any>;
  scrape(url: string, options?: { puppeteer?: boolean }): Promise<any>;
  analyzeWebsite(url: string, question?: string, options?: { puppeteer?: boolean; model?: string; language?: SupportedLanguage }): Promise<any>;
  inspect(url: string, options?: Record<string, any>): Promise<any>;
  debugCode(code: string, codeLang?: string, options?: Record<string, any>): Promise<any>;
  translate(text: string, targetLang?: string, options?: { sourceLang?: string }): Promise<any>;
  image(prompt: string, options?: { width?: number; height?: number; seed?: number; model?: string }): {
    prompt: string;
    url: string;
    width: number;
    height: number;
    model: string;
  };
  music(prompt: string, options?: { title?: string; tags?: string; instrumental?: boolean }): Promise<any>;
  musicShowcase(locale?: string): Promise<any>;
  musicCommunity(): Promise<any>;
  musicDetail(idOrUrl: string): Promise<any>;
  ytdl(queryOrUrl: string, options?: { audioOnly?: boolean; quality?: string }): Promise<any>;
  download(queryOrUrl: string, options?: { audioOnly?: boolean; quality?: string }): Promise<any>;
}

export function createAgent(options?: SupunAIOptions): SupunAI;
export function createRouter(agentOptions?: SupunAIOptions): Router;

export const version: string;
export const website: string;
export const creator: string;

export const sinhala: {
  hasSinhalaScript(text?: string): boolean;
  isSinglish(text?: string): boolean;
  detectLanguage(text?: string, preferred?: string): 'si' | 'singlish' | 'en';
  getSystemPrompt(lang: 'si' | 'singlish' | 'en', customSystem?: string): string;
  detectIntent(text?: string): { intent: string; url?: string; cleanQuery: string };
  t(key: string, lang?: 'si' | 'singlish' | 'en'): string;
};

export const ai: any;
export const duckai: any;
export const google: any;
export const search: any;
export const web: any;
export const ytdl: any;
export const image: any;
export const music: any;
