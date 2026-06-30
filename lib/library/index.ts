/**
 * THE POLARIS COMPONENT LIBRARY — our real quality moat.
 *
 * Instead of asking a weak free model to invent a beautiful page from nothing,
 * we hand it a curated set of premium, hand-built, animated section patterns
 * matching the requested style. The model's job becomes "adapt + customize"
 * (which weak models do well) instead of "invent from scratch" (which they do
 * badly). This is exactly how v0 hits its quality bar.
 *
 * This catalog is designed to GROW — add hundreds of sections over time and the
 * retrieval below keeps feeding the builder only the most relevant few.
 */
import type { ArtDirection } from "@/lib/engine/types";

export type SectionKind =
  | "nav"
  | "hero"
  | "features"
  | "pricing"
  | "testimonial"
  | "cta"
  | "footer";

export type StyleTag = "dark" | "light" | "editorial" | "bold" | "minimal";

export interface Section {
  id: string;
  kind: SectionKind;
  styles: StyleTag[];
  note: string;
  code: string;
}

/* ------------------------------------------------------------------ */
/* The catalog. Each `code` is a Polaris-grade reference pattern the   */
/* builder adapts — Tailwind + framer-motion, Sandpack-safe motion.    */
/* ------------------------------------------------------------------ */

export const SECTIONS: Section[] = [
  {
    id: "hero-aurora-centered",
    kind: "hero",
    styles: ["dark", "bold"],
    note: "Dark centered hero with aurora glow + word-staggered headline.",
    code: `<motion.section variants={{hidden:{},show:{transition:{staggerChildren:0.09}}}} initial="hidden" animate="show" className="relative mx-auto max-w-5xl px-6 pt-28 pb-24 text-center">
  <div className="pointer-events-none absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
  <motion.span variants={{hidden:{opacity:0,y:16},show:{opacity:1,y:0}}} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Now in early access</motion.span>
  <motion.h1 variants={{hidden:{opacity:0,y:24,filter:"blur(8px)"},show:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:0.8,ease:[0.16,1,0.3,1]}}}} className="mx-auto mt-7 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl">A headline that earns the scroll.</motion.h1>
  <motion.p variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0}}} className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">One clear, benefit-led sentence of supporting copy.</motion.p>
  <motion.div variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0}}} className="mt-9 flex justify-center gap-3"><button className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-500/30">Primary CTA</button><button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium text-zinc-200">Secondary</button></motion.div>
</motion.section>`,
  },
  {
    id: "hero-editorial-asymmetric",
    kind: "hero",
    styles: ["light", "editorial", "minimal"],
    note: "Light editorial asymmetric hero, big serif-ish display, lots of whitespace.",
    code: `<motion.section initial={{opacity:0,y:20}} animate={{opacity:1,y:0,transition:{duration:0.8,ease:[0.16,1,0.3,1]}}} className="mx-auto grid max-w-6xl gap-10 px-6 pt-28 pb-24 md:grid-cols-2 md:items-center">
  <div>
    <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">Studio</span>
    <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-tight text-zinc-900 md:text-6xl">A bold statement, <em className="italic font-light">set with restraint.</em></h1>
    <p className="mt-6 max-w-md text-lg text-zinc-600">Confident supporting copy with a clear point of view.</p>
    <div className="mt-8 flex gap-3"><button className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white">Get started</button><button className="rounded-full border border-zinc-300 px-6 py-3 text-sm text-zinc-700">Learn more</button></div>
  </div>
  <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-zinc-100 to-zinc-200 ring-1 ring-zinc-200" />
</motion.section>`,
  },
  {
    id: "features-bento-dark",
    kind: "features",
    styles: ["dark", "bold"],
    note: "Asymmetric bento feature grid (varied cell sizes), glassy cards, hover lift.",
    code: `<section className="mx-auto max-w-6xl px-6 py-24">
  <motion.div variants={{hidden:{},show:{transition:{staggerChildren:0.08}}}} initial="hidden" whileInView="show" viewport={{once:true,amount:0.2}} className="grid gap-5 md:grid-cols-3">
    <motion.div variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0}}} whileHover={{y:-6}} className="md:col-span-2 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur"><h3 className="text-xl font-semibold text-white">Headline feature</h3><p className="mt-2 text-zinc-400">A wide cell for the most important capability.</p></motion.div>
    <motion.div variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0}}} whileHover={{y:-6}} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"><h3 className="text-lg font-semibold text-white">Feature</h3><p className="mt-2 text-sm text-zinc-400">Tall/narrow cell.</p></motion.div>
    <motion.div variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0}}} whileHover={{y:-6}} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"><h3 className="text-lg font-semibold text-white">Feature</h3><p className="mt-2 text-sm text-zinc-400">Vary the layout — never 3 identical cards.</p></motion.div>
    <motion.div variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0}}} whileHover={{y:-6}} className="md:col-span-2 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 p-8"><h3 className="text-lg font-semibold text-white">Feature</h3><p className="mt-2 text-sm text-zinc-400">Accent-tinted wide cell for rhythm.</p></motion.div>
  </motion.div>
</section>`,
  },
  {
    id: "features-clean-light",
    kind: "features",
    styles: ["light", "minimal", "editorial"],
    note: "Clean light feature row with inline SVG icons, generous spacing.",
    code: `<section className="mx-auto max-w-6xl px-6 py-24">
  <motion.div variants={{hidden:{},show:{transition:{staggerChildren:0.1}}}} initial="hidden" whileInView="show" viewport={{once:true,amount:0.2}} className="grid gap-12 md:grid-cols-3">
    {[0,1,2].map(i=>(<motion.div key={i} variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0}}}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div><h3 className="mt-5 text-lg font-semibold text-zinc-900">Clear benefit</h3><p className="mt-2 text-zinc-600">Concrete, specific copy — never vague filler.</p></motion.div>))}
  </motion.div>
</section>`,
  },
  {
    id: "cta-band-gradient",
    kind: "cta",
    styles: ["dark", "bold"],
    note: "Full-width gradient CTA band with center glow.",
    code: `<section className="mx-auto max-w-6xl px-6 py-24">
  <motion.div initial={{opacity:0,scale:0.97}} whileInView={{opacity:1,scale:1,transition:{duration:0.6,ease:[0.16,1,0.3,1]}}} viewport={{once:true,amount:0.3}} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-600/20 via-violet-600/15 to-fuchsia-600/20 px-8 py-20 text-center">
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/30 blur-[100px]" />
    <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">A closing line that compels action.</h2>
    <button className="relative mt-8 rounded-xl bg-white px-8 py-3.5 font-semibold text-[#06070d]">Start now</button>
  </motion.div>
</section>`,
  },
  {
    id: "pricing-three-tier",
    kind: "pricing",
    styles: ["dark", "light", "minimal", "bold"],
    note: "Three-tier pricing, middle highlighted with accent ring.",
    code: `<section className="mx-auto max-w-6xl px-6 py-24">
  <motion.div variants={{hidden:{},show:{transition:{staggerChildren:0.1}}}} initial="hidden" whileInView="show" viewport={{once:true,amount:0.2}} className="grid gap-5 md:grid-cols-3">
    {[{n:"Free",p:"$0",h:false},{n:"Pro",p:"$19",h:true},{n:"Team",p:"$49",h:false}].map(t=>(<motion.div key={t.n} variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0}}} className={"relative rounded-3xl border p-8 "+(t.h?"border-transparent bg-white/[0.06] ring-1 ring-indigo-400/40":"border-white/10 bg-white/[0.03]")}><h3 className="text-lg font-semibold text-white">{t.n}</h3><div className="mt-4 text-4xl font-bold text-white">{t.p}</div><button className={"mt-6 w-full rounded-xl px-4 py-2.5 text-sm font-medium "+(t.h?"bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white":"border border-white/12 bg-white/5 text-zinc-200")}>Choose</button></motion.div>))}
  </motion.div>
</section>`,
  },
  {
    id: "nav-glass",
    kind: "nav",
    styles: ["dark", "bold", "minimal"],
    note: "Sticky translucent nav with wordmark + gradient CTA.",
    code: `<header className="sticky top-0 z-20 border-b border-white/5 bg-black/40 backdrop-blur-xl"><nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"><div className="flex items-center gap-2 font-semibold tracking-tight text-white"><span className="h-3 w-3 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400"/> Brand</div><div className="hidden gap-7 text-sm text-zinc-400 md:flex"><a href="#" className="hover:text-white">Features</a><a href="#" className="hover:text-white">Pricing</a></div><button className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white">Get started</button></nav></header>`,
  },
  {
    id: "footer-simple",
    kind: "footer",
    styles: ["dark", "light", "minimal", "editorial"],
    note: "Minimal footer with wordmark + columns.",
    code: `<footer className="border-t border-white/8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 md:flex-row"><span className="font-medium text-zinc-300">Brand</span><span>© 2026 Brand</span></div></footer>`,
  },
];

