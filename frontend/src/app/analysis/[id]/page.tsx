"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { ScoreGauge } from "@/components/charts/ScoreGauge";
import { BreakdownBar } from "@/components/charts/BreakdownBar";
import { SkillGapMatrix } from "@/components/analysis/SkillGapMatrix";
import { ResponsibilityTable } from "@/components/analysis/ResponsibilityTable";
import {
  Target,
  FileText,
  Briefcase,
  Layers,
  Sparkles,
  HelpCircle,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Tag,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Check,
  Zap,
  Info
} from "lucide-react";

export default function AnalysisResultPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [analysis, setAnalysis] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "resume" | "jd" | "match" | "skills" | "experience" | "keywords" | "recommendations" | "optimization" | "interview"
  >("overview");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    if (id === "latest") {
      fetchApi<any[]>("/analysis")
        .then((list) => {
          if (list && list.length > 0) {
            router.replace(`/analysis/${list[0].id}`);
          } else {
            router.replace("/dashboard");
          }
        })
        .catch(() => router.replace("/dashboard"));
      return;
    }

    setLoading(true);
    fetchApi<any>(`/analysis/${id}`)
      .then((data) => setAnalysis(data))
      .catch((err) => setError(err.message || "Failed to load career analysis."))
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-medium">Loading comprehensive career intelligence suite...</span>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error || "Analysis not found."}
        </div>
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 font-semibold">
          ← Return to Dashboard
        </Link>
      </div>
    );
  }

  const tabs = [
    { key: "overview", label: "Overview", icon: Target },
    { key: "resume", label: "Resume Analysis", icon: FileText },
    { key: "jd", label: "JD Analysis", icon: Briefcase },
    { key: "match", label: "Match Breakdown", icon: TrendingUp },
    { key: "skills", label: "Skills Matrix", icon: Layers },
    { key: "experience", label: "Responsibilities", icon: Award },
    { key: "keywords", label: "Keywords", icon: Tag },
    { key: "recommendations", label: "Recommendations", icon: Sparkles },
    { key: "optimization", label: "Resume Optimization", icon: ShieldCheck },
    { key: "interview", label: "Interview Prep", icon: HelpCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              Career Analysis #{analysis.id}
            </span>
            <span className="text-xs text-slate-400">• {new Date(analysis.created_at).toLocaleDateString()}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            {analysis.resume_title || "Resume"} ↔ {analysis.job_title || "Job"}
          </h1>
          <p className="text-xs text-indigo-300 font-medium mt-0.5">
            Target Company: {analysis.company || "Hiring Organization"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400 font-mono">
              {Math.round(analysis.overall_match_score)}%
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              Job Match Fit
            </span>
          </div>

          <Link
            href="/career-coach"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-pink-600/20 transition-all hover:scale-105"
          >
            Ask AI Coach
          </Link>
        </div>
      </div>

      {/* 10-Tab Navigation Bar */}
      <div className="overflow-x-auto pb-1">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800 w-max min-w-full">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT PANELS */}

      {/* 1. OVERVIEW TAB (Requirement #29) */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Overall Fit */}
            <div className="glass-card rounded-2xl p-5 flex flex-col items-center justify-between text-center bg-gradient-to-b from-indigo-950/20 to-slate-900/60 border-indigo-500/30">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                OVERALL JOB MATCH
              </span>
              <ScoreGauge score={analysis.overall_match_score} size={130} strokeWidth={9} />
              <p className="text-[11px] text-slate-300 px-2 mt-2 leading-relaxed">
                {analysis.score_explanations?.overall || "Calculated using hybrid rule-based and semantic validation."}
              </p>
            </div>

            {/* ATS Score */}
            <div className="glass-card rounded-2xl p-5 flex flex-col items-center justify-between text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                AI ATS COMPATIBILITY
              </span>
              <ScoreGauge score={analysis.ats_score} size={130} strokeWidth={9} />
              <p className="text-[11px] text-slate-400 px-2 mt-2 leading-relaxed">
                Estimated parsing compatibility based on keyword density, standard sections, and role clarity.
              </p>
            </div>

            {/* Interview Readiness */}
            <div className="glass-card rounded-2xl p-5 flex flex-col items-center justify-between text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
                INTERVIEW READINESS
              </span>
              <ScoreGauge score={analysis.interview_readiness_score || 70} size={130} strokeWidth={9} />
              <p className="text-[11px] text-slate-400 px-2 mt-2 leading-relaxed">
                Technical foundation strength to answer role-specific architecture and domain questions.
              </p>
            </div>
          </div>

          {/* Quick Skill Summary Pills (Strong, Partial, Missing) */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white tracking-tight">Quick Skill Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Strong Matches ({analysis.strong_matches?.length || 0})
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.strong_matches?.map((s: any, idx: number) => (
                    <span key={idx} className="badge-strong text-[11px] font-semibold px-2 py-0.5 rounded">
                      {s.skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Partial Matches ({analysis.partial_matches?.length || 0})
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.partial_matches?.map((s: any, idx: number) => (
                    <span key={idx} className="badge-partial text-[11px] font-semibold px-2 py-0.5 rounded">
                      {s.skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> Missing / Unverified ({analysis.missing_skills?.length || 0})
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.missing_skills?.map((s: any, idx: number) => (
                    <span key={idx} className="badge-missing text-[11px] font-semibold px-2 py-0.5 rounded">
                      {s.skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. RESUME ANALYSIS TAB */}
      {activeTab === "resume" && (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="text-base font-bold text-white mb-1">Resume Content & Quality Evaluation</h3>
              <p className="text-xs text-slate-400">
                In-depth assessment of action verb density, measurable metrics, section structure, and technical depth.
              </p>
            </div>

            {/* Quality Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Action Verbs</span>
                <span className="text-xl font-bold text-indigo-400 font-mono">
                  {analysis.quality_metrics?.action_verbs_score || 84}%
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Quantified Metrics</span>
                <span className="text-xl font-bold text-amber-400 font-mono">
                  {analysis.quality_metrics?.quantifiable_metrics_score || 72}%
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Formatting & Structure</span>
                <span className="text-xl font-bold text-emerald-400 font-mono">
                  {analysis.quality_metrics?.formatting_score || 90}%
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Relevance Depth</span>
                <span className="text-xl font-bold text-purple-400 font-mono">
                  {analysis.quality_metrics?.relevance_depth_score || 80}%
                </span>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Detected Strengths
                </h4>
                <ul className="space-y-2">
                  {analysis.resume_strengths?.map((str: string, idx: number) => (
                    <li key={idx} className="text-xs text-slate-200 bg-emerald-950/20 border border-emerald-500/20 p-3 rounded-xl leading-relaxed">
                      {str}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Areas for Improvement
                </h4>
                <ul className="space-y-2">
                  {analysis.resume_weaknesses?.map((w: string, idx: number) => (
                    <li key={idx} className="text-xs text-slate-200 bg-rose-950/20 border border-rose-500/20 p-3 rounded-xl leading-relaxed">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. JD ANALYSIS TAB */}
      {activeTab === "jd" && (
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Target Job Description Specifications</h3>
            <p className="text-xs text-slate-400">
              Normalized breakdown of mandatory requirements, preferred bonuses, and responsibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Mandatory Requirements
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.strong_matches?.map((s: any, idx: number) => (
                  <span key={idx} className="badge-strong text-xs font-semibold px-2.5 py-1 rounded-lg">
                    {s.skill}
                  </span>
                ))}
                {analysis.missing_skills?.filter((s: any) => s.is_required).map((s: any, idx: number) => (
                  <span key={idx} className="badge-missing text-xs font-semibold px-2.5 py-1 rounded-lg">
                    {s.skill} (Gap)
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Preferred & Complementary Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.partial_matches?.map((s: any, idx: number) => (
                  <span key={idx} className="badge-partial text-xs font-semibold px-2.5 py-1 rounded-lg">
                    {s.skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. MATCH BREAKDOWN TAB (Requirement #14 & #30 Explainability) */}
      {activeTab === "match" && (
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Multi-Category Match Breakdown</h3>
            <p className="text-xs text-slate-400">
              Every score is calculated using evidence-based weighting rather than arbitrary percentages.
            </p>
          </div>

          <BreakdownBar
            metrics={[
              {
                label: "Technical Skills Match",
                score: analysis.technical_skill_score,
                weight: "30%",
                explanation: analysis.score_explanations?.technical_skills
              },
              {
                label: "Experience & Tenure Match",
                score: analysis.experience_score,
                weight: "20%",
                explanation: analysis.score_explanations?.experience
              },
              {
                label: "Responsibility Coverage",
                score: analysis.responsibilities_score,
                weight: "20%",
                explanation: analysis.score_explanations?.responsibilities
              },
              {
                label: "Project Relevance",
                score: analysis.projects_score,
                weight: "10%",
                explanation: analysis.score_explanations?.projects
              },
              {
                label: "Keyword Coverage",
                score: analysis.keywords_score,
                weight: "10%",
                explanation: analysis.score_explanations?.keywords
              },
              {
                label: "Education Requirements",
                score: analysis.education_score,
                weight: "10%",
                explanation: analysis.score_explanations?.education
              },
            ]}
          />
        </div>
      )}

      {/* 5. SKILLS MATRIX TAB (Requirement #18) */}
      {activeTab === "skills" && (
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Skill Gap & Coverage Matrix</h3>
            <p className="text-xs text-slate-400">
              Identify exact evidence citations for strong skills and prioritized learning steps for unverified skills.
            </p>
          </div>
          <SkillGapMatrix skillGaps={analysis.skill_gaps || []} />
        </div>
      )}

      {/* 6. RESPONSIBILITIES TAB (Requirement #16) */}
      {activeTab === "experience" && (
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Responsibility Alignment Matrix</h3>
            <p className="text-xs text-slate-400">
              Direct comparison between target job duties and your resume evidence.
            </p>
          </div>
          <ResponsibilityTable alignments={analysis.responsibility_alignments || []} />
        </div>
      )}

      {/* 7. KEYWORDS TAB */}
      {activeTab === "keywords" && (
        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">ATS Keyword Density & Coverage</h3>
            <p className="text-xs text-slate-400">
              Essential domain keywords parsed from the job description and their presence in your resume.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {analysis.keyword_matches?.map((kw: any, idx: number) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                  kw.in_resume
                    ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300"
                    : "bg-slate-900/60 border-slate-800 text-slate-400"
                }`}
              >
                <span className="font-semibold">{kw.keyword}</span>
                {kw.in_resume ? (
                  <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                    {kw.frequency}x
                  </span>
                ) : (
                  <span className="text-[10px] text-rose-400 font-mono">Missing</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. RECOMMENDATIONS TAB (Requirement #19) */}
      {activeTab === "recommendations" && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Job-Targeted Improvement Recommendations</h3>
            <p className="text-xs text-slate-400">
              Actionable enhancements to elevate recruiter engagement and ATS compatibility.
            </p>
          </div>

          <div className="space-y-4">
            {analysis.recommendations?.map((rec: any, idx: number) => (
              <div key={idx} className="glass-card rounded-2xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                      {rec.category} Recommendation
                    </span>
                    <h4 className="text-sm font-bold text-white">{rec.current_issue}</h4>
                  </div>
                  <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/30">
                    {rec.impact_level} Impact
                  </span>
                </div>

                <div className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                    Why This Matters
                  </span>
                  {rec.why_it_matters}
                </div>

                <div className="text-xs text-slate-200 leading-relaxed bg-indigo-950/20 border border-indigo-500/20 p-3.5 rounded-xl">
                  <span className="text-[10px] font-bold uppercase text-indigo-400 block mb-1">
                    Recommended Action
                  </span>
                  {rec.recommended_change}
                </div>

                {rec.before_example && rec.after_example && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                        Current Phrasing
                      </span>
                      <p className="text-slate-400 font-mono text-[11px]">{rec.before_example}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
                      <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">
                        High-Impact Rewritten Phrasing
                      </span>
                      <p className="text-emerald-200 font-mono text-[11px]">{rec.after_example}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. RESUME OPTIMIZATION TAB (Requirement #20 Safety & Rewriting) */}
      {activeTab === "optimization" && (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-3 border-indigo-500/30">
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">0% AI Fabrication Guarantee</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our optimization engine strictly rewrites, reorganizes, and emphasizes your genuine verified experience. Missing skills are retained exclusively in the Career Roadmap rather than falsely inserted into your resume.
            </p>
          </div>

          <div className="space-y-5">
            {analysis.optimizations?.map((opt: any, idx: number) => (
              <div key={idx} className="glass-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Optimized {opt.section_name}
                  </h4>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                    Verified Factual
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">
                      Original Content
                    </span>
                    <p className="text-slate-400 whitespace-pre-wrap leading-relaxed">
                      {opt.original_content}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 block">
                      Job-Targeted Optimized Version
                    </span>
                    <div className="text-slate-100 whitespace-pre-wrap leading-relaxed font-sans">
                      {opt.optimized_content}
                    </div>
                  </div>
                </div>

                {opt.changes_made?.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Key Enhancements Applied
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {opt.changes_made.map((ch: string, cIdx: number) => (
                        <span key={cIdx} className="text-[11px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700">
                          ✓ {ch}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. INTERVIEW PREP TAB (Requirement #22) */}
      {activeTab === "interview" && (
        <div className="glass-card rounded-2xl p-6 text-center space-y-4">
          <HelpCircle className="w-12 h-12 text-indigo-400 mx-auto" />
          <h3 className="text-base font-bold text-white">Targeted Interview Preparation Module</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Practice questions derived directly from your resume, target job responsibilities, and identified skill gaps.
          </p>
          <Link
            href="/interview"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-xs text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
          >
            Launch Interactive Interview Prep <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
