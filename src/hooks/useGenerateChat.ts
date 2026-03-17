import { useStore } from '../store'
import { useProviderStore } from '../providerStore'
import { generateMessages } from '../providers'
import type { ChatMessage } from '../types'

function advanceTime(base: string, minutesOffset: number): string {
  const [h, m] = base.split(':').map(Number)
  const total = h * 60 + m + minutesOffset
  const hh = Math.floor(total / 60) % 24
  const mm = total % 60
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

function buildSystemPrompt(): string {
  return `You are a chat conversation generator. Generate realistic, natural chat conversations between two people.

Output ONLY a valid JSON array with no extra text. Each item has this shape:
{
  "sender": "a" | "b",
  "content": "message text",
  "minutesFromStart": number
}

Rules:
- Messages must feel authentic, with natural pacing and varied lengths
- Use Chinese slang, abbreviations, emojis where appropriate for the relationship
- Include occasional typos or casual shorthand to feel real
- Don't make every message perfectly articulate
- Timestamp gaps should feel natural (quick replies: 1-3 min, thinking: 5-15 min)
- Output ONLY the JSON array — no explanation, no markdown code blocks`
}

function buildUserPrompt(config: ReturnType<typeof useStore.getState>['config']): string {
  const personalityA = config.participantA.personality
    ? `\n- Person A personality: ${config.participantA.personality}`
    : ''
  const personalityB = config.participantB.personality
    ? `\n- Person B personality: ${config.participantB.personality}`
    : ''

  return `Generate a chat conversation:

- Person A (sender, initiator): ${config.participantA.name}${personalityA}
- Person B (receiver): ${config.participantB.name}${personalityB}
- Their relationship: ${config.relationship}
- Plot / topic: ${config.plot}
- Target message count: approximately ${config.messageCount} messages
- Conversation starts at: ${config.startTime}

Each person's speech style must consistently reflect their personality throughout the conversation.
Person A initiates. Output ONLY the JSON array.`
}

export function useGenerateChat() {
  const { config, setMessages, setGenerating, setError } = useStore()
  const { providerConfig } = useProviderStore()

  const generate = async () => {
    if (!providerConfig.apiKey.trim()) {
      setError('请先在顶部展开「AI 提供商」填写 API Key')
      return
    }

    setGenerating(true)
    setError(null)
    setMessages([])

    try {
      const raw = await generateMessages(
        buildSystemPrompt(),
        buildUserPrompt(config),
        providerConfig,
      )

      // Sort by time
      raw.sort((a, b) => a.minutesFromStart - b.minutesFromStart)

      const messages: ChatMessage[] = []
      let lastDividerMinute = -999

      raw.forEach((item, index) => {
        // Insert timestamp divider every ~30 minutes
        if (item.minutesFromStart - lastDividerMinute >= 30) {
          const t = advanceTime(config.startTime, item.minutesFromStart)
          messages.push({
            id: `divider-${index}`,
            sender: 'a',
            content: t,
            time: t,
            type: 'timestamp-divider',
          })
          lastDividerMinute = item.minutesFromStart
        }

        const time = advanceTime(config.startTime, item.minutesFromStart)
        messages.push({
          id: `msg-${index}-${Date.now()}`,
          sender: item.sender,
          content: item.content,
          time,
          read: item.sender === 'a' ? Math.random() > 0.2 : undefined,
        })
      })

      setMessages(messages)
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : '生成失败，请重试'
      setError(message)
    } finally {
      setGenerating(false)
    }
  }

  return { generate }
}
