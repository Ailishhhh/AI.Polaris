/**
 * QUESTION DESIGNER — the Emergent-style "agent has questions for you" step.
 *
 * Before building, we ask the user up to 3 sharp, multiple-choice taste
 * questions. This is cheap (one fast call), dramatically improves output (the
 * model builds to the user's actual taste), and is a delightful, engaging UX.
 */
import { generateCompletion } from "@/lib/llm-router";
import { extractJson } from "./json";

export interface ClarifyQuestion {
  id: string;
  question: string;
  options: string[];
}

const QUESTION_SYSTEM = `You are a senior product designer kicking off a landing-page project.
Given the user's idea, ask the FEW questions whose answers would most change the
design. Output ONLY a JSON array (no prose, no fences) of at most 3 questions:

[
  {
    "id": "theme",
    "question": "Theme & aesthetic?",
    "options": ["Dark cosmic", "Light & minimal", "Bold & colorful", "Monochrome editorial"]
  }
]

Rules:
- Max 3 questions. Each with 3-4 short, concrete options (2-4 words each).
- Focus on choices that visibly change the design: theme/aesthetic, personality/
  vibe, primary goal (e.g. waitlist vs sell vs book a demo), or hero style.
- Options must be punchy and specific — never vague like "modern" or "nice".`;

const DEFAULT_QUESTIONS: ClarifyQuestion[] = [
  {
    id: "theme",
    question: "Theme & aesthetic?",
    options: ["Dark cosmic", "Light & minimal", "Bold & colorful", "Monochrome editorial"],
  },
  {
    id: "vibe",
    question: "Personality?",
    options: ["Sleek & premium", "Playful & friendly", "Serious & trustworthy", "Edgy & bold"],
  },
  {
    id: "goal",
    question: "Main goal of the page?",
    options: ["Join a waitlist", "Start a free trial", "Book a demo", "Buy now"],
  },
];

function normalize(parsed: unknown): ClarifyQuestion[] {
  if (!Array.isArray(parsed)) return DEFAULT_QUESTIONS;
  const out: ClarifyQuestion[] = [];
  for (const q of parsed.slice(0, 3)) {
    if (
      q &&
      typeof q.question === "string" &&
      Array.isArray(q.options) &&
      q.options.length >= 2
    ) {
      out.push({
        id: typeof q.id === "string" ? q.id : `q${out.length}`,
        question: q.question.trim().slice(0, 80),
        options: q.options.map((o: unknown) => String(o).trim().slice(0, 40)).slice(0, 4),
      });
    }
  }
  return out.length ? out : DEFAULT_QUESTIONS;
}

export async function runQuestionDesigner(idea: string): Promise<ClarifyQuestion[]> {
  try {
    const result = await generateCompletion(
      [
        { role: "system", content: QUESTION_SYSTEM },
        { role: "user", content: `Idea:\n"${idea.trim()}"\n\nReturn the JSON questions array.` },
      ],
      { timeoutMs: 30_000, maxTokens: 500, preferProvider: "groq" }
    );
    return normalize(extractJson(result.content));
  } catch {
    // Never block the user on questions — fall back to defaults.
    return DEFAULT_QUESTIONS;
  }
}
