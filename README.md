# Polaris ✦

**Prompt in. A world-class, animated landing page out.**

Polaris is a UI/UX-first AI site builder. Where generic builders give you a
working-but-bland app, Polaris is obsessed with the thing that actually sells a
product: a beautiful, animated, premium-feeling page. v1 focuses on one narrow,
winnable wedge — **the most beautiful landing-page generator on earth** — and
grows into a full SaaS builder from there.

## Why Polaris is different (the moat)

The model is not our advantage. **Taste is.** Our edge lives in:

1. **A curated design system + system prompt** (`lib/system-prompt.ts`) that
   forces even free open-weight models to produce award-quality output.
2. **A free-LLM router** (`lib/llm-router.ts`) that stacks free tiers
   (Groq → OpenRouter → Gemini) with automatic fallback, so we can build and
   serve early users on $0.
3. **An in-browser preview loop** (Sandpack) — no expensive cloud sandbox in v1.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + **Framer Motion** (the motion system)
- **Sandpack** for live in-browser React previews
- **OpenAI-compatible LLM router** across Groq, OpenRouter, and Google Gemini

## Architecture

```
Prompt UI (PolarisStudio)
      │  POST /api/generate
      ▼
/api/generate  ──►  llm-router (Groq → OpenRouter → Gemini, with fallback)
      │                    ▲
      │              system-prompt (THE MOAT: design + motion rules)
      ▼
extract-code  ──►  Sandpack live preview (Tailwind via Play CDN + framer-motion)
```

## Getting started

```bash
npm install
cp .env.example .env.local   # add at least one free API key
npm run dev
```

Open http://localhost:3000. The studio loads with the hand-crafted Polaris
starter page so you see the quality bar immediately; type a prompt to generate
your own.

### Free API keys (no credit card)

- **Groq** (primary, fastest): https://console.groq.com/keys
- **OpenRouter** (20+ free models): https://openrouter.ai/keys
- **Gemini** (big context): https://aistudio.google.com/apikey

Set any one of them in `.env.local`. The router uses whatever is available and
falls back automatically when one is rate-limited.

## Roadmap

- [ ] Iterative editing (chat-to-refine the generated page)
- [ ] Multi-section component library (the design-system "packs")
- [ ] Export to GitHub + one-click Vercel deploy
- [ ] 3D / R3F hero components
- [ ] Grow from landing pages → full SaaS apps
