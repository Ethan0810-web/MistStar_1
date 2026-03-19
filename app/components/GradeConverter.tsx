"use client";
import { useMemo, useState } from "react";

const examOptions = ["High School", "A-Level", "IB", "SAT", "ACT"];

export default function GradeConverter() {
  const [sourceExam, setSourceExam] = useState("High School");
  const [targetExam, setTargetExam] = useState("IB");
  const [sourceGrade, setSourceGrade] = useState(85);

  const result = useMemo(() => {
    const sourceScale = sourceExam === "IB" ? 45 : sourceExam === "A-Level" ? 100 : 100;
    const targetScale = targetExam === "IB" ? 45 : targetExam === "A-Level" ? 100 : 100;
    const converted = Math.round((sourceGrade / sourceScale) * targetScale * 100) / 100;
    return converted;
  }, [sourceExam, targetExam, sourceGrade]);

  return (
    <section id="grade-converter" className="mx-auto max-w-5xl space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-white">Examination Grade Converter</h3>
      <p className="text-sm text-slate-300">Choose source/target exam systems and enter your grade.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Source Exam
          <select value={sourceExam} onChange={(e) => setSourceExam(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
            {examOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Target Exam
          <select value={targetExam} onChange={(e) => setTargetExam(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
            {examOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-slate-100">
          Source Grade
          <input type="number" min={0} max={100} value={sourceGrade} onChange={(e) => setSourceGrade(Number(e.target.value))} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white" />
        </label>
      </div>
      <div className="rounded-xl border border-cyan-300/30 bg-black/40 p-4 text-white">
        <p className="text-sm text-cyan-200">Converted Equivalent:</p>
        <p className="text-2xl font-semibold">{result} ({targetExam})</p>
      </div>
    </section>
  );
}
