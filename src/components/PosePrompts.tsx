"use client";

import { memo } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { Trash2, PersonStanding } from "lucide-react";

const PoseCard = memo(function PoseCard({ pose, index }: { pose: { id: string; text: string; negative: string; textZh: string }; index: number }) {
  const updatePose = useWorkflowStore((s) => s.updatePose);
  const removePose = useWorkflowStore((s) => s.removePose);

  return (
    <div className="flex items-start gap-3 p-3 border rounded-xl bg-white">
      <span className="mt-2 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
        {index + 1}
      </span>
      <div className="flex-1 space-y-1.5">
        <div>
          <label className="text-[10px] text-gray-400 uppercase tracking-wider">Positive Prompt</label>
          <textarea
            value={pose.text}
            onChange={(e) => updatePose(pose.id, "text", e.target.value)}
            className="w-full p-2 text-sm border rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <div>
          <label className="text-[10px] text-red-400 uppercase tracking-wider">Negative Prompt</label>
          <textarea
            value={pose.negative}
            onChange={(e) => updatePose(pose.id, "negative", e.target.value)}
            className="w-full p-2 text-xs text-red-700 border border-red-100 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-red-300 bg-red-50/30"
            rows={2}
            placeholder="unnatural pose, stiff, awkward..."
          />
        </div>
        <input
          value={pose.textZh}
          onChange={(e) => updatePose(pose.id, "textZh", e.target.value)}
          className="w-full p-2 text-xs text-gray-600 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="中文描述"
        />
      </div>
      <button onClick={() => removePose(pose.id)} className="mt-1 p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50">
        <Trash2 size={16} />
      </button>
    </div>
  );
});

export default function PosePrompts() {
  const poses = useWorkflowStore((s) => s.poses);
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2"><PersonStanding size={18} /> 姿势提示词 ({poses.length})</h3>
      <div className="grid gap-3">
        {poses.map((pose, i) => <PoseCard key={pose.id} pose={pose} index={i} />)}
      </div>
    </div>
  );
}
