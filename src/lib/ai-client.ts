import { AIProvider } from "./types";

const PROVIDER_CONFIG: Record<
  AIProvider,
  { envKey: string; envBaseUrl: string; envModel: string; defaultBaseUrl: string; defaultModel: string }
> = {
  kimi: {
    envKey: "KIMI_API_KEY",
    envBaseUrl: "KIMI_BASE_URL",
    envModel: "KIMI_MODEL",
    defaultBaseUrl: "https://api.kimi.com/coding/v1",
    defaultModel: "kimi-for-coding",
  },
  zhipu: {
    envKey: "ZHIPU_API_KEY",
    envBaseUrl: "ZHIPU_BASE_URL",
    envModel: "ZHIPU_MODEL",
    defaultBaseUrl: "https://open.bigmodel.cn/api/paas/v4",
    defaultModel: "glm-4-flash",
  },
  minimax: {
    envKey: "MINIMAX_API_KEY",
    envBaseUrl: "MINIMAX_BASE_URL",
    envModel: "MINIMAX_MODEL",
    defaultBaseUrl: "https://api.minimax.chat/v1",
    defaultModel: "MiniMax-Text-01",
  },
  deepseek: {
    envKey: "DEEPSEEK_API_KEY",
    envBaseUrl: "DEEPSEEK_BASE_URL",
    envModel: "DEEPSEEK_MODEL",
    defaultBaseUrl: "https://api.deepseek.com",
    defaultModel: "deepseek-v4-flash",
  },
  gemini: {
    envKey: "GEMINI_API_KEY",
    envBaseUrl: "GEMINI_MODEL",
    envModel: "GEMINI_MODEL",
    defaultBaseUrl: "",
    defaultModel: "gemini-2.5-flash",
  },
  claude: {
    envKey: "CLAUDE_API_KEY",
    envBaseUrl: "CLAUDE_MODEL",
    envModel: "CLAUDE_MODEL",
    defaultBaseUrl: "",
    defaultModel: "claude-sonnet-4-6",
  },
};

function getConfig(provider: AIProvider, overrideKeys?: Record<string, string>, overrideModels?: Record<string, string>, overrideBaseUrls?: Record<string, string>) {
  const cfg = PROVIDER_CONFIG[provider];
  const apiKey = overrideKeys?.[provider] || process.env[cfg.envKey] || "";
  const baseUrl = overrideBaseUrls?.[provider] || process.env[cfg.envBaseUrl] || cfg.defaultBaseUrl;
  const model = overrideModels?.[provider] || process.env[cfg.envModel] || cfg.defaultModel;
  return { apiKey, baseUrl, model };
}

function extractJson(text: string): string {
  text = text.trim();
  if (text.startsWith("```")) {
    const lines = text.split("\n");
    lines.shift();
    if (lines.length && lines[lines.length - 1].trim() === "```") lines.pop();
    text = lines.join("\n").trim();
  }
  return text;
}

async function askOpenAICompat(
  prompt: string,
  apiKey: string,
  baseUrl: string,
  model: string,
  maxTokens = 2048
): Promise<string> {
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`${model} API error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

async function askGemini(
  prompt: string,
  apiKey: string,
  model: string,
  maxTokens = 2048
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: maxTokens, responseMimeType: "application/json" },
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

async function askClaude(
  prompt: string,
  apiKey: string,
  model: string,
  maxTokens = 2048
): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Claude API error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.content?.[0]?.text || "";
}

export async function askAI(
  prompt: string,
  provider?: AIProvider,
  maxTokens = 2048,
  overrideKeys?: Record<string, string>,
  overrideModels?: Record<string, string>,
  overrideBaseUrls?: Record<string, string>
): Promise<string> {
  const providers: AIProvider[] = provider
    ? [provider]
    : ["kimi", "zhipu", "minimax", "deepseek", "gemini", "claude"];

  const errors: string[] = [];
  for (const p of providers) {
    const { apiKey, baseUrl, model } = getConfig(p, overrideKeys, overrideModels, overrideBaseUrls);
    if (!apiKey) continue;
    try {
      if (p === "gemini") return await askGemini(prompt, apiKey, model, maxTokens);
      if (p === "claude") return await askClaude(prompt, apiKey, model, maxTokens);
      return await askOpenAICompat(prompt, apiKey, baseUrl, model, maxTokens);
    } catch (e: any) {
      errors.push(`${p}: ${e.message}`);
    }
  }
  throw new Error(
    errors.length
      ? `所有 AI 供应商均不可用:\n${errors.join("\n")}`
      : "未配置任何 AI API Key，请在设置中填写"
  );
}

export { extractJson };
