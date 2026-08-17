"use client";

import React, { useState } from "react";
import { 
  HelpCircle, 
  X, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  FileText, 
  Target, 
  ShieldCheck, 
  MessageSquare, 
  Check, 
  Send,
  BookOpen
} from "lucide-react";
import Link from "next/link";

export function HelpModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [feedback, setFeedback] = useState("");
  const [sentFeedback, setSentFeedback] = useState(false);

  const faqs = [
    {
      q: "How does the ATS & Job Match Score calculation work?",
      a: "The system executes a weighted multi-factor formula evaluating 6 distinct dimensions: Technical Skills (30%), Experience & Ownership (20%), Responsibilities Alignment (20%), Projects (10%), Keywords Density (10%), and Education (10%). The ATS score estimates automated filtering rank based on section clarity and keyword coverage."
    },
    {
      q: "What is the 0% AI Fabrication Safety Policy?",
      a: "Our optimization engine guarantees strictly zero hallucinations. It will NEVER invent metrics, fake companies, or technologies not present in your uploaded resume. Missing JD skills are routed to your Career Roadmap rather than falsely inserted into your resume."
    },
    {
      q: "Which file formats are supported for Resumes and Job Descriptions?",
      a: "We support both PDF (.pdf) and Microsoft Word (.docx) files up to 10MB, as well as direct copy-pasting for Job Descriptions."
    },
    {
      q: "How do I practice interview questions and save my answers?",
      a: "Navigate to the 'Interview Prep' tab. You can filter by category (DSA, System Design, Behavioral, Resume-based), type your answers into the practice box, save them, and reveal expert model frameworks."
    },
    {
      q: "How do I switch AI providers or use Google Gemini / OpenAI?",
      a: "Go to Settings in the sidebar, select Google Gemini or OpenAI, paste your API key, and click Save Settings. All analysis, chat, and rewrites will then run on live frontier models."
    }
  ];

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSentFeedback(true);
    setFeedback("");
    setTimeout(() => setSentFeedback(false), 3500);
  };

  return (
    <>
      {/* Floating Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-xl shadow-indigo-600/30 transition-all hover:scale-110 flex items-center gap-2 group"
        title="Help & Support"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="text-xs font-bold hidden sm:inline pr-1">Need Help?</span>
      </button>

      {/* Modal Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-card rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl relative">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    Help & Career Intelligence Guide
                  </h2>
                  <span className="text-xs text-slate-400">Platform assistance, FAQs, and support</span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick 4-Step Walkthrough */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> 4-Step Quick Start
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-indigo-400 font-bold">1. Upload</span>
                  <p className="text-[11px] text-slate-400">Upload your PDF/DOCX resume</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-purple-400 font-bold">2. Add JD</span>
                  <p className="text-[11px] text-slate-400">Paste your target job description</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-emerald-400 font-bold">3. Analyze</span>
                  <p className="text-[11px] text-slate-400">View 6-factor match & skill gaps</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-cyan-400 font-bold">4. Optimize</span>
                  <p className="text-[11px] text-slate-400">Get 0% fabrication rewrites</p>
                </div>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Frequently Asked Questions
              </h3>
              <div className="space-y-2 text-xs">
                {faqs.map((faq, idx) => {
                  const isExpanded = activeFaq === idx;

                  return (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-900/70 border border-slate-800 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setActiveFaq(isExpanded ? null : idx)}
                        className="w-full p-3.5 text-left font-semibold text-white flex items-center justify-between gap-3 hover:bg-slate-800/50 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="px-3.5 pb-3.5 text-slate-300 leading-relaxed border-t border-slate-800/80 pt-2.5">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resources Link & Feedback Box */}
            <div className="pt-3 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <Link
                  href="/resources"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Explore DSA & System Design Resources Hub →
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Terms & Privacy
                </Link>
              </div>

              <form onSubmit={handleSendFeedback} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Send Us a Feedback / Feature Request</span>
                </label>
                {sentFeedback ? (
                  <div className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-medium flex items-center gap-2">
                    <Check className="w-4 h-4" /> Thank you! Your feedback has been received.
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Have a question or request a new feature?"
                      className="flex-1 px-3.5 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      disabled={!feedback.trim()}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all disabled:opacity-40 flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" /> Send
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
