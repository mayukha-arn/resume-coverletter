import { LLMProvider_Interface, LLMConfig } from './types';

interface GroqMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface GroqResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class GroqProvider implements LLMProvider_Interface {
  name = 'Groq';
  private apiKey: string;
  private baseUrl = 'https://api.groq.com/openai/v1';

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Groq API key is required');
    }
    this.apiKey = apiKey;
  }

  async generateText(prompt: string, config?: LLMConfig): Promise<string> {
    const response = await this.callAPI([
      {
        role: 'user',
        content: prompt,
      },
    ], config);

    return response.choices[0].message.content;
  }

  async generateJSON(prompt: string, config?: LLMConfig): Promise<Record<string, unknown>> {
    const jsonPrompt = `${prompt}\n\nRespond with ONLY valid JSON, no markdown or extra text.`;
    const response = await this.generateText(jsonPrompt, config);

    try {
      return JSON.parse(response);
    } catch {
      console.error('Failed to parse JSON from Groq:', response);
      throw new Error('Invalid JSON response from Groq');
    }
  }

  private async callAPI(messages: GroqMessage[], config?: LLMConfig): Promise<GroqResponse> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config?.model || 'mixtral-8x7b-32768',
        messages,
        temperature: config?.temperature ?? 0.7,
        max_tokens: config?.max_tokens ?? 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Groq API error: ${error.error?.message || 'Unknown error'}`);
    }

    return response.json();
  }
}
