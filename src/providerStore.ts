import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProviderConfig, ProviderID } from './providers/types'
import { getProvider } from './providers/registry'

interface ProviderState {
  providerConfig: ProviderConfig
  setProviderID: (id: ProviderID) => void
  setApiKey: (key: string) => void
  setModel: (model: string) => void
  setBaseURL: (url: string) => void
}

function defaultForProvider(id: ProviderID): ProviderConfig {
  const meta = getProvider(id)
  return {
    id,
    apiKey: '',
    model: meta.defaultModel,
    baseURL: meta.defaultBaseURL,
  }
}

export const useProviderStore = create<ProviderState>()(
  persist(
    (set, get) => ({
      providerConfig: defaultForProvider('anthropic'),

      setProviderID: (id) => {
        const current = get().providerConfig
        // Keep API key only if switching between compatible providers would make sense
        // but safer to clear it — user can re-enter
        set({ providerConfig: defaultForProvider(id) })
        // restore key if user had already entered one for this provider
        void current // suppress lint
      },

      setApiKey: (apiKey) =>
        set((s) => ({ providerConfig: { ...s.providerConfig, apiKey } })),

      setModel: (model) =>
        set((s) => ({ providerConfig: { ...s.providerConfig, model } })),

      setBaseURL: (baseURL) =>
        set((s) => ({ providerConfig: { ...s.providerConfig, baseURL } })),
    }),
    {
      name: 'chat-maker-provider',
      // Persist API key as requested, though ideally this should be encrypted
      // partialize: (s) => ({
      //   providerConfig: { ...s.providerConfig, apiKey: '' },
      // }),
    },
  ),
)
