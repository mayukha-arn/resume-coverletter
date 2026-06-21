import Anthropic from '@anthropic-ai/sdk';
import { LLMProvider_Interface, LLMConfig } from './types';

export class ClaudeProvider implements LLMProvider_Interface {
  name = 'Anthropic Claude';
  private client: Anthropic;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Anthropic API key is required');
    }
    this.client = new Anthropic({
      apiKey,
    });
  }

  async generateText(prompt: string, config?: LLMConfig): Promise<string> {
    const message = await this.client.messages.create({
      model: config?.model || 'claude-opus-4-1',
      max_tokens: config?.max_tokens || 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text;
    }

    throw new Error('Unexpected response type from Claude');
  }

  async generateJSON(prompt: string, config?: LLMConfig): Promise<Record<string, unknown>> {
    const jsonPrompt = `${prompt}\n\nRespond with ONLY valid JSON, no markdown or extra text.`;
    const response = await this.generateText(jsonPrompt, config);

    try {
      return JSON.parse(response);
    } catch {
      console.error('Failed to parse JSON from Claude:', response);
      throw new Error('Invalid JSON response from Claude');
    }
  }
}
