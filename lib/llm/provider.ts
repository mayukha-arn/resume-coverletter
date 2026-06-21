import { LLMProvider, LLMProvider_Interface } from './types';
import { GroqProvider } from './groq';
import { HuggingFaceProvider } from './huggingface';
import { GeminiProvider } from './gemini';
import { ClaudeProvider } from './claude';

let cachedProvider: LLMProvider_Interface | null = null;
let cachedProviderName: LLMProvider | null = null;

export function getLLMProvider(): LLMProvider_Interface {
  const providerName = (process.env.NEXT_PUBLIC_LLM_PROVIDER || 'groq') as LLMProvider;

  // Return cached provider if it's the same
  if (cachedProvider && cachedProviderName === providerName) {
    return cachedProvider;
  }

  let provider: LLMProvider_Interface;

  switch (providerName) {
    case 'claude':
      provider = new ClaudeProvider(
        process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || ''
      );
      break;

    case 'groq':
      provider = new GroqProvider(
        process.env.NEXT_PUBLIC_GROQ_API_KEY || ''
      );
      break;

    case 'huggingface':
      provider = new HuggingFaceProvider(
        process.env.NEXT_PUBLIC_HF_API_KEY || ''
      );
      break;

    case 'gemini':
      provider = new GeminiProvider(
        process.env.NEXT_PUBLIC_GEMINI_API_KEY || ''
      );
      break;

    default:
      throw new Error(`Unknown LLM provider: ${providerName}`);
  }

  cachedProvider = provider;
  cachedProviderName = providerName;

  return provider;
}

export function getAvailableProviders(): Array<{ name: string; value: LLMProvider }> {
  return [
    { name: 'Anthropic Claude (Most Capable)', value: 'claude' },
    { name: 'Groq (Fastest - Free)', value: 'groq' },
    { name: 'Google Gemini (Free)', value: 'gemini' },
    { name: 'Hugging Face (Flexible - Free)', value: 'huggingface' },
  ];
}

export function getCurrentProvider(): LLMProvider {
  return (process.env.NEXT_PUBLIC_LLM_PROVIDER || 'groq') as LLMProvider;
}
