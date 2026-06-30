/**
 * STAGE 3 — CRITIC / AUTOFIX.
 *
 * Static validation of the generated component, then a targeted repair pass if
 * it's broken. This is the difference between "looks like a demo" and
 * "actually renders": we catch the common free-model failure modes (missing
 * default export, illegal imports, unbalanced braces) and feed them back for a
 * focused fix instead of hoping the first shot was perfect.
 */
import { generateCompletion } from "@/lib/llm-router";
import { extractComponentCode } from "@/lib/extract-code";

const ALLOWED_IMPORT = /^\s*import\s+[\s\S]*?from\s+["'](react|framer-motion)["']/;

export interface CritiqueResult {
  ok: boolean;
  issues: string[];
}

/** Cheap, deterministic checks — no model call. */
export function critique(code: string): CritiqueResult {
  const issues: string[] = [];

  if (!/export\s+default/.test(code)) {
    issues.push("Missing a default export (must `export default function App`).");
  }
  if (!/function\s+App|const\s+App\s*=|App\s*=\s*\(/.test(code)) {
    issues.push("No component named `App` found.");
  }

  // Every import line must be react or framer-motion only.
  const importLines = code.match(/^\s*import\s.+$/gm) ?? [];
  for (const line of importLines) {
    if (!ALLOWED_IMPORT.test(line)) {
      issues.push(
        `Illegal import (only react + framer-motion allowed): ${line.trim().slice(0, 80)}`
      );
    }
  }

  // Balance checks.
  const balance = (open: string, close: string) =>
    (code.split(open).length - 1) - (code.split(close).length - 1);
  if (balance("{", "}") !== 0) issues.push("Unbalanced curly braces { }.");
  if (balance("(", ")") !== 0) issues.push("Unbalanced parentheses ( ).");

  // Obvious truncation.
  if (code.length < 400) issues.push("Output looks truncated / too short.");

  return { ok: issues.length === 0, issues };
}

const AUTOFIX_SYSTEM = `You are a senior React engineer fixing a single component so it renders.
Rules:
- Keep the design, copy, and layout intact — only fix what's broken.
- The component must default-export a function named "App".
- Use ONLY React and "framer-motion" imports. Remove any other import and
  replace its usage with inline SVG / Tailwind equivalents.
- Tailwind classes only for styling. No external images or CSS files.
- Output ONLY the corrected component in a single \`\`\`jsx code block. No prose.`;

export async function runAutoFix(
  code: string,
  issues: string[]
): Promise<{ code: string; provider: string; model: string }> {
  const result = await generateCompletion(
    [
      { role: "system", content: AUTOFIX_SYSTEM },
      {
        role: "user",
        content: `This component has these problems:\n${issues
          .map((i) => `- ${i}`)
          .join("\n")}\n\nFix them and return the full corrected component:\n\n\`\`\`jsx\n${code}\n\`\`\``,
      },
    ],
    { timeoutMs: 90_000, maxTokens: 4000, preferProvider: "openrouter" }
  );

  return {
    code: extractComponentCode(result.content),
    provider: result.provider,
    model: result.model,
  };
}
