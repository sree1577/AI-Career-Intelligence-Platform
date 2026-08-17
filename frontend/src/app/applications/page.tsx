"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Kanban, 
  Plus, 
  Briefcase, 
  Building2, 
  Calendar, 
  DollarSign, 
  ExternalLink, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  X, 
  Edit2, 
  Trash2, 
  Sparkles, 
  Search,
  ArrowRight,
  Target
} from "lucide-react";

export type ApplicationStatus = "wishlist" | "applied" | "interviewing" | "offered" | "rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location?: string;
  salary?: string;
  url?: string;
  status: ApplicationStatus;
  appliedDate?: string;
  interviewDate?: string;
  notes?: string;
  matchScore?: number;
}

const DEFAULT_APPLICATIONS: JobApplication[] = [
  {
    id: "app-1",
    company: "Google",
    role: "Software Engineer II (Backend)",
    location: "Hyderabad / Hybrid",
    salary: "₹32L - ₹45L",
    url: "https://careers.google.com",
    status: "interviewing",
    appliedDate: "2026-08-01",
    interviewDate: "2026-08-20",
    notes: "Round 2 Technical: DSA & Distributed Systems design.",
    matchScore: 88,
  },
  {
    id: "app-2",
    company: "Microsoft",
    role: "Full Stack Engineer",
    location: "Bengaluru",
    salary: "₹28L - ₹38L",
    url: "https://careers.microsoft.com",
    status: "applied",
    appliedDate: "2026-08-10",
    notes: "Applied via employee referral. Resume tailored with 0% fabrication.",
    matchScore: 82,
  },
  {
    id: "app-3",
    company: "Stripe",
    role: "Backend Engineer - Payments",
    location: "Remote",
    salary: "$140k - $175k",
    url: "https://stripe.com/jobs",
    status: "wishlist",
    appliedDate: "",
    notes: "Need to brush up on idempotent API design and PostgreSQL concurrency.",
    matchScore: 79,
  },
  {
    id: "app-4",
    company: "Atlassian",
    role: "Software Developer",
    location: "Bengaluru / Remote",
    salary: "₹30L - ₹42L",
    url: "https://www.atlassian.com/company/careers",
    status: "offered",
    appliedDate: "2026-07-15",
    notes: "Offer received! Negotiating base salary and stock grants.",
    matchScore: 92,
  }
];

const COLUMNS: { id: ApplicationStatus; label: string; color: string; bg: string }[] = [
  { id: "wishlist", label: "Wishlist / Saved", color: "text-blue-400 border-blue-500/30", bg: "bg-blue-500/10" },
  { id: "applied", label: "Applied", color: "text-amber-400 border-amber-500/30", bg: "bg-amber-500/10" },
  { id: "interviewing", label: "Interviewing", color: "text-purple-400 border-purple-500/30", bg: "bg-purple-500/10" },
  { id: "offered", label: "Offer Received", color: "text-emerald-400 border-emerald-500/30", bg: "bg-emerald-500/10" },
  { id: "rejected", label: "Archived", color: "text-slate-400 border-slate-700", bg: "bg-slate-800/40" },
];

