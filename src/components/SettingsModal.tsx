"use client";

import { useState, useEffect } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { X, Settings, Save, Check } from "lucide-react";
import type { AIProvider } from "@/lib/types";

const PROVIDERS: { key: AIProvider; label: string; keyPlaceholder: string; defaultModel: string; modelHint: string; defaultBaseUrl: string }[] = [
  { key: "kimi", label: "Kimi Code", keyPlaceholder: "sk-kimi-...", defaultModel: "kimi-for-coding", modelHint: "kimi-for-coding, kimi-k2.5 等", defaultBaseUrl: "https://api.kimi.com/coding/v1" },
  { key: "zhipu", label: "智谱 ChatGLM", keyPlaceholder: "...", defaultModel: "glm-4-flash", modelHint: "glm-4-flash, glm-4-plus, glm-4-0520 等", defaultBaseUrl: "https://open.bigmodel.cn/api/paas/v4" },
  { key: "minimax", label: "MiniMax", keyPlaceholder: "...", defaultModel: "MiniMax-Text-01", modelHint: "MiniMax-Text-01, abab6.5s-chat 等", defaultBaseUrl: "https://api.minimax.chat/v1" },
  { key: "deepseek", label: "DeepSeek", keyPlaceholder: "sk-...", defaultModel: "deepseek-v4-flash", modelHint: "deepseek-v4-flash, deepseek-v4-pro 等", defaultBaseUrl: "https://api.deepseek.com" },
  { key: "gemini", label: "Google Gemini", keyPlaceholder: "AIza...", defaultModel: "gemini-2.5-flash", modelHint: "gemini-2.5-flash, gemini-2.5-pro 等", defaultBaseUrl: "使用 Google API，留空即可" },
  { key: "claude", label: "Anthropic Claude", keyPlaceholder: "sk-ant-...", defaultModel: "claude-sonnet-4-6", modelHint: "claude-sonnet-4-6, claude-haiku-4-5 等", defaultBaseUrl: "使用 Anthropic API，留空即可" },
];

export default function SettingsModal() {
  const { settings, updateSettings, settingsOpen, setSettingsOpen } = useWorkflowStore();
  const [keys, setKeys] = useState<Record<string, string>>(settings.keys);
  const [models, setModels] = useState<Record<string, string>>(settings.models);
  const [baseUrls, setBaseUrls] = useState<Record<string, string>>(settings.baseUrls);
  const [nodeBananaUrl, setNodeBananaUrl] = useState(settings.nodeBananaUrl);
  const [provider, setProvider] = useState<AIProvider>(settings.provider);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setKeys(settings.keys);
    setModels(settings.models);
    setBaseUrls(settings.baseUrls);
    setNodeBananaUrl(settings.nodeBananaUrl);
    setProvider(settings.provider);
  }, [settings, settingsOpen]);

  const handleSave = () => {
    updateSettings({ keys, models, baseUrls, nodeBananaUrl, provider });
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

        <div className="p-5 space-y-4">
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

          <div className="space-y-4">
            <h4 className="text-sm font-medium">供应商配置</h4>
            {PROVIDERS.map((p) => (
              <div key={p.key} className="p-3 border rounded-lg space-y-2 bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{p.label}</span>
                  {provider === p.key && <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">当前</span>}
                </div>
                <input
                  type="password"
                  value={keys[p.key] || ""}
                  onChange={(e) => setKeys({ ...keys, [p.key]: e.target.value })}
                  placeholder={`API Key: ${p.keyPlaceholder}`}
                  className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
                />
                <div>
                  <input
                    value={models[p.key] || ""}
                    onChange={(e) => setModels({ ...models, [p.key]: e.target.value })}
                    placeholder={`模型: ${p.defaultModel}`}
                    className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
                  />
                  <p className="text-[10px] text-gray-400 mt-0.5">{p.modelHint}</p>
                </div>
                <input
                  value={baseUrls[p.key] || ""}
                  onChange={(e) => setBaseUrls({ ...baseUrls, [p.key]: e.target.value })}
                  placeholder={`Base URL: ${p.defaultBaseUrl}`}
                  className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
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
