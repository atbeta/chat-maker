import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChatConfig, GenerateState } from './types'

const defaultConfig: ChatConfig = {
  platform: 'whatsapp',
  os: 'ios',
  showStatusBar: true,
  participantA: { name: '小明', avatar: '👦', personality: '' },
  participantB: { name: '小红', avatar: '👧', personality: '' },
  relationship: '大学同学',
  plot: '约周末一起出去玩',
  messageCount: 20,
  startTime: '11:24',
  startDate: new Date().toISOString().split('T')[0],
}

export const useStore = create<GenerateState>()(
  persist(
    (set) => ({
      config: defaultConfig,
      messages: [],
      generating: false,
      error: null,
      setConfig: (partial) =>
        set((s) => ({ config: { ...s.config, ...partial } })),
      setMessages: (messages) => set({ messages }),
      updateMessage: (id, content) =>
        set((s) => ({
          messages: s.messages.map((m) =>
            m.id === id ? { ...m, content } : m
          ),
        })),
      setGenerating: (generating) => set({ generating }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'chat-maker-storage',
      partialize: (state) => ({ config: state.config }), // Only persist config
    }
  )
)
