import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

/** List the signed-in user's projects. */
export async function GET() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("projects")
    .select("id, name, prompt, updated_at")
    .order("updated_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ projects: data ?? [] });
}

/** Create a project (and an initial version) from a generated page. */
export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: {
    name?: string;
    prompt?: string;
    code?: string;
    artDirection?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name || "Untitled page").slice(0, 120);
  const prompt = body.prompt || "";
  const code = body.code || "";

  const { data: project, error } = await supabase
    .from("projects")
    .insert({ user_id: user.id, name, prompt, current_code: code })
    .select("id")
    .single();

  if (error || !project) {
    return NextResponse.json(
      { error: error?.message || "Could not create project" },
      { status: 500 }
    );
  }

  await supabase.from("page_versions").insert({
    project_id: project.id,
    user_id: user.id,
    prompt,
    code,
    art_direction: body.artDirection ?? null,
  });

  return NextResponse.json({ id: project.id });
}
