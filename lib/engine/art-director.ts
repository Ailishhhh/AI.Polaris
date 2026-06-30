/**
 * STAGE 1 — ART DIRECTOR.
 *
 * Before a single line of code, the model produces a structured plan as JSON
 * only: palette, tone, motion intensity, and the section list. This is cheap,
 * fast, and hard to get wrong — and it forces intentional design instead of
 * the model improvising layout mid-code. The plan then constrains the Builder.
 */
import { generateCompletion } from "@/lib/llm-router";
import { extractJson } from "./json";
import {
  ArtDirection,
  defaultArtDirection,
  MotionIntensity,
  ThemeMode,
} from "./types";

const ART_DIRECTOR_SYSTEM = `You are the Art Director at Polaris, an elite design studio.
Given a product idea, you produce a concise ART DIRECTION as STRICT JSON.

Output ONLY a single JSON object — no prose, no markdown, no code fences.
Match this exact shape:

{
  "productName": string,          // invent a great name if none is given
  "tagline": string,              // <= 70 chars, benefit-driven
  "audience": string,             // who it's for
  "tone": string,                 // 3-5 adjectives, comma separated
  "theme": "dark" | "light",      // prefer "dark" unless the idea implies light
  "palette": {
    "bg": string,                 // hex, page background
    "surface": string,            // hex, card background
    "text": string,               // hex, primary text
    "accent": string,             // hex, primary accent
    "accent2": string             // hex, secondary accent (gradient partner)
  },
  "motion": "subtle" | "balanced" | "expressive",
  "sections": string[]            // ordered, e.g. ["nav","hero","features","pricing","cta","footer"]
}

Choose a sophisticated, harmonious palette appropriate to the product. Pick an
accent + accent2 that form a beautiful gradient. Keep contrast high and tasteful.`;

function normalize(idea: string, parsed: Partial<ArtDirection> | null): ArtDirection {
  const d = defaultArtDirection(idea);
  if (!parsed) return d;

  const theme: ThemeMode = parsed.theme === "light" ? "light" : "dark";
  const motion: MotionIntensity =
    parsed.motion === "subtle" || parsed.motion === "expressive"
      ? parsed.motion
      : "balanced";

  const hex = (v: unknown, fallback: string) =>
    typeof v === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v.trim())
      ? v.trim()
      : fallback;

  return {
    productName:
      typeof parsed.productName === "string" && parsed.productName.trim()
        ? parsed.productName.trim()
        : d.productName,
    tagline:
      typeof parsed.tagline === "string" && parsed.tagline.trim()
        ? parsed.tagline.trim().slice(0, 90)
        : d.tagline,
    audience:
      typeof parsed.audience === "string" ? parsed.audience.trim() : d.audience,
    tone: typeof parsed.tone === "string" ? parsed.tone.trim() : d.tone,
    theme,
    palette: {
      bg: hex(parsed.palette?.bg, d.palette.bg),
      surface: hex(parsed.palette?.surface, d.palette.surface),
      text: hex(parsed.palette?.text, d.palette.text),
      accent: hex(parsed.palette?.accent, d.palette.accent),
      accent2: hex(parsed.palette?.accent2, d.palette.accent2),
    },
    motion,
    sections:
      Array.isArray(parsed.sections) && parsed.sections.length >= 3
        ? parsed.sections.map(String).slice(0, 9)
        : d.sections,
  };
}

export async function runArtDirector(
  idea: string,
  preferences?: string
): Promise<{
  artDirection: ArtDirection;
  provider: string;
  model: string;
}> {
  const prefBlock = preferences
    ? `\n\nThe user chose these preferences — honor them:\n${preferences}`
    : "";
  const result = await generateCompletion(
    [
      { role: "system", content: ART_DIRECTOR_SYSTEM },
      {
        role: "user",
        content: `Product idea:\n"${idea.trim()}"${prefBlock}\n\nReturn the JSON art direction.`,
      },
    ],
    { timeoutMs: 45_000, maxTokens: 800, preferProvider: "groq" }
  );

  const parsed = extractJson<Partial<ArtDirection>>(result.content);
  return {
    artDirection: normalize(idea, parsed),
    provider: result.provider,
    model: result.model,
  };
}
