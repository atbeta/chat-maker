import OpenAI from 'openai'
import type { ProviderConfig } from '../types'
import { getProvider } from '../registry'

interface RawMessage {
  sender: 'a' | 'b'
  content: string
  minutesFromStart: number
}

export async function generateWithOpenAICompat(
  systemPrompt: string,
  userPrompt: string,
  config: ProviderConfig,
): Promise<RawMessage[]> {
  const meta = getProvider(config.id)
  const baseURL = config.id === 'custom' ? config.baseURL : meta.defaultBaseURL

  if (!baseURL) throw new Error('请填写自定义 API 地址')

  const client = new OpenAI({
    apiKey: config.apiKey,
    baseURL,
    dangerouslyAllowBrowser: true,
    // OpenRouter requires these headers for rankings/attribution
    defaultHeaders:
      config.id === 'openrouter'
        ? { 'HTTP-Referer': window.location.origin, 'X-Title': 'Chat Maker' }
        : undefined,
  })

  const response = await client.chat.completions.create({
    model: config.model,
    max_tokens: 4096,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  })

  const raw = response.choices[0]?.message?.content ?? ''
  return parseJSON(raw)
}

function parseJSON(raw: string): RawMessage[] {
  const match = raw.match(/\[[\s\S]*\]/)
  if (!match) throw new Error('AI 返回格式错误，请重试')
  return JSON.parse(match[0])
}
