# picReDesign — AI 泳装换装提示词编排工具

批量生成泳装模特展示图的提示词编排 + 一键生图工具。通过 AI 生成专业摄影级别的场景/姿势提示词，编排成表格后对接本地 node-banana 生图引擎批量出图。

## 工作流

```
1. 输入范围提示词 → AI 按摄影大师风格生成 N 个场景提示词（正向 + 反向）
2. AI 生成 M 个模特姿势提示词（正向 + 反向）
3. 上传模特参考图
4. 上传泳装产品参考图
5. 自动生成编排表格（场景 × 姿势 × 模特 × 产品的笛卡尔积）
6. 在表格中编辑提示词 → 导出 CSV 或一键批量生图
```

## 技术栈

- **Next.js 15** App Router 全栈
- **TypeScript** + **Tailwind CSS**
- **Zustand** 状态管理（localStorage 持久化设置）
- **AI 提示词生成**：Kimi Code / 智谱 / MiniMax / DeepSeek / Gemini / Claude
- **生图引擎**：node-banana（本地 `localhost:3000`）

## 快速开始

### 前置条件

- Node.js 18+
- [node-banana](https://github.com/node-banana/node-banana) 已安装并运行在本地

### 安装

```bash
cd picReDesign
npm install
```

### 配置

复制 `.env.local` 并填入至少一个 AI API Key：

```bash
# Kimi Code（推荐）
KIMI_API_KEY=sk-kimi-xxxxxxxxx
KIMI_BASE_URL=https://api.kimi.com/coding/v1
KIMI_MODEL=kimi-for-coding

# 智谱 ChatGLM
ZHIPU_API_KEY=
ZHIPU_BASE_URL=https://open.bigmodel.cn/api/paas/v4
ZHIPU_MODEL=glm-4-flash

# MiniMax
MINIMAX_API_KEY=
MINIMAX_BASE_URL=https://api.minimax.chat/v1
MINIMAX_MODEL=MiniMax-Text-01

# DeepSeek
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=https://api.deepseek.com/v1
DEEPSEEK_MODEL=deepseek-chat

# Google Gemini
GEMINI_API_KEY=

# Anthropic Claude
CLAUDE_API_KEY=
```

也可以在应用内「设置」弹窗中填写，保存到浏览器 localStorage。

### 启动

```bash
npm run dev
```

打开 http://localhost:3002 使用。

确保 node-banana 同时运行在 `http://localhost:3000`。

## 项目结构

```
src/
├── app/
│   ├── layout.tsx              # 根布局
│   ├── page.tsx                # 主页面（5步向导）
│   ├── globals.css
│   └── api/
│       ├── generate-prompts/   # AI 生成场景/姿势提示词
│       ├── generate-image/     # 单张生图（代理 node-banana）
│       ├── generate-batch/     # 批量生图（SSE 流式进度）
│       └── settings/           # 配置读取/保存
├── components/
│   ├── StepIndicator.tsx       # 步骤进度条
│   ├── ThemeInput.tsx          # 步骤1: 范围提示词输入
│   ├── ScenePrompts.tsx        # 步骤2: 场景提示词卡片（正向+反向+中文）
│   ├── PosePrompts.tsx         # 步骤2: 姿势提示词卡片（正向+反向+中文）
│   ├── ImageUploader.tsx       # 步骤3-4: 图片拖拽上传
│   ├── PromptTable.tsx         # 步骤5: 编排表格（可编辑）
│   ├── GenerationPanel.tsx     # 批量生图 + 结果画廊
│   └── SettingsModal.tsx       # AI 供应商配置
├── lib/
│   ├── ai-client.ts           # 多供应商 AI 客户端
│   ├── node-banana.ts         # node-banana API 封装
│   └── types.ts               # TypeScript 类型定义
└── store/
    └── workflow-store.ts       # Zustand 全局状态
```

## AI 提示词生成说明

场景和姿势提示词按**摄影大师风格**生成：

- **场景**：参考 Mario Testino / Annie Leibovitz / Peter Lindbergh 的视角，包含专业光线描述（golden hour、chiaroscuro）、镜头语言（85mm f/1.4）、构图方式、材质纹理
- **姿势**：参考 Helmut Newton / Richard Avedon / Herb Ritts 风格，精确描述身体姿态、四肢角度、视线方向、泳装展示重点

每个提示词包含三部分：
- **正向提示词（Positive）**：描述期望的画面内容
- **反向提示词（Negative）**：列出应避免的元素
- **中文描述**：便于理解和编辑

## 发往 node-banana 的提示词格式

生图时，正向提示词组合为：

```
Professional swimwear fashion photography, masterpiece quality, ultra high resolution.

SCENE: [场景正向提示词]

MODEL POSE: [姿势正向提示词]

The model is wearing the exact swimwear product shown in the reference image.
Maintain the swimwear's design details, colors, patterns, and fit precisely.

Shot with professional lighting, editorial quality, magazine-worthy composition.
```

反向提示词合并场景和姿势的 negative + 通用质量排除词。

## CSV 导出格式

| 列名 | 说明 |
|------|------|
| 场景(中文) | 场景中文描述 |
| 场景正向 | 英文正向提示词 |
| 场景反向 | 英文反向提示词 |
| 姿势(中文) | 姿势中文描述 |
| 姿势正向 | 英文正向提示词 |
| 姿势反向 | 英文反向提示词 |
| 模特图 | 模特参考图文件名 |
| 产品图 | 产品参考图文件名 |

## License

MIT
