"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/primitives/Reveal";
import { RevealText } from "@/components/primitives/RevealText";
import { stagger, fadeUp, scaleIn, inView, ease } from "@/lib/design/motion";

/* ----------------------------- shared bits ----------------------------- */

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#b06dff]">
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        text={title}
        delay={0.05}
        className="mt-4 bg-gradient-to-b from-white to-white/55 bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-5xl"
      />
      {sub && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-zinc-400">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------- features ------------------------------- */

const features = [
  {
    title: "Motion engine",
    body: "Every page ships with choreographed entrances, scroll reveals, and signature flourishes — tuned to one premium standard.",
    span: "md:col-span-2",
  },
  {
    title: "Design-token system",
    body: "The model composes within a locked palette, type scale, and spacing grid. No freestyling, no ugliness.",
    span: "",
  },
  {
    title: "2D + 3D ready",
    body: "A curated library layer — Framer Motion, GSAP, Lottie, three.js / R3F — the model can reach for, on demand.",
    span: "",
  },
  {
    title: "Free-LLM router",
    body: "Groq → OpenRouter → Gemini with automatic failover. We build and serve early users on $0, then scale on revenue.",
    span: "md:col-span-2",
  },
];

function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="The system"
        title="Quality isn't the model. It's the machine around it."
        sub="Polaris wraps cheap models in an opinionated design and motion system, so the output punches far above its weight class."
      />
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14 grid gap-5 md:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={scaleIn}
            whileHover={{ y: -6 }}
            className={`group rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-white/20 ${f.span}`}
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c8cff]/30 to-[#ff7eb6]/25 ring-1 ring-white/10">
              <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
            </div>
            <h3 className="text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ------------------------------ how it works ----------------------------- */

const steps = [
  {
    n: "01",
    title: "Describe it",
    body: "One prompt. Polaris extracts intent, audience, and tone — then drafts an art direction before a line of code.",
  },
  {
    n: "02",
    title: "Polaris composes",
    body: "A multi-stage pipeline assembles sections from the design system, layers motion, and self-corrects mistakes.",
  },
  {
    n: "03",
    title: "Refine & ship",
    body: "Tweak it in chat, preview live, then export clean React + Tailwind or deploy in one click. You own it all.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="How it works" title="From sentence to statement in seconds." />
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14 grid gap-5 md:grid-cols-3"
      >
        {steps.map((s) => (
          <motion.div
            key={s.n}
            variants={fadeUp}
            className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8"
          >
            <span className="bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6] bg-clip-text text-5xl font-bold text-transparent">
              {s.n}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ------------------------------- showcase -------------------------------- */

const shots = [
  { name: "Nebula — AI analytics", grad: "from-[#7c8cff] to-[#3a2d7c]" },
  { name: "Orbit — fintech", grad: "from-[#34d399] to-[#0f5132]" },
  { name: "Ember — creator tools", grad: "from-[#ff7eb6] to-[#7c2d4a]" },
];

function Showcase() {
  return (
    <section id="showcase" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Showcase"
        title="The kind of pages people screenshot."
      />
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14 grid gap-5 md:grid-cols-3"
      >
        {shots.map((s) => (
          <motion.div
            key={s.name}
            variants={scaleIn}
            whileHover={{ y: -8, rotate: -0.5 }}
            transition={{ ease: ease.smooth }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16]"
          >
            <div className={`relative h-48 bg-gradient-to-br ${s.grad}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-sm text-zinc-300">{s.name}</span>
              <span className="text-xs text-zinc-600">by Polaris</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* -------------------------------- pricing -------------------------------- */

const tiers = [
  {
    name: "Free",
    price: "$0",
    note: "Build on free-tier models",
    features: ["3 projects", "Live preview", "Export to code", "Community support"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    note: "For founders who ship",
    features: [
      "Unlimited projects",
      "Chat-to-refine",
      "2D + 3D component packs",
      "One-click deploy",
      "Priority generation",
    ],
    cta: "Go Pro",
    highlight: true,
  },
  {
    name: "Studio",
    price: "$49",
    note: "For teams & agencies",
    features: ["Everything in Pro", "Custom design systems", "Team workspaces", "White-label export"],
    cta: "Contact us",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Pricing"
        title="Start free. Upgrade when it pays for itself."
      />
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14 grid gap-5 md:grid-cols-3"
      >
        {tiers.map((t) => (
          <motion.div
            key={t.name}
            variants={fadeUp}
            className={`relative rounded-3xl border p-8 ${
              t.highlight
                ? "border-transparent bg-gradient-to-b from-white/[0.07] to-white/[0.02] ring-1 ring-[#b06dff]/40"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            {t.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-3 py-1 text-[11px] font-medium text-white">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold text-white">{t.name}</h3>
            <p className="mt-1 text-sm text-zinc-500">{t.note}</p>
            <div className="mt-5 flex items-end gap-1">
              <span className="text-4xl font-bold text-white">{t.price}</span>
              <span className="mb-1 text-sm text-zinc-500">/mo</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-zinc-300">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-[#34d399]">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/studio"
              className={`mt-7 block rounded-xl px-5 py-3 text-center text-sm font-medium transition ${
                t.highlight
                  ? "bg-gradient-to-r from-[#7c8cff] via-[#b06dff] to-[#ff7eb6] text-white hover:opacity-90"
                  : "border border-white/12 bg-white/5 text-zinc-200 hover:bg-white/10"
              }`}
            >
              {t.cta}
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ------------------------------- final cta ------------------------------- */

function FinalCTA() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28">
      <Reveal variants={scaleIn}>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#7c8cff]/20 via-[#b06dff]/15 to-[#ff7eb6]/20 px-8 py-20 text-center">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b06dff]/30 blur-[100px]" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            Your idea deserves a first impression people remember.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-zinc-200">
            Describe it. Watch it move. Make it yours.
          </p>
          <Link
            href="/studio"
            className="relative mt-9 inline-block rounded-xl bg-white px-8 py-3.5 font-semibold text-[#06070d] transition hover:opacity-90"
          >
            Open the Studio — free
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------- footer --------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 md:flex-row">
        <div className="flex items-center gap-2 font-semibold text-zinc-300">
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
          Polaris
        </div>
        <span>Built for founders who care about the details.</span>
        <span>© {new Date().getFullYear()} Polaris</span>
      </div>
    </footer>
  );
}

export function MarketingSections() {
  return (
    <>
      <Features />
      <HowItWorks />
      <Showcase />
      <Pricing />
      <FinalCTA />
      <Footer />
    </>
  );
}
