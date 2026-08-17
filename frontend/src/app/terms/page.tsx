"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  CheckCircle2, 
  ArrowLeft, 
  Cpu, 
  AlertCircle,
  HelpCircle
} from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-12 px-6 bg-grid-pattern relative">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>Last Updated: August 2026</span>
          </div>
        </div>

        {/* Title Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            Legal & Compliance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Terms of Service & Privacy Policy
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Please read these terms and privacy commitments carefully before using the AI Career Intelligence Platform.
          </p>
        </div>

        {/* Section 1: Zero Fabrication & Truth Policy */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 border border-emerald-500/30 bg-emerald-950/10">
          <div className="flex items-center gap-3 text-emerald-400">
            <ShieldCheck className="w-6 h-6 flex-shrink-0" />
            <h2 className="text-lg font-bold text-white">1. Strict Zero-Fabrication & Ethical AI Policy</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The AI Career Intelligence Platform operates under an uncompromising <strong>0% Hallucination and Zero-Fabrication policy</strong>. Our AI engines (including local algorithms, Google Gemini, and OpenAI providers) are strictly instructed to:
          </p>
          <ul className="space-y-2 text-xs text-slate-300 list-disc list-inside pt-1">
            <li><strong>Never fabricate</strong> employment history, companies, dates, or false metrics.</li>
            <li><strong>Never falsely inject</strong> missing technical skills into your resume. Any skill required by a Job Description that is absent from your resume is classified as an actionable learning target in your <strong>Skill Gap Matrix</strong> and <strong>Career Roadmap</strong>.</li>
            <li>Only restyle and optimize genuine candidate experience using verified active action verbs, structural clarity, and Google XYZ impact formulas.</li>
          </ul>
        </div>

        {/* Section 2: Data Privacy & Document Storage */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 text-indigo-400">
            <Lock className="w-6 h-6 flex-shrink-0" />
            <h2 className="text-lg font-bold text-white">2. Data Privacy & Document Ownership</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We respect your career privacy. All uploaded documents (PDFs, DOCX files, and job descriptions) and generated intelligence reports remain <strong>100% your property</strong>:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
              <span className="font-bold text-white block">No Selling of Data</span>
              <p className="text-slate-400">We never sell, rent, or distribute your resume or personal details to third-party recruiters or advertising networks.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
              <span className="font-bold text-white block">User Deletion Rights</span>
              <p className="text-slate-400">You retain full authority to delete your resumes, job descriptions, and user profile at any time directly from your dashboard.</p>
            </div>
          </div>
        </div>

        {/* Section 3: ATS Score Estimates & Career Guidance Disclaimer */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 text-amber-400">
            <AlertCircle className="w-6 h-6 flex-shrink-0" />
            <h2 className="text-lg font-bold text-white">3. ATS Estimates & Advisory Disclaimer</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Our Applicant Tracking System (ATS) compatibility scores and Job Match percentages are calculated using weighted multi-factor mathematical models (evaluating technical skills, experience tenure, and keyword density). While these provide actionable benchmarks, hiring decisions remain at the sole discretion of the respective hiring companies.
          </p>
        </div>

        {/* Section 4: Security & API Keys */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 text-cyan-400">
            <Cpu className="w-6 h-6 flex-shrink-0" />
            <h2 className="text-lg font-bold text-white">4. API Key Security & Third-Party LLM Providers</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            If you provide custom Google Gemini or OpenAI API keys in the Settings page, your credentials are encrypted and stored in server environment memory only. They are never exposed to public client browser bundles or shared with other accounts.
          </p>
        </div>

        {/* Action Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 text-center transition-all hover:scale-105"
          >
            Accept & Return to Dashboard
          </Link>

          <p className="text-xs text-slate-500">
            Questions regarding terms? Click the "Need Help?" button on any screen.
          </p>
        </div>
      </div>
    </div>
  );
}
