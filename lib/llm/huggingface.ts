import { LLMProvider_Interface, LLMConfig } from './types';

interface HFResponse {
  generated_text?: string;
  [key: string]: unknown;
}

export class HuggingFaceProvider implements LLMProvider_Interface {
  name = 'Hugging Face';
  private apiKey: string;
  private baseUrl = 'https://api-inference.huggingface.co/models';
  private model = 'mistralai/Mistral-7B-Instruct-v0.1';

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Hugging Face API key is required');
    }
    this.apiKey = apiKey;
  }

  async generateText(prompt: string, config?: LLMConfig): Promise<string> {
    const modelId = config?.model || this.model;

    const response = await fetch(`${this.baseUrl}/${modelId}`, {
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
      method: 'POST',
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_length: config?.max_tokens || 2000,
          temperature: config?.temperature ?? 0.7,
          do_sample: true,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Hugging Face API error: ${error.error?.[0] || 'Unknown error'}`);
    }

    const data: HFResponse[] = await response.json();

    if (Array.isArray(data) && data[0]?.generated_text) {
      return data[0].generated_text.replace(prompt, '').trim();
    }

    throw new Error('Unexpected response format from Hugging Face');
  }

  async generateJSON(prompt: string, config?: LLMConfig): Promise<Record<string, unknown>> {
    const jsonPrompt = `${prompt}\n\nRespond with ONLY valid JSON, no markdown or extra text.`;
    const response = await this.generateText(jsonPrompt, config);

    try {
      return JSON.parse(response);
    } catch {
      console.error('Failed to parse JSON from Hugging Face:', response);
      throw new Error('Invalid JSON response from Hugging Face');
    }
  }
}
