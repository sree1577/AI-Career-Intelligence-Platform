"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api";
import { UploadCloud, FileText, Type, Loader2, ArrowLeft, Check } from "lucide-react";
import Link from "next/link";

export default function UploadResumePage() {
  const router = useRouter();
  const [mode, setMode] = useState<"file" | "text">("file");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      if (!title) {
        setTitle(selected.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setUploading(true);

    try {
      if (mode === "file") {
        if (!file) {
          throw new Error("Please select a PDF or DOCX file to upload.");
        }
        const formData = new FormData();
        formData.append("file", file);
        if (title) formData.append("title", title);

        const res = await fetchApi<any>("/resumes/upload", {
          method: "POST",
          body: formData,
        });
        router.push(`/resume/${res.id}`);
      } else {
        if (!rawText.trim()) {
          throw new Error("Please paste your resume text.");
        }
        const res = await fetchApi<any>("/resumes", {
          method: "POST",
          body: JSON.stringify({
            title: title || "My Resume (Pasted)",
            raw_text: rawText,
          }),
        });
        router.push(`/resume/${res.id}`);
      }
    } catch (err: any) {
      setError(err.message || "Failed to upload and parse resume.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/resume"
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Upload Resume</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Support for PDF and DOCX files with automatic structured information extraction.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {/* Mode Switcher */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 max-w-xs">
        <button
          type="button"
          onClick={() => setMode("file")}
          className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mode === "file" ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30" : "text-slate-400 hover:text-white"
          }`}
        >
          <UploadCloud className="w-3.5 h-3.5" /> PDF / DOCX
        </button>
        <button
          type="button"
          onClick={() => setMode("text")}
          className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mode === "text" ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30" : "text-slate-400 hover:text-white"
          }`}
        >
          <Type className="w-3.5 h-3.5" /> Paste Text
        </button>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 block">Resume Title / Label</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Senior Backend Engineer - 2026 Resume"
            className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {mode === "file" ? (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Resume File (PDF or DOCX)</label>
            <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500/60 rounded-2xl p-8 text-center bg-slate-900/40 transition-colors">
              <input
                type="file"
                id="resume-file"
                accept=".pdf,.docx,.doc"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="resume-file" className="cursor-pointer flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-indigo-400 hover:underline">
                    Click to browse
                  </span>{" "}
                  <span className="text-xs text-slate-400">or drag and drop your resume</span>
                </div>
                <span className="text-[10px] text-slate-500">PDF, DOCX up to 10MB</span>

                {file && (
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-medium">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{file.name} ({(file.size / 1024).toFixed(1)} KB)</span>
                  </div>
                )}
              </label>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Paste Resume Text</label>
            <textarea
              rows={12}
              required
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste the full text of your resume here..."
              className="w-full p-4 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs font-mono placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Parse & Save Resume</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
