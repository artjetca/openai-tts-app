import React, { useState } from 'react';
import { useTTSStore, VOICE_OPTIONS, VoiceType } from '../store/ttsStore';
import { ChevronDown, Volume2, Play } from 'lucide-react';

export const VoiceSelector: React.FC = () => {
  const { selectedVoice, setSelectedVoice } = useTTSStore();
  const [isOpen, setIsOpen] = useState(false);
  const [previewingVoice, setPreviewingVoice] = useState<VoiceType | null>(null);

  const selectedOption = VOICE_OPTIONS.find(option => option.value === selectedVoice);

  const handleVoiceSelect = (voice: VoiceType) => {
    setSelectedVoice(voice);
    setIsOpen(false);
  };

  const handlePreview = (voice: VoiceType, e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewingVoice(voice);
    // 这里可以添加预览音频的逻辑
    setTimeout(() => setPreviewingVoice(null), 1000);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Volume2 className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">语音选择</h2>
      </div>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg bg-white hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        >
          <span className="text-gray-900">{selectedOption?.label}</span>
          <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} />
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
            {VOICE_OPTIONS.map((option) => (
              <div
                key={option.value}
                className={`flex items-center justify-between p-3 hover:bg-gray-50 cursor-pointer ${
                  option.value === selectedVoice ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                }`}
                onClick={() => handleVoiceSelect(option.value)}
              >
                <span className="flex items-center gap-2">
                  {option.value === selectedVoice && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  )}
                  {option.label}
                </span>
                
                <button
                  onClick={(e) => handlePreview(option.value, e)}
                  className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                  disabled={previewingVoice === option.value}
                >
                  <Play className={`w-4 h-4 ${
                    previewingVoice === option.value ? 'text-blue-600' : 'text-gray-500'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-3 text-sm text-gray-600">
        当前选择: <span className="font-medium text-blue-600">{selectedOption?.label}</span>
      </div>
    </div>
  );
};