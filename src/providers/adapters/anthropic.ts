import Anthropic from '@anthropic-ai/sdk'
import type { ProviderConfig } from '../types'

interface RawMessage {
  sender: 'a' | 'b'
  content: string
  minutesFromStart: number
}

export async function generateWithAnthropic(
  systemPrompt: string,
  userPrompt: string,
  config: ProviderConfig,
): Promise<RawMessage[]> {
  const client = new Anthropic({
    apiKey: config.apiKey,
    dangerouslyAllowBrowser: true,
  })

  const response = await client.messages.create({
    model: config.model,
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  })

  const raw = response.content[0].type === 'text' ? response.content[0].text : ''
  return parseJSON(raw)
}

function parseJSON(raw: string): RawMessage[] {
  const match = raw.match(/\[[\s\S]*\]/)
  if (!match) throw new Error('AI 返回格式错误，请重试')
  return JSON.parse(match[0])
}
