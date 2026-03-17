import { useState, useRef, useEffect } from 'react'
import { useStore } from '../../store'
import type { ChatConfig, ChatMessage } from '../../types'

// ── Status bars ──────────────────────────────────────────────────────────────

function IOSStatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-[#075E54]" style={{ paddingTop: '14px' }}>
      <span className="text-white text-[15px] font-semibold">{time}</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="7" width="3" height="5" rx="0.5" fill="white" />
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="white" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" fill="white" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="white" />
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="white" />
          <path d="M8 6.5C6.2 6.5 4.6 7.2 3.4 8.3l1.4 1.4A4.5 4.5 0 018 8.5c1.2 0 2.3.5 3.2 1.2l1.4-1.4C11.4 7.2 9.8 6.5 8 6.5z" fill="white" />
          <path d="M8 3.5C5.2 3.5 2.7 4.6 0.9 6.4l1.4 1.4A7.5 7.5 0 018 5.5c2 0 3.9.8 5.2 2l1.4-1.4C12.8 4.5 10.5 3.5 8 3.5z" fill="white" fillOpacity="0.7" />
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="relative w-[25px] h-[12px] rounded-[2.5px] border-[1.5px] border-white">
            <div className="absolute inset-[1px] right-[1px] bg-white rounded-[1px]" style={{ width: '80%' }} />
          </div>
          <div className="w-[1.5px] h-[5px] bg-white rounded-full opacity-60" />
        </div>
      </div>
    </div>
  )
}

function AndroidStatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-4 bg-[#075E54]" style={{ height: '28px' }}>
      <span className="text-white text-[12px] font-medium">{time}</span>
      <div className="flex items-center gap-1">
        {/* Signal bars */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
          <rect x="0" y="6" width="2.5" height="5" rx="0.4" fill="white" />
          <rect x="3.5" y="4" width="2.5" height="7" rx="0.4" fill="white" />
          <rect x="7" y="2" width="2.5" height="9" rx="0.4" fill="white" />
          <rect x="10.5" y="0" width="2.5" height="11" rx="0.4" fill="white" />
          <rect x="14" y="0" width="2" height="11" rx="0.4" fill="white" fillOpacity="0.3" />
        </svg>
        {/* Wifi */}
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path d="M7 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="white" />
          <path d="M7 5.5c-1.4 0-2.7.6-3.6 1.5l1.1 1.1A3 3 0 017 7.5c.8 0 1.5.3 2 .8l1.1-1.1A4.5 4.5 0 007 5.5z" fill="white" />
          <path d="M7 3C4.8 3 2.8 3.9 1.4 5.3l1.1 1.1C3.7 5.1 5.2 4.5 7 4.5s3.3.6 4.5 1.7L12.6 5C11.2 3.9 9.2 3 7 3z" fill="white" fillOpacity="0.6" />
        </svg>
        {/* Battery */}
        <div className="flex items-center">
          <div className="relative w-[20px] h-[10px] rounded-[2px] border border-white">
            <div className="absolute inset-[1px] right-[1px] bg-white rounded-[1px]" style={{ width: '75%' }} />
          </div>
          <div className="w-[1.5px] h-[4px] bg-white rounded-r ml-[1px]" />
        </div>
      </div>
    </div>
  )
}

// ── Header bar ───────────────────────────────────────────────────────────────

