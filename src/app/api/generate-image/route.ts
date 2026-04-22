import { NextRequest, NextResponse } from "next/server";
import { generateImage } from "@/lib/node-banana";

export async function POST(req: NextRequest) {
  try {
    const { images, prompt, aspectRatio, resolution, nodeBananaUrl, selectedModel } =
      await req.json();

    if (!images?.length || !prompt) {
      return NextResponse.json(
        { error: "缺少图片或提示词" },
        { status: 400 }
      );
    }

    const result = await generateImage(
      {
        images,
        prompt,
        aspectRatio: aspectRatio || "3:4",
        resolution: resolution || "2K",
        selectedModel,
      },
      nodeBananaUrl
    );

    return NextResponse.json(result);
  } catch (e: any) {
    return NextResponse.json(
      { success: false, error: e.message },
      { status: 500 }
    );
  }
}
