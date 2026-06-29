"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 16));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#06070d]/80 backdrop-blur-xl shadow-[0_20px_60px_-25px_rgba(0,0,0,0.7)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="relative inline-flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#7c8cff] via-[#b06dff] to-[#ff7eb6] blur-[6px] opacity-70" />
            <span className="relative inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
          </span>
          Polaris
        </Link>

        <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/studio"
            className="hidden rounded-xl px-4 py-2 text-sm text-zinc-300 transition hover:text-white sm:block"
          >
            Sign in
          </Link>
          <Link
            href="/studio"
            className="rounded-xl bg-gradient-to-r from-[#7c8cff] via-[#b06dff] to-[#ff7eb6] px-4 py-2 text-sm font-medium text-white shadow-[0_8px_30px_-8px_rgba(124,140,255,0.6)] transition hover:opacity-90"
          >
            Open Studio
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
