"use client";

import { useState } from "react";
import TopHeader from "./components/TopHeader";
import BottomNav from "./components/BottomNav";
import SplashScreen from "./components/SplashScreen";
import HomeDashboard from "./components/HomeDashboard";
import GradeConverter from "./components/GradeConverter";
import PortfolioBuilder from "./components/PortfolioBuilder";
import AICareerRoadmap from "./components/AICareerRoadmap";
import IndustryInsights from "./components/IndustryInsights";
import ResumeGPT from "./components/ResumeGPT";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {isLoading ? (
        <SplashScreen onDone={() => setIsLoading(false)} />
      ) : (
        <div className="min-h-screen">
          <TopHeader />
          <main className="space-y-6 pt-4 pb-24">
            <HomeDashboard />
            <GradeConverter />
            <PortfolioBuilder />
            <AICareerRoadmap />
            <IndustryInsights />
            <ResumeGPT />
          </main>
          <BottomNav />
        </div>
      )}
    </div>
  );
}
