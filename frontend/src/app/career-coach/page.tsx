"use client";

import React, { useState, useEffect, useRef } from "react";
import { fetchApi } from "@/lib/api";
import ReactMarkdown from "react-markdown";
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  FileText, 
  Briefcase, 
  Loader2, 
  BookOpen,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export default function CareerCoachPage() {
  const [session, setSession] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<any | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initSession = async () => {
    try {
      setLoading(true);
      // Fetch latest analysis id if available
      const analyses = await fetchApi<any[]>("/analysis");
      let analysisId = null;
      if (analyses && analyses.length > 0) {
        analysisId = analyses[0].id;
        setActiveAnalysis(analyses[0]);
      }

      const sessionData = await fetchApi<any>("/chat/sessions", {
        method: "POST",
        body: JSON.stringify({ analysis_id: analysisId }),
      });

      setSession(sessionData);
      setMessages(sessionData.messages || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (contentToSend?: string) => {
    const text = contentToSend || input;
    if (!text.trim() || !session || sending) return;

    setInput("");
    setSending(true);

    // Optimistically add user message
    const tempUserMsg = {
      id: Date.now(),
      role: "user",
      content: text,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const assistantMsg = await fetchApi<any>(
        `/chat/sessions/${session.id}/messages`,
        {
          method: "POST",
          body: JSON.stringify({ content: text }),
        }
      );

      setMessages((prev) => [...prev.filter((m) => m.id !== tempUserMsg.id), tempUserMsg, assistantMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: `Sorry, I encountered an issue: ${err.message || "Please try again."}`,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const samplePrompts = [
    "What is stopping me from matching this job?",
    "What should I learn first?",
    "How can I improve my resume for this JD?",
    "Am I ready to apply?",
    "Explain why my match score is what it is."
  ];

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-140px)] space-y-4">
      {/* Header Context Pill */}
      <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-indigo-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              AI Career Coach
              <span className="text-[10px] px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 font-mono">
                Context-Grounded
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              {activeAnalysis
                ? `Active Context: ${activeAnalysis.resume_title} ↔ ${activeAnalysis.job_title} (${activeAnalysis.company})`
                : "General Career & Engineering Advisory"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Factual Grounding</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 glass-card rounded-2xl p-6 overflow-y-auto space-y-6">
        {messages.map((msg: any, idx: number) => {
          const isUser = msg.role === "user";

          return (
            <div
              key={idx}
              className={`flex gap-3.5 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 space-y-2 text-xs leading-relaxed ${
                  isUser
                    ? "bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-600/30 font-medium"
                    : "bg-slate-900/80 border border-slate-800 text-slate-200 rounded-bl-none"
                }`}
              >
                <div className="prose prose-invert prose-xs max-w-none prose-p:leading-relaxed prose-headings:text-white prose-strong:text-indigo-300 prose-ul:my-1 prose-li:my-0.5">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>

                {/* Evidence Citations */}
                {msg.citations?.length > 0 && (
                  <div className="pt-2 border-t border-slate-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">
                      Cited Analysis Evidence
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.citations.map((c: any, cIdx: number) => (
                        <span key={cIdx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                          {c.source}: {c.detail}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggested Followups */}
                {msg.suggested_followups?.length > 0 && idx === messages.length - 1 && (
                  <div className="pt-3 border-t border-slate-800 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 block">
                      Suggested Follow-Up Queries
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggested_followups.map((f: string, fIdx: number) => (
                        <button
                          key={fIdx}
                          onClick={() => handleSendMessage(f)}
                          className="text-[11px] bg-slate-800/80 hover:bg-slate-800 text-indigo-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700/80 transition-colors text-left"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {sending && (
          <div className="flex gap-3 justify-start items-center text-slate-400 text-xs">
            <div className="w-8 h-8 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-pink-400" />
              <span>Analyzing career context and calculating strategy...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            disabled={sending}
            onClick={() => handleSendMessage(p)}
            className="text-[11px] bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl border border-slate-800 whitespace-nowrap transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span>{p}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="glass-card rounded-2xl p-2.5 flex items-center gap-2 border border-slate-800"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything regarding your match score, missing skills, resume fixes, or interview readiness..."
          className="flex-1 px-4 py-2.5 bg-transparent text-white text-xs placeholder:text-slate-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={!input.trim() || sending}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-40 shadow-md shadow-indigo-600/30"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
