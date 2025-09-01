import React from 'react';
import { useTTSStore } from '../store/ttsStore';
import { FileText, AlertCircle, Play, Loader2 } from 'lucide-react';

const MAX_CHARACTERS = 4000;

export const TextInputArea: React.FC = () => {
  const { 
    inputText, 
    setInputText, 
    generateSpeech, 
    isGenerating, 
    error,
    apiKey 
  } = useTTSStore();

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    if (text.length <= MAX_CHARACTERS) {
      setInputText(text);
    }
  };

  const characterCount = inputText.length;
  const isNearLimit = characterCount > MAX_CHARACTERS * 0.9;
  const isAtLimit = characterCount >= MAX_CHARACTERS;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">文本输入</h2>
      </div>
      
      <div className="relative">
        <textarea
          value={inputText}
          onChange={handleTextChange}
          placeholder="请输入要转换为语音的文本内容..."
          className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          maxLength={MAX_CHARACTERS}
        />
        
        <div className="absolute bottom-3 right-3 text-sm text-gray-500">
          <span className={`${
            isAtLimit ? 'text-red-500' : isNearLimit ? 'text-yellow-500' : 'text-gray-500'
          }`}>
            {characterCount}
          </span>
          <span className="text-gray-400">/{MAX_CHARACTERS}</span>
        </div>
      </div>
      
      {isNearLimit && (
        <div className={`mt-2 text-sm ${
          isAtLimit ? 'text-red-500' : 'text-yellow-500'
        }`}>
          {isAtLimit ? '已达到字符限制' : '接近字符限制'}
        </div>
      )}
      
      {/* 生成按钮 */}
      <div className="mt-4">
        <button
          onClick={generateSpeech}
          disabled={isGenerating || !inputText.trim() || !apiKey}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              生成语音
            </>
          )}
        </button>
      </div>
      
      {/* 错误提示 */}
      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <span className="text-red-700 text-sm">{error}</span>
        </div>
      )}
    </div>
  );
};