/* ------------------------------------------------------------------ */
/* Retrieval: pick the few most relevant sections for this direction.  */
/* ------------------------------------------------------------------ */

function stylesFor(ad: ArtDirection): StyleTag[] {
  const tags: StyleTag[] = [ad.theme === "light" ? "light" : "dark"];
  const tone = ad.tone.toLowerCase();
  if (/edit|elegant|refined|serif|magazine/.test(tone)) tags.push("editorial");
  if (/minimal|clean|calm|simple/.test(tone)) tags.push("minimal");
  if (/bold|vibrant|energetic|playful|loud/.test(tone)) tags.push("bold");
  return tags;
}

function pick(kind: SectionKind, tags: StyleTag[]): Section | undefined {
  const matches = SECTIONS.filter((s) => s.kind === kind);
  // best = most overlapping style tags
  return (
    matches
      .map((s) => ({ s, score: s.styles.filter((t) => tags.includes(t)).length }))
      .sort((a, b) => b.score - a.score)[0]?.s
  );
}

/**
 * Returns a formatted reference block (a few Polaris-grade sections matching the
 * art direction) to inject into the builder prompt. Token-bounded by design:
 * at most one hero + one features + one cta.
 */
export function selectReferences(ad: ArtDirection): string {
  const tags = stylesFor(ad);
  const chosen = [pick("hero", tags), pick("features", tags), pick("cta", tags)].filter(
    (s): s is Section => !!s
  );
  if (chosen.length === 0) return "";

  return chosen
    .map(
      (s) =>
        `--- Reference (${s.kind}, style: ${s.styles.join("/")}) — ${s.note}\n${s.code}`
    )
    .join("\n\n");
}
