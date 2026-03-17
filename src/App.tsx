import './index.css'
import ConfigPanel from './components/ConfigPanel'
import ChatPreview from './components/ChatPreview'
import { useGenerateChat } from './hooks/useGenerateChat'
import { useStore } from './store'

function App() {
  const { generate } = useGenerateChat()
  const { error } = useStore()

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center bg-[#0f172a] overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Main Container - Floating Glass Card */}
      <div className="relative w-full max-w-[1400px] h-[92vh] mx-6 bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/40 flex overflow-hidden ring-1 ring-white/50">
        
        {/* Left Panel: Configuration */}
        <div className="w-[400px] flex-shrink-0 border-r border-white/20 bg-white/40 flex flex-col z-20 h-full">
          <div className="p-6 pb-2">
            <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
              Chat Maker
              <span className="ml-2 text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full align-middle">AI Beta</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">智能对话生成引擎</p>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <ConfigPanel onGenerate={generate} />
          </div>
        </div>

        {/* Right Panel: Preview Area */}
        <div className="flex-1 relative flex flex-col bg-gradient-to-br from-gray-50/50 to-white/30">
          
          {/* Error Toast */}
          {error && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-md border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4 fade-in duration-300 min-w-[320px]">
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

          {/* Preview Content */}
          <div className="flex-1 w-full h-full overflow-hidden relative">
             {/* Dotted Pattern Background for Preview Area */}
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
             
             <ChatPreview />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
