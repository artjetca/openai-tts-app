import React, { useState } from 'react';
import { useTTSStore, AUDIO_FORMAT_OPTIONS } from '../store/ttsStore';
import { Settings, Eye, EyeOff, ExternalLink } from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const {
    apiKey,
    speed,
    format,
    setApiKey,
    setSpeed,
    setFormat
  } = useTTSStore();
  
  const [isExpanded, setIsExpanded] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [tempApiKey, setTempApiKey] = useState(apiKey);

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTempApiKey(value);
    setApiKey(value);
  };

  const handleSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSpeed(parseFloat(e.target.value));
  };

  const isApiKeyValid = apiKey && apiKey.startsWith('sk-') && apiKey.length > 20;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">设置</h2>
          {!isApiKeyValid && (
            <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
              需要配置
            </span>
          )}
        </div>
        <div className={`transform transition-transform ${
          isExpanded ? 'rotate-180' : ''
        }`}>
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      {isExpanded && (
        <div className="px-6 pb-6 space-y-6 border-t border-gray-100">
          {/* API Key 配置 */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              OpenAI API Key
            </label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={tempApiKey}
                onChange={handleApiKeyChange}
                placeholder="sk-..."
                className={`w-full p-3 pr-20 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                  tempApiKey
                    ? isApiKeyValid
                      ? 'border-green-300 bg-green-50'
                      : 'border-red-300 bg-red-50'
                    : 'border-gray-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showApiKey ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            
            {tempApiKey && !isApiKeyValid && (
              <p className="text-sm text-red-600">
                请输入有效的 OpenAI API Key (以 sk- 开头)
              </p>
            )}
            
            {isApiKeyValid && (
              <p className="text-sm text-green-600">
                API Key 配置正确
              </p>
            )}
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>还没有 API Key?</span>
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 underline"
              >
                获取 API Key
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          
          {/* 语音速度 */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              语音速度: {speed}x
            </label>
            <input
              type="range"
              min="0.25"
              max="4.0"
              step="0.25"
              value={speed}
              onChange={handleSpeedChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>0.25x (慢)</span>
              <span>1.0x (正常)</span>
              <span>4.0x (快)</span>
            </div>
          </div>
          
          {/* 音频格式 */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              音频格式
            </label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as any)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              {AUDIO_FORMAT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="text-sm text-gray-600">
              推荐使用 MP3 格式，兼容性最好
            </p>
          </div>
          
          {/* 使用提示 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-blue-900 mb-2">使用提示</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• API Key 仅存储在本地浏览器中，不会上传到服务器</li>
              <li>• 建议语音速度设置在 0.5x - 2.0x 之间以获得最佳效果</li>
              <li>• 文本长度建议控制在 4000 字符以内</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};