"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { 
  Briefcase, 
  ArrowLeft, 
  MapPin, 
  Clock, 
  GraduationCap, 
  CheckCircle2, 
  ListChecks, 
  Tag, 
  Loader2 
} from "lucide-react";

export default function JobDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [job, setJob] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchApi<any>(`/jobs/${id}`)
      .then((data) => setJob(data))
      .catch((err) => setError(err.message || "Failed to load job details."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="space-y-4">
        <Link href="/jobs" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error || "Job description not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/jobs"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">{job.title}</h1>
            <span className="text-xs text-indigo-400 font-semibold">{job.company || "Target Company"}</span>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-md shadow-indigo-600/30"
        >
          Compare in Dashboard
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-6 space-y-6">
        {/* Top Badges */}
        <div className="flex flex-wrap gap-3 pb-4 border-b border-slate-800 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
            <MapPin className="w-3.5 h-3.5 text-purple-400" /> {job.location || "Remote / Hybrid"}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-blue-400" /> {job.experience_requirements || "2+ years"}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> {job.education_requirements || "Bachelor's Degree"}
          </span>
        </div>

        {/* Required Skills */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Mandatory Required Skills ({job.required_skills?.length || 0})
          </h3>
          <div className="flex flex-wrap gap-2">
            {job.required_skills?.map((s: string, idx: number) => (
              <span key={idx} className="badge-strong text-xs font-semibold px-2.5 py-1 rounded-lg">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Preferred Skills */}
        {job.preferred_skills?.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Preferred & Bonus Skills ({job.preferred_skills.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.preferred_skills.map((s: string, idx: number) => (
                <span key={idx} className="badge-partial text-xs font-semibold px-2.5 py-1 rounded-lg">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Responsibilities */}
        {job.responsibilities?.length > 0 && (
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ListChecks className="w-3.5 h-3.5 text-indigo-400" /> Core Responsibilities ({job.responsibilities.length})
            </h3>
            <ul className="space-y-2 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
              {job.responsibilities.map((r: string, idx: number) => (
                <li key={idx} className="text-xs text-slate-200 list-disc list-inside leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Keywords */}
        {job.keywords?.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-400" /> Extracted ATS Keywords
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {job.keywords.map((kw: string, idx: number) => (
                <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px] font-mono border border-slate-700/60">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
