/**
 * Central Supabase config. Falls back to harmless placeholders so the app
 * still builds without keys; `isSupabaseConfigured` lets the UI degrade
 * gracefully (e.g. hide auth) when Supabase isn't set up yet.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "public-anon-placeholder";

export const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
