"use client";

import { useWorkflowStore } from "@/store/workflow-store";
import { Check } from "lucide-react";

const STEPS = [
  { num: 1, label: "范围提示词" },
  { num: 2, label: "场景 & 姿势" },
  { num: 3, label: "模特图" },
  { num: 4, label: "产品图" },
  { num: 5, label: "编排 & 生成" },
];

export default function StepIndicator() {
  const { step, setStep } = useWorkflowStore();

  return (
    <div className="flex items-center justify-center gap-1 py-4">
      {STEPS.map((s, i) => (
        <div key={s.num} className="flex items-center">
          <button
            onClick={() => s.num <= step && setStep(s.num)}
            disabled={s.num > step}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors
              ${s.num === step ? "bg-blue-600 text-white" : s.num < step ? "bg-blue-100 text-blue-700 cursor-pointer hover:bg-blue-200" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs
                ${s.num < step ? "bg-blue-600 text-white" : s.num === step ? "border-2 border-white" : "bg-gray-300 text-white"}`}
            >
              {s.num < step ? <Check size={12} /> : s.num}
            </span>
            {s.label}
          </button>
          {i < STEPS.length - 1 && (
            <div className={`w-8 h-0.5 mx-1 ${s.num < step ? "bg-blue-400" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}
