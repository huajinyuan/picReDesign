import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  ScenePrompt,
  PosePrompt,
  ReferenceImage,
  GenerationRow,
  GenerationResult,
  AISettings,
} from "@/lib/types";

let _idCounter = 0;
export function genId(prefix = "id") {
  return `${prefix}_${Date.now()}_${++_idCounter}`;
}

// 生成缩略图（压缩到 80x80）
export function makeThumbnail(dataUrl: string, size = 80): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      const scale = Math.max(size / img.width, size / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.6));
    };
    img.src = dataUrl;
  });
}

interface WorkflowState {
  step: number;
  theme: string;
  sceneCount: number;
  poseCount: number;
  scenes: ScenePrompt[];
  poses: PosePrompt[];
  modelImages: ReferenceImage[];
  productImages: ReferenceImage[];
  rows: GenerationRow[];
  results: Record<string, GenerationResult>;
  generating: boolean;
  settings: AISettings;
  settingsOpen: boolean;

  setStep: (step: number) => void;
  setTheme: (theme: string) => void;
  setSceneCount: (n: number) => void;
  setPoseCount: (n: number) => void;
  setScenes: (scenes: ScenePrompt[]) => void;
  setPoses: (poses: PosePrompt[]) => void;
  updateScene: (id: string, field: "text" | "textZh" | "negative", value: string) => void;
  updatePose: (id: string, field: "text" | "textZh" | "negative", value: string) => void;
  removeScene: (id: string) => void;
  removePose: (id: string) => void;
  addModelImages: (images: ReferenceImage[]) => void;
  addProductImages: (images: ReferenceImage[]) => void;
  removeModelImage: (id: string) => void;
  removeProductImage: (id: string) => void;
  generateRows: () => void;
  updateRow: (id: string, field: string, value: string) => void;
  toggleRow: (id: string) => void;
  toggleAllRows: (selected: boolean) => void;
  removeRowById: (id: string) => void;
  removeSelected: () => void;
  addManualRow: () => void;
  setGenerating: (v: boolean) => void;
  setResult: (rowId: string, result: Partial<GenerationResult>) => void;
  clearResults: () => void;
  updateSettings: (s: Partial<AISettings>) => void;
  setSettingsOpen: (v: boolean) => void;
}

interface PersistedState {
  settings: AISettings;
}

