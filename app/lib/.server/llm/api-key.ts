import { env } from 'node:process';

export interface RuntimeEnv {
  OPENAI_API_KEY?: string;
  OPENAI_MODEL?: string;
  OPENAI_BASE_URL?: string;
}

export function getAPIKey(runtimeEnv: RuntimeEnv) {
  const key = env.OPENAI_API_KEY || runtimeEnv.OPENAI_API_KEY;

  if (!key) {
    throw new Error('OPENAI_API_KEY is not set. Add it to the Netlify site environment variables.');
  }

  return key;
}

export function getModelName(runtimeEnv: RuntimeEnv) {
  return env.OPENAI_MODEL || runtimeEnv.OPENAI_MODEL || undefined;
}

export function getBaseURL(runtimeEnv: RuntimeEnv) {
  return env.OPENAI_BASE_URL || runtimeEnv.OPENAI_BASE_URL || undefined;
}
