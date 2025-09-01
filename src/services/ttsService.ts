import OpenAI from 'openai';
import { VoiceType, AudioFormat } from '../store/ttsStore';

export interface TTSRequest {
  text: string;
  voice: VoiceType;
  speed: number;
  format: AudioFormat;
  apiKey: string;
}

export interface TTSResponse {
  audioUrl: string;
  success: boolean;
  error?: string;
}

export class TTSService {
  private static createOpenAIClient(apiKey: string): OpenAI {
    return new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true // 允许在浏览器中使用
    });
  }

  static async generateSpeech(request: TTSRequest): Promise<TTSResponse> {
    try {
      // 验证输入参数
      if (!request.text.trim()) {
        throw new Error('文本内容不能为空');
      }

      if (!request.apiKey || !request.apiKey.startsWith('sk-')) {
        throw new Error('请提供有效的 OpenAI API Key');
      }

      if (request.text.length > 4000) {
        throw new Error('文本长度不能超过 4000 字符');
      }

      // 创建 OpenAI 客户端
      const openai = this.createOpenAIClient(request.apiKey);

      // 调用 TTS API
      const response = await openai.audio.speech.create({
        model: 'tts-1',
        input: request.text,
        voice: request.voice,
        response_format: request.format,
        speed: request.speed,
      });

      // 将响应转换为 Blob
      const audioBlob = new Blob([await response.arrayBuffer()], {
        type: `audio/${request.format}`,
      });

      // 创建 URL
      const audioUrl = URL.createObjectURL(audioBlob);

      return {
        audioUrl,
        success: true,
      };
    } catch (error: any) {
      console.error('TTS API Error:', error);
      
      let errorMessage = '语音生成失败';
      
      if (error.message) {
        errorMessage = error.message;
      } else if (error.status === 401) {
        errorMessage = 'API Key 无效，请检查您的 OpenAI API Key';
      } else if (error.status === 429) {
        errorMessage = 'API 调用频率超限，请稍后再试';
      } else if (error.status === 500) {
        errorMessage = 'OpenAI 服务器错误，请稍后再试';
      } else if (error.name === 'NetworkError' || error.code === 'NETWORK_ERROR') {
        errorMessage = '网络连接错误，请检查网络连接';
      }

      return {
        audioUrl: '',
        success: false,
        error: errorMessage,
      };
    }
  }

  static revokeAudioUrl(url: string): void {
    if (url) {
      URL.revokeObjectURL(url);
    }
  }

  static validateApiKey(apiKey: string): boolean {
    return apiKey && apiKey.startsWith('sk-') && apiKey.length > 20;
  }

  static validateText(text: string): { valid: boolean; error?: string } {
    if (!text.trim()) {
      return { valid: false, error: '文本内容不能为空' };
    }
    
    if (text.length > 4000) {
      return { valid: false, error: '文本长度不能超过 4000 字符' };
    }
    
    return { valid: true };
  }

  static validateSpeed(speed: number): boolean {
    return speed >= 0.25 && speed <= 4.0;
  }
}