# OpenAI TTS 语音合成应用

基于 OpenAI GPT-4o-mini-TTS 的现代化语音合成 Web 应用，支持将文本转换为自然流畅的语音。

## ✨ 功能特性

- 🎯 **智能文本输入**：支持最多 4000 字符的文本输入，实时字符计数
- 🎭 **多样语音选择**：提供 12 种不同风格的语音选项
- 🎵 **完整音频控制**：播放/暂停、音量调节、进度控制、下载功能
- ⚙️ **灵活设置面板**：API 密钥配置、语音速度调节、音频格式选择
- 📱 **响应式设计**：完美适配桌面和移动设备
- 🚀 **现代化界面**：基于 Tailwind CSS 的美观 UI 设计

## 🛠️ 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 6
- **样式框架**：Tailwind CSS 3
- **状态管理**：Zustand 5
- **图标库**：Lucide React
- **API 集成**：OpenAI SDK 4.67
- **部署平台**：Netlify + GitHub Actions

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn
- OpenAI API Key

### 本地开发

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd openai-tts-app
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **打开浏览器**
   访问 `http://localhost:5173`

### 配置 API 密钥

1. 获取 OpenAI API Key：访问 [OpenAI Platform](https://platform.openai.com/api-keys)
2. 在应用设置面板中输入您的 API Key
3. 开始使用语音合成功能

## 📦 构建部署

### 本地构建

```bash
# 类型检查
npm run type-check

# 代码检查
npm run lint

# 构建项目
npm run build

# 预览构建结果
npm run preview
```

### 自动化部署

项目配置了 GitHub Actions 自动化部署流程：

1. **推送代码**到 `main` 或 `master` 分支
2. **自动触发**构建和部署流程
3. **部署到 Netlify**（需要配置相关密钥）

### Netlify 部署配置

需要在 GitHub Secrets 中配置：

- `NETLIFY_AUTH_TOKEN`：Netlify 认证令牌
- `NETLIFY_SITE_ID`：Netlify 站点 ID

## 🎭 支持的语音类型

| 语音名称 | 特点描述 |
|---------|----------|
| Alloy | 中性、平衡的语音 |
| Ash | 清晰、专业的语音 |
| Ballad | 温暖、叙事风格 |
| Cedar | 深沉、权威感 |
| Coral | 友好、亲切的语音 |
| Echo | 清脆、回响效果 |
| Fable | 故事性、戏剧化 |
| Marin | 海洋般清新 |
| Nova | 现代、科技感 |
| Onyx | 深邃、神秘感 |
| Sage | 智慧、沉稳的语音 |
| Shimmer | 闪亮、活泼的语音 |

## 🔧 项目结构

```
src/
├── components/          # React 组件
│   ├── TextInputArea.tsx    # 文本输入区域
│   ├── VoiceSelector.tsx    # 语音选择器
│   ├── AudioControls.tsx    # 音频控制面板
│   └── SettingsPanel.tsx    # 设置面板
├── services/            # 服务层
│   └── ttsService.ts        # TTS API 服务
├── store/              # 状态管理
│   └── ttsStore.ts         # Zustand 状态存储
├── App.tsx             # 主应用组件
└── main.tsx            # 应用入口
```

## 🔒 安全说明

- API 密钥仅在客户端存储，不会发送到任何第三方服务器
- 使用 `dangerouslyAllowBrowser: true` 允许浏览器端调用 OpenAI API
- 建议使用具有适当权限限制的 API 密钥

## 📝 使用说明

1. **输入文本**：在文本框中输入要转换的文本（最多 4000 字符）
2. **选择语音**：从 12 种语音风格中选择您喜欢的
3. **配置设置**：点击设置按钮配置 API 密钥、语音速度等
4. **生成语音**：点击"生成语音"按钮开始转换
5. **播放控制**：使用音频控制面板播放、暂停、调节音量
6. **下载音频**：生成完成后可下载音频文件

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进项目！

## 📄 许可证

MIT License

## 🔗 相关链接

- [OpenAI TTS API 文档](https://platform.openai.com/docs/guides/text-to-speech)
- [React 官方文档](https://react.dev/)
- [Vite 官方文档](https://vitejs.dev/)
- [Tailwind CSS 文档](https://tailwindcss.com/)