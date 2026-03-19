"use client";

import { useEffect, useState } from "react";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(5);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 10 + 5);
        if (next >= 100) {
          clearInterval(id);
          setTimeout(onDone, 300);
          return 100;
        }
        return next;
      });
    }, 280);

    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-black p-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-center gap-3 text-center">
          <div className="h-14 w-14 animate-pulse rounded-full bg-cyan-400/30" />
          <div>
            <h2 className="text-lg font-semibold">Cute Compass</h2>
            <p className="text-sm text-slate-200">Your future loading...</p>
          </div>
        </div>

        <div className="mb-5 h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 transition-all duration-300"
          />
        </div>

        <div className="text-right text-sm font-medium text-cyan-200">{progress}%</div>
        <p className="mt-4 text-center text-xs text-cyan-100/80 animate-pulse">
          Your future loading...
        </p>
      </div>
    </div>
  );
}
