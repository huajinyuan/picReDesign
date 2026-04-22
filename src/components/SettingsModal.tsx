"use client";

import { useState, useEffect } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { X, Settings, Save, Check } from "lucide-react";
import type { AIProvider } from "@/lib/types";

const PROVIDERS: { key: AIProvider; label: string; placeholder: string }[] = [
  { key: "kimi", label: "Kimi Code (api.kimi.com)", placeholder: "sk-kimi-..." },
  { key: "zhipu", label: "智谱 (ChatGLM)", placeholder: "..." },
  { key: "minimax", label: "MiniMax", placeholder: "..." },
  { key: "deepseek", label: "DeepSeek", placeholder: "sk-..." },
  { key: "gemini", label: "Google Gemini", placeholder: "AIza..." },
  { key: "claude", label: "Anthropic Claude", placeholder: "sk-ant-..." },
];

export default function SettingsModal() {
  const { settings, updateSettings, settingsOpen, setSettingsOpen } = useWorkflowStore();
  const [keys, setKeys] = useState<Record<string, string>>(settings.keys);
  const [nodeBananaUrl, setNodeBananaUrl] = useState(settings.nodeBananaUrl);
  const [provider, setProvider] = useState<AIProvider>(settings.provider);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setKeys(settings.keys);
    setNodeBananaUrl(settings.nodeBananaUrl);
    setProvider(settings.provider);
  }, [settings, settingsOpen]);

  const handleSave = () => {
    updateSettings({ keys, nodeBananaUrl, provider });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!settingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSettingsOpen(false)}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2"><Settings size={18} /> 设置</h2>
          <button onClick={() => setSettingsOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <label className="text-sm font-medium block mb-2">AI 供应商（优先使用）</label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as AIProvider)}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              {PROVIDERS.map((p) => (
                <option key={p.key} value={p.key}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium">API Keys</h4>
            {PROVIDERS.map((p) => (
              <div key={p.key}>
                <label className="text-xs text-gray-500 block mb-1">{p.label}</label>
                <input
                  type="password"
                  value={keys[p.key] || ""}
                  onChange={(e) => setKeys({ ...keys, [p.key]: e.target.value })}
                  placeholder={p.placeholder}
                  className="w-full px-3 py-1.5 border rounded-lg text-sm"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">node-banana 地址</label>
            <input
              value={nodeBananaUrl}
              onChange={(e) => setNodeBananaUrl(e.target.value)}
              className="w-full px-3 py-1.5 border rounded-lg text-sm"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700"
          >
            {saved ? <><Check size={16} /> 已保存</> : <><Save size={16} /> 保存设置</>}
          </button>
        </div>
      </div>
    </div>
  );
}
