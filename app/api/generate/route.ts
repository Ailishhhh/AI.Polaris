import { NextRequest, NextResponse } from "next/server";
import { NoProvidersConfiguredError } from "@/lib/llm-router";
import { generateLandingPage } from "@/lib/engine";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  let prompt: string;
  try {
    const body = await req.json();
    prompt = String(body?.prompt ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!prompt) {
    return NextResponse.json(
      { error: "Describe the landing page you want to build." },
      { status: 400 }
    );
  }
  if (prompt.length > 2000) {
    return NextResponse.json(
      { error: "Prompt is too long (max 2000 characters)." },
      { status: 400 }
    );
  }

  try {
    const result = await generateLandingPage(prompt);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof NoProvidersConfiguredError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
