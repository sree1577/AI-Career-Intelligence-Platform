"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api";
import { ScoreGauge } from "@/components/charts/ScoreGauge";
import { BreakdownBar } from "@/components/charts/BreakdownBar";
import { 
  Target, 
  FileText, 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Play, 
  Layers, 
  HelpCircle, 
  Bot, 
  Loader2, 
  Plus, 
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Compass,
  User,
  Check,
  Edit3,
  X,
  GraduationCap
} from "lucide-react";

interface DashboardData {
  user: {
    id: number;
    email: string;
    full_name?: string;
  };
  stats: {
    total_resumes: number;
    total_jobs: number;
    total_analyses: number;
  };
  active_analysis: any;
  recent_analyses: any[];
  available_resumes: { id: number; title: string }[];
  available_jobs: { id: number; title: string; company?: string }[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Quick Profile Modal State
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileModalSuccess, setProfileModalSuccess] = useState(false);
  const [profileFormData, setProfileFormData] = useState({
    target_role: "",
    experience_level: "Entry",
    education: "",
    college: "",
    graduation_year: "" as string | number,
    technical_skills: "",
    career_goals: "",
  });

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [dashRes, profileRes] = await Promise.allSettled([
        fetchApi<DashboardData>("/dashboard"),
        fetchApi<any>("/profile")
      ]);

      if (dashRes.status === "fulfilled") {
        const res = dashRes.value;
        setData(res);
        if (res.active_analysis) {
          setSelectedResumeId(res.active_analysis.resume_id);
          setSelectedJobId(res.active_analysis.job_description_id);
        } else {
          if (res.available_resumes.length > 0) setSelectedResumeId(res.available_resumes[0].id);
          if (res.available_jobs.length > 0) setSelectedJobId(res.available_jobs[0].id);
        }
      }

