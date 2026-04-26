"use client";

import { memo } from "react";
import { useWorkflowStore } from "@/store/workflow-store";
import { Trash2, Download, CheckSquare, Square, Plus } from "lucide-react";

const TableRow = memo(function TableRow({ row, result }: { row: any; result: any }) {
  const toggleRow = useWorkflowStore((s) => s.toggleRow);
  const removeRowById = useWorkflowStore((s) => s.removeRowById);
  const updateRow = useWorkflowStore((s) => s.updateRow);

  const statusBg = result?.status === "done" ? "bg-green-50" : result?.status === "error" ? "bg-red-50" : "";

  return (
    <tr className={`border-t hover:bg-gray-50/50 ${statusBg}`}>
      <td className="p-1.5 text-center">
        <button onClick={() => toggleRow(row.id)}>
          {row.selected ? <CheckSquare size={15} className="text-blue-600" /> : <Square size={15} className="text-gray-400" />}
        </button>
      </td>
      <td className="p-1">
        <input value={row.scenePromptZh} onChange={(e) => updateRow(row.id, "scenePromptZh", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
      </td>
      <td className="p-1">
        <textarea value={row.scenePrompt} onChange={(e) => updateRow(row.id, "scenePrompt", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] border rounded resize-none focus:outline-none focus:ring-1 focus:ring-blue-500" rows={2} />
      </td>
      <td className="p-1">
        <textarea value={row.sceneNegative} onChange={(e) => updateRow(row.id, "sceneNegative", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] text-red-600 border border-red-100 rounded resize-none focus:outline-none focus:ring-1 focus:ring-red-300 bg-red-50/30" rows={2} />
      </td>
      <td className="p-1">
        <input value={row.posePromptZh} onChange={(e) => updateRow(row.id, "posePromptZh", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
      </td>
      <td className="p-1">
        <textarea value={row.posePrompt} onChange={(e) => updateRow(row.id, "posePrompt", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] border rounded resize-none focus:outline-none focus:ring-1 focus:ring-blue-500" rows={2} />
      </td>
      <td className="p-1">
        <textarea value={row.poseNegative} onChange={(e) => updateRow(row.id, "poseNegative", e.target.value)}
          className="w-full px-1 py-0.5 text-[11px] text-red-600 border border-red-100 rounded resize-none focus:outline-none focus:ring-1 focus:ring-red-300 bg-red-50/30" rows={2} />
      </td>
      <td className="p-1 text-center">
        <img src={row.modelImageThumbnail} alt="" className="w-7 h-7 rounded object-cover mx-auto" loading="lazy" />
      </td>
      <td className="p-1 text-center">
        <img src={row.productImageThumbnail} alt="" className="w-7 h-7 rounded object-cover mx-auto" loading="lazy" />
      </td>
      <td className="p-1 text-center">
        <button onClick={() => removeRowById(row.id)} className="p-1 text-gray-400 hover:text-red-500"><Trash2 size={13} /></button>
      </td>
    </tr>
  );
});

export default function PromptTable() {
  const rows = useWorkflowStore((s) => s.rows);
  const results = useWorkflowStore((s) => s.results);
  const toggleAllRows = useWorkflowStore((s) => s.toggleAllRows);
  const removeRowById = useWorkflowStore((s) => s.removeRowById);
  const modelImages = useWorkflowStore((s) => s.modelImages);
  const productImages = useWorkflowStore((s) => s.productImages);
  const addManualRow = useWorkflowStore((s) => s.addManualRow);

  const selectedCount = rows.filter((r) => r.selected).length;
  const allSelected = rows.length > 0 && selectedCount === rows.length;

  const handleExportCSV = () => {
    const header = "场景(中文),场景正向,场景反向,姿势(中文),姿势正向,姿势反向,模特图,产品图\n";
    const csvRows = rows.map((r) => {
      const model = modelImages.find((m) => m.id === r.modelImageId);
      const product = productImages.find((p) => p.id === r.productImageId);
      const q = (s: string) => `"${(s || "").replace(/"/g, '""')}"`;
      return `${q(r.scenePromptZh)},${q(r.scenePrompt)},${q(r.sceneNegative)},${q(r.posePromptZh)},${q(r.posePrompt)},${q(r.poseNegative)},${q(model?.name || "")},${q(product?.name || "")}`;
    }).join("\n");
    const blob = new Blob(["\uFEFF" + header + csvRows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `prompts_${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">编排表格 ({rows.length} 行)</h3>
        <div className="flex items-center gap-2">
          <button onClick={addManualRow} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
            <Plus size={14} /> 添加行
          </button>
          <button onClick={handleExportCSV} className="flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50">
            <Download size={14} /> 导出 CSV
          </button>
          <button
            onClick={() => { if (selectedCount > 0 && confirm(`删除 ${selectedCount} 行？`)) useWorkflowStore.getState().removeSelected(); }}
            disabled={selectedCount === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-red-200 text-red-600 rounded-lg text-sm hover:bg-red-50 disabled:opacity-50"
          >
            <Trash2 size={14} /> 删除选中 ({selectedCount})
          </button>
        </div>
      </div>

      <div className="border rounded-xl overflow-x-auto">
        <table className="w-full text-sm" style={{ minWidth: 1200 }}>
          <thead className="bg-gray-50 text-[11px]">
            <tr>
              <th className="p-1.5 w-9">
                <button onClick={() => toggleAllRows(!allSelected)}>
                  {allSelected ? <CheckSquare size={15} className="text-blue-600" /> : <Square size={15} className="text-gray-400" />}
                </button>
              </th>
              <th className="p-1.5 text-left font-medium w-24">场景<br/>中文</th>
              <th className="p-1.5 text-left font-medium">场景正向</th>
              <th className="p-1.5 text-left font-medium text-red-600">场景反向</th>
              <th className="p-1.5 text-left font-medium w-24">姿势<br/>中文</th>
              <th className="p-1.5 text-left font-medium">姿势正向</th>
              <th className="p-1.5 text-left font-medium text-red-600">姿势反向</th>
              <th className="p-1.5 w-10 text-center font-medium">模特</th>
              <th className="p-1.5 w-10 text-center font-medium">产品</th>
              <th className="p-1.5 w-9"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => <TableRow key={row.id} row={row} result={results[row.id]} />)}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && <p className="text-center text-gray-400 py-8">暂无数据，请先完成步骤 1-4</p>}
    </div>
  );
}
