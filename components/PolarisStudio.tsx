"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SandpackPreview } from "./SandpackPreview";
import { STARTER_COMPONENT } from "@/lib/starter-template";
import type { ArtDirection, StageLog } from "@/lib/engine/types";
import type { ClarifyQuestion } from "@/lib/engine/questions";
import { track } from "@/lib/analytics";

const EXAMPLES = [
  "A landing page for an AI note-taking app called Mira",
  "A bold landing page for an indie coffee roastery",
  "A sleek SaaS page for a developer analytics tool",
  "A playful landing page for a habit-tracking mobile app",
];

const PIPELINE = [
  { key: "art", label: "Art directing", hint: "Choosing palette, tone & sections" },
  { key: "build", label: "Building sections", hint: "Composing the page with motion" },
  { key: "review", label: "Reviewing & fixing", hint: "Validating and auto-repairing" },
];

interface GenResponse {
  code: string;
  artDirection: ArtDirection;
  stages: StageLog[];
  provider: string;
  model: string;
}

export function PolarisStudio() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState<string>(STARTER_COMPONENT);
  const [asking, setAsking] = useState(false);
  const [questions, setQuestions] = useState<ClarifyQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [phase, setPhase] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenResponse | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoRan = useRef(false);

  // Pick up a prompt passed from the marketing hero (?prompt=…) → ask questions.
  useEffect(() => {
    if (autoRan.current) return;
    const params = new URLSearchParams(window.location.search);
    const incoming = params.get("prompt");
    if (incoming && incoming.trim()) {
      autoRan.current = true;
      setPrompt(incoming);
      setTimeout(() => askQuestions(incoming), 50);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Advance the faux pipeline stepper while the request is in flight.
  useEffect(() => {
    if (loading) {
      setPhase(0);
      timer.current = setInterval(() => {
        setPhase((p) => (p < PIPELINE.length - 1 ? p + 1 : p));
      }, 4500);
    } else if (timer.current) {
      clearInterval(timer.current);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [loading]);

  // Step 1 — fetch clarifying questions for the idea.
  async function askQuestions(rawIdea: string) {
    const idea = rawIdea.trim();
    if (!idea || asking || loading) return;
    setAsking(true);
    setError(null);
    setResult(null);
    setSavedId(null);
    setAnswers({});
    setQuestions(null);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: idea }),
      });
      const data = await res.json();
      if (res.status === 503) {
        setError(data?.error || "No LLM provider configured.");
        return;
      }
      const qs: ClarifyQuestion[] = Array.isArray(data?.questions) ? data.questions : [];
      track("questions_shown", { count: qs.length });
      if (qs.length === 0) {
        // No questions → just build.
        buildWith(idea, {});
        return;
      }
      setQuestions(qs);
    } catch {
      // If questions fail, don't block — build directly.
      buildWith(idea, {});
    } finally {
      setAsking(false);
    }
  }

  // Step 2 — build the page with the chosen preferences.
  async function buildWith(rawIdea: string, picked: Record<string, string>) {
    const idea = rawIdea.trim();
    if (!idea || loading) return;
    setQuestions(null);
    setLoading(true);
    setError(null);
    setResult(null);
    setSavedId(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: idea, answers: picked }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Generation failed");
      setCode(data.code);
      setResult(data as GenResponse);
      track("page_generated", {
        provider: data.provider,
        model: data.model,
        product: data.artDirection?.productName,
        motion: data.artDirection?.motion,
        answered: Object.keys(picked).length,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      track("generation_failed", {
        message: err instanceof Error ? err.message : "unknown",
      });
    } finally {
      setLoading(false);
    }
  }

  async function saveProject() {
    if (!result || saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.artDirection.productName,
          prompt: prompt.trim(),
          code,
          artDirection: result.artDirection,
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setError("Log in to save this page to your dashboard.");
        return;
      }
      if (!res.ok) throw new Error(data?.error || "Could not save");
      setSavedId(data.id);
      track("page_saved", { project_id: data.id });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  const busy = asking || loading;
  const showStarterHelpers = !busy && !result && !questions;

  return (
    <div className="flex h-screen flex-col lg:flex-row">
      {/* Left: control panel */}
      <div className="polaris-aurora flex w-full flex-col overflow-y-auto border-b border-polaris-border lg:w-[460px] lg:border-b-0 lg:border-r">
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
            The engine makes it beautiful.
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Polaris asks a couple of quick questions, then art-directs, builds,
            and self-corrects your page.
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") askQuestions(prompt);
            }}
            placeholder="e.g. A landing page for an AI note-taking app called Mira, calm and minimal, with a gradient hero..."
            rows={5}
            disabled={busy}
            className="mt-5 w-full resize-none rounded-2xl border border-polaris-border bg-polaris-surface p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-polaris-accent focus:outline-none focus:ring-1 focus:ring-polaris-accent disabled:opacity-60"
          />

          <button
            onClick={() => askQuestions(prompt)}
            disabled={busy || !prompt.trim()}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-polaris-accent via-violet-500 to-polaris-accent2 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {asking ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Thinking of a few questions…
              </>
            ) : loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Designing…
              </>
            ) : (
              <>Continue ✦</>
            )}
          </button>
          {showStarterHelpers && (
            <p className="mt-2 text-center text-[11px] text-zinc-600">
              Tip: press ⌘/Ctrl + Enter
            </p>
          )}

          {/* Clarifying questions */}
          <AnimatePresence>
            {questions && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-5 rounded-2xl border border-polaris-accent/30 bg-polaris-accent/5 p-4"
              >
                <p className="text-xs font-medium text-zinc-200">
                  ✨ A few quick questions
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">
                  Pick what you like — or skip and let Polaris decide.
                </p>

                <div className="mt-4 space-y-4">
                  {questions.map((q) => (
                    <div key={q.id}>
                      <p className="mb-2 text-xs font-medium text-zinc-300">
                        {q.question}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt) => {
                          const selected = answers[q.question] === opt;
                          return (
                            <button
                              key={opt}
                              onClick={() =>
                                setAnswers((a) => ({ ...a, [q.question]: opt }))
                              }
                              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                                selected
                                  ? "border-polaris-accent bg-polaris-accent/20 text-white"
                                  : "border-polaris-border bg-polaris-surface text-zinc-400 hover:border-polaris-accent/60 hover:text-white"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    onClick={() => buildWith(prompt, answers)}
                    className="flex-1 rounded-xl bg-gradient-to-r from-polaris-accent to-polaris-accent2 px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Build my page ✦
                  </button>
                  <button
                    onClick={() => buildWith(prompt, {})}
                    className="rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs text-zinc-300 transition hover:bg-white/10"
                  >
                    Skip
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Live pipeline stepper */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 space-y-2 overflow-hidden"
              >
                {PIPELINE.map((step, i) => {
                  const state = i < phase ? "done" : i === phase ? "active" : "idle";
                  return (
                    <div
                      key={step.key}
                      className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                        state === "active"
                          ? "border-polaris-accent/50 bg-polaris-accent/10"
                          : "border-polaris-border bg-polaris-surface"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                          state === "done"
                            ? "bg-emerald-400/20 text-emerald-300"
                            : state === "active"
                            ? "bg-polaris-accent/30 text-white"
                            : "bg-white/5 text-zinc-600"
                        }`}
                      >
                        {state === "done" ? "✓" : i + 1}
                      </span>
                      <div className="flex-1">
                        <p
                          className={`text-xs font-medium ${
                            state === "idle" ? "text-zinc-600" : "text-zinc-200"
                          }`}
                        >
                          {step.label}
                        </p>
                        {state === "active" && (
                          <p className="text-[10px] text-zinc-500">{step.hint}</p>
                        )}
                      </div>
                      {state === "active" && (
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                      )}
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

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

          {/* Art direction summary after a successful generation */}
          <AnimatePresence>
            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border border-polaris-border bg-polaris-surface p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white">
                    {result.artDirection.productName}
                  </p>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
                    {result.artDirection.motion} motion
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {result.artDirection.tagline}
                </p>
                <div className="mt-3 flex items-center gap-1.5">
                  {Object.values(result.artDirection.palette).map((c, i) => (
                    <span
                      key={i}
                      className="h-5 w-5 rounded-md border border-white/10"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
                <div className="mt-3 space-y-1 border-t border-white/5 pt-3">
                  {result.stages.map((s, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-[11px]"
                    >
                      <span className="flex items-center gap-1.5 text-zinc-400">
                        <span className={s.ok ? "text-emerald-400" : "text-amber-400"}>
                          {s.ok ? "✓" : "!"}
                        </span>
                        {s.stage}
                      </span>
                      <span className="text-zinc-600">{(s.ms / 1000).toFixed(1)}s</span>
                    </div>
                  ))}
                </div>

                {savedId ? (
                  <a
                    href="/dashboard"
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    Saved ✓ — View in dashboard →
                  </a>
                ) : (
                  <button
                    onClick={saveProject}
                    disabled={saving}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 disabled:opacity-50"
                  >
                    {saving ? (
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      "Save to dashboard"
                    )}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {showStarterHelpers && (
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
          )}

          <div className="mt-auto pt-6 text-[11px] text-zinc-600">
            {result ? (
              <span>
                Generated by{" "}
                <span className="text-zinc-400">{result.provider}</span> ·{" "}
                {result.model}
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
