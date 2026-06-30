/**
 * THE POLARIS GENERATION ENGINE — orchestrator.
 *
 *   prompt
 *     │
 *     ├─▶ 1. Art Director  → structured plan (palette, tone, motion, sections)
 *     ├─▶ 2. Builder       → React component, constrained by the plan
 *     └─▶ 3. Critic/AutoFix → validate; repair only if broken
 *
 * Small, constrained, verifiable stages are how a free model produces output
 * that punches well above its weight.
 */
import { runArtDirector } from "./art-director";
import { runBuilder } from "./builder";
import { critique, runAutoFix } from "./critic";
import { GenerationResult, StageLog } from "./types";

export async function generateLandingPage(
  idea: string,
  preferences?: string
): Promise<GenerationResult> {
  const stages: StageLog[] = [];
  let provider = "";
  let model = "";

  // Stage 1 — Art Director
  let t = Date.now();
  const art = await runArtDirector(idea, preferences);
  provider = art.provider;
  model = art.model;
  stages.push({
    stage: "art-director",
    ok: true,
    ms: Date.now() - t,
    note: `${art.artDirection.productName} · ${art.artDirection.motion} motion · ${art.artDirection.sections.length} sections`,
    provider: art.provider,
    model: art.model,
  });

  // Stage 2 — Builder
  t = Date.now();
  const built = await runBuilder(idea, art.artDirection, preferences);
  provider = built.provider;
  model = built.model;
  let code = built.code;
  stages.push({
    stage: "builder",
    ok: true,
    ms: Date.now() - t,
    provider: built.provider,
    model: built.model,
  });

  // Stage 3 — Critic (deterministic, no model call)
  t = Date.now();
  const verdict = critique(code);
  stages.push({
    stage: "critic",
    ok: verdict.ok,
    ms: Date.now() - t,
    note: verdict.ok ? "passed" : verdict.issues.join("; "),
  });

  // Stage 3b — AutoFix only if needed
  if (!verdict.ok) {
    t = Date.now();
    try {
      const fixed = await runAutoFix(code, verdict.issues);
      const recheck = critique(fixed.code);
      // Only accept the fix if it didn't make things worse.
      if (recheck.issues.length <= verdict.issues.length) {
        code = fixed.code;
        provider = fixed.provider;
        model = fixed.model;
      }
      stages.push({
        stage: "autofix",
        ok: recheck.ok,
        ms: Date.now() - t,
        note: recheck.ok ? "repaired" : recheck.issues.join("; "),
        provider: fixed.provider,
        model: fixed.model,
      });
    } catch (err) {
      stages.push({
        stage: "autofix",
        ok: false,
        ms: Date.now() - t,
        note: err instanceof Error ? err.message : "autofix failed",
      });
    }
  }

  return { code, artDirection: art.artDirection, stages, provider, model };
}
