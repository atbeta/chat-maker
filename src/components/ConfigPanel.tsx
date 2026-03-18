import { useRef, useState } from 'react'
import { useStore } from '../store'
import type { Platform, OS, ChatParticipant } from '../types'
import ProviderSettings from './ProviderSettings'

const RELATIONSHIPS = ['恋人', '大学同学', '高中同学', '同事', '闺蜜', '兄弟', '家人', '网友']

const DEFAULT_EMOJIS_A = ['👦', '🧑', '👨', '🧔', '👱']
const DEFAULT_EMOJIS_B = ['👧', '🧒', '👩', '👱‍♀️', '🧕']

function isImageAvatar(avatar: string) {
  return avatar.startsWith('data:') || avatar.startsWith('http')
}

interface AvatarPickerProps {
  label: string
  participant: ChatParticipant
  defaultEmojis: string[]
  onChange: (p: ChatParticipant) => void
}

function AvatarPicker({ label, participant, defaultEmojis, onChange }: AvatarPickerProps) {
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string
      onChange({ ...participant, avatar: dataUrl })
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  return (
    <div className="group relative">
      <div className="flex items-start gap-4 p-3 rounded-2xl bg-white border border-gray-100 hover:border-indigo-100 transition-all hover:shadow-sm">
        <div className="relative shrink-0">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-gray-50 cursor-pointer overflow-hidden border-2 border-transparent hover:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
            onClick={() => fileRef.current?.click()}
          >
            {isImageAvatar(participant.avatar) ? (
              <img src={participant.avatar} alt="" className="w-full h-full object-cover" />
            ) : (
              <span>{participant.avatar}</span>
            )}
          </div>
          {isImageAvatar(participant.avatar) && (
            <button
              className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md border border-gray-100 hover:text-red-500 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                onChange({ ...participant, avatar: defaultEmojis[0] })
              }}
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
          </div>
          <input
            value={participant.name}
            onChange={(e) => onChange({ ...participant, name: e.target.value })}
            className="w-full bg-transparent text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:outline-none border-b border-dashed border-gray-200 focus:border-indigo-500 py-0.5 transition-colors"
            placeholder="输入名字"
          />
          <input
            value={participant.personality}
            onChange={(e) => onChange({ ...participant, personality: e.target.value })}
            className="w-full bg-transparent text-xs text-gray-600 placeholder:text-gray-300 focus:outline-none py-0.5"
            placeholder="性格设定 (如: 高冷)"
          />
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </div>
    </div>
  )
}

