"use client";

import { useState } from "react";
import { useWorkflowStore, genId } from "@/store/workflow-store";
import { Sparkles, Loader2 } from "lucide-react";

export default function ThemeInput() {
  const { theme, setTheme, sceneCount, setSceneCount, poseCount, setPoseCount, setStep, setScenes, setPoses, settings } =
    useWorkflowStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!theme.trim()) return;
    setLoading(true);
    setError("");
    try {
      const body = { theme, count: sceneCount, provider: settings.provider, keys: settings.keys, models: settings.models, baseUrls: settings.baseUrls };
      const res = await fetch("/api/generate-prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, type: "scene" }),
      });
      const sceneData = await res.json();
      if (sceneData.error) throw new Error(sceneData.error);

      const poseRes = await fetch("/api/generate-prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, type: "pose", count: poseCount }),
      });
      const poseData = await poseRes.json();
      if (poseData.error) throw new Error(poseData.error);

      setScenes((sceneData.prompts || []).map((p: any) => ({
        id: genId("scene"),
        text: typeof p === "string" ? p : p.en,
        negative: typeof p === "string" ? "" : (p.negative || ""),
        textZh: typeof p === "string" ? "" : (p.zh || ""),
      })));
      setPoses((poseData.prompts || []).map((p: any) => ({
        id: genId("pose"),
        text: typeof p === "string" ? p : p.en,
        negative: typeof p === "string" ? "" : (p.negative || ""),
        textZh: typeof p === "string" ? "" : (p.zh || ""),
      })));
      setStep(2);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">输入范围提示词</h2>
        <p className="text-sm text-gray-500 mb-4">
          描述你的拍摄主题，AI 将根据主题生成场景和姿势提示词
        </p>
        <textarea
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="例如：夏季泳装新品拍摄，热带海滩度假风格，面向欧美市场..."
          className="w-full h-32 p-4 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-8">
        <label className="flex items-center gap-3">
          <span className="text-sm font-medium">场景数量</span>
          <input
            type="number"
            min={1}
            max={20}
            value={sceneCount}
            onChange={(e) => setSceneCount(parseInt(e.target.value) || 5)}
            className="w-20 px-3 py-1.5 border rounded-lg text-sm text-center"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="text-sm font-medium">姿势数量</span>
          <input
            type="number"
            min={1}
            max={20}
            value={poseCount}
            onChange={(e) => setPoseCount(parseInt(e.target.value) || 5)}
            className="w-20 px-3 py-1.5 border rounded-lg text-sm text-center"
          />
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        onClick={handleGenerate}
        disabled={loading || !theme.trim()}
        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
        {loading ? "生成中..." : "生成场景 & 姿势提示词"}
      </button>
    </div>
  );
}
