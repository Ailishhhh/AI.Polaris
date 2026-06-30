/**
 * The seed of the Polaris design system: a hand-crafted landing page shown by
 * default in the studio and the visual quality bar for the engine.
 *
 * Sandpack-safe motion rules (learned the hard way):
 *  - The hero uses `initial`/`animate` so it appears immediately on mount.
 *  - Below-the-fold sections use `whileInView` with `amount` (NOT margin),
 *    which fires reliably inside the preview iframe.
 *  - Variants are plain objects (no function variants) for predictability.
 *  Content must NEVER be left stuck at opacity 0.
 */
export const STARTER_COMPONENT = `import React from "react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function Glow({ className }) {
  return <div className={"pointer-events-none absolute rounded-full blur-3xl " + className} />;
}

const features = [
  { title: "Prompt to polish", body: "Describe your product. Polaris ships a real landing page with copy, layout, and motion — not a wireframe." },
  { title: "Motion that sells", body: "Tasteful reveals, hover lifts, and signature flourishes baked into every section." },
  { title: "Yours to own", body: "Export clean React + Tailwind, push to GitHub, deploy anywhere. No lock-in." },
];

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06070d] text-white antialiased">
      <Glow className="left-[-10%] top-[-10%] h-[34rem] w-[34rem] bg-indigo-600/25" />
      <Glow className="right-[-10%] top-[6%] h-[30rem] w-[30rem] bg-fuchsia-600/20" />

      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#06070d]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400" />
            Polaris
          </div>
          <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
            <a className="transition hover:text-white" href="#">Features</a>
            <a className="transition hover:text-white" href="#">Showcase</a>
            <a className="transition hover:text-white" href="#">Pricing</a>
          </div>
          <button className="rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90">
            Start building
          </button>
        </nav>
      </header>

      {/* Hero — animates immediately (no scroll dependency) */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-5xl px-6 pb-24 pt-20 text-center md:pt-28"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          UI-first AI site builder
        </motion.span>

        <motion.h1
          variants={item}
          className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl"
        >
          Ship pages that look like a billion dollars.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400"
        >
          One prompt in. A beautiful, animated, production-grade page out. Polaris
          sweats the details so your product makes the first impression it deserves.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90 sm:w-auto">
            Generate my page
          </button>
          <button className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium text-zinc-200 transition hover:bg-white/10 sm:w-auto">
            See the showcase
          </button>
        </motion.div>
      </motion.section>

      {/* Features — reveal on scroll, with amount (iframe-safe) */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 ring-1 ring-white/10">
                <span className="h-3 w-3 rounded-full bg-gradient-to-br from-indigo-300 to-fuchsia-300" />
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <motion.div
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/20 via-violet-600/15 to-fuchsia-600/20 px-8 py-16 text-center"
        >
          <Glow className="left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-violet-500/30" />
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white md:text-4xl">
            Your idea deserves a page people remember.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-300">Describe it. Watch it come alive. Make it yours.</p>
          <button className="mt-8 rounded-xl bg-white px-7 py-3 font-semibold text-[#06070d] transition hover:opacity-90">
            Start building free
          </button>
        </motion.div>
      </section>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 md:flex-row">
          <span>Polaris</span>
          <span>Built for founders who care about the details.</span>
        </div>
      </footer>
    </div>
  );
}`;
