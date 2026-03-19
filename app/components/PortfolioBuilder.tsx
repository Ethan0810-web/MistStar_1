"use client";
import { useMemo, useState } from "react";

const interestOptions = ["Technology", "Design", "Business", "Science", "Arts"];

export default function PortfolioBuilder() {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState(17);
  const [interests, setInterests] = useState<string[]>([interestOptions[0]]);
  const [education, setEducation] = useState("High School");
  const [subscribe, setSubscribe] = useState(true);

  const results = useMemo(() => ({
    internships: ["AI Research Lab Internship", "Design Studio Summer Program"],
    competitions: ["Hackathon 2026", "Entrepreneurship Case Challenge"],
    scholarships: ["STEM Excellence Scholarship", "Creative Arts Grant"],
  }), []);

  return (
    <section id="portfolio-builder" className="mx-auto max-w-5xl space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-white">Portfolio Builder (Wizard)</h3>
      <p className="text-sm text-slate-300">Step-by-step background builder with subscription toggle.</p>

      <div className="flex gap-2 text-xs text-slate-200">
        {[1,2,3].map((s) => <div key={s} className={`flex-1 rounded-full px-3 py-1 ${step===s?"bg-cyan-500 text-black":"bg-white/10"}`}>Step {s}</div>)}
      </div>

      {step === 1 && (
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-slate-100">
            Age
            <input type="number" min={13} max={30} value={age} onChange={(e) => setAge(Number(e.target.value))} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-slate-100">
            Current Education
            <select value={education} onChange={(e) => setEducation(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
              <option>High School</option>
              <option>A-Level</option>
              <option>Undergraduate</option>
              <option>Masters</option>
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <p className="text-sm text-slate-100">Select interests:</p>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((interest) => {
              const selected = interests.includes(interest);
              return (
                <button key={interest} onClick={() => setInterests((prev) => selected ? prev.filter((i)=>i!==interest) : [...prev, interest])}
                  className={`rounded-xl border px-3 py-2 text-sm ${selected ? "bg-cyan-500 text-black" : "bg-white/10 text-slate-200"}`}>
                  {interest}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <label className="flex items-center justify-between rounded-xl border border-white/20 bg-black/30 px-3 py-2">
            <span>Subscribe to weekly opportunity updates</span>
            <input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} />
          </label>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-3">
        <button onClick={() => setStep((s) => Math.max(1, s - 1))} className="rounded-xl bg-white/10 px-4 py-2 text-sm text-slate-100">Back</button>
        <button onClick={() => setStep((s) => Math.min(3, s + 1))} className="rounded-xl bg-cyan-500 px-4 py-2 text-sm text-black">{step === 3 ? "Finish" : "Next"}</button>
      </div>

      {step === 3 && (
        <div className="mt-4 rounded-xl border border-cyan-300/30 bg-black/40 p-4">
          <h4 className="font-semibold text-white">Recommendations</h4>
          <p className="text-sm text-slate-300">Based on your selections you could explore:</p>
          <ul className="mt-2 space-y-2 text-slate-100">
            <li>Internships: {results.internships.join(", ")}</li>
            <li>Competitions: {results.competitions.join(", ")}</li>
            <li>Scholarships: {results.scholarships.join(", ")}</li>
          </ul>
        </div>
      )}
    </section>
  );
}
