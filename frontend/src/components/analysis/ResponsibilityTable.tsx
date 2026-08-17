"use client";

import React from "react";
import { CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";

interface AlignmentItem {
  requirement: string;
  resume_evidence: string;
  alignment_status: string;
  explanation: string;
}

interface ResponsibilityTableProps {
  alignments: AlignmentItem[];
}

export function ResponsibilityTable({ alignments }: ResponsibilityTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "strong":
        return (
          <span className="badge-strong text-[11px] font-semibold px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
            <CheckCircle className="w-3 h-3" />
            Strong Alignment
          </span>
        );
      case "moderate":
        return (
          <span className="badge-partial text-[11px] font-semibold px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3" />
            Moderate Alignment
          </span>
        );
      default:
        return (
          <span className="badge-missing text-[11px] font-semibold px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
            <HelpCircle className="w-3 h-3" />
            Weak / Unverified
          </span>
        );
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0c121e]">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] uppercase tracking-wider font-bold text-slate-400">
            <th className="py-3.5 px-4 w-1/3">Target Job Responsibility</th>
            <th className="py-3.5 px-4 w-1/3">Resume Evidence Cited</th>
            <th className="py-3.5 px-4 w-1/6">Alignment</th>
            <th className="py-3.5 px-4 w-1/4">Explainable Rationale</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/80 text-xs">
          {alignments.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
              <td className="py-4 px-4 font-medium text-slate-200 leading-relaxed">
                {item.requirement}
              </td>
              <td className="py-4 px-4 text-slate-300 bg-slate-900/30 leading-relaxed">
                {item.resume_evidence}
              </td>
              <td className="py-4 px-4 whitespace-nowrap">
                {getStatusBadge(item.alignment_status)}
              </td>
              <td className="py-4 px-4 text-slate-400 leading-relaxed">
                {item.explanation}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
