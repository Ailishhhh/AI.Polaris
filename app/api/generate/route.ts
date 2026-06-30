import { NextRequest, NextResponse } from "next/server";
import { NoProvidersConfiguredError } from "@/lib/llm-router";
import { generateLandingPage } from "@/lib/engine";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  let prompt: string;
  let answers: Record<string, string> | undefined;
  try {
    const body = await req.json();
    prompt = String(body?.prompt ?? "").trim();
    if (body?.answers && typeof body.answers === "object") {
      answers = body.answers as Record<string, string>;
    }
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
    const preferences = answers
      ? Object.entries(answers)
          .map(([q, a]) => `${q}: ${a}`)
          .join("; ")
      : undefined;
    const result = await generateLandingPage(prompt, preferences);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof NoProvidersConfiguredError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
