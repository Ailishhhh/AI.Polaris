"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RevealText } from "@/components/primitives/RevealText";
import { blurIn, fadeUp, ease } from "@/lib/design/motion";

function MeshBlob({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-[90px] ${className}`}
      animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0], scale: [1, 1.08, 0.96, 1] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-32 text-center">
      {/* Animated gradient mesh */}
      <MeshBlob className="left-[10%] top-[12%] h-[30rem] w-[30rem] bg-[#7c8cff]/25" />
      <MeshBlob className="right-[8%] top-[20%] h-[26rem] w-[26rem] bg-[#b06dff]/22" delay={4} />
      <MeshBlob className="bottom-[6%] left-[35%] h-[24rem] w-[24rem] bg-[#ff7eb6]/18" delay={8} />

      {/* Grid overlay with radial fade */}
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 55% at 50% 35%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 55% at 50% 35%, #000 40%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.a
          href="#features"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300 backdrop-blur transition hover:border-white/20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          The motion-first AI site builder
          <span className="text-zinc-500">→</span>
        </motion.a>

        <RevealText
          as="h1"
          text="Interfaces that move like a billion dollars."
          delay={0.15}
          className="mx-auto mt-7 max-w-4xl bg-gradient-to-b from-white to-white/55 bg-clip-text text-5xl font-bold leading-[1.04] tracking-tight text-transparent md:text-7xl"
        />

        <motion.p
          variants={blurIn}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.5 }}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          Polaris turns one prompt into a production-grade page with real
          choreography — staggered reveals, fluid motion, 2D & 3D — engineered to
          a single obsessive standard. Not a template. A statement.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/studio"
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#7c8cff] via-[#b06dff] to-[#ff7eb6] px-7 py-3.5 font-medium text-white shadow-[0_12px_40px_-10px_rgba(124,140,255,0.65)] transition hover:opacity-95 sm:w-auto"
          >
            <span className="relative z-10">Open the Studio ✦</span>
          </Link>
          <a
            href="#how"
            className="w-full rounded-xl border border-white/12 bg-white/5 px-7 py-3.5 font-medium text-zinc-200 backdrop-blur transition hover:bg-white/10 sm:w-auto"
          >
            See how it works
          </a>
        </motion.div>
      </div>

      {/* Floating product mockup */}
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.1, delay: 0.85, ease: ease.expoOut }}
        className="relative z-10 mt-16 w-full max-w-5xl [perspective:1200px]"
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16] shadow-[0_40px_120px_-30px_rgba(124,140,255,0.45)]">
          <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 rounded-md bg-white/5 px-3 py-1 text-xs text-zinc-500">
              polaris.studio / generating…
            </span>
          </div>
          <div className="grid gap-4 p-8 md:grid-cols-3">
            <div className="md:col-span-2 space-y-3">
              <div className="h-7 w-2/3 rounded-lg bg-gradient-to-r from-[#7c8cff]/70 to-[#b06dff]/40" />
              <div className="h-3 w-full rounded bg-white/8" />
              <div className="h-3 w-5/6 rounded bg-white/8" />
              <div className="mt-4 flex gap-2">
                <div className="h-9 w-28 rounded-lg bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6]" />
                <div className="h-9 w-24 rounded-lg border border-white/10 bg-white/5" />
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-gradient-to-br from-[#7c8cff]/20 to-[#ff7eb6]/10 p-4">
              <div className="h-full w-full rounded-lg bg-white/[0.03]" />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <div className="mb-3 h-8 w-8 rounded-lg bg-gradient-to-br from-[#7c8cff]/40 to-[#ff7eb6]/30" />
                <div className="h-2.5 w-3/4 rounded bg-white/10" />
                <div className="mt-2 h-2.5 w-1/2 rounded bg-white/8" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
