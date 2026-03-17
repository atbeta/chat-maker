import { useState } from 'react'
import { useProviderStore } from '../providerStore'
import { PROVIDERS, getProvider } from '../providers'
import type { ProviderID } from '../providers'

export default function ProviderSettings() {
  const { providerConfig, setProviderID, setApiKey, setModel, setBaseURL } = useProviderStore()
  const [showKey, setShowKey] = useState(false)
  const [open, setOpen] = useState(false)

  const meta = getProvider(providerConfig.id)

  return (
    <div className="border-b border-gray-200">
      {/* Collapsed summary bar */}
      <button
        className="w-full flex items-center justify-between px-6 py-3 hover:bg-gray-50 transition-colors"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex items-center gap-2">
          <span className="text-base text-indigo-600">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-sm font-medium text-gray-700">{meta.name}</span>
          <span className="text-xs text-gray-400 font-mono truncate max-w-[140px]">
            {providerConfig.model || '未设置模型'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {providerConfig.apiKey ? (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">已配置</span>
          ) : (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">未配置</span>
          )}
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="px-6 pb-5 space-y-4 bg-gray-50 border-t border-gray-100">
          {/* Provider dropdown */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mt-4 mb-1.5">
              AI 提供商
            </label>
            <div className="relative">
              <select
                value={providerConfig.id}
                onChange={(e) => setProviderID(e.target.value as ProviderID)}
                className="w-full appearance-none px-3 py-2 pr-8 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-blue-400 cursor-pointer"
              >
                {PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Custom base URL */}
          {providerConfig.id === 'custom' && (
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                API 地址
              </label>
              <input
                value={providerConfig.baseURL ?? ''}
                onChange={(e) => setBaseURL(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-blue-400 font-mono"
                placeholder="https://your-endpoint/v1"
              />
            </div>
          )}

          {/* Model input */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              模型
            </label>
            <input
              value={providerConfig.model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-blue-400 font-mono"
              placeholder={meta.defaultModel || '输入模型 ID'}
            />
          </div>

          {/* API Key */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={providerConfig.apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3 py-2 pr-10 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-blue-400 font-mono"
                placeholder={meta.placeholder}
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showKey ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">API Key 将加密存储在本地，下次访问无需重新输入</p>
          </div>
        </div>
      )}
    </div>
  )
}
