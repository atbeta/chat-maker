import type { ProviderMeta } from './types'

export const PROVIDERS: ProviderMeta[] = [
  {
    id: 'anthropic',
    name: 'Anthropic',
    logo: '🟣',
    defaultBaseURL: 'https://api.anthropic.com',
    defaultModel: 'claude-sonnet-4-6',
    models: [
      'claude-opus-4-6',
      'claude-sonnet-4-6',
      'claude-haiku-4-5-20251001',
    ],
    openaiCompat: false,
    placeholder: 'sk-ant-...',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    logo: '⚫',
    defaultBaseURL: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    openaiCompat: true,
    placeholder: 'sk-...',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    logo: '🔀',
    defaultBaseURL: 'https://openrouter.ai/api/v1',
    defaultModel: 'anthropic/claude-sonnet-4-6',
    models: [
      'anthropic/claude-sonnet-4-6',
      'openai/gpt-4o',
      'google/gemini-2.5-pro',
      'deepseek/deepseek-chat',
      'meta-llama/llama-3.3-70b-instruct',
    ],
    openaiCompat: true,
    placeholder: 'sk-or-...',
  },
  {
    id: 'bailian',
    name: '阿里云百炼',
    logo: '🟠',
    defaultBaseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    models: ['qwen-max', 'qwen-plus', 'qwen-turbo', 'qwen-long'],
    openaiCompat: true,
    placeholder: 'sk-...',
  },
  {
    id: 'moonshot',
    name: '月之暗面 (Kimi)',
    logo: '🌙',
    defaultBaseURL: 'https://api.moonshot.cn/v1',
    defaultModel: 'moonshot-v1-32k',
    models: ['moonshot-v1-8k', 'moonshot-v1-32k', 'moonshot-v1-128k'],
    openaiCompat: true,
    placeholder: 'sk-...',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    logo: '🐋',
    defaultBaseURL: 'https://api.deepseek.com',
    defaultModel: 'deepseek-chat',
    models: ['deepseek-chat', 'deepseek-reasoner'],
    openaiCompat: true,
    placeholder: 'sk-...',
  },
  {
    id: 'custom',
    name: '自定义',
    logo: '⚙️',
    defaultBaseURL: '',
    defaultModel: '',
    models: [],
    openaiCompat: true,
    placeholder: 'API Key',
  },
]

export function getProvider(id: string): ProviderMeta {
  return PROVIDERS.find((p) => p.id === id) ?? PROVIDERS[0]
}
