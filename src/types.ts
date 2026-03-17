export type Platform = 'whatsapp' | 'wechat'

export type OS = 'ios' | 'android'

export interface ChatParticipant {
  name: string
  /** emoji character OR a data: URL / https: URL */
  avatar: string
  personality: string
}

export interface ChatMessage {
  id: string
  sender: 'a' | 'b'
  content: string
  time: string
  read?: boolean
  type?: 'text' | 'timestamp-divider'
}

export interface ChatConfig {
  platform: Platform
  os: OS
  showStatusBar: boolean
  participantA: ChatParticipant
  participantB: ChatParticipant
  relationship: string
  plot: string
  messageCount: number
  startTime: string
  startDate: string
}

export interface GenerateState {
  config: ChatConfig
  messages: ChatMessage[]
  generating: boolean
  error: string | null
  setConfig: (config: Partial<ChatConfig>) => void
  setMessages: (messages: ChatMessage[]) => void
  updateMessage: (id: string, content: string) => void
  setGenerating: (v: boolean) => void
  setError: (e: string | null) => void
}
