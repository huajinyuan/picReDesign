"use client";

import { useState } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { Play, Loader2, Download, RotateCcw, ZoomIn, X } from "lucide-react";

function buildFinalPrompt(row: any): string {
  return [
    "Professional swimwear fashion photography, masterpiece quality, ultra high resolution.",
    "",
    `SCENE: ${row.scenePrompt}`,
    "",
    `MODEL POSE: ${row.posePrompt}`,
    "",
    "The model is wearing the exact swimwear product shown in the reference image. Maintain the swimwear's design details, colors, patterns, and fit precisely. The model's face should match the reference model photo.",
    "",
    "Shot with professional lighting, editorial quality, magazine-worthy composition.",
  ].join("\n");
}

function buildNegativePrompt(row: any): string {
  const parts: string[] = [
    "blurry, low quality, distorted, deformed, bad anatomy, extra fingers, missing fingers, watermark, text, logo, signature, jpeg artifacts, cropped, out of frame, worst quality, low resolution, 3d render, cartoon, anime, illustration",
  ];
  if (row.sceneNegative) parts.push(row.sceneNegative);
  if (row.poseNegative) parts.push(row.poseNegative);
  return parts.join(", ");
}

export default function GenerationPanel() {
  const { rows, results, generating, setGenerating, setResult, clearResults, modelImages, productImages, settings } =
    useWorkflowStore();
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const selectedRows = rows.filter((r) => r.selected);

  const handleGenerate = async () => {
    if (selectedRows.length === 0) return;
    setGenerating(true);
    clearResults();
    setProgress({ current: 0, total: selectedRows.length });

    for (let i = 0; i < selectedRows.length; i++) {
      const row = selectedRows[i];
      const modelImg = modelImages.find((m) => m.id === row.modelImageId);
      const productImg = productImages.find((p) => p.id === row.productImageId);

      if (!modelImg || !productImg) continue;

      setResult(row.id, { status: "generating" });
      setProgress({ current: i + 1, total: selectedRows.length });

      try {
        const res = await fetch("/api/generate-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            images: [modelImg.dataUrl, productImg.dataUrl],
            prompt: buildFinalPrompt(row),
            negativePrompt: buildNegativePrompt(row),
            aspectRatio: "1:1",
            resolution: "2K",
            nodeBananaUrl: settings.nodeBananaUrl,
          }),
        });
        const data = await res.json();

        if (data.success && data.image) {
          setResult(row.id, { status: "done", image: data.image });
        } else {
          setResult(row.id, { status: "error", error: data.error || "生成失败" });
        }
      } catch (e: any) {
        setResult(row.id, { status: "error", error: e.message });
      }
    }

    setGenerating(false);
    setProgress(null);
  };

  const handleRetry = async (rowId: string) => {
    const row = rows.find((r) => r.id === rowId);
    if (!row) return;
    const modelImg = modelImages.find((m) => m.id === row.modelImageId);
    const productImg = productImages.find((p) => p.id === row.productImageId);
    if (!modelImg || !productImg) return;

    setResult(rowId, { status: "generating" });
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          images: [modelImg.dataUrl, productImg.dataUrl],
          prompt: `${row.scenePrompt}\n\nModel pose and action: ${row.posePrompt}`,
          aspectRatio: "1:1",
          resolution: "2K",
          nodeBananaUrl: settings.nodeBananaUrl,
        }),
      });
      const data = await res.json();
      if (data.success && data.image) {
        setResult(rowId, { status: "done", image: data.image });
      } else {
        setResult(rowId, { status: "error", error: data.error || "生成失败" });
      }
    } catch (e: any) {
      setResult(rowId, { status: "error", error: e.message });
    }
  };

  const doneResults = Object.values(results).filter((r) => r.status === "done");
  const errorResults = Object.values(results).filter((r) => r.status === "error");

  const handleDownload = (imageData: string, index: number) => {
    const a = document.createElement("a");
    a.href = imageData;
    a.download = `generated_${index + 1}.png`;
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          批量生图 {progress && `(${progress.current}/${progress.total})`}
        </h3>
        <button
          onClick={handleGenerate}
          disabled={generating || selectedRows.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {generating ? <Loader2 size={18} className="animate-spin" /> : <Play size={18} />}
          {generating ? "生成中..." : `开始生成 (${selectedRows.length} 张)`}
        </button>
      </div>

      {progress && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 rounded-full h-2 transition-all"
            style={{ width: `${(progress.current / progress.total) * 100}%` }}
          />
        </div>
      )}

      {doneResults.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-green-700 mb-2">生成成功 ({doneResults.length})</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {doneResults.map((r, i) => (
              <div key={r.rowId} className="relative group rounded-xl overflow-hidden border bg-gray-50">
                <img src={r.image} alt="" className="w-full aspect-square object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => setZoomImage(r.image!)}
                    className="p-2 bg-white rounded-full"
                  >
                    <ZoomIn size={16} />
                  </button>
                  <button
                    onClick={() => handleDownload(r.image!, i)}
                    className="p-2 bg-white rounded-full"
                  >
                    <Download size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {errorResults.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-red-600 mb-2">失败 ({errorResults.length})</h4>
          <div className="space-y-2">
            {errorResults.map((r) => (
              <div key={r.rowId} className="flex items-center gap-3 p-3 border border-red-200 rounded-xl bg-red-50 text-sm">
                <p className="flex-1 text-red-700 truncate">{r.error}</p>
                <button
                  onClick={() => handleRetry(r.rowId)}
                  className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-lg text-xs hover:bg-red-700"
                >
                  <RotateCcw size={12} /> 重试
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {zoomImage && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setZoomImage(null)}>
          <div className="relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img src={zoomImage} alt="" className="max-w-full max-h-[85vh] rounded-xl" />
            <button
              onClick={() => setZoomImage(null)}
              className="absolute -top-3 -right-3 p-2 bg-white rounded-full shadow-lg"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
