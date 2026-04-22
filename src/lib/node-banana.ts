const DEFAULT_URL = "http://localhost:3000";

export interface GenerateRequest {
  images: string[];
  prompt: string;
  aspectRatio?: string;
  resolution?: string;
  selectedModel?: { provider: string; modelId: string; displayName: string };
}

export interface GenerateResponse {
  success: boolean;
  image?: string;
  error?: string;
  contentType?: string;
}

export async function generateImage(
  req: GenerateRequest,
  nodeBananaUrl?: string
): Promise<GenerateResponse> {
  const baseUrl = nodeBananaUrl || DEFAULT_URL;
  const res = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
    signal: AbortSignal.timeout(300000),
  });

  if (!res.ok) {
    const text = await res.text();
    return { success: false, error: `node-banana ${res.status}: ${text}` };
  }
  return await res.json();
}
