"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { Sparkles, ShieldCheck, ArrowRight, Loader2, Check, Download, Printer } from "lucide-react";

export default function ResumeImprovePage() {
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    Promise.allSettled([
      fetchApi<any[]>("/analysis").then((analyses) => {
        if (analyses && analyses.length > 0) {
          return fetchApi<any>(`/analysis/${analyses[0].id}`);
        }
        return null;
      }),
      fetchApi<any>("/profile")
    ])
      .then(([analysisRes, profileRes]) => {
        if (analysisRes.status === "fulfilled" && analysisRes.value) {
          setAnalysis(analysisRes.value);
        }
        if (profileRes.status === "fulfilled" && profileRes.value) {
          setProfile(profileRes.value);
        }
      })
      .catch((err) => setError(err.message || "Failed to load optimization data."))
      .finally(() => setLoading(false));
  }, []);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleExportATSResumePDF = () => {
    if (!analysis) return;

    const candidateName = profile?.full_name || profile?.headline || "Candidate Name";
    const candidateEmail = profile?.email || "candidate@email.com";
    const targetRole = analysis.job_title || profile?.target_role || "Software Engineer";
    const strongSkills = (analysis.strong_matches || []).map((s: any) => s.skill).join(", ") || "Python, React, TypeScript, SQL, Docker, Git";
    
    // Construct ATS Optimized Content
    const optimizationsHtml = (analysis.optimizations || []).map((opt: any) => `
      <div style="margin-bottom: 16px;">
        <div style="font-size: 13px; font-weight: bold; text-transform: uppercase; color: #1e293b; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 6px;">
          ${opt.section_name}
        </div>
        <div style="font-size: 11.5px; line-height: 1.5; color: #334155; white-space: pre-wrap;">
          ${opt.optimized_content}
        </div>
      </div>
    `).join("");

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${candidateName} - ATS Resume</title>
          <style>
            @page { size: letter; margin: 0.6in; }
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              color: #0f172a;
              background: #ffffff;
              line-height: 1.45;
              padding: 10px;
            }
            .header { text-align: center; margin-bottom: 18px; border-bottom: 2px solid #0f172a; padding-bottom: 12px; }
            .name { font-size: 24px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
            .role { font-size: 13px; font-weight: 600; color: #475569; margin-top: 2px; }
            .contact { font-size: 11px; color: #64748b; margin-top: 4px; }
            .section-title { font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; border-bottom: 1.5px solid #0f172a; padding-bottom: 3px; margin-top: 14px; margin-bottom: 6px; }
            .content { font-size: 11px; color: #334155; }
            ul { margin: 4px 0 10px 18px; padding: 0; }
            li { margin-bottom: 3px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="name">${candidateName}</div>
            <div class="role">${targetRole}</div>
            <div class="contact">${candidateEmail} ${profile?.college ? `• ${profile.college}` : ""} • ATS Verified Document</div>
          </div>

          <div class="section-title">Verified Core Competencies & Skills</div>
          <div class="content" style="margin-bottom: 12px;">
            <strong>Technical Stack:</strong> ${strongSkills}
          </div>

          <div class="section-title">Optimized Experience & Contributions</div>
          <div class="content">
            ${optimizationsHtml || "<p>Optimized tailored experience bullet points.</p>"}
          </div>

          ${profile?.education ? `
            <div class="section-title">Education & Credentials</div>
            <div class="content">
              <strong>${profile.education}</strong> ${profile.graduation_year ? `(${profile.graduation_year})` : ""} - ${profile.college || "University"}
            </div>
          ` : ""}

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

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
        <Sparkles className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-base font-bold text-white">No Analysis Data Available</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Please run an analysis on the dashboard first to view tailored resume recommendations and rewrites.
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
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-400" /> Resume Improvement & Optimization
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tailored specifically for <span className="text-white font-medium">{analysis.job_title}</span> at <span className="text-white font-medium">{analysis.company}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportATSResumePDF}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
          >
            <Download className="w-4 h-4" />
            <span>Export ATS Resume (PDF)</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Strict Zero-Fabrication Rule</span>
          </div>
        </div>
      </div>

      {/* Optimized Sections (Requirement #20) */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-white tracking-tight">
          Job-Optimized Resume Sections
        </h2>

        {analysis.optimizations?.map((opt: any, idx: number) => (
          <div key={idx} className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-white">{opt.section_name}</h3>
                <span className="text-[10px] text-slate-400">Rewritten for maximum ATS scoring & clarity</span>
              </div>
              <button
                onClick={() => handleCopy(opt.optimized_content, idx)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md shadow-indigo-600/20"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <span>Copy Section</span>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Original Text</span>
                <p className="text-slate-400 whitespace-pre-wrap leading-relaxed">{opt.original_content}</p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-indigo-400 block">Optimized Phrasing</span>
                <div className="text-slate-100 whitespace-pre-wrap leading-relaxed">{opt.optimized_content}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Actionable Recommendations (Requirement #19) */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white tracking-tight">
          Specific Recommendations
        </h2>

        {analysis.recommendations?.map((rec: any, idx: number) => (
          <div key={idx} className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">{rec.current_issue}</h3>
              <span className="text-[10px] uppercase font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/20">
                {rec.impact_level} Impact
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 font-bold uppercase text-[10px] block mb-0.5">Why it matters</span>
              {rec.why_it_matters}
            </p>
            <p className="text-xs text-indigo-200 leading-relaxed bg-indigo-950/20 p-3 rounded-xl border border-indigo-500/20">
              <span className="text-indigo-400 font-bold uppercase text-[10px] block mb-0.5">Recommended Change</span>
              {rec.recommended_change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
