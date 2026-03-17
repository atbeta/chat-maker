export type ProviderID =
  | 'anthropic'
  | 'openai'
  | 'openrouter'
  | 'bailian'
  | 'moonshot'
  | 'deepseek'
  | 'custom'

/** Runtime config stored by the user */
export interface ProviderConfig {
  id: ProviderID
  apiKey: string
  model: string
  /** Only for 'custom' */
  baseURL?: string
}

/** Static metadata for each provider */
export interface ProviderMeta {
  id: ProviderID
  name: string
  logo: string // emoji or short text
  defaultBaseURL: string
  defaultModel: string
  models: string[]
  /** Does this provider use the OpenAI-compatible format? */
  openaiCompat: boolean
  placeholder: string // API key hint
}
