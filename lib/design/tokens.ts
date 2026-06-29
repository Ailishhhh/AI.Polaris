/**
 * POLARIS DESIGN TOKENS — the single source of truth for the Polaris look.
 *
 * Both the marketing site AND (later) the generation engine's "Art Director"
 * stage read from these tokens. A weak free LLM doesn't get to invent colors,
 * spacing, or type scale — it composes within this system. That constraint is
 * exactly how we get premium output from cheap models.
 */

export const palette = {
  // Deep-space neutrals
  void: "#04050a",
  bg: "#06070d",
  surface: "#0b0d16",
  surface2: "#10131f",
  border: "#1b1f2e",
  borderSoft: "rgba(255,255,255,0.08)",
  // Text
  text: "#eef0fa",
  textMuted: "#9aa1bd",
  textFaint: "#5b6180",
  // Signature accent (one confident gradient, reused everywhere)
  accent: "#7c8cff",
  accent2: "#b06dff",
  accent3: "#ff7eb6",
  emerald: "#34d399",
} as const;

export const gradients = {
  // The Polaris signature. Never use more than one accent gradient per surface.
  signature: "linear-gradient(120deg, #7c8cff 0%, #b06dff 50%, #ff7eb6 100%)",
  signatureSoft:
    "linear-gradient(120deg, rgba(124,140,255,0.18), rgba(176,109,255,0.14), rgba(255,126,182,0.12))",
  text: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.62) 100%)",
} as const;

export const typeScale = {
  display: "clamp(2.75rem, 6vw, 5.25rem)",
  h1: "clamp(2.25rem, 4.5vw, 3.75rem)",
  h2: "clamp(1.75rem, 3vw, 2.5rem)",
  h3: "1.5rem",
  body: "1.0625rem",
  small: "0.875rem",
} as const;

export const radii = {
  sm: "0.625rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  pill: "999px",
} as const;

export const elevation = {
  glowAccent: "0 0 80px -20px rgba(124,140,255,0.55)",
  card: "0 20px 60px -25px rgba(0,0,0,0.7)",
  cardHover: "0 30px 80px -25px rgba(124,140,255,0.35)",
} as const;

/**
 * Serialized token contract handed to the generation engine so the model
 * styles strictly within the Polaris system. (Used in later phases.)
 */
export function tokenContract(): string {
  return JSON.stringify({ palette, gradients, typeScale, radii }, null, 2);
}
