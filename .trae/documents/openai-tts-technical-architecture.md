# OpenAI TTS 語音合成應用技術架構文檔

## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[OpenAI SDK]
  C --> D[OpenAI TTS API]
  B --> E[Local Storage]
  B --> F[Audio Web API]

  subgraph "Frontend Layer"
    B
    E
    F
  end

  subgraph "External Services"
    D
  end
```

## 2. Technology Description

- Frontend: React@18 + TypeScript@5.8 + Vite@6 + TailwindCSS@3
- State Management: Zustand@5
- HTTP Client: OpenAI SDK@4.67
- UI Components: Lucide React@0.511
- Build Tool: Vite with TypeScript support
- Deployment: Netlify (Static Site Hosting)

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | 主頁面，包含所有 TTS 功能模塊 |

## 4. API definitions

### 4.1 Core API

OpenAI TTS API 調用
```
POST https://api.openai.com/v1/audio/speech
```

Request Headers:
| Header Name | Header Type | isRequired | Description |
|-------------|-------------|------------|-------------|
| Authorization | string | true | Bearer {API_KEY} |
| Content-Type | string | true | application/json |

Request Body:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| model | string | true | tts-1 或 tts-1-hd |
| input | string | true | 要合成的文本內容 |
| voice | string | true | 語音類型：alloy, ash, ballad, cedar, coral, echo, fable, marin, nova, onyx, sage, shimmer |
| response_format | string | false | 音頻格式：mp3, opus, aac, flac |
| speed | number | false | 語音速度：0.25-4.0 |

Response:
返回音頻文件的二進制數據流

Example Request:
```json
{
  "model": "tts-1",
  "input": "Hello, this is a test of OpenAI TTS.",
  "voice": "coral",
  "response_format": "mp3",
  "speed": 1.0
}
```

## 5. Data model

### 5.1 Data model definition

前端狀態管理模型：

```typescript
interface TTSState {
  // 用戶輸入
  inputText: string;
  selectedVoice: VoiceType;
  speed: number;
  format: AudioFormat;
  
  // API 配置
  apiKey: string;
  
  // 應用狀態
  isGenerating: boolean;
  isPlaying: boolean;
  audioUrl: string | null;
  error: string | null;
}

type VoiceType = 'alloy' | 'ash' | 'ballad' | 'cedar' | 'coral' | 'echo' | 'fable' | 'marin' | 'nova' | 'onyx' | 'sage' | 'shimmer';

type AudioFormat = 'mp3' | 'opus' | 'aac' | 'flac';
```

### 5.2 Local Storage Schema

```typescript
interface LocalStorageData {
  apiKey?: string;
  lastUsedVoice?: VoiceType;
  preferredSpeed?: number;
  preferredFormat?: AudioFormat;
}
```

## 6. Component Architecture

### 6.1 組件層次結構

```
App
├── Header
├── MainContent
│   ├── TextInputArea
│   ├── VoiceSelector
│   ├── AudioControls
│   └── SettingsPanel
└── Footer
```

### 6.2 核心組件說明

- **TextInputArea**: 文本輸入組件，包含字符計數和驗證
- **VoiceSelector**: 語音選擇下拉組件，支持預覽功能
- **AudioControls**: 音頻播放控制組件，包含播放/暫停、進度條、音量控制
- **SettingsPanel**: 設置面板組件，管理 API Key 和音頻參數

## 7. Deployment Configuration

### 7.1 GitHub Repository Setup

```yaml
# .github/workflows/deploy.yml
name: Deploy to Netlify

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    - run: npm ci
    - run: npm run build
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v2.0
      with:
        publish-dir: './dist'
        production-branch: main
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### 7.2 Netlify Configuration

```toml
# netlify.toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 7.3 Environment Variables

生產環境不存儲 API Key，由用戶在客戶端配置：
- 使用 localStorage 存儲用戶的 API Key
- 提供安全提示和 API Key 獲取指導
- 支持 API Key 的顯示/隐藏切換