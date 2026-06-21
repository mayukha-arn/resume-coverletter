export type LLMProvider = 'claude' | 'groq' | 'huggingface' | 'gemini';

export interface LLMMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface LLMResponse {
  content: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export interface LLMConfig {
  model?: string;
  temperature?: number;
  max_tokens?: number;
}

export interface LLMProvider_Interface {
  name: string;
  generateText(prompt: string, config?: LLMConfig): Promise<string>;
  generateJSON(prompt: string, config?: LLMConfig): Promise<Record<string, unknown>>;
}