export default function ApplicationsTrackerPage() {
  const [apps, setApps] = useState<JobApplication[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<JobApplication | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<JobApplication>>({
    company: "",
    role: "",
    location: "Remote / Hybrid",
    salary: "",
    url: "",
    status: "wishlist",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    notes: "",
    matchScore: 85,
  });

  useEffect(() => {
    const saved = localStorage.getItem("career_ai_applications");
    if (saved) {
      try {
        setApps(JSON.parse(saved));
      } catch {
        setApps(DEFAULT_APPLICATIONS);
      }
    } else {
      setApps(DEFAULT_APPLICATIONS);
      localStorage.setItem("career_ai_applications", JSON.stringify(DEFAULT_APPLICATIONS));
    }
  }, []);

  const saveApps = (newApps: JobApplication[]) => {
    setApps(newApps);
    localStorage.setItem("career_ai_applications", JSON.stringify(newApps));
  };

  const handleOpenAddModal = (status: ApplicationStatus = "wishlist") => {
    setEditingApp(null);
    setFormData({
      company: "",
      role: "",
      location: "Remote / Hybrid",
      salary: "",
      url: "",
      status,
      appliedDate: new Date().toISOString().split("T")[0],
      interviewDate: "",
      notes: "",
      matchScore: 85,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (app: JobApplication) => {
    setEditingApp(app);
    setFormData({ ...app });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    saveApps(apps.filter((a) => a.id !== id));
  };

  const handleStatusChange = (id: string, newStatus: ApplicationStatus) => {
    saveApps(
      apps.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.company || !formData.role) return;

    if (editingApp) {
      saveApps(
        apps.map((a) =>
          a.id === editingApp.id
            ? ({ ...a, ...formData } as JobApplication)
            : a
        )
      );
    } else {
      const newApp: JobApplication = {
        id: `app-${Date.now()}`,
        company: formData.company || "",
        role: formData.role || "",
        location: formData.location || "Remote",
        salary: formData.salary || "",
        url: formData.url || "",
        status: (formData.status as ApplicationStatus) || "wishlist",
        appliedDate: formData.appliedDate || "",
        interviewDate: formData.interviewDate || "",
        notes: formData.notes || "",
        matchScore: formData.matchScore || 80,
      };
      saveApps([newApp, ...apps]);
    }
    setIsModalOpen(false);
  };

  const filteredApps = apps.filter(
    (a) =>
      a.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[11px] font-semibold uppercase tracking-wider mb-1">
            <Kanban className="w-3 h-3 text-indigo-400" />
            <span>Application Pipeline</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Job Application Tracker
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Track your job hunt pipeline, interview schedules, and match ratings in one central Kanban board.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search companies or roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 w-48 sm:w-64"
            />
          </div>

          <button
            onClick={() => handleOpenAddModal("wishlist")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Track New Job</span>
          </button>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
        {COLUMNS.map((col) => {
          const colApps = filteredApps.filter((a) => a.status === col.id);
          return (
            <div
              key={col.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 space-y-3 min-h-[500px] flex flex-col"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${col.color.split(" ")[0]}`}>
                    {col.label}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
                    {colApps.length}
                  </span>
                </div>
                <button
                  onClick={() => handleOpenAddModal(col.id)}
                  className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  title="Add card"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Cards List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[650px] pr-1">
                {colApps.map((app) => (
                  <div
                    key={app.id}
                    className="glass-card rounded-xl p-4 space-y-2.5 border border-slate-800 hover:border-indigo-500/40 transition-all hover:shadow-xl group"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {app.role}
                        </div>
                        <div className="text-[11px] text-slate-300 flex items-center gap-1 font-medium mt-0.5">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span>{app.company}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditModal(app)}
                          className="p-1 rounded text-slate-500 hover:text-slate-200 hover:bg-slate-800"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {app.matchScore && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                          {app.matchScore}% Fit
                        </span>
                      )}
                      {app.salary && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          {app.salary}
                        </span>
                      )}
                    </div>

                    {/* Interview Date Alert */}
                    {app.interviewDate && (
                      <div className="text-[10px] text-purple-300 bg-purple-500/15 border border-purple-500/30 px-2 py-1 rounded-lg flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-purple-400" />
                        <span>Interview: {app.interviewDate}</span>
                      </div>
                    )}

                    {/* Notes Snippet */}
                    {app.notes && (
                      <p className="text-[10px] text-slate-400 line-clamp-2 italic bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                        "{app.notes}"
                      </p>
                    )}

                    {/* Footer: Quick Move Selector & External link */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px]">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(app.id, e.target.value as ApplicationStatus)
                        }
                        className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-slate-300 text-[10px] focus:outline-none"
                      >
                        {COLUMNS.map((c) => (
                          <option key={c.id} value={c.id}>
                            Move → {c.label}
                          </option>
                        ))}
                      </select>

                      {app.url && (
                        <a
                          href={app.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-400 hover:text-indigo-300 p-1 flex items-center gap-0.5"
                          title="Open job link"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}

                {colApps.length === 0 && (
                  <div className="py-12 text-center text-[11px] text-slate-600 border-2 border-dashed border-slate-800 rounded-xl">
                    No applications here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-card rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-white/10 p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    {editingApp ? "Edit Job Application" : "Track New Job Application"}
                  </h2>
                  <span className="text-xs text-slate-400">Manage pipeline stage, interview dates, and notes</span>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Google, Amazon, Stripe..."
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Job Role / Designation *</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Senior Backend Engineer"
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Pipeline Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as ApplicationStatus })}
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  >
                    {COLUMNS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Salary / Comp</label>
                  <input
                    type="text"
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    placeholder="e.g. ₹30L or $150k"
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Match Score (%)</label>
                  <input
                    type="number"
                    value={formData.matchScore}
                    onChange={(e) => setFormData({ ...formData, matchScore: Number(e.target.value) })}
                    placeholder="85"
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Date Applied</label>
                  <input
                    type="date"
                    value={formData.appliedDate}
                    onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300 block">Next Interview Date</label>
                  <input
                    type="date"
                    value={formData.interviewDate}
                    onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 block">Job Posting Link / URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://careers.google.com/jobs/..."
                  className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 block">Interview Preparation Notes</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Round details, recruiter feedback, key focus areas..."
                  className="w-full p-3 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <span>{editingApp ? "Update Card" : "Add to Board"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
