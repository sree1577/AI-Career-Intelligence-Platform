"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { Briefcase, Plus, Trash2, Calendar, Eye, Loader2 } from "lucide-react";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const res = await fetchApi<any[]>("/jobs");
      setJobs(res);
    } catch (err: any) {
      setError(err.message || "Failed to load job descriptions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this job description?")) return;
    try {
      await fetchApi(`/jobs/${id}`, { method: "DELETE" });
      setJobs(jobs.filter((j) => j.id !== id));
    } catch (err: any) {
      alert(err.message || "Failed to delete job description.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-400" /> Target Job Descriptions
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Store and manage target job openings, extracted skills, and requirements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/jobs/search"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-colors"
          >
            <span>Job Portals & Hackathons</span>
          </Link>

          <Link
            href="/jobs/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" /> Add Job Description
          </Link>
        </div>
      </div>

      {/* Discovery Banner */}
      <div className="glass-card rounded-2xl p-4 border border-indigo-500/25 bg-gradient-to-r from-indigo-950/30 via-slate-900 to-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-slate-300 font-medium">Looking for active tech openings, Big Tech career pages, or Hackathons?</span>
        </div>
        <Link
          href="/jobs/search"
          className="text-xs text-cyan-400 hover:text-cyan-300 font-bold whitespace-nowrap"
        >
          Explore Job Search Directory →
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        </div>
      ) : jobs.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-4">
          <Briefcase className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No Job Descriptions Added</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Add your target job openings by pasting JD text or uploading a document to start intelligent matching.
          </p>
          <Link
            href="/jobs/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add Job Description
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((j) => (
            <div
              key={j.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 group hover:border-indigo-500/40 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight line-clamp-1">{j.title}</h3>
                      <span className="text-xs text-indigo-300 font-medium">{j.company || "Hiring Company"}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(j.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Job"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span className="bg-slate-800/80 px-2 py-0.5 rounded text-[11px] text-slate-300 font-mono">
                    {j.required_skills_count} Required Skills
                  </span>
                  <span className="bg-slate-800/80 px-2 py-0.5 rounded text-[11px] text-slate-300 font-mono uppercase">
                    {j.source_type}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(j.created_at).toLocaleDateString()}
                </span>

                <Link
                  href={`/jobs/${j.id}`}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" /> View Extracted
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
