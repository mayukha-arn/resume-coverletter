import { LLMProvider_Interface, LLMConfig } from './types';

interface GeminiContent {
  role: string;
  parts: Array<{
    text: string;
  }>;
}

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
  usageMetadata?: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
  };
}

export class GeminiProvider implements LLMProvider_Interface {
  name = 'Google Gemini';
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
  private model = 'gemini-pro';

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Google Gemini API key is required');
    }
    this.apiKey = apiKey;
  }

  async generateText(prompt: string, config?: LLMConfig): Promise<string> {
    const modelId = config?.model || this.model;

    const response = await fetch(
      `${this.baseUrl}/${modelId}:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: config?.temperature ?? 0.7,
            maxOutputTokens: config?.max_tokens || 2000,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Gemini API error: ${error.error?.message || 'Unknown error'}`);
    }

    const data: GeminiResponse = await response.json();

    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    }

    throw new Error('Unexpected response format from Gemini');
  }

  async generateJSON(prompt: string, config?: LLMConfig): Promise<Record<string, unknown>> {
    const jsonPrompt = `${prompt}\n\nRespond with ONLY valid JSON, no markdown or extra text.`;
    const response = await this.generateText(jsonPrompt, config);

    try {
      return JSON.parse(response);
    } catch {
      console.error('Failed to parse JSON from Gemini:', response);
      throw new Error('Invalid JSON response from Gemini');
    }
  }
}
