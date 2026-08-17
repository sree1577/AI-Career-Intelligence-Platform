"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { SkillGapMatrix } from "@/components/analysis/SkillGapMatrix";
import { Layers, Loader2, ArrowRight, Sparkles } from "lucide-react";

export default function SkillGapPage() {
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApi<any[]>("/analysis")
      .then((analyses) => {
        if (analyses && analyses.length > 0) {
          return fetchApi<any>(`/analysis/${analyses[0].id}`);
        }
        return null;
      })
      .then((detail) => setAnalysis(detail))
      .catch((err) => setError(err.message || "Failed to load skill gaps."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center space-y-4">
        <Layers className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-base font-bold text-white">No Analysis Available</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Please run a Resume ↔ Job Description comparison on the dashboard first to view your personalized skill gap matrix.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Go to Dashboard <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-amber-400" /> Skill Gap Matrix
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Comparing <span className="text-white font-medium">{analysis.resume_title}</span> against <span className="text-white font-medium">{analysis.job_title}</span> ({analysis.company}).
          </p>
        </div>

        <Link
          href="/career-roadmap"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
        >
          <Sparkles className="w-3.5 h-3.5" /> View Learning Roadmap
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <SkillGapMatrix skillGaps={analysis.skill_gaps || []} />
      </div>
    </div>
  );
}
