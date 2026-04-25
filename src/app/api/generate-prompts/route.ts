import { NextRequest, NextResponse } from "next/server";
import { askAI, extractJson } from "@/lib/ai-client";
import { getRelevantPrompts } from "@/lib/prompt-library";
import type { AIProvider, PromptType } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { theme, type, count, provider, keys, models, baseUrls } = (await req.json()) as {
      theme: string;
      type: PromptType;
      count: number;
      provider?: AIProvider;
      keys?: Record<string, string>;
      models?: Record<string, string>;
      baseUrls?: Record<string, string>;
    };

    if (!theme?.trim()) {
      return NextResponse.json({ error: "请输入范围提示词" }, { status: 400 });
    }

    const n = Math.min(Math.max(count || 5, 1), 20);

    // Fetch relevant reference prompts from the library
    const refs = getRelevantPrompts(theme, type, 3);
    const refSection = refs.length > 0
      ? `\n\n## 参考提示词范例（请学习其风格和专业度，但创作全新的内容，不要照抄）：\n${refs.map((r, i) => `范例${i + 1}（${r.subcategory}）：\n${r.text}`).join("\n\n")}`
      : "";

    let systemPrompt: string;
    if (type === "scene") {
      systemPrompt = `你是一位享誉国际的泳装时尚摄影大师，擅长构思极具视觉冲击力的拍摄场景。

请根据以下主题，以大师级的审美和独特视角，构思 ${n} 个截然不同的拍摄场景。
${refSection}

每个场景返回 JSON 对象，包含：
- en: 英文正向提示词（positive prompt），50-80 英文单词
  必须包含：拍摄地点与环境、黄金时刻/蓝调时刻/影棚等专业光线描述、色调与氛围、镜头语言（如 85mm f/1.4、Godox AD600 等）、构图方式、材质与纹理细节
- negative: 英文反向提示词（negative prompt），列出该场景应避免的元素（15-25 英文单词）
  如：blurry, overexposed, distorted, low quality, watermark, text, cartoon, anime, 3d render 等
- zh: 中文简短描述（15-25 字），点出场景的核心意境

要求：
- 像Mario Testino、Annie Leibovitz、Peter Lindbergh这样的大师一样思考，每个场景要有独特的艺术概念和叙事性
- 场景必须多样化：海滩日落、悬崖峭壁、热带雨林瀑布、豪华游艇、沙漠绿洲、意大利海岸、冰岛黑沙滩、摩洛哥庭院、日式枯山水等
- 光线描述要专业：golden hour backlighting、harsh midday sun with hard shadows、soft diffused overcast、dramatic chiaroscuro 等
- 提示词要包含专业摄影术语，确保 AI 生成的图片具有大师级质感
- 学习参考范例中的专业用词和句式结构，但创作完全不同的场景

用户主题：${theme}

返回纯 JSON 数组（不要其他文字）：
[{"en": "...", "negative": "...", "zh": "..."}, ...]`;
    } else {
      systemPrompt = `你是一位顶级泳装时尚摄影的模特指导师，曾与 Victoria's Secret、Sports Illustrated 合作，精通如何用姿势展现泳装的设计美感与穿着者的身体线条。

请根据以下主题，构思 ${n} 个不同风格的模特姿势。
${refSection}

每个姿势返回 JSON 对象，包含：
- en: 英文正向提示词（positive prompt），40-60 英文单词
  必须包含：精确的身体姿态描述、四肢位置与角度、面部表情与视线方向、身体重心与曲线展现、服装展示重点（泳装的哪个细节需要突出）、动作的动态感或静态优雅感
- negative: 英文反向提示词（negative prompt），列出该姿势应避免的问题（15-25 英文单词）
  如：unnatural pose, stiff, awkward hand, crossed eyes, broken fingers, extra limbs, deformed 等
- zh: 中文简短描述（10-20 字），描述姿势的核心动作

要求：
- 参考Helmut Newton的力量感、Richard Avedon的优雅感、Herb Ritts的雕塑感等不同大师风格
- 姿势必须多样化：站姿（正面/侧面/S型曲线）、坐姿、行走动态、回眸、倚靠、蹲姿、躺姿、跳跃等
- 每个姿势都要考虑泳装展示：高叉设计需要腿部延伸感、连体设计需要腰部曲线、比基尼需要上下搭配的视觉平衡
- 姿势要自然、优雅、有力量感，避免僵硬或过度性感
- 学习参考范例中的专业用词和姿势描述方式

用户主题：${theme}

返回纯 JSON 数组（不要其他文字）：
[{"en": "...", "negative": "...", "zh": "..."}, ...]`;
    }

    const raw = await askAI(systemPrompt, provider, 4096, keys, models, baseUrls);
    const json = extractJson(raw);

    let prompts: { en: string; negative: string; zh: string }[];
    try {
      prompts = JSON.parse(json);
      if (!Array.isArray(prompts)) throw new Error();
    } catch {
      try {
        const rawArr = JSON.parse(json);
        if (Array.isArray(rawArr) && typeof rawArr[0] === "string") {
          prompts = rawArr.map((s: string) => ({ en: s, negative: "", zh: "" }));
        } else if (Array.isArray(rawArr) && rawArr[0]?.en) {
          prompts = rawArr;
        } else throw new Error();
      } catch {
        const lines = raw.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("[") && !l.startsWith("]"));
        prompts = lines.slice(0, n).map((s) => ({ en: s, negative: "", zh: "" }));
      }
    }

    return NextResponse.json({ prompts: prompts.slice(0, n) });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
