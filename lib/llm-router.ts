/**
 * Polaris LLM Router — free-tier-first.
 *
 * All three providers expose an OpenAI-compatible /chat/completions endpoint,
 * so one code path drives them all. We try providers in order and fall back
 * automatically on rate limits (429) or errors. This is how we survive on $0:
 * stack free tiers and route around whichever one is exhausted right now.
 */

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

type Provider = {
  name: string;
  baseUrl: string;
  apiKey: string | undefined;
  model: string;
};

export type LLMResult = {
  content: string;
  provider: string;
  model: string;
};

function getProviders(): Provider[] {
  return [
    {
      name: "groq",
      baseUrl: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY,
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    },
    {
      name: "openrouter",
      baseUrl: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
      model:
        process.env.OPENROUTER_MODEL ||
        "qwen/qwen-2.5-coder-32b-instruct:free",
    },
    {
      name: "gemini",
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    },
  ];
}

export class NoProvidersConfiguredError extends Error {
  constructor() {
    super(
      "No LLM provider keys configured. Set GROQ_API_KEY, OPENROUTER_API_KEY, or GEMINI_API_KEY in .env.local"
    );
    this.name = "NoProvidersConfiguredError";
  }
}

function parseRetryMs(headers: Headers, body: string): number | null {
  const header = headers.get("retry-after");
  if (header && !Number.isNaN(Number(header))) return Number(header) * 1000;
  // Groq embeds "try again in 25.28s" in the error body.
  const m = body.match(/try again in ([\d.]+)\s*s/i);
  if (m) return Math.ceil(parseFloat(m[1]) * 1000);
  return null;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function callProvider(
  provider: Provider,
  messages: ChatMessage[],
  maxTokens: number,
  signal?: AbortSignal
): Promise<string> {
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${provider.apiKey}`,
        // OpenRouter likes attribution headers (optional but polite).
        "HTTP-Referer": "https://polaris.dev",
        "X-Title": "Polaris",
      },
      body: JSON.stringify({
        model: provider.model,
        messages,
        temperature: 0.6,
        max_tokens: maxTokens,
      }),
      signal,
    });

    if (res.status === 429 && attempt < maxRetries) {
      const body = await res.text().catch(() => "");
      // Respect the provider's suggested wait, capped so the user isn't stuck.
      const wait = Math.min(parseRetryMs(res.headers, body) ?? 1500 * (attempt + 1), 9000);
      await sleep(wait);
      continue;
    }

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(
        `${provider.name} returned ${res.status}: ${body.slice(0, 300)}`
      );
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error(`${provider.name} returned an empty completion`);
    }
    return content;
  }

  throw new Error(`${provider.name} rate-limited after ${maxRetries} retries`);
}

/**
 * Run a chat completion across the configured providers with automatic
 * fallback. Returns the first successful result plus which provider served it.
 */
export async function generateCompletion(
  messages: ChatMessage[],
  opts: { timeoutMs?: number; maxTokens?: number; preferProvider?: string } = {}
): Promise<LLMResult> {
  const configured = getProviders().filter((p) => !!p.apiKey);
  if (configured.length === 0) {
    throw new NoProvidersConfiguredError();
  }

  // Route to the preferred provider first when available (e.g. send heavy code
  // generation to the strongest coding model), then fall back to the rest.
  const ordered = opts.preferProvider
    ? [
        ...configured.filter((p) => p.name === opts.preferProvider),
        ...configured.filter((p) => p.name !== opts.preferProvider),
      ]
    : configured;

  const errors: string[] = [];

  for (const provider of ordered) {
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      opts.timeoutMs ?? 60_000
    );
    try {
      const content = await callProvider(
        provider,
        messages,
        opts.maxTokens ?? 4096,
        controller.signal
      );
      clearTimeout(timeout);
      return { content, provider: provider.name, model: provider.model };
    } catch (err) {
      clearTimeout(timeout);
      const message = err instanceof Error ? err.message : String(err);
      errors.push(message);
      // Fall through to the next provider.
    }
  }

  throw new Error(
    `All configured providers failed:\n${errors.map((e) => ` - ${e}`).join("\n")}`
  );
}
