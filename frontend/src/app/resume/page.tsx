"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { FileText, Plus, Trash2, Calendar, Eye, Loader2, Sparkles, Edit3 } from "lucide-react";

export default function ResumesPage() {
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadResumes = async () => {
    try {
      setLoading(true);
      const res = await fetchApi<any[]>("/resumes");
      setResumes(res);
    } catch (err: any) {
      setError(err.message || "Failed to load resumes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this resume?")) return;
    try {
      await fetchApi(`/resumes/${id}`, { method: "DELETE" });
      setResumes(resumes.filter((r) => r.id !== id));
    } catch (err: any) {
      alert(err.message || "Failed to delete resume.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" /> My Resumes
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage your uploaded PDF/DOCX resumes, view structured data, and edit profile details.
          </p>
        </div>

        <Link
          href="/resume/upload"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" /> Upload New Resume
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
      ) : resumes.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-4">
          <FileText className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No Resumes Uploaded</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Upload your first resume in PDF or DOCX format to start comparing against job descriptions.
          </p>
          <Link
            href="/resume/upload"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Upload Resume
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resumes.map((r) => (
            <div
              key={r.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 group hover:border-indigo-500/40 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight line-clamp-1">{r.title}</h3>
                      <span className="text-[10px] text-slate-400 uppercase font-mono">{r.file_type || "PDF"}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(r.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Resume"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {r.parsed_summary && (
                  <p className="text-xs text-slate-400 line-clamp-2 mt-3 leading-relaxed">
                    {r.parsed_summary}
                  </p>
                )}

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                  <span className="bg-slate-800/80 px-2 py-0.5 rounded text-[11px] text-slate-300 font-mono">
                    {r.skills_count} Skills
                  </span>
                  <span className="bg-slate-800/80 px-2 py-0.5 rounded text-[11px] text-slate-300 font-mono">
                    {r.experience_count} Roles
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(r.created_at).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/resume/${r.id}?edit=true`}
                    className="text-xs font-semibold text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <Link
                    href={`/resume/${r.id}`}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