export const useWorkflowStore = create<WorkflowState>()(
  persist(
    (set, get) => ({
  step: 1,
  theme: "",
  sceneCount: 5,
  poseCount: 5,
  scenes: [],
  poses: [],
  modelImages: [],
  productImages: [],
  rows: [],
  results: {},
  generating: false,
  settingsOpen: false,
  settings: {
    provider: "kimi",
    keys: { kimi: "", zhipu: "", minimax: "", deepseek: "", gemini: "", claude: "" },
    models: {
      kimi: "kimi-for-coding",
      zhipu: "glm-4-flash",
      minimax: "MiniMax-Text-01",
      deepseek: "deepseek-v4-flash",
      gemini: "gemini-2.5-flash",
      claude: "claude-sonnet-4-6",
    },
    baseUrls: {
      kimi: "https://api.kimi.com/coding/v1",
      zhipu: "https://open.bigmodel.cn/api/paas/v4",
      minimax: "https://api.minimax.chat/v1",
      deepseek: "https://api.deepseek.com",
      gemini: "",
      claude: "",
    },
    nodeBananaUrl: "http://localhost:3000",
  },

  setStep: (step) => set({ step }),
  setTheme: (theme) => set({ theme }),
  setSceneCount: (n) => set({ sceneCount: n }),
  setPoseCount: (n) => set({ poseCount: n }),
  setScenes: (scenes) => set({ scenes }),
  setPoses: (poses) => set({ poses }),
  updateScene: (id, field, value) =>
    set((s) => ({ scenes: s.scenes.map((sc) => (sc.id === id ? { ...sc, [field]: value } : sc)) })),
  updatePose: (id, field, value) =>
    set((s) => ({ poses: s.poses.map((p) => (p.id === id ? { ...p, [field]: value } : p)) })),
  removeScene: (id) => set((s) => ({ scenes: s.scenes.filter((sc) => sc.id !== id) })),
  removePose: (id) => set((s) => ({ poses: s.poses.filter((p) => p.id !== id) })),

  addModelImages: (images) =>
    set((s) => ({ modelImages: [...s.modelImages, ...images] })),
  addProductImages: (images) =>
    set((s) => ({ productImages: [...s.productImages, ...images] })),
  removeModelImage: (id) =>
    set((s) => ({ modelImages: s.modelImages.filter((img) => img.id !== id) })),
  removeProductImage: (id) =>
    set((s) => ({ productImages: s.productImages.filter((img) => img.id !== id) })),

  generateRows: () => {
    const { scenes, poses, modelImages, productImages } = get();
    const defaultModel = modelImages[0];
    const defaultProduct = productImages[0];
    const rows: GenerationRow[] = [];
    for (const scene of scenes) {
      for (const pose of poses) {
        rows.push({
          id: genId("row"),
          scenePrompt: scene.text,
          sceneNegative: scene.negative,
          scenePromptZh: scene.textZh,
          posePrompt: pose.text,
          poseNegative: pose.negative,
          posePromptZh: pose.textZh,
          modelImageId: defaultModel?.id || "",
          productImageId: defaultProduct?.id || "",
          modelImageThumbnail: defaultModel?.thumbnail || "",
          productImageThumbnail: defaultProduct?.thumbnail || "",
          selected: true,
        });
      }
    }
    set({ rows, results: {}, step: 5 });
  },

  updateRow: (id, field, value) =>
    set((s) => ({ rows: s.rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)) })),
  toggleRow: (id) =>
    set((s) => ({ rows: s.rows.map((r) => (r.id === id ? { ...r, selected: !r.selected } : r)) })),
  toggleAllRows: (selected) =>
    set((s) => ({ rows: s.rows.map((r) => ({ ...r, selected })) })),
  removeRowById: (id: string) =>
    set((s) => ({ rows: s.rows.filter((r) => r.id !== id) })),
  removeSelected: () =>
    set((s) => ({ rows: s.rows.filter((r) => !r.selected) })),
  addManualRow: () => {
    const { modelImages, productImages, rows } = get();
    const defaultModel = modelImages[0];
    const defaultProduct = productImages[0];
    const newRow: GenerationRow = {
      id: genId("row"),
      scenePrompt: "",
      sceneNegative: "",
      scenePromptZh: "",
      posePrompt: "",
      poseNegative: "",
      posePromptZh: "",
      modelImageId: defaultModel?.id || "",
      productImageId: defaultProduct?.id || "",
      modelImageThumbnail: defaultModel?.thumbnail || "",
      productImageThumbnail: defaultProduct?.thumbnail || "",
      selected: true,
    };
    set({ rows: [...rows, newRow] });
  },

  setGenerating: (v) => set({ generating: v }),
  setResult: (rowId, result) =>
    set((s) => ({
      results: { ...s.results, [rowId]: { ...s.results[rowId], rowId, ...result } as GenerationResult },
    })),
  clearResults: () => set({ results: {} }),
  updateSettings: (s) =>
    set((state) => ({ settings: { ...state.settings, ...s } })),
  setSettingsOpen: (v) => set({ settingsOpen: v }),
}),
{
  name: "picredesign-settings",
  storage: createJSONStorage(() => localStorage),
  partialize: (state): PersistedState => ({ settings: state.settings }),
  merge: (persisted, current) => {
    const p = persisted as Partial<WorkflowState> | null;
    if (!p?.settings) return { ...current };

    const persistedModels = { ...(p.settings.models || {}) };
    const persistedUrls = { ...(p.settings.baseUrls || {}) };

    // Migration: fix deprecated deepseek model name
    if (persistedModels.deepseek === "deepseek-chat" || persistedModels.deepseek === "deepseek-reasoner") {
      persistedModels.deepseek = current.settings.models.deepseek;
    }
    // Migration: fix old deepseek base URL (was /v1, should be without /v1)
    if (persistedUrls.deepseek?.endsWith("/v1")) {
      persistedUrls.deepseek = current.settings.baseUrls.deepseek;
    }

    return {
      ...current,
      settings: {
        ...current.settings,
        ...p.settings,
        keys: { ...current.settings.keys, ...(p.settings.keys || {}) },
        models: { ...current.settings.models, ...persistedModels },
        baseUrls: { ...current.settings.baseUrls, ...persistedUrls },
      },
    };
  },
}
));
