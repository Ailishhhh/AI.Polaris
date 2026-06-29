"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SandpackPreview } from "./SandpackPreview";
import { STARTER_COMPONENT } from "@/lib/starter-template";

const EXAMPLES = [
  "A landing page for an AI note-taking app called Mira",
  "A bold landing page for a indie coffee roastery",
  "A sleek SaaS page for a developer analytics tool",
  "A playful landing page for a habit-tracking mobile app",
];

export function PolarisStudio() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState<string>(STARTER_COMPONENT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<{ provider: string; model: string } | null>(
    null
  );

  async function generate() {
    const idea = prompt.trim();
    if (!idea || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: idea }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Generation failed");
      }
      setCode(data.code);
      setMeta({ provider: data.provider, model: data.model });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen flex-col lg:flex-row">
      {/* Left: control panel */}
      <div className="polaris-aurora flex w-full flex-col border-b border-polaris-border lg:w-[440px] lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-2 px-7 pt-7 text-lg font-semibold tracking-tight">
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-polaris-accent to-polaris-accent2" />
          Polaris
          <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-normal text-zinc-400">
            studio
          </span>
        </div>

        <div className="flex flex-1 flex-col px-7 py-6">
          <h1 className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-2xl font-bold leading-tight tracking-tight text-transparent">
            Describe the page.
            <br />
            We make it beautiful.
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            One prompt in, a world-class animated landing page out.
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") generate();
            }}
            placeholder="e.g. A landing page for an AI note-taking app called Mira, calm and minimal, with a gradient hero..."
            rows={5}
            className="mt-5 w-full resize-none rounded-2xl border border-polaris-border bg-polaris-surface p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-polaris-accent focus:outline-none focus:ring-1 focus:ring-polaris-accent"
          />

          <button
            onClick={generate}
            disabled={loading || !prompt.trim()}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-polaris-accent via-violet-500 to-polaris-accent2 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Designing…
              </>
            ) : (
              <>Generate page ✦</>
            )}
          </button>
          <p className="mt-2 text-center text-[11px] text-zinc-600">
            Tip: press ⌘/Ctrl + Enter to generate
          </p>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7">
            <p className="text-[11px] uppercase tracking-wider text-zinc-600">
              Try one
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setPrompt(ex)}
                  className="rounded-full border border-polaris-border bg-polaris-surface px-3 py-1.5 text-left text-xs text-zinc-400 transition hover:border-polaris-accent hover:text-white"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 text-[11px] text-zinc-600">
            {meta ? (
              <span>
                Generated by{" "}
                <span className="text-zinc-400">{meta.provider}</span> ·{" "}
                {meta.model}
              </span>
            ) : (
              <span>Showing the Polaris starter page.</span>
            )}
          </div>
        </div>
      </div>

      {/* Right: live preview */}
      <div className="min-h-0 flex-1 bg-polaris-bg">
        <SandpackPreview code={code} />
      </div>
    </div>
  );
}
