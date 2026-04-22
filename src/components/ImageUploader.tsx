"use client";

import { useCallback } from "react";
import { useWorkflowStore, genId, makeThumbnail } from "@/store/workflow-store";
import { Upload, X, ImageIcon } from "lucide-react";
import type { ReferenceImage } from "@/lib/types";

interface Props {
  type: "model" | "product";
}

export default function ImageUploader({ type }: Props) {
  const { modelImages, productImages, addModelImages, addProductImages, removeModelImage, removeProductImage } =
    useWorkflowStore();
  const images = type === "model" ? modelImages : productImages;
  const add = type === "model" ? addModelImages : addProductImages;
  const remove = type === "model" ? removeModelImage : removeProductImage;
  const label = type === "model" ? "模特参考图" : "泳装产品图";
  const hint = type === "model" ? "上传模特正面/侧面照片" : "上传泳装产品图（不同角度）";

  const handleFiles = useCallback(
    (files: FileList) => {
      const tasks: Promise<ReferenceImage>[] = Array.from(files).map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = async () => {
              const dataUrl = reader.result as string;
              const thumbnail = await makeThumbnail(dataUrl, 80);
              resolve({ id: genId("img"), name: file.name, dataUrl, thumbnail });
            };
            reader.readAsDataURL(file);
          })
      );
      Promise.all(tasks).then((imgs) => add(imgs));
    },
    [add]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <ImageIcon size={18} /> {label} ({images.length})
      </h3>
      <p className="text-sm text-gray-500">{hint}</p>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => {
          const input = document.createElement("input");
          input.type = "file";
          input.multiple = true;
          input.accept = "image/*";
          input.onchange = (e) => {
            const files = (e.target as HTMLInputElement).files;
            if (files) handleFiles(files);
          };
          input.click();
        }}
        className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
      >
        <Upload size={32} className="mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-500">点击或拖拽上传图片</p>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {images.map((img) => (
            <div key={img.id} className="relative group rounded-xl overflow-hidden border bg-gray-50">
              <img src={img.dataUrl} alt={img.name} className="w-full h-32 object-cover" />
              <button
                onClick={() => remove(img.id)}
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
              <p className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 truncate">
                {img.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
