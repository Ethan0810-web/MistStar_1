import { Compass } from "lucide-react";

export default function TopHeader() {
  return (
    <header className="sticky top-0 z-30 w-full bg-black/50 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/12 shadow-lg">
            <Compass className="h-5 w-5 text-cyan-200" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-cyan-100">MistStar</p>
            <h1 className="text-lg font-semibold">Find your path, shine through mist</h1>
          </div>
        </div>
        <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-1 text-xs text-slate-100">
          v0.1 Phase 1
        </span>
      </div>
    </header>
  );
}
