import { NextRequest, NextResponse } from "next/server";
import {
  generateCompletion,
  NoProvidersConfiguredError,
} from "@/lib/llm-router";
import { POLARIS_SYSTEM_PROMPT, buildUserPrompt } from "@/lib/system-prompt";
import { extractComponentCode } from "@/lib/extract-code";

export const runtime = "nodejs";
export const maxDuration = 60;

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
    const result = await generateCompletion([
      { role: "system", content: POLARIS_SYSTEM_PROMPT },
      { role: "user", content: buildUserPrompt(prompt) },
    ]);

    const code = extractComponentCode(result.content);

    return NextResponse.json({
      code,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    if (err instanceof NoProvidersConfiguredError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
