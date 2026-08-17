"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { 
  Map, 
  CheckCircle2, 
  CircleDashed, 
  Clock, 
  Sparkles, 
  FolderGit2, 
  BookOpen, 
  ArrowRight, 
  Loader2 
} from "lucide-react";

export default function CareerRoadmapPage() {
  const [roadmaps, setRoadmaps] = useState<any[]>([]);
  const [activeRoadmap, setActiveRoadmap] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadRoadmaps = async () => {
    try {
      setLoading(true);
      const res = await fetchApi<any[]>("/roadmap");
      setRoadmaps(res);
      if (res && res.length > 0) {
        setActiveRoadmap(res[0]);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load career roadmaps.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoadmaps();
  }, []);

  const handleStatusChange = async (itemId: number, newStatus: string) => {
    setUpdatingId(itemId);
    try {
      const updatedItem = await fetchApi<any>(`/roadmap/items/${itemId}`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });

      if (activeRoadmap) {
        const newItems = activeRoadmap.items.map((it: any) =>
          it.id === itemId ? updatedItem : it
        );
        setActiveRoadmap({ ...activeRoadmap, items: newItems });
      }
    } catch (err: any) {
      alert(err.message || "Failed to update item status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !activeRoadmap) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center space-y-4">
        <Map className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-base font-bold text-white">No Career Roadmap Generated Yet</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Run an analysis on your resume and target job description to automatically generate a step-by-step 6-week career roadmap.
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

  const completedCount = activeRoadmap.items?.filter((it: any) => it.status === "Completed").length || 0;
  const totalCount = activeRoadmap.items?.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Map className="w-6 h-6 text-cyan-400" /> Personalized Career Roadmap
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Targeting: <span className="text-white font-semibold">{activeRoadmap.target_role}</span> • {activeRoadmap.total_weeks} Weeks Mastery Program
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-right">
            <span className="text-xs font-bold text-white block">{progressPercent}% Completed</span>
            <span className="text-[10px] text-slate-400">{completedCount} of {totalCount} Milestones</span>
          </div>
          <div className="w-16 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {activeRoadmap.summary && (
        <div className="glass-card rounded-2xl p-4 text-xs text-slate-300 bg-indigo-950/20 border-indigo-500/20 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0" />
          <p>{activeRoadmap.summary}</p>
        </div>
      )}

      {/* Milestone Cards */}
      <div className="space-y-4">
        {activeRoadmap.items?.map((item: any) => {
          const isCompleted = item.status === "Completed";
          const isInProgress = item.status === "In Progress";

          return (
            <div
              key={item.id}
              className={`glass-card rounded-2xl p-5 space-y-4 border transition-all ${
                isCompleted
                  ? "border-emerald-500/30 bg-emerald-950/10"
                  : isInProgress
                  ? "border-indigo-500/40 bg-indigo-950/15"
                  : "border-slate-800"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-xs font-bold font-mono text-cyan-300">
                    W{item.week_number}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight">{item.skill_or_topic}</h3>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">
                      {item.priority} Priority Milestone
                    </span>
                  </div>
                </div>

                {/* Status Toggle Buttons */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
                  {["Not Started", "In Progress", "Completed"].map((st) => (
                    <button
                      key={st}
                      disabled={updatingId === item.id}
                      onClick={() => handleStatusChange(item.id, st)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                        item.status === st
                          ? st === "Completed"
                            ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                            : st === "In Progress"
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                            : "bg-slate-700 text-slate-200"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rationale & Actionable Project */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2 bg-slate-900/40 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Strategic Relevance
                  </span>
                  <p className="text-slate-300 leading-relaxed">{item.reason}</p>
                </div>

                {item.actionable_project && (
                  <div className="space-y-2 bg-indigo-950/20 p-3.5 rounded-xl border border-indigo-500/20">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 flex items-center gap-1">
                      <FolderGit2 className="w-3.5 h-3.5" /> Actionable Capstone Project
                    </span>
                    <p className="text-slate-200 leading-relaxed">{item.actionable_project}</p>
                  </div>
                )}
              </div>

              {/* Learning Resources */}
              {item.learning_resources?.length > 0 && (
                <div className="pt-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1 mb-1.5">
                    <BookOpen className="w-3 h-3" /> Recommended Curated Resources
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.learning_resources.map((res: string, rIdx: number) => (
                      <span key={rIdx} className="text-[11px] bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700">
                        • {res}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