      if (profileRes.status === "fulfilled") {
        const p = profileRes.value;
        setProfile(p);
        if (p) {
          setProfileFormData({
            target_role: p.target_role || "",
            experience_level: p.experience_level || "Entry",
            education: p.education || "",
            college: p.college || "",
            graduation_year: p.graduation_year || "",
            technical_skills: Array.isArray(p.technical_skills) ? p.technical_skills.join(", ") : (p.technical_skills || ""),
            career_goals: p.career_goals || "",
          });
        }
      }
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleRunAnalysis = async () => {
    if (!selectedResumeId || !selectedJobId) {
      setError("Please select both a Resume and a Job Description to run analysis.");
      return;
    }
    setError(null);
    setAnalyzing(true);
    try {
      const newAnalysis = await fetchApi<any>("/analysis", {
        method: "POST",
        body: JSON.stringify({
          resume_id: selectedResumeId,
          job_description_id: selectedJobId,
        }),
      });
      router.push(`/analysis/${newAnalysis.id}`);
    } catch (err: any) {
      setError(err.message || "Analysis failed. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveQuickProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setError(null);
    setProfileModalSuccess(false);

    try {
      const payload = {
        target_role: profileFormData.target_role.trim() || null,
        experience_level: profileFormData.experience_level,
        education: profileFormData.education.trim() || null,
        college: profileFormData.college.trim() || null,
        graduation_year: profileFormData.graduation_year ? Number(profileFormData.graduation_year) : null,
        technical_skills: profileFormData.technical_skills ? profileFormData.technical_skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
        career_goals: profileFormData.career_goals.trim() || null,
      };

      const updated = await fetchApi<any>("/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      setProfile(updated);
      setProfileModalSuccess(true);
      setTimeout(() => {
        setProfileModalSuccess(false);
        setIsProfileModalOpen(false);
      }, 1200);
    } catch (err: any) {
      setError(err.message || "Failed to save profile changes.");
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-medium">Loading AI career intelligence...</span>
      </div>
    );
  }

  const active = data?.active_analysis;
  const userName = data?.user?.full_name || profile?.headline || data?.user?.email?.split("@")[0] || "Candidate";
  
  // Check if profile is incomplete
  const isProfileIncomplete = !profile || (
    !profile.target_role && 
    !profile.education && 
    (!profile.technical_skills || profile.technical_skills.length === 0)
  );

  return (
    <div className="space-y-8">
      {/* 1. Welcoming Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>AI Career Intelligence Engine</span>
            </div>

            {/* Quick Profile Edit Pop-up Trigger Button */}
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/40 text-indigo-300 text-[11px] font-semibold transition-all hover:scale-105"
              title="Open quick candidate profile editor"
            >
              <Edit3 className="w-3 h-3 text-indigo-400" />
              <span>Update Candidate Profile</span>
            </button>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Analyze your resume against target job descriptions, discover skill gaps, and get 0% fabrication optimizations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/jobs/search"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Job Portals</span>
          </Link>
          <Link
            href="/resume/upload"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Upload Resume
          </Link>
          <Link
            href="/jobs/new"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <Plus className="w-3.5 h-3.5" /> Add Job Description
          </Link>
        </div>
      </div>

      {/* 2. Action Required: Incomplete Profile Alert */}
      {isProfileIncomplete && (
        <div className="glass-card rounded-2xl p-5 border border-amber-500/40 bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0 mt-0.5 sm:mt-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                <span>Action Needed: Complete Your Candidate Profile</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">Incomplete</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                Your target role, degree, and core skills are not configured yet. Complete your profile details to calibrate AI matching accuracy.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105 flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Update Profile</span>
            </button>
            <Link
              href="/profile"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Full Profile
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* 3. Primary Selector Bar */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Resume Selector */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" /> Active Resume
            </label>
            {data?.available_resumes && data.available_resumes.length > 0 ? (
              <select
                value={selectedResumeId || ""}
                onChange={(e) => setSelectedResumeId(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                {data.available_resumes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
              </select>
            ) : (
              <div className="text-xs text-slate-500 py-2">
                No resumes uploaded yet. <Link href="/resume/upload" className="text-indigo-400 font-semibold hover:underline">Upload Resume →</Link>
              </div>
            )}
          </div>

          {/* Target Job Selector */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-purple-400" /> Target Job Description
            </label>
            {data?.available_jobs && data.available_jobs.length > 0 ? (
              <select
                value={selectedJobId || ""}
                onChange={(e) => setSelectedJobId(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                {data.available_jobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title} {j.company ? `— ${j.company}` : ""}
                  </option>
                ))}
              </select>
            ) : (
              <div className="text-xs text-slate-500 py-2">
                No jobs added yet. <Link href="/jobs/new" className="text-indigo-400 font-semibold hover:underline">Add Job Description →</Link>
              </div>
            )}
          </div>

          {/* Analyze CTA */}
          <div className="md:col-span-2 flex flex-col justify-end pt-2 md:pt-5">
            <button
              onClick={handleRunAnalysis}
              disabled={analyzing || !selectedResumeId || !selectedJobId}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {analyzing ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Run Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Getting Started Walkthrough (Shown when no analysis exists yet) */}
      {!active && (
        <div className="glass-card rounded-2xl p-8 sm:p-10 text-center space-y-6 border border-slate-800">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
            <Target className="w-7 h-7" />
          </div>
          <div className="max-w-lg mx-auto space-y-2">
            <h3 className="text-xl font-bold text-white">Generate Your First Career Intelligence Report</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Upload your genuine resume and paste your target job description. The AI engine will compute your 6-factor ATS match score, extract missing skills, and build your 6-week preparation roadmap.
            </p>
          </div>

          {/* 3 Step Process Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-2 text-left">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400">Step 1</span>
                {data?.stats?.total_resumes && data.stats.total_resumes > 0 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                )}
              </div>
              <h4 className="text-xs font-bold text-white">Upload Resume</h4>
              <p className="text-[11px] text-slate-400">Upload your PDF/DOCX resume file.</p>
              <Link href="/resume/upload" className="text-[11px] text-indigo-400 hover:underline font-semibold block pt-1">
                {data?.stats?.total_resumes ? "Manage Resumes →" : "Upload Resume →"}
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-400">Step 2</span>
                {data?.stats?.total_jobs && data.stats.total_jobs > 0 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                )}
              </div>
              <h4 className="text-xs font-bold text-white">Add Job Description</h4>
              <p className="text-[11px] text-slate-400">Paste your target job opening or requirements.</p>
              <Link href="/jobs/new" className="text-[11px] text-purple-400 hover:underline font-semibold block pt-1">
                {data?.stats?.total_jobs ? "Manage Jobs →" : "Add Target JD →"}
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400">Step 3</span>
                <span className="w-2 h-2 rounded-full bg-slate-600"></span>
              </div>
              <h4 className="text-xs font-bold text-white">Click 'Run Analysis'</h4>
              <p className="text-[11px] text-slate-400">View real-time match scores & career intelligence.</p>
              <span className="text-[11px] text-slate-500 block pt-1">Auto-generates roadmap</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. Active Intelligence Grid (Only shown when an actual analysis exists) */}
      {active && (
        <div className="space-y-6">
          {/* Top 5 Score Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-between col-span-2 sm:col-span-1 border-indigo-500/30 bg-gradient-to-b from-indigo-950/20 to-slate-900/60">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
                JOB MATCH
              </span>
              <ScoreGauge score={active.overall_match_score} size={110} strokeWidth={8} />
              <span className="text-[10px] text-slate-400 mt-2">Overall Fit Score</span>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                ATS COMPATIBILITY
              </span>
              <ScoreGauge score={active.ats_score} size={110} strokeWidth={8} />
              <span className="text-[10px] text-slate-400 mt-2">Estimated Filter Rank</span>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-1">
                SKILL MATCH
              </span>
              <ScoreGauge score={active.technical_skill_score} size={110} strokeWidth={8} />
              <span className="text-[10px] text-slate-400 mt-2">Core Tech Alignment</span>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-1">
                EXPERIENCE MATCH
              </span>
              <ScoreGauge score={active.experience_score} size={110} strokeWidth={8} />
              <span className="text-[10px] text-slate-400 mt-2">Tenure & Ownership</span>
            </div>

            <div className="glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-between col-span-2 sm:col-span-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400 mb-1">
                INTERVIEW READINESS
              </span>
              <ScoreGauge score={active.interview_readiness_score} size={110} strokeWidth={8} />
              <span className="text-[10px] text-slate-400 mt-2">Preparedness Index</span>
            </div>
          </div>

          {/* Two-Column Detail Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-6">
              {/* Strong Matches */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Strong Matches
                  </h3>
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                    {active.strong_matches?.length || 0} Verified
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {active.strong_matches?.map((s: any, idx: number) => (
                    <span
                      key={idx}
                      className="badge-strong text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {s.skill}
                    </span>
                  ))}
                  {(!active.strong_matches || active.strong_matches.length === 0) && (
                    <span className="text-xs text-slate-500">None detected</span>
                  )}
                </div>
              </div>

              {/* Skill Gaps */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-rose-400" /> Identified Skill Gaps
                  </h3>
                  <Link href="/skill-gap" className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
                    View Matrix <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {active.missing_skills?.map((s: any, idx: number) => (
                    <span
                      key={idx}
                      className="badge-missing text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      <XCircle className="w-3 h-3" />
                      {s.skill}
                    </span>
                  ))}
                  {(!active.missing_skills || active.missing_skills.length === 0) && (
                    <span className="text-xs text-emerald-400">All required skills evidenced!</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  Note: A gap indicates the skill was not found or not sufficiently evidenced in the provided resume.
                </p>
              </div>

              {/* Score Breakdown */}
              <div className="glass-card rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400" /> Multi-Dimensional Score Breakdown
                </h3>
                <BreakdownBar
                  metrics={[
                    { label: "Technical Skills", score: active.technical_skill_score, weight: "30%" },
                    { label: "Experience Alignment", score: active.experience_score, weight: "20%" },
                    { label: "Responsibilities Coverage", score: active.responsibilities_score, weight: "20%" },
                    { label: "Projects Relevance", score: active.projects_score, weight: "10%" },
                    { label: "Keywords Match", score: active.keywords_score, weight: "10%" },
                    { label: "Education Requirements", score: active.education_score, weight: "10%" },
                  ]}
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {/* Top Recommendations */}
              <div className="glass-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" /> High-Impact Recommendations
                  </h3>
                  <Link href="/resume/improve" className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
                    See All <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {active.recommendations?.slice(0, 3).map((r: any, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{idx + 1}. {r.current_issue}</span>
                        <span className="text-[10px] uppercase font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                          {r.impact_level} Impact
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{r.recommended_change}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Quick Actions */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-white">Next Step Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={`/analysis/${active.id}`}
                    className="p-3.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/30 text-left transition-all hover:scale-[1.02] space-y-1"
                  >
                    <div className="flex items-center justify-between text-indigo-300">
                      <Target className="w-4 h-4" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs font-bold text-white">Full Intelligence</div>
                    <div className="text-[10px] text-slate-400">10-Tab Deep Suite</div>
                  </Link>

                  <Link
                    href="/resume/improve"
                    className="p-3.5 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 text-left transition-all hover:scale-[1.02] space-y-1"
                  >
                    <div className="flex items-center justify-between text-emerald-300">
                      <Sparkles className="w-4 h-4" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs font-bold text-white">Optimize Resume</div>
                    <div className="text-[10px] text-slate-400">0% Fabrication Rewrites</div>
                  </Link>

                  <Link
                    href="/career-roadmap"
                    className="p-3.5 rounded-xl bg-cyan-600/15 hover:bg-cyan-600/25 border border-cyan-500/30 text-left transition-all hover:scale-[1.02] space-y-1"
                  >
                    <div className="flex items-center justify-between text-cyan-300">
                      <Layers className="w-4 h-4" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs font-bold text-white">Career Roadmap</div>
                    <div className="text-[10px] text-slate-400">6-Week Milestone Plan</div>
                  </Link>

                  <Link
                    href="/career-coach"
                    className="p-3.5 rounded-xl bg-pink-600/15 hover:bg-pink-600/25 border border-pink-500/30 text-left transition-all hover:scale-[1.02] space-y-1"
                  >
                    <div className="flex items-center justify-between text-pink-300">
                      <Bot className="w-4 h-4" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-xs font-bold text-white">Ask Career Coach</div>
                    <div className="text-[10px] text-slate-400">Context-Aware AI Chat</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Quick Profile Update Pop-up Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-card rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto border border-white/10 p-6 sm:p-8 space-y-5 shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    Update Candidate Profile
                  </h2>
                  <span className="text-xs text-slate-400">Quickly update your target role, degree, and skills</span>
                </div>
              </div>

              <button
                onClick={() => setIsProfileModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {profileModalSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4" /> Profile updated successfully!
              </div>
            )}

            <form onSubmit={handleSaveQuickProfile} className="space-y-4 text-xs">
              {/* Target Role & Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Target Role / Designation</label>
                  <input
                    type="text"
                    value={profileFormData.target_role}
                    onChange={(e) => setProfileFormData({ ...profileFormData, target_role: e.target.value })}
                    placeholder="e.g. Software Engineer, Backend Developer..."
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Experience Level</label>
                  <select
                    value={profileFormData.experience_level}
                    onChange={(e) => setProfileFormData({ ...profileFormData, experience_level: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Entry">Entry Level / Student (0-2 years)</option>
                    <option value="Mid">Mid Level (2-5 years)</option>
                    <option value="Senior">Senior Level (5-8 years)</option>
                    <option value="Lead">Lead / Architect (8+ years)</option>
                  </select>
                </div>
              </div>

              {/* Education & College */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-semibold text-slate-300 block">Degree & Major</label>
                  <input
                    type="text"
                    value={profileFormData.education}
                    onChange={(e) => setProfileFormData({ ...profileFormData, education: e.target.value })}
                    placeholder="e.g. B.Tech in Computer Science"
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Grad Year</label>
                  <input
                    type="number"
                    value={profileFormData.graduation_year}
                    onChange={(e) => setProfileFormData({ ...profileFormData, graduation_year: e.target.value })}
                    placeholder="2025"
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 block">College / University Name</label>
                <input
                  type="text"
                  value={profileFormData.college}
                  onChange={(e) => setProfileFormData({ ...profileFormData, college: e.target.value })}
                  placeholder="e.g. Shri Vishnu Engineering College for Women, IIT, NIT..."
                  className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Technical Skills */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 block">
                  Core Technical Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={profileFormData.technical_skills}
                  onChange={(e) => setProfileFormData({ ...profileFormData, technical_skills: e.target.value })}
                  placeholder="e.g. Python, Java, React, SQL, Docker, Git..."
                  className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Career Goals */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 block">Career Aspirations</label>
                <textarea
                  rows={2}
                  value={profileFormData.career_goals}
                  onChange={(e) => setProfileFormData({ ...profileFormData, career_goals: e.target.value })}
                  placeholder="Describe your target career trajectory and technical aspirations..."
                  className="w-full p-3 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <Link
                  href="/profile"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="text-indigo-400 hover:text-indigo-300 font-semibold"
                >
                  Edit Full Profile (Links & Portfolios) →
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsProfileModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-semibold transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {savingProfile ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
