import { NextRequest, NextResponse } from "next/server";
import { createHelpArticle, listHelpArticles, updateHelpArticle, updateHelpArticleStatus } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const status = new URL(req.url).searchParams.get("status") || undefined;
  return NextResponse.json({ articles: listHelpArticles(status) });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    slug?: string;
    titleEn?: string;
    bodyEn?: string;
    category?: string;
    id?: string;
    status?: string;
    fields?: Record<string, string>;
  };

  if (body.action === "CREATE") {
    if (!body.slug || !body.titleEn || !body.bodyEn) {
      return NextResponse.json({ error: "slug, titleEn and bodyEn are required" }, { status: 400 });
    }
    try {
      const article = createHelpArticle(body.slug, body.titleEn, body.bodyEn, access.ctx.staffEmail, body.category);
      return NextResponse.json({ article }, { status: 201 });
    } catch {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
  }

  if (body.action === "UPDATE_STATUS") {
    if (!body.id || !body.status) return NextResponse.json({ error: "id and status are required" }, { status: 400 });
    const ok = updateHelpArticleStatus(body.id, body.status as any, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Article not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "UPDATE") {
    if (!body.id || !body.fields) return NextResponse.json({ error: "id and fields are required" }, { status: 400 });
    const ok = updateHelpArticle(body.id, body.fields as any, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Article not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
