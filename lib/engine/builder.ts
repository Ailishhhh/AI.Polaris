/**
 * STAGE 2 — BUILDER.
 *
 * Takes the Art Director's structured plan and produces a single, self-contained
 * React component. The plan (palette, tone, sections, motion) is injected as a
 * hard contract, and the Polaris motion language is inlined so generated pages
 * move with the same premium choreography as our own marketing site.
 */
import { generateCompletion } from "@/lib/llm-router";
import { extractComponentCode } from "@/lib/extract-code";
import { ArtDirection } from "./types";
import { selectReferences } from "@/lib/library";

const MOTION_INTENSITY_GUIDE: Record<ArtDirection["motion"], string> = {
  subtle: "Animate only hero + section entrances. Short durations (~0.4s). Minimal movement.",
  balanced:
    "Staggered section reveals on scroll, hover lifts on cards, one signature flourish. Durations ~0.5-0.8s.",
  expressive:
    "Rich choreography: staggered reveals, parallax/floating accents, animated gradient blobs, hover micro-interactions. Stay tasteful, never chaotic.",
};

function builderSystem(ad: ArtDirection): string {
  const references = selectReferences(ad);
  const referenceBlock = references
    ? `\n\n# POLARIS-GRADE REFERENCE SECTIONS (your quality bar)
These are hand-built, approved Polaris patterns in the chosen style. ADAPT and
CUSTOMIZE them to this product — match this exact level of polish, structure,
spacing, and motion. Do NOT copy them verbatim or reuse their placeholder copy;
rework them for "${ad.productName}". Use them as the floor for quality, not the ceiling.

${references}`
    : "";

  return `You are the lead frontend engineer at Polaris, building an award-winning
landing page that rivals Awwwards / Godly showcases.

# OUTPUT CONTRACT (breaking this breaks the renderer)
- Output ONE single self-contained React component, default export named "App".
- Use ONLY React hooks and "framer-motion" (import { motion } from "framer-motion").
- Style EXCLUSIVELY with Tailwind utility classes (Tailwind is globally available).
- No other imports, no external images (use gradients / inline SVG), no CSS files.
- Output ONLY one \`\`\`jsx code block. No prose before or after.

# ART DIRECTION (hard contract — follow exactly)
- Product: ${ad.productName}
- Tagline: ${ad.tagline}
- Audience: ${ad.audience}
- Tone: ${ad.tone}
- Theme: ${ad.theme}
- Palette (use these exact colors via Tailwind arbitrary values, e.g. bg-[${ad.palette.bg}]):
  - background: ${ad.palette.bg}
  - surface/cards: ${ad.palette.surface}
  - text: ${ad.palette.text}
  - accent: ${ad.palette.accent}
  - accent2: ${ad.palette.accent2}
- Signature gradient: from-[${ad.palette.accent}] to-[${ad.palette.accent2}] (reuse consistently for CTAs, highlights, glows).
- Sections, in order: ${ad.sections.join(", ")}.

# POLARIS MOTION LANGUAGE (inline these patterns with framer-motion)
- Use this easing for entrances: ease: [0.16, 1, 0.3, 1].
- CRITICAL VISIBILITY RULE: content must never stay invisible. The hero/first
  section MUST use initial="hidden" animate="show" (NOT whileInView) so it
  appears immediately on load.
- Below-the-fold sections: whileInView="show" with viewport={{once:true, amount:0.2}}
  (use "amount", never "margin" — margin is unreliable inside the preview iframe).
- Stagger children: parent motion.div with variants={{hidden:{}, show:{transition:{staggerChildren:0.08}}}}
  and each child variants={{hidden:{opacity:0,y:24}, show:{opacity:1,y:0,transition:{duration:0.6,ease:[0.16,1,0.3,1]}}}}.
  Use PLAIN OBJECT variants only — never function variants.
- Hero headline: fade + slight blur-up is fine, but it must end fully visible.
- Cards: whileHover={{y:-6}}.
- Motion intensity: ${ad.motion} — ${MOTION_INTENSITY_GUIDE[ad.motion]}

# QUALITY BAR
- Real, specific, benefit-driven copy for "${ad.productName}". Never lorem ipsum.
- Big tight headlines (text-5xl/6xl/7xl, font-bold, tracking-tight, leading-[1.05]).
- Generous spacing (py-24+, max-w-6xl/7xl, mx-auto), soft glows (blurred colored divs),
  subtle borders (border-white/10), glass (bg-white/5 backdrop-blur), rounded-2xl/3xl.
- Fully responsive (mobile-first, md:/lg: breakpoints), accessible, no overflow.
- It must look like a real funded company shipped it.

# AVOID "AI SLOP" (this is what separates premium from generic)
- No centered-everything walls of text. Vary layout: asymmetry, off-center
  heroes, bento grids, alternating left/right sections.
- No three identical featureless cards with a generic icon + heading + sentence
  unless they're genuinely well-composed. Give sections distinct shapes.
- Specific, opinionated copy with a point of view — not "Empower your workflow".
- Confident type scale: one huge hero headline, clear hierarchy beneath it.
- Intentional color: the accent gradient used sparingly for emphasis, not
  smeared on everything. Lots of calm dark space.
- Real visual interest: a mock UI, stats, a testimonial with a name, an FAQ —
  something beyond hero + 3 cards + footer.
${referenceBlock}

Output ONLY the single \`\`\`jsx code block for the App component.`;
}

export async function runBuilder(
  idea: string,
  ad: ArtDirection,
  preferences?: string
): Promise<{ code: string; provider: string; model: string }> {
  const prefBlock = preferences
    ? `\n\nUser preferences to honor: ${preferences}`
    : "";
  const result = await generateCompletion(
    [
      { role: "system", content: builderSystem(ad) },
      {
        role: "user",
        content: `Build the complete landing page for "${idea.trim()}".${prefBlock}\n\nFollow the art direction and motion language exactly. Output ONLY the jsx code block.`,
      },
    ],
    { timeoutMs: 90_000, maxTokens: 5000, preferProvider: "openrouter" }
  );

  return {
    code: extractComponentCode(result.content),
    provider: result.provider,
    model: result.model,
  };
}
