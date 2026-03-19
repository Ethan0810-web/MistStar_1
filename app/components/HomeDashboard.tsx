import { Bubbles, ClipboardList, LayoutGrid, Telescope } from "lucide-react";

const cards = [
  {
    title: "Grade Converter",
    description: "Translate your exam scores between global systems.",
    icon: LayoutGrid,
    gradient: "from-cyan-400 to-indigo-500",
    href: "#grade-converter",
  },
  {
    title: "Portfolio Builder",
    description: "Build your academic profile and goals step-by-step.",
    icon: ClipboardList,
    gradient: "from-violet-400 to-pink-500",
    href: "#portfolio-builder",
  },
  {
    title: "Career Roadmap",
    description: "Generate year-by-year plans with skill gap indicators.",
    icon: Telescope,
    gradient: "from-teal-400 to-blue-500",
    href: "#career-roadmap",
  },
  {
    title: "Industry Insights",
    description: "Explore salary trends and market demand at a glance.",
    icon: Bubbles,
    gradient: "from-pink-400 to-purple-500",
    href: "#industry-insights",
  },
  {
    title: "Resume GPT",
    description: "Upload and optimize your CV with AI feedback.",
    icon: Bubbles,
    gradient: "from-green-400 to-cyan-500",
    href: "#resume-gpt",
  },
];

export default function HomeDashboard() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-28 pt-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-xl">
        <h2 className="text-xl font-semibold text-white">Welcome to MistStar</h2>
        <p className="mt-2 text-sm text-slate-200">
          A star may be in the mist and not be seen, but it still shines. Explore your path with confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-md`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-200">{card.description}</p>
              <button className="mt-4 rounded-xl border border-cyan-200/20 px-3 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/20">
                Open
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
