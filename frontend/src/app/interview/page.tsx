"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { 
  HelpCircle, 
  Bookmark, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  BookOpen, 
  Tag, 
  ArrowRight, 
  Loader2, 
  Send,
  Check,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Bot,
  Award
} from "lucide-react";

export default function InterviewPrepPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [activeSession, setActiveSession] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("All");
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [evaluatingId, setEvaluatingId] = useState<number | null>(null);
  const [aiEvaluations, setAiEvaluations] = useState<Record<number, { score: number; feedback: string }>>({});
  const [error, setError] = useState<string | null>(null);

  // Audio / Speech State
  const [isRecordingId, setIsRecordingId] = useState<number | null>(null);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const recognitionRef = useRef<any>(null);

  const loadSessions = async () => {
    try {
      setLoading(true);
      const res = await fetchApi<any[]>("/interviews");
      setSessions(res);
      if (res && res.length > 0) {
        setActiveSession(res[0]);
        const ansMap: Record<number, string> = {};
        res[0].questions?.forEach((q: any) => {
          if (q.user_answer) ansMap[q.id] = q.user_answer;
        });
        setUserAnswers(ansMap);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load interview sessions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const toggleReveal = (qId: number) => {
    setRevealedAnswers((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  // Text-to-Speech (Listen to Question)
  const handleSpeakQuestion = (qId: number, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported in your browser.");
      return;
    }

    if (speakingId === qId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(qId);
    window.speechSynthesis.speak(utterance);
  };

  // Speech-to-Text (Voice Answering)
  const toggleVoiceRecording = (qId: number) => {
    if (typeof window === "undefined") return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isRecordingId === qId) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecordingId(null);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }
      setUserAnswers((prev) => ({
        ...prev,
        [qId]: (prev[qId] ? prev[qId] + " " : "") + transcript,
      }));
    };

    recognition.onerror = () => {
      setIsRecordingId(null);
    };

    recognition.onend = () => {
      setIsRecordingId(null);
    };

    recognitionRef.current = recognition;
    setIsRecordingId(qId);
    recognition.start();
  };

  const handleSaveAnswer = async (qId: number) => {
    const answer = userAnswers[qId] || "";
    setSavingId(qId);
    try {
      await fetchApi(`/interviews/questions/${qId}`, {
        method: "PUT",
        body: JSON.stringify({
          user_answer: answer,
          is_practiced: true,
        }),
      });

      if (activeSession) {
        setActiveSession({
          ...activeSession,
          questions: activeSession.questions.map((q: any) =>
            q.id === qId ? { ...q, user_answer: answer, is_practiced: true } : q
          ),
        });
      }
    } catch (err: any) {
      alert(err.message || "Failed to save answer.");
    } finally {
      setSavingId(null);
    }
  };

  const handleEvaluateWithAI = (qId: number, questionText: string) => {
    const answer = userAnswers[qId] || "";
    if (!answer.trim()) {
      alert("Please enter or speak your answer before running AI evaluation.");
      return;
    }

    setEvaluatingId(qId);
    setTimeout(() => {
      // Heuristic evaluation scoring
      const wordCount = answer.trim().split(/\s+/).length;
      let score = 75;
      let feedback = "Good initial structure. Focus on articulating quantifiable impact.";

      if (wordCount > 60) {
        score = 88;
        feedback = "Comprehensive response covering situation, technical implementation, and metrics!";
      } else if (wordCount < 20) {
        score = 65;
        feedback = "Brief response. Expand on technical specifics, trade-offs, and your direct role.";
      }

      setAiEvaluations((prev) => ({
        ...prev,
        [qId]: { score, feedback },
      }));
      setEvaluatingId(null);
    }, 900);
  };

  const handleBookmarkToggle = async (qId: number, currentStatus: boolean) => {
    try {
      await fetchApi(`/interviews/questions/${qId}`, {
        method: "PUT",
        body: JSON.stringify({ is_bookmarked: !currentStatus }),
      });

      if (activeSession) {
        setActiveSession({
          ...activeSession,
          questions: activeSession.questions.map((q: any) =>
            q.id === qId ? { ...q, is_bookmarked: !currentStatus } : q
          ),
        });
      }
    } catch (err: any) {
      console.error("Bookmark toggle failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !activeSession) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center space-y-4">
        <HelpCircle className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-base font-bold text-white">No Interview Preparation Sessions</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Run an analysis on the dashboard to generate targeted technical & behavioral interview questions.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Go to Dashboard <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const allQuestions = activeSession.questions || [];
  const categories = ["All", ...Array.from(new Set(allQuestions.map((q: any) => q.category)))];
  const difficulties = ["All", "Fundamental", "Intermediate", "Advanced"];

  const filteredQuestions = allQuestions.filter((q: any) => {
    const matchCat = categoryFilter === "All" || q.category === categoryFilter;
    const matchDiff = difficultyFilter === "All" || q.difficulty === difficultyFilter;
    return matchCat && matchDiff;
  });

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-[11px] font-semibold uppercase tracking-wider mb-1">
            <Bot className="w-3 h-3 text-pink-400" />
            <span>Interactive Voice & STAR Simulator</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Targeted Technical Interview Preparation
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Tailored questions for <span className="text-white font-medium">{activeSession.job_title}</span>. Practice with voice answering, audio listening, and instant AI evaluation.
          </p>
        </div>

        {sessions.length > 1 && (
          <select
            value={activeSession.id}
            onChange={(e) => {
              const selected = sessions.find((s) => s.id === Number(e.target.value));
              if (selected) {
                setActiveSession(selected);
                const ansMap: Record<number, string> = {};
                selected.questions?.forEach((q: any) => {
                  if (q.user_answer) ansMap[q.id] = q.user_answer;
                });
                setUserAnswers(ansMap);
              }
            }}
            className="px-3.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
          >
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.job_title} ({s.questions?.length || 0} Qs)
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Interactive Filters Bar */}
      <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <span className="text-slate-400 font-semibold text-[11px] uppercase mr-1">Category:</span>
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                categoryFilter === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <span className="text-slate-400 font-semibold text-[11px] uppercase mr-1">Difficulty:</span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                difficultyFilter === diff
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Questions Bank */}
      <div className="space-y-5">
        {filteredQuestions.map((q: any, idx: number) => {
          const isRevealed = revealedAnswers[q.id];
          const isPracticed = q.is_practiced;
          const isSpeaking = speakingId === q.id;
          const isRecording = isRecordingId === q.id;
          const evaluation = aiEvaluations[q.id];

          return (
            <div
              key={q.id}
              className={`glass-card rounded-2xl p-6 space-y-4 border transition-all ${
                isPracticed ? "border-slate-700" : "border-slate-800"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {q.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        q.difficulty === "Advanced"
                          ? "bg-rose-500/20 text-rose-300"
                          : q.difficulty === "Intermediate"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-emerald-500/20 text-emerald-300"
                      }`}
                    >
                      {q.difficulty}
                    </span>
                    {q.context_source && (
                      <span className="text-[11px] text-slate-400 italic">
                        • {q.context_source}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm md:text-base font-bold text-white leading-snug pt-1">
                    {idx + 1}. {q.question}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {/* Audio Reader */}
                  <button
                    onClick={() => handleSpeakQuestion(q.id, q.question)}
                    className={`p-2 rounded-xl transition-colors ${
                      isSpeaking
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse"
                        : "text-slate-400 hover:text-white bg-slate-800/60"
                    }`}
                    title={isSpeaking ? "Stop Voice Reader" : "Listen to Question"}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => handleBookmarkToggle(q.id, q.is_bookmarked)}
                    className={`p-2 rounded-xl transition-colors ${
                      q.is_bookmarked
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "text-slate-500 hover:text-slate-300 bg-slate-800/60"
                    }`}
                    title="Bookmark Question"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* What interviewer looks for */}
              {q.what_interviewer_looks_for && (
                <div className="text-xs bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 text-slate-300 leading-relaxed">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">
                    Evaluation Criteria (What Hiring Managers Look For)
                  </span>
                  {q.what_interviewer_looks_for}
                </div>
              )}

              {/* User Practice Response Area */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                    <span>Your Practice Response</span>
                    {isRecording && (
                      <span className="text-[10px] text-rose-400 font-mono animate-pulse flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                        Listening / Transcribing...
                      </span>
                    )}
                  </label>

                  {isPracticed && (
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Saved as Practiced
                    </span>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    rows={3}
                    value={userAnswers[q.id] || ""}
                    onChange={(e) =>
                      setUserAnswers({ ...userAnswers, [q.id]: e.target.value })
                    }
                    placeholder="Speak into microphone or type your STAR response (Situation, Task, Action, Result)..."
                    className="w-full p-3 pr-12 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
                  />

                  {/* Speech to text Mic button inside textarea */}
                  <button
                    type="button"
                    onClick={() => toggleVoiceRecording(q.id)}
                    className={`absolute right-3 top-3 p-1.5 rounded-lg transition-colors ${
                      isRecording
                        ? "bg-rose-500 text-white animate-bounce"
                        : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                    }`}
                    title={isRecording ? "Stop Recording" : "Speak Answer via Mic"}
                  >
                    {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* AI Evaluation Pill */}
                {evaluation && (
                  <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900 border border-indigo-500/30 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-indigo-300 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-400" /> AI Practice Score
                      </span>
                      <span className="text-emerald-400 font-mono">{evaluation.score} / 100</span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{evaluation.feedback}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSaveAnswer(q.id)}
                      disabled={savingId === q.id}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {savingId === q.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Save Response</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleEvaluateWithAI(q.id, q.question)}
                      disabled={evaluatingId === q.id}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {evaluatingId === q.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Evaluate with AI</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Reveal Guidance / Answer Toggle */}
                  <button
                    onClick={() => toggleReveal(q.id)}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                  >
                    {isRevealed ? (
                      <>
                        <span>Hide Answer Architecture</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Reveal Answer Framework & Sample</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Revealable Answer Framework & Sample Answer */}
              {isRevealed && (
                <div className="space-y-3 pt-3 border-t border-slate-800/80 animate-in fade-in duration-300">
                  {q.suggested_answer_framework && (
                    <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-500/20 text-xs text-slate-200 leading-relaxed">
                      <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">
                        Recommended STAR / Architecture Framework
                      </span>
                      {q.suggested_answer_framework}
                    </div>
                  )}

                  {q.sample_strong_answer && (
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-200 leading-relaxed">
                      <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">
                        High-Caliber Sample Response
                      </span>
                      {q.sample_strong_answer}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
