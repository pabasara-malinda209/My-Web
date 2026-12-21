import { env } from 'node:process';

/**
 * The `cloudflareEnv` is only used when deployed or when previewing locally (wrangler).
 * In development the environment variables are available through `env`.
 */
export function getAPIKey(cloudflareEnv: Env) {
  const key = env.OPENAI_API_KEY || cloudflareEnv.OPENAI_API_KEY;

  if (!key) {
    throw new Error('OPENAI_API_KEY is not set. Add it to .env.local (local) or .dev.vars / Cloudflare env (deployed).');
  }

  return key;
}

export function getModelName(cloudflareEnv: Env) {
  return env.OPENAI_MODEL || cloudflareEnv.OPENAI_MODEL || undefined;
}

export function getBaseURL(cloudflareEnv: Env) {
  return env.OPENAI_BASE_URL || cloudflareEnv.OPENAI_BASE_URL || undefined;
}
