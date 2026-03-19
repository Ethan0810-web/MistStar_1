"use client";
import { useMemo, useState } from "react";

const templates = ["Professional", "Creative", "Minimalist"];

export default function ResumeGPT() {
  const [tab, setTab] = useState("Templates");
  const [note, setNote] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState({ strengths: "Strong structure and achievements", improvements: "Add metrics and action verbs" });

  const dragActive = useMemo(() => false, []);

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <section id="resume-gpt" className="mx-auto max-w-5xl space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-white">Resume GPT</h3>
      <p className="text-sm text-slate-300">Upload your PDF resume and interact with templates, notes, and AI analysis.</p>

      <div className="grid gap-4 md:grid-cols-3">
        <button onClick={() => setTab("Templates")} className={`rounded-xl px-3 py-2 ${tab === "Templates" ? "bg-cyan-500 text-black" : "bg-white/10 text-white"}`}>Templates</button>
        <button onClick={() => setTab("My Notes")} className={`rounded-xl px-3 py-2 ${tab === "My Notes" ? "bg-cyan-500 text-black" : "bg-white/10 text-white"}`}>My Notes</button>
        <button onClick={() => setTab("AI Analysis")} className={`rounded-xl px-3 py-2 ${tab === "AI Analysis" ? "bg-cyan-500 text-black" : "bg-white/10 text-white"}`}>AI Analysis</button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 rounded-xl border border-dashed border-white/20 p-6 text-center" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
          <p className="text-sm text-slate-100">Drag and drop PDF here or click to browse</p>
          <p className="text-xs text-slate-400">{uploadedFile ? uploadedFile.name : "No file uploaded"}</p>
        </div>

        {tab === "Templates" && (
          <ul className="space-y-2 text-slate-100">
            {templates.map((template) => (
              <li key={template} className="rounded-lg bg-white/5 p-3">{template} Template - <button className="text-cyan-300 underline">Download</button></li>
            ))}
          </ul>
        )}

        {tab === "My Notes" && (
          <textarea value={note} onChange={(e) => setNote(e.target.value)} className="w-full rounded-xl border border-white/20 bg-black/40 p-3 text-white" rows={5} placeholder="Capture resume growth notes..." />
        )}

        {tab === "AI Analysis" && (
          <div className="space-y-2 text-slate-100">
            <p><strong>Strengths:</strong> {analysis.strengths}</p>
            <p><strong>Improvements:</strong> {analysis.improvements}</p>
          </div>
        )}
      </div>
    </section>
  );
}
