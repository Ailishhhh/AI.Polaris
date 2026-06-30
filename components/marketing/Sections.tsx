/* Minimal footer only — the prompt box is the whole homepage now. */

function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 md:flex-row">
        <div className="flex items-center gap-2 font-medium text-zinc-300">
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
          Polaris
        </div>
        <span className="text-zinc-600">Build something beautiful.</span>
        <span className="text-zinc-600">© {new Date().getFullYear()} Polaris</span>
      </div>
    </footer>
  );
}

export function MarketingSections() {
  return <Footer />;
}
