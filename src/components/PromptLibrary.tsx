"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { PROMPT_LIBRARY, getCategories, searchPrompts } from "@/lib/prompt-library";
import type { PromptEntry } from "@/lib/prompt-library";
import { BookOpen, Search, X, Copy, Check, ImageIcon, Waves, ChevronLeft, ChevronRight } from "lucide-react";

function PromptCard({ prompt }: { prompt: PromptEntry }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const styleColors: Record<string, string> = {
    scene: "bg-blue-100 text-blue-700",
    pose: "bg-green-100 text-green-700",
    lighting: "bg-amber-100 text-amber-700",
    composition: "bg-purple-100 text-purple-700",
    product: "bg-orange-100 text-orange-700",
    character: "bg-pink-100 text-pink-700",
    effect: "bg-indigo-100 text-indigo-700",
    general: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="border rounded-xl p-4 bg-white space-y-2 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${styleColors[prompt.style] || "bg-gray-100"}`}>
            {prompt.subcategory}
          </span>
          <span className="text-[10px] text-gray-400">{prompt.category}</span>
          {prompt.hasImages && (
            <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-medium">
              <ImageIcon size={10} /> {prompt.imgCount}图
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="shrink-0 p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
        >
          {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
        </button>
      </div>
      <p className="text-xs text-gray-700 leading-relaxed line-clamp-4">{prompt.text}</p>
      <p className="text-xs text-gray-500">{prompt.textZh}</p>
      <div className="flex flex-wrap gap-1">
        {prompt.tags.slice(0, 5).map((tag) => (
          <span key={tag} className="px-1.5 py-0.5 bg-gray-50 text-[10px] text-gray-500 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

interface SwimwearPrompt {
  id: number;
  name: string;
  prompt_en: string;
  prompt_cn: string;
  model: string;
  categories: string;
  image_url: string;
  negative_prompt: string;
}

function SwimwearCard({ prompt }: { prompt: SwimwearPrompt }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.prompt_en);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const cats = (() => { try { return JSON.parse(prompt.categories) as string[]; } catch { return []; } })();

  return (
    <div className="border rounded-xl p-4 bg-white space-y-2 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1 flex-wrap">
          {cats.map((c) => (
            <span key={c} className="px-1.5 py-0.5 bg-cyan-50 text-cyan-700 rounded-full text-[10px] font-medium">{c}</span>
          ))}
          {prompt.image_url && (
            <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-medium">
              <ImageIcon size={10} /> 有图
            </span>
          )}
        </div>
        <button onClick={handleCopy} className="shrink-0 p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
          {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
        </button>
      </div>
      <p className="text-xs text-gray-700 leading-relaxed line-clamp-4">{prompt.prompt_en}</p>
      {prompt.prompt_cn && <p className="text-xs text-gray-500">{prompt.prompt_cn}</p>}
    </div>
  );
}

export default function PromptLibrary() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [tab, setTab] = useState<"curated" | "swimwear">("curated");

  // Swimwear tab state
  const [swimwearQuery, setSwimwearQuery] = useState("");
  const [swimwearCategory, setSwimwearCategory] = useState("");
  const [swimwearPrompts, setSwimwearPrompts] = useState<SwimwearPrompt[]>([]);
  const [swimwearTotal, setSwimwearTotal] = useState(0);
  const [swimwearPage, setSwimwearPage] = useState(1);
  const [swimwearCategories, setSwimwearCategories] = useState<string[]>([]);
  const [swimwearLoading, setSwimwearLoading] = useState(false);
  const swimwearLimit = 20;

  // Fetch swimwear categories on mount
  useEffect(() => {
    if (open && swimwearCategories.length === 0) {
      fetch("/api/swimwear-prompts?action=categories").then(r => r.json()).then(d => setSwimwearCategories(d.categories)).catch(() => {});
    }
  }, [open, swimwearCategories.length]);

  // Fetch swimwear prompts
  const fetchSwimwear = useCallback(async (q: string, cat: string, page: number) => {
    setSwimwearLoading(true);
    const params = new URLSearchParams({ action: "search", q, category: cat, page: String(page), limit: String(swimwearLimit) });
    try {
      const res = await fetch(`/api/swimwear-prompts?${params}`);
      const data = await res.json();
      setSwimwearPrompts(data.prompts);
      setSwimwearTotal(data.total);
      setSwimwearPage(page);
    } catch { /* ignore */ }
    setSwimwearLoading(false);
  }, []);

  useEffect(() => {
    if (open && tab === "swimwear") {
      fetchSwimwear(swimwearQuery, swimwearCategory, 1);
    }
  }, [open, tab, swimwearQuery, swimwearCategory, fetchSwimwear]);

  const categories = useMemo(() => getCategories(), []);

  const filtered = useMemo(() => {
    let results: PromptEntry[];
    if (query.trim()) {
      results = searchPrompts(query);
    } else {
      results = PROMPT_LIBRARY;
    }
    if (activeCategory) {
      results = results.filter((p) => p.category === activeCategory);
    }
    return results;
  }, [query, activeCategory]);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
      >
        <BookOpen size={16} /> 提示词库 ({PROMPT_LIBRARY.length}+10K泳装)
      </button>
    );
  }

  return (
    <div className="border rounded-xl bg-white">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
          <button onClick={() => setTab("curated")} className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg ${tab === "curated" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            <BookOpen size={12} /> 精选 ({PROMPT_LIBRARY.length})
          </button>
          <button onClick={() => setTab("swimwear")} className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg ${tab === "swimwear" ? "bg-cyan-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            <Waves size={12} /> 泳装库 ({swimwearTotal > 0 ? swimwearTotal.toLocaleString() : "10K+"})
          </button>
        </div>
        <button onClick={() => setOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
          <X size={16} />
        </button>
      </div>

      {tab === "curated" ? (
        <div className="p-3 space-y-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索精选提示词..."
              className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setActiveCategory("")}
              className={`px-2.5 py-1 text-xs rounded-lg ${!activeCategory ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>全部</button>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(activeCategory === cat ? "" : cat)}
                className={`px-2.5 py-1 text-xs rounded-lg ${activeCategory === cat ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{cat}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
            {filtered.map((p) => (<PromptCard key={p.id} prompt={p} />))}
          </div>
          {filtered.length === 0 && <p className="text-center text-gray-400 py-4 text-sm">未找到匹配的提示词</p>}
        </div>
      ) : (
        <div className="p-3 space-y-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={swimwearQuery} onChange={(e) => setSwimwearQuery(e.target.value)} placeholder="搜索泳装提示词 (10,418条)..."
              className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-500" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setSwimwearCategory("")}
              className={`px-2.5 py-1 text-xs rounded-lg ${!swimwearCategory ? "bg-cyan-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>全部</button>
            {swimwearCategories.map((cat) => (
              <button key={cat} onClick={() => setSwimwearCategory(swimwearCategory === cat ? "" : cat)}
                className={`px-2.5 py-1 text-xs rounded-lg ${swimwearCategory === cat ? "bg-cyan-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{cat}</button>
            ))}
          </div>
          {swimwearLoading ? (
            <p className="text-center text-gray-400 py-8 text-sm">加载中...</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                {swimwearPrompts.map((p) => (<SwimwearCard key={p.id} prompt={p} />))}
              </div>
              {swimwearTotal > swimwearLimit && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-gray-400">第 {swimwearPage}/{Math.ceil(swimwearTotal / swimwearLimit)} 页 (共 {swimwearTotal.toLocaleString()} 条)</span>
                  <div className="flex gap-1">
                    <button onClick={() => fetchSwimwear(swimwearQuery, swimwearCategory, swimwearPage - 1)}
                      disabled={swimwearPage <= 1}
                      className="p-1.5 border rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-30">
                      <ChevronLeft size={14} />
                    </button>
                    <button onClick={() => fetchSwimwear(swimwearQuery, swimwearCategory, swimwearPage + 1)}
                      disabled={swimwearPage >= Math.ceil(swimwearTotal / swimwearLimit)}
                      className="p-1.5 border rounded-lg text-gray-500 hover:bg-gray-50 disabled:opacity-30">
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
              {swimwearPrompts.length === 0 && <p className="text-center text-gray-400 py-4 text-sm">未找到匹配的泳装提示词</p>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
