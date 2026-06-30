import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard — Polaris" };

type Project = {
  id: string;
  name: string;
  prompt: string;
  updated_at: string;
};

export default async function DashboardPage() {
  if (!isSupabaseConfigured) {
    redirect("/login");
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/dashboard");

  const { data } = await supabase
    .from("projects")
    .select("id, name, prompt, updated_at")
    .order("updated_at", { ascending: false });
  const projects = (data ?? []) as Project[];

  return (
    <main className="min-h-screen bg-[#06070d] text-white">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-white/8 bg-[#06070d]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
            Polaris
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-zinc-500 sm:block">
              {user.email}
            </span>
            <form action="/auth/signout" method="post">
              <button className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/10">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Your projects</h1>
            <p className="mt-1 text-sm text-zinc-500">
              {projects.length
                ? `${projects.length} page${projects.length > 1 ? "s" : ""}`
                : "Nothing here yet — let's change that."}
            </p>
          </div>
          <Link
            href="/welcome"
            className="rounded-xl bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            + New page
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/12 bg-white/[0.02] py-20 text-center">
            <p className="text-zinc-400">Create your first beautiful page.</p>
            <Link
              href="/welcome"
              className="mt-5 rounded-xl bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              Start building ✦
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.id}
                href={`/studio?project=${p.id}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16] transition hover:border-white/25"
              >
                <div className="relative h-36 bg-gradient-to-br from-[#7c8cff]/40 to-[#ff7eb6]/30">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
                </div>
                <div className="p-4">
                  <p className="truncate text-sm font-medium text-zinc-100">
                    {p.name}
                  </p>
                  <p className="mt-1 truncate text-xs text-zinc-500">{p.prompt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
