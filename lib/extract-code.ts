/**
 * Models don't always perfectly obey "output only a code block". This pulls
 * the React component out of whatever the model returned and normalizes it
 * so Sandpack can render it.
 */
export function extractComponentCode(raw: string): string {
  let code = raw.trim();

  // Prefer the first fenced code block if present.
  const fence = code.match(/```(?:jsx?|tsx?|javascript|react)?\s*([\s\S]*?)```/i);
  if (fence && fence[1]) {
    code = fence[1].trim();
  }

  // Strip any stray leading/trailing backticks.
  code = code.replace(/^`+|`+$/g, "").trim();

  // If the model forgot the import, add it (we only allow React + framer-motion).
  if (!/from\s+["']react["']/.test(code)) {
    code = `import React from "react";\n${code}`;
  }

  return code;
}