function WhatsAppHeader({ config }: { config: ChatConfig }) {
  const { participantB, os } = config
  const isIOS = os === 'ios'

  return (
    <div
      className="flex items-center gap-3 px-3 bg-[#075E54]"
      style={{ height: isIOS ? '52px' : '56px', paddingBottom: isIOS ? '8px' : '0' }}
    >
      {/* Back arrow (iOS shows "<", android shows arrow) */}
      {isIOS ? (
        <div className="flex items-center gap-0.5 -ml-1">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
            <path d="M10 2L2 10L10 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M20 12H4M4 12L10 6M4 12L10 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {/* Avatar */}
      <div className="w-9 h-9 rounded-full bg-gray-400 flex items-center justify-center text-lg flex-shrink-0 overflow-hidden">
        {(participantB.avatar.startsWith('http') || participantB.avatar.startsWith('data:')) ? (
          <img src={participantB.avatar} alt="" className="w-full h-full object-cover" />
        ) : (
          <span>{participantB.avatar}</span>
        )}
      </div>

      {/* Name & status */}
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium text-[15px] leading-tight truncate">{participantB.name}</div>
        <div className="text-[#b2dfdb] text-[12px] leading-tight">在线</div>
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-5">
        {/* Video call */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M15 10l4.553-2.277A1 1 0 0121 8.68v6.64a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* Phone call */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.574 2.81.7A2 2 0 0122 14.92v2z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* Menu dots */}
        <svg width="4" height="18" viewBox="0 0 4 18" fill="none">
          <circle cx="2" cy="2" r="1.5" fill="white" />
          <circle cx="2" cy="9" r="1.5" fill="white" />
          <circle cx="2" cy="16" r="1.5" fill="white" />
        </svg>
      </div>
    </div>
  )
}

// ── Messages ─────────────────────────────────────────────────────────────────

function TickIcon({ read }: { read?: boolean }) {
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" fill="none" className="inline-block ml-1">
      {read ? (
        <>
          <path d="M1 6L5 10L15 1" stroke="#4FC3F7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 6L9 10" stroke="#4FC3F7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 4L8 8" stroke="#4FC3F7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M1 6L5 10L15 1" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 6L10 10" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}

function Message({ msg }: { msg: ChatMessage; config?: ChatConfig }) {
  const isA = msg.sender === 'a'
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
      // Select all text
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
      <div className="flex justify-center my-2">
        <span className="bg-[#e1f2fb] text-[#6b7c85] text-[11.5px] px-3 py-1 rounded-full shadow-sm">
          {msg.content}
        </span>
      </div>
    )
  }

  return (
    <div className={`flex ${isA ? 'justify-end' : 'justify-start'} mb-1`}>
      <div
        className={`relative max-w-[72%] px-3 py-2 ${
          isA
            ? 'bg-[#dcf8c6] rounded-tl-2xl rounded-tr-sm rounded-br-2xl rounded-bl-2xl'
            : 'bg-white rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl'
        }`}
        style={{ wordBreak: 'break-word' }}
      >
        {/* Bubble tail */}
        {isA ? (
          <div
            className="absolute top-0 right-[-7px] w-0 h-0"
            style={{
              borderLeft: '8px solid #dcf8c6',
              borderTop: '8px solid transparent',
              borderBottom: '0px solid transparent',
            }}
          />
        ) : (
          <div
            className="absolute top-0 left-[-7px] w-0 h-0"
            style={{
              borderRight: '8px solid white',
              borderTop: '8px solid transparent',
              borderBottom: '0px solid transparent',
            }}
          />
        )}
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
            className="w-full bg-transparent outline-none resize-none overflow-hidden text-[14.5px] leading-[1.4] text-[#111]"
            rows={1}
            style={{ fontFamily: 'inherit' }}
          />
        ) : (
          <span 
            className="text-[14.5px] text-[#111] leading-[1.4] cursor-pointer hover:bg-black/5 rounded px-0.5 transition-colors -mx-0.5" 
            onClick={() => {
              setIsEditing(true)
              setEditContent(msg.content)
            }}
            title="点击编辑消息"
          >
            {msg.content}
          </span>
        )}
        <div className="flex items-center justify-end gap-1 mt-0.5">
          <span className="text-[11px] text-[#8a9da5]">{msg.time}</span>
          {isA && <TickIcon read={msg.read} />}
        </div>
      </div>
    </div>
  )
}

// ── Input bar ────────────────────────────────────────────────────────────────

function InputBar({ os }: { os: 'ios' | 'android' }) {
  return (
    <div className={`flex items-center gap-2 px-2 bg-[#f0f0f0] ${os === 'ios' ? 'py-2 pb-6' : 'py-2'}`}>
      {/* Emoji */}
      <button className="w-9 h-9 flex items-center justify-center text-[#8a9da5]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#8a9da5" strokeWidth="1.8" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="#8a9da5" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="10" r="1" fill="#8a9da5" />
          <circle cx="15" cy="10" r="1" fill="#8a9da5" />
        </svg>
      </button>
      {/* Input field */}
      <div className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-gray-400 border border-gray-200">
        消息
      </div>
      {/* Attach */}
      <button className="w-9 h-9 flex items-center justify-center text-[#8a9da5]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" stroke="#8a9da5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Mic */}
      <button className="w-10 h-10 rounded-full bg-[#25d366] flex items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" fill="white" />
          <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

export default function WhatsAppSkin({ config, messages }: Props) {
  const { os } = config
  const statusTime = config.startTime || '11:24'

  return (
    <div
      className="flex flex-col overflow-hidden bg-white w-full h-full"
      style={{
        fontFamily: os === 'ios'
          ? "-apple-system, 'SF Pro Text', sans-serif"
          : "'Roboto', 'Google Sans', sans-serif",
      }}
    >
      {/* Status bar */}
      <div className="chat-status-bar">
        {os === 'ios' ? <IOSStatusBar time={statusTime} /> : <AndroidStatusBar time={statusTime} />}
      </div>

      {/* Header */}
      <WhatsAppHeader config={config} />

      {/* Chat background */}
      <div
        className="flex-1 overflow-y-auto px-3 py-2"
        style={{
          background: '#efe7dd', // Standard WhatsApp light beige background
        }}
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <div className="text-4xl mb-3">💬</div>
            <p className="text-[#7a7a7a] text-sm">填写左侧信息，点击生成按钮</p>
          </div>
        ) : (
          messages.map((msg) => (
            <Message key={msg.id} msg={msg} config={config} />
          ))
        )}
      </div>

      {/* Input bar */}
      <InputBar os={os} />
    </div>
  )
}
