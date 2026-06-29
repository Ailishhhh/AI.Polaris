/**
 * Free models often wrap JSON in prose or code fences. This pulls the first
 * valid JSON object out of a messy completion. Returns null if nothing parses.
 */
export function extractJson<T = unknown>(raw: string): T | null {
  const text = raw.trim();

  // 1) Try a fenced ```json block first.
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidates: string[] = [];
  if (fence && fence[1]) candidates.push(fence[1].trim());

  // 2) Try the substring from the first "{" to the last "}".
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first !== -1 && last !== -1 && last > first) {
    candidates.push(text.slice(first, last + 1));
  }

  // 3) Try the whole thing.
  candidates.push(text);

  for (const c of candidates) {
    try {
      return JSON.parse(c) as T;
    } catch {
      // try next candidate
    }
  }
  return null;
}
