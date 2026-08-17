"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, XCircle, ArrowUpRight, Sparkles, Filter } from "lucide-react";

interface SkillGapItem {
  id?: number;
  skill_name: string;
  category?: string;
  status: "strong" | "partial" | "missing" | string;
  requirement_type?: string;
  current_evidence?: string;
  priority?: string;
  recommendation: string;
}

interface SkillGapMatrixProps {
  skillGaps: SkillGapItem[];
}

export function SkillGapMatrix({ skillGaps }: SkillGapMatrixProps) {
  const [filter, setFilter] = useState<"all" | "strong" | "partial" | "missing">("all");

  const filtered = skillGaps.filter((s) => {
    if (filter === "all") return true;
    return s.status.toLowerCase() === filter;
  });

  const strongCount = skillGaps.filter((s) => s.status.toLowerCase() === "strong").length;
  const partialCount = skillGaps.filter((s) => s.status.toLowerCase() === "partial").length;
  const missingCount = skillGaps.filter((s) => s.status.toLowerCase() === "missing").length;

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-slate-800">
        <button
          onClick={() => setFilter("all")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            filter === "all"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
              : "bg-slate-800/80 text-slate-400 hover:text-slate-200"
          }`}
        >
          All Skills ({skillGaps.length})
        </button>

        <button
          onClick={() => setFilter("strong")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            filter === "strong"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
              : "badge-strong hover:bg-emerald-500/20"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Strong Match ({strongCount})
        </button>

        <button
          onClick={() => setFilter("partial")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            filter === "partial"
              ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
              : "badge-partial hover:bg-amber-500/20"
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          Partial / Related ({partialCount})
        </button>

        <button
          onClick={() => setFilter("missing")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            filter === "missing"
              ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
              : "badge-missing hover:bg-rose-500/20"
          }`}
        >
          <XCircle className="w-3.5 h-3.5" />
          Missing / Unverified ({missingCount})
        </button>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item, idx) => {
          const isStrong = item.status.toLowerCase() === "strong";
          const isPartial = item.status.toLowerCase() === "partial";
          const isMissing = item.status.toLowerCase() === "missing";

          return (
            <div
              key={idx}
              className="glass-card rounded-xl p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {isStrong && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                    {isPartial && <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />}
                    {isMissing && <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />}
                    <h4 className="text-sm font-bold text-white tracking-tight">{item.skill_name}</h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.priority && (
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                          item.priority === "High"
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                            : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {item.priority} Priority
                      </span>
                    )}
                    <span className="text-[10px] font-medium bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700/50">
                      {item.requirement_type || "Required"}
                    </span>
                  </div>
                </div>

                {/* Evidence */}
                {item.current_evidence && (
                  <div className="text-xs bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 mb-2">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-0.5">
                      Resume Evidence
                    </span>
                    <p className="text-slate-300 leading-relaxed">{item.current_evidence}</p>
                  </div>
                )}

                {/* Recommendation */}
                <div className="text-xs">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 flex items-center gap-1 mb-0.5">
                    <Sparkles className="w-3 h-3" />
                    Actionable Guidance
                  </span>
                  <p className="text-slate-300 leading-relaxed">{item.recommendation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-500 text-sm">
          No skills found under the selected category.
        </div>
      )}
    </div>
  );
}
