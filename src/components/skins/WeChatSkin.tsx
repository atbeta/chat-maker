import { useState, useRef, useEffect } from 'react'
import { useStore } from '../../store'
import type { ChatConfig, ChatMessage } from '../../types'

// ── Status bars ──────────────────────────────────────────────────────────────

function IOSStatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-6 bg-[#ededed]" style={{ paddingTop: '14px', paddingBottom: '6px' }}>
      <span className="text-black text-[15px] font-semibold">{time}</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="7" width="3" height="5" rx="0.5" fill="black" />
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="black" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" fill="black" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="black" />
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="black" />
          <path d="M8 6.5C6.2 6.5 4.6 7.2 3.4 8.3l1.4 1.4A4.5 4.5 0 018 8.5c1.2 0 2.3.5 3.2 1.2l1.4-1.4C11.4 7.2 9.8 6.5 8 6.5z" fill="black" />
          <path d="M8 3.5C5.2 3.5 2.7 4.6 0.9 6.4l1.4 1.4A7.5 7.5 0 018 5.5c2 0 3.9.8 5.2 2l1.4-1.4C12.8 4.5 10.5 3.5 8 3.5z" fill="black" fillOpacity="0.5" />
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="relative w-[25px] h-[12px] rounded-[2.5px] border-[1.5px] border-black">
            <div className="absolute inset-[1px] right-[1px] bg-black rounded-[1px]" style={{ width: '80%' }} />
          </div>
          <div className="w-[1.5px] h-[5px] bg-black rounded-full opacity-40" />
        </div>
      </div>
    </div>
  )
}

function AndroidStatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-4 bg-[#ededed]" style={{ height: '28px' }}>
      <span className="text-black text-[12px] font-medium">{time}</span>
      <div className="flex items-center gap-1">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
          <rect x="0" y="6" width="2.5" height="5" rx="0.4" fill="black" />
          <rect x="3.5" y="4" width="2.5" height="7" rx="0.4" fill="black" />
          <rect x="7" y="2" width="2.5" height="9" rx="0.4" fill="black" />
          <rect x="10.5" y="0" width="2.5" height="11" rx="0.4" fill="black" />
        </svg>
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path d="M7 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="black" />
          <path d="M7 5.5c-1.4 0-2.7.6-3.6 1.5l1.1 1.1A3 3 0 017 7.5c.8 0 1.5.3 2 .8l1.1-1.1A4.5 4.5 0 007 5.5z" fill="black" />
        </svg>
        <div className="flex items-center">
          <div className="relative w-[20px] h-[10px] rounded-[2px] border border-black">
            <div className="absolute inset-[1px] right-[1px] bg-black rounded-[1px]" style={{ width: '75%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Header ───────────────────────────────────────────────────────────────────

function WeChatHeader({ config }: { config: ChatConfig }) {
  const { participantB, os } = config
  const isIOS = os === 'ios'

  return (
    <div
      className="flex items-center px-3 bg-[#ededed] border-b border-[#d9d9d9] relative"
      style={{ height: isIOS ? '44px' : '56px' }}
    >
      {/* Back */}
      {isIOS ? (
        <div className="flex items-center gap-0.5 text-[#1aad19]">
          <svg width="11" height="18" viewBox="0 0 11 18" fill="none">
            <path d="M9 2L2 9L9 16" stroke="#1aad19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M20 12H4M4 12L10 6M4 12L10 18" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {/* Title centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-[17px] font-medium text-[#111] leading-tight">{participantB.name}</span>
      </div>

      {/* Right: more */}
      <div className="ml-auto">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="5" r="1.5" fill="#111" />
          <circle cx="12" cy="12" r="1.5" fill="#111" />
          <circle cx="12" cy="19" r="1.5" fill="#111" />
        </svg>
      </div>
    </div>
  )
}

// ── Messages ─────────────────────────────────────────────────────────────────

function WeChatMessage({ msg, config }: { msg: ChatMessage; config: ChatConfig }) {
  const isA = msg.sender === 'a'
  const participant = isA ? config.participantA : config.participantB
  const updateMessage = useStore((state) => state.updateMessage)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(msg.content)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setEditContent(msg.content)
  }, [msg.content])

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
      textareaRef.current.focus()
      textareaRef.current.select()
    }
  }, [isEditing])

  const handleBlur = () => {
    setIsEditing(false)
    if (editContent.trim() !== msg.content) {
      updateMessage(msg.id, editContent)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleBlur()
    }
    if (e.key === 'Escape') {
      setIsEditing(false)
      setEditContent(msg.content)
    }
  }

  if (msg.type === 'timestamp-divider') {
    return (
      <div className="flex justify-center my-3">
        <span className="bg-[#00000014] text-[#888] text-[11px] px-3 py-1 rounded-sm">
          {msg.content}
        </span>
      </div>
    )
  }

  return (
    <div className={`flex items-start gap-2 mb-3 ${isA ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className="w-10 h-10 rounded-lg bg-gray-300 flex items-center justify-center text-xl flex-shrink-0 overflow-hidden"
        style={{ borderRadius: '6px' }}
      >
        {(participant.avatar.startsWith('http') || participant.avatar.startsWith('data:')) ? (
          <img src={participant.avatar} alt="" className="w-full h-full object-cover" />
        ) : (
          <span>{participant.avatar}</span>
        )}
      </div>

      {/* Bubble */}
      <div className="max-w-[65%] relative">
        {/* Tail */}
        {isA ? (
          <div
            className="absolute top-2 right-[-6px] w-0 h-0"
            style={{
              borderLeft: '7px solid #95ec69',
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
            }}
          />
        ) : (
          <div
            className="absolute top-2 left-[-6px] w-0 h-0"
            style={{
              borderRight: '7px solid white',
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
            }}
          />
        )}
        <div
          className={`px-3 py-2 rounded-lg text-[15px] leading-[1.45] text-[#111] ${
            isA ? 'bg-[#95ec69]' : 'bg-white'
          }`}
          style={{ wordBreak: 'break-word', borderRadius: '6px' }}
        >
          {isEditing ? (
            <textarea
              ref={textareaRef}
              value={editContent}
              onChange={(e) => {
                setEditContent(e.target.value)
                e.target.style.height = 'auto'
                e.target.style.height = e.target.scrollHeight + 'px'
              }}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent outline-none resize-none overflow-hidden text-[15px] leading-[1.45] text-[#111]"
              rows={1}
              style={{ fontFamily: 'inherit' }}
            />
          ) : (
            <span 
              className="cursor-pointer hover:bg-black/5 rounded px-0.5 transition-colors -mx-0.5"
              onClick={() => {
                setIsEditing(true)
                setEditContent(msg.content)
              }}
              title="点击编辑消息"
            >
              {msg.content}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Input bar ────────────────────────────────────────────────────────────────

function WeChatInputBar({ os }: { os: 'ios' | 'android' }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 bg-[#f5f5f5] border-t border-[#d9d9d9] ${os === 'ios' ? 'py-2 pb-7' : 'py-3'}`}
    >
      {/* Voice toggle */}
      <button className="w-8 h-8 flex items-center justify-center text-[#555]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" stroke="#555" strokeWidth="1.8" />
          <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {/* Input field */}
      <div className="flex-1 bg-white rounded-md px-3 py-2 text-sm text-gray-400 border border-gray-200 h-9 flex items-center">
        <span className="text-transparent">|</span>
      </div>

      {/* Emoji */}
      <button className="w-8 h-8 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#555" strokeWidth="1.8" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="10" r="1" fill="#555" />
          <circle cx="15" cy="10" r="1" fill="#555" />
        </svg>
      </button>

      {/* Add */}
      <button className="w-8 h-8 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#555" strokeWidth="1.8" />
          <path d="M12 8v8M8 12h8" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

// ── Main export ──────────────────────────────────────────────────────────────

interface Props {
  config: ChatConfig
  messages: ChatMessage[]
}

export default function WeChatSkin({ config, messages }: Props) {
  const { os } = config
  const statusTime = config.startTime || '11:24'

  return (
    <div
      className="flex flex-col overflow-hidden bg-white w-full h-full"
      style={{
        fontFamily: os === 'ios'
          ? "-apple-system, 'PingFang SC', sans-serif"
          : "'Roboto', 'Noto Sans SC', sans-serif",
      }}
    >
      {/* Status bar */}
      <div className="chat-status-bar">
        {os === 'ios' ? <IOSStatusBar time={statusTime} /> : <AndroidStatusBar time={statusTime} />}
      </div>

      {/* Header */}
      <WeChatHeader config={config} />

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-3" style={{ background: '#ededed' }}>
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <div className="text-4xl mb-3">💚</div>
            <p className="text-[#888] text-sm">填写左侧信息，点击生成按钮</p>
          </div>
        ) : (
          messages.map((msg) => (
            <WeChatMessage key={msg.id} msg={msg} config={config} />
          ))
        )}
      </div>

      {/* Input bar */}
      <WeChatInputBar os={os} />
    </div>
  )
}
