import { NextRequest, NextResponse } from "next/server";
import { NoProvidersConfiguredError } from "@/lib/llm-router";
import { runQuestionDesigner } from "@/lib/engine/questions";

export const runtime = "nodejs";
export const maxDuration = 40;

export async function POST(req: NextRequest) {
  let prompt: string;
  try {
    const body = await req.json();
    prompt = String(body?.prompt ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!prompt) {
    return NextResponse.json({ error: "Describe your idea first." }, { status: 400 });
  }

  try {
    const questions = await runQuestionDesigner(prompt);
    return NextResponse.json({ questions });
  } catch (err) {
    if (err instanceof NoProvidersConfiguredError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    // Questions are optional — never hard-fail the flow.
    return NextResponse.json({ questions: [] });
  }
}
