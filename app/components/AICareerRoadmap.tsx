"use client";
import { useMemo, useState } from "react";

const targetRoles = ["Software Engineer", "Data Scientist", "UX Designer", "Product Manager"];
const studyLevels = ["High School", "Undergrad", "Grad"];

type TimelineNode = {
  year: string;
  action: string;
  gap: string;
  resources: string[];
};

export default function AICareerRoadmap() {
  const [targetRole, setTargetRole] = useState(targetRoles[0]);
  const [description, setDescription] = useState("");
  const [age, setAge] = useState(17);
  const [studyLevel, setStudyLevel] = useState(studyLevels[0]);
  const [activeGap, setActiveGap] = useState<TimelineNode | null>(null);

  const timeline = useMemo<TimelineNode[]>(() => [
    { year: "Year 1", action: "Build fundamentals in math and coding", gap: "Data Structures", resources: ["CS50 (Harvard)", "Grokking Algorithms"] },
    { year: "Year 2", action: "Contribute to projects and internships", gap: "System Design", resources: ["Designing Data-Intensive Apps", "System Design Primer"] },
    { year: "Year 3", action: "Create portfolio and apply to roles", gap: "Soft Skills", resources: ["Crucial Conversations", "Practice interviews"] },
  ], [targetRole, studyLevel]);

  return (
    <section id="career-roadmap" className="mx-auto max-w-5xl space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-white">AI Career Roadmap (Interactive Timeline)</h3>
      <p className="text-sm text-slate-300">Mock plan for target role with skill gap badges and resources.</p>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Target Role
          <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
            {targetRoles.map((role) => <option key={role} value={role}>{role}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Study Level
          <select value={studyLevel} onChange={(e) => setStudyLevel(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
            {studyLevels.map((level) => <option key={level} value={level}>{level}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Age
          <input type="number" min={13} max={60} value={age} onChange={(e) => setAge(Number(e.target.value))} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-slate-100 md:col-span-2">
          Short Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white" placeholder="What do you enjoy most about your target role?" />
        </label>
      </div>

      <div className="space-y-3">
        {timeline.map((node) => (
          <article key={node.year} className="rounded-2xl border border-white/15 bg-black/30 p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-white">{node.year}</h4>
              <button onClick={() => setActiveGap(node)} className="rounded-xl bg-cyan-500 px-3 py-1 text-xs text-black">Skill Gap</button>
            </div>
            <p className="mt-2 text-sm text-slate-200">{node.action}</p>
            <p className="mt-1 text-xs text-slate-300">Gap: {node.gap}</p>
          </article>
        ))}
      </div>

      {activeGap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-slate-950 p-5 shadow-2xl">
            <h4 className="font-semibold text-white">{activeGap.year} - {activeGap.gap}</h4>
            <p className="mt-2 text-sm text-slate-300">Recommended resources:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-200">
              {activeGap.resources.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <button className="mt-4 rounded-xl bg-cyan-500 px-4 py-2 text-black" onClick={() => setActiveGap(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}
