/**
 * Groq model registry.
 *
 * Based on account limits documented in docs/groq-config.md (consulted 30/12/2026).
 * Source: https://console.groq.com/docs/models
 *
 * Context windows and max output tokens are based on published model capabilities.
 * Rate limits per model come from account reference data, not API headers.
 * All null values indicate unverified information.
 *
 * @see docs/groq-config.md for full reference.
 */

import type { ModelInfo } from '@/types/model'

/**
 * Models requested in the account configuration document. Their availability
 * for the current account must be confirmed through the live models endpoint.
 *
 * Rate limits (RPM, RPD, TPM, TPD) are ACCOUNT REFERENCE values, not real-time quotas.
 * API rate-limit headers are retained as provider-window data and are not
 * mapped to RPM/RPD/TPM/TPD without verified window semantics.
 *
 * @see https://console.groq.com/settings/limits
 */
export const groqModels: ModelInfo[] = [
  {
    id: 'qwen/qwen3.8-27b',
    name: 'Qwen 3.8 27B',
    provider: 'Groq Cloud (Qwen)',
    contextWindow: 131_072,
    maxOutputTokens: 16_384,
    tokensPerSecond: 450, // Reference speed from Groq docs
  },
  {
    id: 'openai/gpt-oss-120b',
    name: 'GPT-OSS 120B',
    provider: 'Groq Cloud (OpenAI)',
    contextWindow: 131_072,
    maxOutputTokens: 65_536,
    tokensPerSecond: 500, // Reference speed from Groq docs
  },
  {
    id: 'openai/gpt-oss-20b',
    name: 'GPT-OSS 20B',
    provider: 'Groq Cloud (OpenAI)',
    contextWindow: 131_072,
    maxOutputTokens: 65_536,
    tokensPerSecond: 1000, // Reference speed from Groq docs
  },
  {
    id: 'allam-2-7b',
    name: 'Allam 2 7B',
    provider: 'Groq Cloud (Allam)',
    contextWindow: null,
    maxOutputTokens: null,
    tokensPerSecond: null, // Pendiente de verificación
  },
]

/**
 * Account reference limits for each model.
 * These are the limits consulted in Groq Console, NOT real-time quotas.
 * Real-time remaining quotas come from API response headers per request.
 *
 * Structure: modelId -> { rpm, rpd, tpm, tpd }
 */
export const modelAccountLimits: Record<string, { rpm: number; rpd: number; tpm: number; tpd: number }> = {
  'qwen/qwen3.8-27b': { rpm: 10, rpd: 100, tpm: 8000, tpd: 200000 },
  'openai/gpt-oss-120b': { rpm: 10, rpd: 100, tpm: 8000, tpd: 200000 },
  'openai/gpt-oss-20b': { rpm: 10, rpd: 100, tpm: 8000, tpd: 200000 },
  'allam-2-7b': { rpm: 10, rpd: 100, tpm: 6000, tpd: 500000 },
}

/** Default model ID from GROQ_MODEL env var convention */
export const DEFAULT_MODEL_ID = 'qwen/qwen3.8-27b'
