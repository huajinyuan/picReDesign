import { NextRequest, NextResponse } from "next/server";
import {
  PROMPT_LIBRARY,
  searchPrompts,
  getPromptsByCategory,
  getPromptsByStyle,
  getCategories,
  getRelevantPrompts,
} from "@/lib/prompt-library";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "all";

  switch (action) {
    case "search": {
      const q = searchParams.get("q") || "";
      return NextResponse.json({ prompts: searchPrompts(q) });
    }
    case "category": {
      const cat = searchParams.get("cat") || "";
      return NextResponse.json({ prompts: getPromptsByCategory(cat) });
    }
    case "style": {
      const style = searchParams.get("style") || "scene";
      return NextResponse.json({ prompts: getPromptsByStyle(style as "scene" | "pose") });
    }
    case "categories": {
      return NextResponse.json({ categories: getCategories() });
    }
    case "relevant": {
      const theme = searchParams.get("theme") || "";
      const type = (searchParams.get("type") || "scene") as "scene" | "pose";
      const count = parseInt(searchParams.get("count") || "3");
      return NextResponse.json({ prompts: getRelevantPrompts(theme, type, count) });
    }
    default:
      return NextResponse.json({ prompts: PROMPT_LIBRARY, total: PROMPT_LIBRARY.length });
  }
}
