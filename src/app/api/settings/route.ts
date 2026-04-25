import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import { mkdirSync } from "fs";
import path from "path";

interface SettingsData {
  provider: string;
  keys: Record<string, string>;
  nodeBananaUrl: string;
}

const SETTINGS_DIR = process.env.DATA_DIR || path.join(process.cwd(), ".picredesign");
const SETTINGS_FILE = path.join(SETTINGS_DIR, "settings.json");

export async function GET() {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({
      provider: "kimi",
      keys: {},
      nodeBananaUrl: "http://localhost:3000",
    });
  }
}

export async function PUT(req: NextRequest) {
  const data: SettingsData = await req.json();
  mkdirSync(SETTINGS_DIR, { recursive: true });
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(data, null, 2), "utf-8");
  return NextResponse.json({ saved: true });
}
