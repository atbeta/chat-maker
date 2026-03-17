import type { ProviderConfig } from './types'
import { getProvider } from './registry'
import { generateWithAnthropic } from './adapters/anthropic'
import { generateWithOpenAICompat } from './adapters/openai-compat'

export interface RawMessage {
  sender: 'a' | 'b'
  content: string
  minutesFromStart: number
}

export async function generateMessages(
  systemPrompt: string,
  userPrompt: string,
  config: ProviderConfig,
): Promise<RawMessage[]> {
  if (!config.apiKey.trim()) throw new Error('请先填写 API Key')

  const meta = getProvider(config.id)

  if (!meta.openaiCompat) {
    return generateWithAnthropic(systemPrompt, userPrompt, config)
  } else {
    return generateWithOpenAICompat(systemPrompt, userPrompt, config)
  }
}

export { PROVIDERS, getProvider } from './registry'
export type { ProviderConfig, ProviderID, ProviderMeta } from './types'
