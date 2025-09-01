import React from 'react';
import { TextInputArea } from './components/TextInputArea';
import { VoiceSelector } from './components/VoiceSelector';
import { AudioControls } from './components/AudioControls';
import { SettingsPanel } from './components/SettingsPanel';
import { useTTSStore } from './store/ttsStore';
import { Mic, Settings, X } from 'lucide-react';

function App() {
  const [showSettings, setShowSettings] = React.useState(false);
  const { clearError } = useTTSStore();

  React.useEffect(() => {
    // 清理错误状态
    clearError();
  }, [clearError]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">OpenAI TTS 语音合成</h1>
                <p className="text-sm text-gray-600">使用 GPT-4o-mini-TTS 将文本转换为自然语音</p>
              </div>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
              title="设置"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Text Input */}
          <div className="lg:col-span-2 space-y-6">
            <TextInputArea />
            <AudioControls />
          </div>

          {/* Right Column - Voice Selector */}
          <div className="space-y-6">
            <VoiceSelector />
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">设置</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              <SettingsPanel />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>基于 OpenAI TTS API 构建 | 支持 12 种不同的语音风格</p>
            <p className="mt-1">请确保您有有效的 OpenAI API Key 以使用此服务</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
