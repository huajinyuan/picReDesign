"use client";

import { useEffect } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import StepIndicator from "@/components/StepIndicator";
import ThemeInput from "@/components/ThemeInput";
import ScenePrompts from "@/components/ScenePrompts";
import PosePrompts from "@/components/PosePrompts";
import ImageUploader from "@/components/ImageUploader";
import PromptTable from "@/components/PromptTable";
import GenerationPanel from "@/components/GenerationPanel";
import SettingsModal from "@/components/SettingsModal";
import PromptLibrary from "@/components/PromptLibrary";
import { Settings, ArrowRight, ArrowLeft } from "lucide-react";

export default function Home() {
  const { step, setStep, scenes, poses, modelImages, productImages, rows, setSettingsOpen } =
    useWorkflowStore();

  // settings 已通过 Zustand persist 从 localStorage 加载，无需额外 fetch

  const canNext = () => {
    switch (step) {
      case 1: return true;
      case 2: return scenes.length > 0 && poses.length > 0;
      case 3: return modelImages.length > 0;
      case 4: return productImages.length > 0;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          picReDesign
        </h1>
        <button
          onClick={() => setSettingsOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          <Settings size={16} /> 设置
        </button>
      </header>

      <StepIndicator />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-6 space-y-6">
        {step === 1 && <ThemeInput />}

        {step === 2 && (
          <div className="space-y-6">
            <ScenePrompts />
            <PosePrompts />
          </div>
        )}

        {step === 3 && <ImageUploader type="model" />}
        {step === 4 && <ImageUploader type="product" />}

        {step === 5 && (
          <div className="space-y-6">
            <PromptTable />
            <GenerationPanel />
            <PromptLibrary />
          </div>
        )}
      </main>

      <footer className="bg-white border-t px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step <= 1}
          className="flex items-center gap-1 px-4 py-2 text-sm border rounded-lg hover:bg-gray-50 disabled:opacity-30"
        >
          <ArrowLeft size={14} /> 上一步
        </button>

        {step < 5 && (
          <button
            onClick={() => {
              if (step === 2 && scenes.length > 0 && poses.length > 0) setStep(3);
              else if (step === 3 && modelImages.length > 0) setStep(4);
              else if (step === 4 && productImages.length > 0) {
                useWorkflowStore.getState().generateRows();
              }
              else if (step === 1) setStep(2);
            }}
            disabled={!canNext()}
            className="flex items-center gap-1 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            下一步 <ArrowRight size={14} />
          </button>
        )}

        {step === 5 && (
          <button
            onClick={() => {
              const store = useWorkflowStore.getState();
              store.generateRows();
            }}
            className="flex items-center gap-1 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            重新生成表格 <ArrowRight size={14} />
          </button>
        )}
      </footer>

      <SettingsModal />
    </div>
  );
}
