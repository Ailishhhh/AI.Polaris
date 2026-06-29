/**
 * Types for the multi-stage Polaris generation engine.
 *
 * The pipeline: ArtDirector -> Builder -> Critic/AutoFix.
 * Each stage is small, constrained, and verifiable — that's how we lift a
 * free model's output toward top-tier quality.
 */

export type ThemeMode = "dark" | "light";
export type MotionIntensity = "subtle" | "balanced" | "expressive";

/** Structured plan produced before any code is written. */
export interface ArtDirection {
  productName: string;
  tagline: string;
  audience: string;
  tone: string;
  theme: ThemeMode;
  palette: {
    bg: string;
    surface: string;
    text: string;
    accent: string;
    accent2: string;
  };
  motion: MotionIntensity;
  sections: string[];
}

export interface StageLog {
  stage: "art-director" | "builder" | "critic" | "autofix";
  ok: boolean;
  ms: number;
  note?: string;
  provider?: string;
  model?: string;
}

export interface GenerationResult {
  code: string;
  artDirection: ArtDirection;
  stages: StageLog[];
  provider: string;
  model: string;
}

/** Sensible defaults so a parsing failure never crashes the pipeline. */
export function defaultArtDirection(idea: string): ArtDirection {
  return {
    productName: "Your product",
    tagline: idea.slice(0, 80),
    audience: "modern founders and teams",
    tone: "premium, confident, minimal",
    theme: "dark",
    palette: {
      bg: "#06070d",
      surface: "#0b0d16",
      text: "#eef0fa",
      accent: "#7c8cff",
      accent2: "#ff7eb6",
    },
    motion: "balanced",
    sections: ["nav", "hero", "features", "social proof", "cta", "footer"],
  };
}
