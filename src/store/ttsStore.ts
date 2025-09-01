import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TTSService } from '../services/ttsService';

export type VoiceType = 'alloy' | 'ash' | 'ballad' | 'cedar' | 'coral' | 'echo' | 'fable' | 'marin' | 'nova' | 'onyx' | 'sage' | 'shimmer';
export type AudioFormat = 'mp3' | 'opus' | 'aac' | 'flac';

interface TTSState {
  // 用户输入
  inputText: string;
  selectedVoice: VoiceType;
  speed: number;
  format: AudioFormat;
  
  // API 配置
  apiKey: string;
  
  // 应用状态
  isGenerating: boolean;
  isPlaying: boolean;
  audioUrl: string | null;
  volume: number;
  progress: number;
  error: string | null;
  
  // Actions
  setInputText: (text: string) => void;
  setSelectedVoice: (voice: VoiceType) => void;
  setSpeed: (speed: number) => void;
  setFormat: (format: AudioFormat) => void;
  setApiKey: (key: string) => void;
  setIsGenerating: (generating: boolean) => void;
  setIsPlaying: (playing: boolean) => void;
  setAudioUrl: (url: string | null) => void;
  setError: (error: string | null) => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  clearError: () => void;
  generateSpeech: () => Promise<void>;
  playAudio: () => void;
  pauseAudio: () => void;
  stopAudio: () => void;
}

export const useTTSStore = create<TTSState>()(persist(
  (set, get) => ({
      // 初始状态
      inputText: '',
      selectedVoice: 'coral',
      speed: 1.0,
      format: 'mp3',
      apiKey: '',
      isGenerating: false,
      isPlaying: false,
      audioUrl: null,
      volume: 1.0,
      progress: 0,
      error: null,
      
      // Actions
      setInputText: (text) => set({ inputText: text }),
      setSelectedVoice: (voice) => set({ selectedVoice: voice }),
      setSpeed: (speed) => set({ speed }),
      setFormat: (format) => set({ format }),
      setApiKey: (key) => set({ apiKey: key }),
      setIsGenerating: (generating) => set({ isGenerating: generating }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setAudioUrl: (url) => set({ audioUrl: url }),
      setError: (error) => set({ error }),
      setVolume: (volume) => set({ volume }),
      setProgress: (progress) => set({ progress }),
      clearError: () => set({ error: null }),
      
      generateSpeech: async () => {
        const state = get();
        
         // 验证输入
         const textValidation = TTSService.validateText(state.inputText);
         if (!textValidation.valid) {
           set({ error: textValidation.error });
           return;
         }
         
         if (!TTSService.validateApiKey(state.apiKey)) {
           set({ error: '请提供有效的 OpenAI API Key' });
           return;
         }
         
         set({ isGenerating: true, error: null });
         
         try {
           const response = await TTSService.generateSpeech({
             text: state.inputText,
             voice: state.selectedVoice,
             speed: state.speed,
             format: state.format,
             apiKey: state.apiKey,
           });

          
          if (response.success) {
            // 清理之前的音频URL
            if (state.audioUrl) {
              TTSService.revokeAudioUrl(state.audioUrl);
            }
            set({ audioUrl: response.audioUrl, error: null });
          } else {
            set({ error: response.error || '语音生成失败' });
          }
        } catch (error: any) {
          set({ error: error.message || '语音生成失败' });
        } finally {
          set({ isGenerating: false });
        }
      },
      
      playAudio: () => {
        const state = get();
        if (state.audioUrl) {
          set({ isPlaying: true });
        }
      },
      
      pauseAudio: () => {
        set({ isPlaying: false });
      },
      
      stopAudio: () => {
        set({ isPlaying: false });
      },
    }),
    {
      name: 'tts-storage',
      partialize: (state) => ({
        apiKey: state.apiKey,
        selectedVoice: state.selectedVoice,
        speed: state.speed,
        format: state.format,
      }),
    }
  )
);

export const VOICE_OPTIONS: { value: VoiceType; label: string }[] = [
  { value: 'alloy', label: 'Alloy' },
  { value: 'ash', label: 'Ash' },
  { value: 'ballad', label: 'Ballad' },
  { value: 'cedar', label: 'Cedar' },
  { value: 'coral', label: 'Coral' },
  { value: 'echo', label: 'Echo' },
  { value: 'fable', label: 'Fable' },
  { value: 'marin', label: 'Marin' },
  { value: 'nova', label: 'Nova' },
  { value: 'onyx', label: 'Onyx' },
  { value: 'sage', label: 'Sage' },
  { value: 'shimmer', label: 'Shimmer' },
];

export const AUDIO_FORMAT_OPTIONS: { value: AudioFormat; label: string }[] = [
  { value: 'mp3', label: 'MP3' },
  { value: 'opus', label: 'Opus' },
  { value: 'aac', label: 'AAC' },
  { value: 'flac', label: 'FLAC' },
];