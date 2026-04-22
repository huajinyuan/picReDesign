import { NextRequest } from "next/server";
import { generateImage } from "@/lib/node-banana";

export async function POST(req: NextRequest) {
  const { rows, nodeBananaUrl } = await req.json();

  if (!rows?.length) {
    return new Response(JSON.stringify({ error: "没有待生成的行" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const prompt = `${row.scenePrompt}\n\nModel pose and action: ${row.posePrompt}`;

        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "progress", index: i, total: rows.length, rowId: row.id })}\n\n`
          )
        );

        try {
          const result = await generateImage(
            {
              images: [row.modelImage, row.productImage],
              prompt,
              aspectRatio: "3:4",
              resolution: "2K",
            },
            nodeBananaUrl
          );

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "result",
                rowId: row.id,
                index: i,
                success: result.success,
                image: result.image,
                error: result.error,
              })}\n\n`
            )
          );
        } catch (e: any) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "result",
                rowId: row.id,
                index: i,
                success: false,
                error: e.message,
              })}\n\n`
            )
          );
        }
      }
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "done", total: rows.length })}\n\n`));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
