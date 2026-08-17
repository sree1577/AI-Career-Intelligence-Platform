"use client";

import React from "react";

interface ScoreGaugeProps {
  score: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  sublabel?: string;
}

export function ScoreGauge({
  score,
  label = "Match Score",
  size = 140,
  strokeWidth = 10,
  sublabel
}: ScoreGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const normalizedScore = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  const getColor = (val: number) => {
    if (val >= 80) return "#10b981"; // emerald-500
    if (val >= 65) return "#6366f1"; // indigo-500
    if (val >= 50) return "#f59e0b"; // amber-500
    return "#ef4444"; // red-500
  };

  const color = getColor(normalizedScore);

  return (
    <div className="flex flex-col items-center justify-center relative">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          {Math.round(score)}%
        </span>
        {sublabel && (
          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
            {sublabel}
          </span>
        )}
      </div>
      {label && <span className="mt-2 text-xs font-medium text-slate-300">{label}</span>}
    </div>
  );
}
