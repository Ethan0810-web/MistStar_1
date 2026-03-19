"use client";
import { useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const industries = ["Tech", "Finance", "Healthcare", "Education", "Design"];

const mockTrend = {
  Tech: [
    { year: "2024", salary: 50000, comp: 75 },
    { year: "2025", salary: 57000, comp: 80 },
    { year: "2026", salary: 65000, comp: 85 },
  ],
  Finance: [
    { year: "2024", salary: 48000, comp: 70 },
    { year: "2025", salary: 54000, comp: 74 },
    { year: "2026", salary: 62000, comp: 78 },
  ],
};

const newsData = {
  Tech: [
    { title: "AI jobs climb", description: "Demand up 22% this quarter." },
    { title: "Green coding practices", description: "Sustainable software development trends." },
  ],
  Finance: [
    { title: "Certifications matter", description: "CFA progress shapes hiring." },
    { title: "Fintech internships", description: "Startups offering paid programs." },
  ],
};

export default function IndustryInsights() {
  const [industry, setIndustry] = useState("Tech");

  const timeline = useMemo(() => mockTrend[industry as keyof typeof mockTrend] || mockTrend.Tech, [industry]);
  const news = useMemo(() => newsData[industry as keyof typeof newsData] || newsData.Tech, [industry]);

  return (
    <section id="industry-insights" className="mx-auto max-w-5xl space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-white">Industry Insights</h3>
      <p className="text-sm text-slate-300">Salary and competitiveness data with mock news feed.</p>
      <div className="mb-4 flex gap-3">
        <label className="flex flex-col text-sm text-slate-100">
          Industry
          <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="rounded-xl border border-white/20 bg-black/30 p-2 text-white">
            {industries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
          <p className="mb-2 text-sm text-slate-200">Salary Trend</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={timeline}>
              <defs>
                <linearGradient id="salaryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <Tooltip />
              <Area type="monotone" dataKey="salary" stroke="#22d3ee" fill="url(#salaryGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
          <p className="mb-2 text-sm text-slate-200">Competitiveness</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={timeline}>
              <XAxis dataKey="year" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <Tooltip />
              <Bar dataKey="comp" fill="#a78bfa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
        <h4 className="text-white">News Feed</h4>
        <ul className="mt-3 space-y-2">
          {news.map((item) => (
            <li key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="font-semibold text-slate-100">{item.title}</p>
              <p className="text-sm text-slate-300">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
