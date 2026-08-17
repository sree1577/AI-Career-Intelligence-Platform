"use client";

import React from "react";

interface MetricItem {
  label: string;
  score: number;
  weight?: string;
  explanation?: string;
}

interface BreakdownBarProps {
  metrics: MetricItem[];
}

export function BreakdownBar({ metrics }: BreakdownBarProps) {
  const getBarColor = (val: number) => {
    if (val >= 85) return "from-emerald-500 to-teal-400";
    if (val >= 70) return "from-indigo-500 to-violet-400";
    if (val >= 55) return "from-amber-500 to-yellow-400";
    return "from-rose-500 to-red-400";
  };

  return (
    <div className="space-y-4">
      {metrics.map((m, idx) => (
        <div key={idx} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-200">{m.label}</span>
              {m.weight && (
                <span className="text-[10px] text-slate-500 font-mono bg-slate-800/80 px-1.5 py-0.5 rounded">
                  Weight: {m.weight}
                </span>
              )}
            </div>
            <span className="font-bold text-white font-mono">{Math.round(m.score)}%</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-800/80 overflow-hidden border border-slate-700/40">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${getBarColor(m.score)} transition-all duration-700`}
              style={{ width: `${Math.min(100, Math.max(0, m.score))}%` }}
            />
          </div>

          {m.explanation && (
            <p className="text-[11px] text-slate-400 leading-relaxed">{m.explanation}</p>
          )}
        </div>
      ))}
    </div>
  );
}
