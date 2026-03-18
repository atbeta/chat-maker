import { useState } from 'react'
import './index.css'
import ConfigPanel from './components/ConfigPanel'
import ChatPreview from './components/ChatPreview'
import { useGenerateChat } from './hooks/useGenerateChat'
import { useStore } from './store'

function App() {
  const { generate } = useGenerateChat()
  const { error } = useStore()
  const [mobileTab, setMobileTab] = useState<'config' | 'preview'>('config')

  return (
    <div className="fixed inset-0 w-full h-[100dvh] flex items-center justify-center bg-[#0f172a] overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Main Container - Card on PC, Full Screen on Mobile */}
      <div className="relative w-full h-full md:h-[92vh] md:w-[96vw] md:max-w-[1400px] flex flex-col md:flex-row z-10 md:rounded-[2.5rem] md:shadow-2xl md:border md:border-white/40 md:ring-1 md:ring-white/50 overflow-hidden md:bg-white/80 md:backdrop-blur-2xl">
        
        {/* Error Toast - Global */}
        {error && (
          <div className="absolute top-16 md:top-6 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-md border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4 fade-in duration-300 min-w-[320px]">
            <div className="bg-red-100 p-2 rounded-full">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-red-600">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-sm">生成出错</p>
              <p className="text-xs opacity-90">{error}</p>
            </div>
          </div>
        )}

        {/* Mobile Tab Navigation */}
        <div className="md:hidden flex bg-white/95 backdrop-blur-2xl border-b border-gray-200 shrink-0 relative z-30">
          <button 
            onClick={() => setMobileTab('config')}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${mobileTab === 'config' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
          >
            配置
          </button>
          <button 
            onClick={() => setMobileTab('preview')}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${mobileTab === 'preview' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
          >
            预览
          </button>
        </div>

        {/* Left Panel: Configuration */}
        <div className={`w-full md:w-[400px] lg:w-[420px] md:flex-shrink-0 border-b md:border-b-0 md:border-r border-white/20 bg-slate-50 md:bg-white/60 backdrop-blur-2xl flex-col z-20 flex-1 md:flex-none md:h-full shadow-[0_0_40px_rgba(0,0,0,0.1)] md:shadow-none transition-all ${mobileTab === 'config' ? 'flex' : 'hidden md:flex'}`}>
          <div className="p-4 md:p-6 pb-2 shrink-0 flex justify-between items-center">
            <div>
              <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                Chat Maker
                <span className="ml-2 text-[10px] md:text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full align-middle">AI Beta</span>
              </h1>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1 font-medium">智能对话生成引擎</p>
            </div>
          </div>
          
          <div className="flex-1 min-h-0 relative">
            <ConfigPanel onGenerate={() => {
              generate();
              if (window.innerWidth < 768) {
                setMobileTab('preview');
              }
            }} />
          </div>
        </div>

        {/* Right Panel: Preview Area */}
        <div className={`flex-1 relative flex-col md:h-full bg-gradient-to-br from-gray-50/50 to-white/30 ${mobileTab === 'preview' ? 'flex' : 'hidden md:flex'}`}>
          
          {/* Preview Content */}
          <div className="flex-1 w-full h-full overflow-hidden relative">
             {/* Dotted Pattern Background for Preview Area */}
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
             
             <ChatPreview />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
