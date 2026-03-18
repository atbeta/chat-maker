import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { useStore } from '../store'
import WhatsAppSkin from './skins/WhatsAppSkin'
import WeChatSkin from './skins/WeChatSkin'

export default function ChatPreview() {
  const { config, messages, generating } = useStore()
  const phoneRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)
  const [scale, setScale] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768 ? 0.8 : 1)

  const handleExport = async () => {
    if (!phoneRef.current) return
    setExporting(true)
    try {
      // Run twice: first pass warms up font/image cache, second pass is the real capture
      await toPng(phoneRef.current, { pixelRatio: 3 })
      const dataUrl = await toPng(phoneRef.current, {
        pixelRatio: 3,
        backgroundColor: undefined,
        style: { 
          margin: '0', 
          padding: '0',
          boxShadow: 'none',
          transform: 'none',
          // If status bar is hidden, remove border radius to prevent cutting off the header
          ...( !config.showStatusBar ? { borderRadius: '0' } : {} )
        },
        // @ts-ignore - onClone is supported but types might be missing
        onClone: (clonedNode) => {
          const node = clonedNode as HTMLElement
          // Force remove shadow and ring classes to ensure clean export
          node.style.boxShadow = 'none'
          node.classList.remove('ring-8', 'ring-slate-900/5')
          // Remove arbitrary shadow class
          node.className = node.className.replace(/shadow-\[.*?\]/g, '')
        },
        filter: (node) => {
          if (!config.showStatusBar && node.classList?.contains('chat-status-bar')) return false
          // Exclude the glossy overlay from export to avoid artifacts
          if (node.classList?.contains('ring-1') && node.classList?.contains('ring-inset')) return false
          return true
        }
      })
      const link = document.createElement('a')
      link.download = `chat-${config.platform}-${Date.now()}.png`
      link.href = dataUrl
      link.click()
    } catch (e) {
      console.error('Export failed', e)
      alert('导出失败，请检查控制台日志')
    } finally {
      setExporting(false)
    }
  }

  const msgCount = messages.filter(m => m.type !== 'timestamp-divider').length

  return (
    <div className="flex flex-col h-full w-full relative group/preview">
      {/* Top Toolbar - Floating Top Right */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2 transition-all duration-300 md:opacity-0 md:translate-y-[-10px] group-hover/preview:opacity-100 group-hover/preview:translate-y-0">
        <div className="bg-white/90 backdrop-blur-md shadow-lg shadow-indigo-500/10 border border-white/50 rounded-xl p-1 flex items-center gap-1">
          
          <div className="px-3 flex items-center gap-2 border-r border-gray-100">
             <div className={`w-1.5 h-1.5 rounded-full ${generating ? 'bg-amber-400 animate-pulse' : msgCount > 0 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
               {generating ? '正在生成' : msgCount > 0 ? `${msgCount} 条消息` : '就绪'}
             </span>
          </div>

          <div className="flex items-center">
            <button 
              onClick={() => setScale(s => Math.max(0.5, s - 0.1))}
              className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"
              title="缩小预览"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="text-[10px] font-bold text-gray-400 w-8 text-center">{Math.round(scale * 100)}%</span>
            <button 
              onClick={() => setScale(s => Math.min(1.5, s + 0.1))}
              className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"
              title="放大预览"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          <div className="w-px h-4 bg-gray-100 mx-1" />

          <button
            onClick={handleExport}
            disabled={messages.length === 0 || exporting}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${
              messages.length === 0 || exporting
                ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
                : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-md shadow-indigo-500/20 active:scale-95'
            }`}
          >
            {exporting ? (
              <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            {exporting ? '保存中...' : '保存'}
          </button>
        </div>
      </div>

      {/* Phone Preview Area */}
      <div className="flex-1 overflow-auto flex items-center justify-center py-4 relative z-10 no-scrollbar">
        {generating ? (
          <div className="flex flex-col items-center justify-center gap-6 animate-in fade-in zoom-in duration-500">
             <div className="relative w-24 h-24">
               <div className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping duration-[2s]" />
               <div className="absolute inset-4 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-indigo-50">
                 <svg className="w-8 h-8 text-indigo-500 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                 </svg>
               </div>
             </div>
             <div className="text-center space-y-2">
               <h3 className="text-lg font-black text-slate-800">AI 正在生成对话...</h3>
               <p className="text-sm text-slate-500 font-medium">正在生成...</p>
             </div>
          </div>
        ) : (
          <div 
            className="transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] origin-center will-change-transform"
            style={{ 
              transform: `scale(${scale})`,
            }}
          >
            <div 
              ref={phoneRef}
              className="relative shadow-[0_50px_100px_-20px_rgba(50,50,93,0.25),0_30px_60px_-30px_rgba(0,0,0,0.3)] overflow-hidden bg-white ring-8 ring-slate-900/5 transition-all duration-300"
              style={{
                 // Phone frame styling
                 maxWidth: '375px',
                 minWidth: '375px',
                 height: config.os === 'ios' ? '812px' : '780px',
                 borderRadius: config.os === 'ios' ? '32px' : '18px',
              }}
            >
              {config.platform === 'whatsapp' ? (
                <WhatsAppSkin config={config} messages={messages} />
              ) : (
                <WeChatSkin config={config} messages={messages} />
              )}
              
              {/* Glossy overlay effect for the screen */}
              <div 
                className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none z-50"
                style={{ borderRadius: config.os === 'ios' ? '32px' : '18px' }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
