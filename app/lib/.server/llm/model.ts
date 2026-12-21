import { createOpenAI } from '@ai-sdk/openai';

export const DEFAULT_OPENAI_MODEL = 'gpt-4o';

interface OpenAIConfig {
  apiKey: string;
  model?: string;
  baseURL?: string;
}

export function getOpenAIModel({ apiKey, model, baseURL }: OpenAIConfig) {
  const openai = createOpenAI({
    apiKey,
    ...(baseURL ? { baseURL } : {}),
  });

  return openai(model || DEFAULT_OPENAI_MODEL);
}
