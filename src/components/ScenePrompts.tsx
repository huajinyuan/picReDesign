"use client";

import { memo } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { Trash2, MapPin } from "lucide-react";

const SceneCard = memo(function SceneCard({ scene, index }: { scene: { id: string; text: string; negative: string; textZh: string }; index: number }) {
  const updateScene = useWorkflowStore((s) => s.updateScene);
  const removeScene = useWorkflowStore((s) => s.removeScene);

  return (
    <div className="flex items-start gap-3 p-3 border rounded-xl bg-white">
      <span className="mt-2 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
        {index + 1}
      </span>
      <div className="flex-1 space-y-1.5">
        <div>
          <label className="text-[10px] text-gray-400 uppercase tracking-wider">Positive Prompt</label>
          <textarea
            value={scene.text}
            onChange={(e) => updateScene(scene.id, "text", e.target.value)}
            className="w-full p-2 text-sm border rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <div>
          <label className="text-[10px] text-red-400 uppercase tracking-wider">Negative Prompt</label>
          <textarea
            value={scene.negative}
            onChange={(e) => updateScene(scene.id, "negative", e.target.value)}
            className="w-full p-2 text-xs text-red-700 border border-red-100 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-red-300 bg-red-50/30"
            rows={2}
            placeholder="blurry, overexposed, low quality..."
          />
        </div>
        <input
          value={scene.textZh}
          onChange={(e) => updateScene(scene.id, "textZh", e.target.value)}
          className="w-full p-2 text-xs text-gray-600 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="中文描述"
        />
      </div>
      <button onClick={() => removeScene(scene.id)} className="mt-1 p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50">
        <Trash2 size={16} />
      </button>
    </div>
  );
});

export default function ScenePrompts() {
  const scenes = useWorkflowStore((s) => s.scenes);
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2"><MapPin size={18} /> 场景提示词 ({scenes.length})</h3>
      <div className="grid gap-3">
        {scenes.map((scene, i) => <SceneCard key={scene.id} scene={scene} index={i} />)}
      </div>
    </div>
  );
}