function Section({ 
  title, 
  icon, 
  children, 
  defaultOpen = false,
  badge
}: { 
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
  badge?: string
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-gray-100 rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:shadow-md shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl transition-colors ${isOpen ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-500'}`}>
            {icon}
          </div>
          <span className="font-bold text-gray-800">{title}</span>
        </div>
        <div className="flex items-center gap-3">
          {badge && <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{badge}</span>}
          <svg 
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-4 pt-0 space-y-4">
          <div className="h-px bg-gray-50 mb-4" />
          {children}
        </div>
      </div>
    </div>
  )
}

interface Props {
  onGenerate: () => void
}

export default function ConfigPanel({ onGenerate }: Props) {
  const { config, setConfig, generating } = useStore()

  return (
    <div className="absolute inset-0 flex flex-col bg-transparent">
      
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 space-y-4 [&::-webkit-scrollbar]:w-0">
        <ProviderSettings />
        
        {/* 角色设定 Section */}
        <Section 
          title="角色设定" 
          defaultOpen={true}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        >
          <div className="grid gap-3">
            <AvatarPicker
              label="发送方 (你)"
              participant={config.participantA}
              defaultEmojis={DEFAULT_EMOJIS_A}
              onChange={(p) => setConfig({ participantA: p })}
            />
            <div className="flex items-center justify-center -my-2 z-10 relative">
              <div className="bg-gray-50 rounded-full p-1.5 border border-white shadow-sm">
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </div>
            </div>
            <AvatarPicker
              label="接收方 (对方)"
              participant={config.participantB}
              defaultEmojis={DEFAULT_EMOJIS_B}
              onChange={(p) => setConfig({ participantB: p })}
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">关系设定</label>
            <div className="flex flex-wrap gap-2">
              {RELATIONSHIPS.map((r) => (
                <button
                  key={r}
                  onClick={() => setConfig({ relationship: r })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    config.relationship === r
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm'
                      : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {r}
                </button>
              ))}
              <input
                value={RELATIONSHIPS.includes(config.relationship) ? '' : config.relationship}
                onChange={(e) => setConfig({ relationship: e.target.value })}
                className="flex-1 min-w-[100px] px-3 py-1.5 rounded-lg text-xs border border-transparent bg-gray-50 focus:bg-white focus:border-indigo-200 focus:outline-none transition-all placeholder:text-gray-400"
                placeholder="自定义关系..."
              />
            </div>
          </div>
        </Section>

        {/* 剧情设定 Section */}
        <Section 
          title="剧情设定" 
          defaultOpen={true}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          }
        >
          <div className="space-y-3">
            <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/50">
              <textarea
                value={config.plot}
                onChange={(e) => setConfig({ plot: e.target.value })}
                rows={4}
                className="w-full bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none resize-none leading-relaxed"
                placeholder="描述聊天发生的场景、起因和大致走向..."
              />
            </div>
            
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  <span>消息数量</span>
                  <span className="text-indigo-600">{config.messageCount} 条</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  value={config.messageCount}
                  onChange={(e) => setConfig({ messageCount: Number(e.target.value) })}
                  className="w-full accent-indigo-500 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">开始时间</label>
                  <input
                    type="time"
                    value={config.startTime}
                    onChange={(e) => setConfig({ startTime: e.target.value })}
                    className="w-full bg-transparent text-sm font-bold text-gray-700 focus:outline-none"
                  />
                </div>
                <div className="bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">日期</label>
                  <input
                    type="date"
                    value={config.startDate}
                    onChange={(e) => setConfig({ startDate: e.target.value })}
                    className="w-full bg-transparent text-sm font-bold text-gray-700 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 系统外观 Section */}
        <Section 
          title="系统外观" 
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">应用平台</label>
              <div className="grid grid-cols-2 gap-2">
                {(['whatsapp', 'wechat'] as Platform[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setConfig({ platform: p })}
                    className={`relative overflow-hidden py-2.5 px-4 rounded-xl text-sm font-bold transition-all duration-300 border ${
                      config.platform === p
                        ? p === 'whatsapp' 
                          ? 'bg-green-50 border-green-200 text-green-700 shadow-sm'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm'
                        : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {config.platform === p && (
                      <div className={`absolute top-0 right-0 p-1 ${p === 'whatsapp' ? 'text-green-500' : 'text-emerald-500'}`}>
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                      </div>
                    )}
                    {p === 'whatsapp' ? 'WhatsApp' : 'WeChat'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">系统风格</label>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  {(['ios', 'android'] as OS[]).map((os) => (
                    <button
                      key={os}
                      onClick={() => setConfig({ os })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        config.os === os
                          ? 'bg-white shadow-sm text-gray-900'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {os === 'ios' ? 'iOS' : 'Android'}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">状态栏</label>
                <button
                  onClick={() => setConfig({ showStatusBar: !config.showStatusBar })}
                  className={`w-full py-1.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    config.showStatusBar
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                      : 'bg-white border-gray-200 text-gray-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${config.showStatusBar ? 'bg-indigo-500' : 'bg-gray-300'}`} />
                  {config.showStatusBar ? '保存时保留' : '保存时隐藏'}
                </button>
              </div>
            </div>
          </div>
        </Section>

      </div>

      {/* Action Footer */}
      <div className="p-4 md:p-6 bg-white/80 md:bg-transparent backdrop-blur-md border-t border-gray-200 z-10 shrink-0">
        <button
          onClick={onGenerate}
          disabled={generating || !config.plot.trim()}
          className={`w-full py-3.5 rounded-xl font-bold text-white text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 ${
            generating || !config.plot.trim()
              ? 'bg-gray-300 cursor-not-allowed shadow-none'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 active:scale-[0.98]'
          }`}
        >
          {generating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white/80" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>生成中...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>生成对话</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
