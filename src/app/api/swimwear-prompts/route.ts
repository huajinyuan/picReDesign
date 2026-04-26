import { NextRequest, NextResponse } from "next/server";
import Database from "better-sqlite3";
import path from "path";

function getDb() {
  const dbPath = path.join(process.cwd(), "data", "swimwear.db");
  return new Database(dbPath, { readonly: true });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "search";

  const db = getDb();

  try {
    switch (action) {
      case "categories": {
        const rows = db.prepare("SELECT DISTINCT categories FROM prompts").all() as { categories: string }[];
        const categorySet = new Set<string>();
        rows.forEach((r) => {
          try {
            const cats: string[] = JSON.parse(r.categories);
            cats.forEach((c) => categorySet.add(c));
          } catch { /* skip invalid JSON */ }
        });
        return NextResponse.json({ categories: [...categorySet] });
      }

      case "stats": {
        const total = (db.prepare("SELECT COUNT(*) as c FROM prompts").get() as { c: number }).c;
        const withImages = (db.prepare("SELECT COUNT(*) as c FROM prompts WHERE image_url != ''").get() as { c: number }).c;
        return NextResponse.json({ total, withImages });
      }

      case "random": {
        const count = Math.min(parseInt(searchParams.get("count") || "10"), 50);
        const category = searchParams.get("category") || "";
        let query = "SELECT id, name, prompt_en, prompt_cn, model, categories, image_url, negative_prompt FROM prompts";
        const params: unknown[] = [];
        if (category) {
          query += " WHERE categories LIKE ?";
          params.push(`%"${category}"%`);
        }
        query += " ORDER BY RANDOM() LIMIT ?";
        params.push(count);
        const rows = db.prepare(query).all(...params);
        return NextResponse.json({ prompts: rows });
      }

      case "search":
      default: {
        const q = searchParams.get("q") || "";
        const category = searchParams.get("category") || "";
        const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
        const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "20")));
        const offset = (page - 1) * limit;
        const imagesFirst = searchParams.get("imagesFirst") !== "false";

        let where: string[] = [];
        const params: unknown[] = [];

        if (q) {
          where.push("(prompt_en LIKE ? OR prompt_cn LIKE ? OR name LIKE ?)");
          params.push(`%${q}%`, `%${q}%`, `%${q}%`);
        }
        if (category) {
          where.push("categories LIKE ?");
          params.push(`%"${category}"%`);
        }

        const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
        const orderBy = imagesFirst
          ? "ORDER BY CASE WHEN image_url != '' THEN 0 ELSE 1 END, id"
          : "ORDER BY id";

        const countResult = db.prepare(`SELECT COUNT(*) as c FROM prompts ${whereClause}`).get(...params) as { c: number };
        const rows = db.prepare(
          `SELECT id, name, prompt_en, prompt_cn, model, categories, image_url, negative_prompt FROM prompts ${whereClause} ${orderBy} LIMIT ? OFFSET ?`
        ).all(...params, limit, offset);

        return NextResponse.json({
          prompts: rows,
          total: countResult.c,
          page,
          limit,
          totalPages: Math.ceil(countResult.c / limit),
        });
      }
    }
  } finally {
    db.close();
  }
}
