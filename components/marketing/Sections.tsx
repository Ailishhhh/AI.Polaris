"use client";

import { motion } from "framer-motion";
import { stagger, scaleIn, fadeUp, inView, ease } from "@/lib/design/motion";

/* ----------------------------- proof strip ----------------------------- */

function ProofStrip() {
  return (
    <section className="border-y border-white/5 py-10">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={inView}
        className="text-center text-xs uppercase tracking-[0.25em] text-zinc-600"
      >
        Loved by founders, designers & indie hackers
      </motion.p>
    </section>
  );
}

/* ------------------------------- gallery -------------------------------- */

const templates = [
  { name: "Mira", kind: "AI note app", grad: "from-[#7c8cff] to-[#3a2d7c]" },
  { name: "Orbit", kind: "Fintech", grad: "from-[#34d399] to-[#0f5132]" },
  { name: "Ember", kind: "Creator tools", grad: "from-[#ff7eb6] to-[#7c2d4a]" },
  { name: "Atlas", kind: "Dev analytics", grad: "from-[#60a5fa] to-[#1e3a8a]" },
  { name: "Bloom", kind: "Wellness", grad: "from-[#fbbf24] to-[#92400e]" },
  { name: "Void", kind: "Streetwear", grad: "from-[#a78bfa] to-[#1f2937]" },
];

function Gallery() {
  return (
    <section id="showcase" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.6, ease: ease.expoOut }}
        className="mb-12 text-center"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Made with Polaris
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          A glimpse of what one sentence can become.
        </p>
      </motion.div>

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {templates.map((t) => (
          <motion.div
            key={t.name}
            variants={scaleIn}
            whileHover={{ y: -6 }}
            transition={{ ease: ease.smooth }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16]"
          >
            <div className={`relative h-44 bg-gradient-to-br ${t.grad}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_55%)]" />
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-sm font-medium text-zinc-200">{t.name}</span>
              <span className="text-xs text-zinc-600">{t.kind}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* -------------------------------- footer -------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 md:flex-row">
        <div className="flex items-center gap-2 font-medium text-zinc-300">
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
          Polaris
        </div>
        <span className="text-zinc-600">Build something beautiful.</span>
        <span className="text-zinc-600">© {new Date().getFullYear()} Polaris</span>
      </div>
    </footer>
  );
}

export function MarketingSections() {
  return (
    <>
      <ProofStrip />
      <Gallery />
      <Footer />
    </>
  );
}
