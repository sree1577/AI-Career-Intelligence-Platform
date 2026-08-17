"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api";
import { Briefcase, UploadCloud, Type, Loader2, ArrowLeft, Check, Globe, Link2, Sparkles } from "lucide-react";
import Link from "next/link";

export default function NewJobPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"text" | "file" | "url">("text");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("Remote / Hybrid");
  const [rawText, setRawText] = useState("");
  const [jobUrl, setJobUrl] = useState("");
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [urlFetchSuccess, setUrlFetchSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      if (!title) {
        setTitle(selected.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleFetchUrl = async () => {
    if (!jobUrl.trim()) return;
    setError(null);
    setFetchingUrl(true);
    setUrlFetchSuccess(false);

    try {
      const res = await fetchApi<any>("/jobs/scrape", {
        method: "POST",
        body: JSON.stringify({ url: jobUrl.trim() }),
      });

      if (res.title && !title) {
        setTitle(res.title);
      }
      if (res.raw_text) {
        setRawText(res.raw_text);
        setUrlFetchSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || "Failed to auto-fetch from URL. Please copy and paste the text.");
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      if (mode === "text" || mode === "url") {
        if (!rawText.trim()) throw new Error("Please provide the job description text.");
        const res = await fetchApi<any>("/jobs", {
          method: "POST",
          body: JSON.stringify({
            title: title || "Software Engineer",
            company: company || "Target Company",
            location,
            raw_text: rawText,
          }),
        });
        router.push(`/jobs/${res.id}`);
      } else {
        if (!file) throw new Error("Please select a PDF or DOCX file.");
        const formData = new FormData();
        formData.append("file", file);
        if (title) formData.append("title", title);
        if (company) formData.append("company", company);

        const res = await fetchApi<any>("/jobs/upload", {
          method: "POST",
          body: formData,
        });
        router.push(`/jobs/${res.id}`);
      }
    } catch (err: any) {
      setError(err.message || "Failed to process job description.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/jobs"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-400" /> Add Target Job Description
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Provide the job requirements via URL, pasted text, or file upload to run AI match intelligence.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {/* Input Mode Selector */}
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setMode("text")}
          className={`p-4 rounded-xl border flex items-center justify-center gap-2.5 text-xs font-semibold transition-all ${
            mode === "text"
              ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
          }`}
        >
          <Type className="w-4 h-4 text-indigo-400" />
          <span>Paste Text</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("url")}
          className={`p-4 rounded-xl border flex items-center justify-center gap-2.5 text-xs font-semibold transition-all ${
            mode === "url"
              ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
          }`}
        >
          <Globe className="w-4 h-4 text-cyan-400" />
          <span>Auto-Fetch URL</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("file")}
          className={`p-4 rounded-xl border flex items-center justify-center gap-2.5 text-xs font-semibold transition-all ${
            mode === "file"
              ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
              : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
          }`}
        >
          <UploadCloud className="w-4 h-4 text-purple-400" />
          <span>Upload File</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-5">
        {/* Job Title & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Job Role / Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Backend Engineer"
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Company Name</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google, Amazon, Stripe..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Mode: URL Auto Scraper */}
        {mode === "url" && (
          <div className="space-y-3 p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30">
            <label className="text-xs font-bold text-white flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-cyan-400" /> Paste Job Posting URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                placeholder="https://jobs.lever.co/... or https://boards.greenhouse.io/..."
                className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
              />
              <button
                type="button"
                onClick={handleFetchUrl}
                disabled={fetchingUrl || !jobUrl.trim()}
                className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all disabled:opacity-40 flex items-center gap-1.5 whitespace-nowrap shadow-md shadow-cyan-600/20"
              >
                {fetchingUrl ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auto Fetch</span>
                  </>
                )}
              </button>
            </div>
            {urlFetchSuccess && (
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                <Check className="w-3.5 h-3.5" /> Job requirements successfully extracted from URL!
              </div>
            )}
          </div>
        )}

        {/* Text Area Content */}
        {(mode === "text" || mode === "url") && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Job Description & Requirements *</span>
              <span className="text-[10px] text-slate-500">Include skills, qualifications & responsibilities</span>
            </label>
            <textarea
              rows={10}
              required
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste the full job description text here (Overview, Required Skills, Responsibilities, Qualifications)..."
              className="w-full p-4 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono leading-relaxed"
            />
          </div>
        )}

        {/* File Upload Area */}
        {mode === "file" && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Upload JD File (PDF or DOCX)</label>
            <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500/60 rounded-2xl p-8 text-center transition-colors bg-slate-900/40">
              <input
                type="file"
                id="jd-file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="jd-file" className="cursor-pointer flex flex-col items-center gap-3">
                <UploadCloud className="w-8 h-8 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-200">
                  {file ? file.name : "Click to browse or drop your JD file here"}
                </span>
                <span className="text-[10px] text-slate-500">Supported formats: .pdf, .docx (Max 10MB)</span>
              </label>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Save & Extract Requirements</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
