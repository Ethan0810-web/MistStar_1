import { Home, Layers, Sparkles, BookOpen } from "lucide-react";

export default function BottomNav() {
  const links = [
    { icon: Home, label: "Home" },
    { icon: Layers, label: "Explore" },
    { icon: Sparkles, label: "Roadmap" },
    { icon: BookOpen, label: "Insights" },
  ];

  return (
    <nav className="fixed bottom-0 z-40 w-full border-t border-white/15 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-around px-4 py-2 text-white">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <button
              key={link.label}
              className="flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition-all hover:bg-cyan-500/20 hover:text-cyan-200"
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] tracking-wide">{link.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
