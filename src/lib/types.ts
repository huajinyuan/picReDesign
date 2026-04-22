export interface ScenePrompt {
  id: string;
  text: string;      // 英文正向提示词
  negative: string;  // 英文反向提示词
  textZh: string;    // 中文描述
}

export interface PosePrompt {
  id: string;
  text: string;      // 英文正向提示词
  negative: string;  // 英文反向提示词
  textZh: string;    // 中文描述
}

export interface ReferenceImage {
  id: string;
  name: string;
  dataUrl: string;
  thumbnail: string;
}

export interface GenerationRow {
  id: string;
  scenePrompt: string;
  sceneNegative: string;
  scenePromptZh: string;
  posePrompt: string;
  poseNegative: string;
  posePromptZh: string;
  modelImageId: string;
  productImageId: string;
  modelImageThumbnail: string;
  productImageThumbnail: string;
  selected: boolean;
}

export interface GenerationResult {
  rowId: string;
  status: "pending" | "generating" | "done" | "error";
  image?: string;
  error?: string;
}

export type AIProvider = "kimi" | "zhipu" | "minimax" | "deepseek" | "gemini" | "claude";

export interface AISettings {
  provider: AIProvider;
  keys: Record<AIProvider, string>;
  models: Record<AIProvider, string>;
  baseUrls: Record<AIProvider, string>;
  nodeBananaUrl: string;
}

export type PromptType = "scene" | "pose";
