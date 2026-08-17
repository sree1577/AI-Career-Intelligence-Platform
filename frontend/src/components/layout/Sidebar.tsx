"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Target,
  Layers,
  Sparkles,
  Map,
  HelpCircle,
  Bot,
  User,
  Settings,
  PlusCircle,
  BookOpen,
  Compass,
  Kanban
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard" && pathname === "/dashboard") return true;
    if (path !== "/dashboard" && pathname.startsWith(path)) return true;
    return false;
  };

  const navItemClass = (active: boolean) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
      active
        ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 font-semibold"
        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
    }`;

  return (
    <aside className="w-64 flex-shrink-0 min-h-[calc(100vh-61px)] bg-[#0c121e]/90 border-r border-slate-800/80 p-4 flex flex-col justify-between">
      <div className="space-y-6">
        {/* Dashboard */}
        <div>
          <Link href="/dashboard" className={navItemClass(isActive("/dashboard"))}>
            <LayoutDashboard className="w-4 h-4 text-indigo-400" />
            <span>Dashboard</span>
          </Link>
        </div>

        {/* Resumes */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Resume
          </div>
          <Link href="/resume" className={navItemClass(isActive("/resume") && pathname !== "/resume/upload")}>
            <FileText className="w-4 h-4 text-blue-400" />
            <span>My Resumes</span>
          </Link>
          <Link href="/resume/upload" className={navItemClass(pathname === "/resume/upload")}>
            <PlusCircle className="w-4 h-4 text-slate-400" />
            <span>Upload Resume</span>
          </Link>
        </div>

        {/* Job Descriptions & Opportunities */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Job Opportunities
          </div>
          <Link href="/applications" className={navItemClass(isActive("/applications"))}>
            <Kanban className="w-4 h-4 text-emerald-400" />
            <span>Application Tracker</span>
          </Link>
          <Link href="/jobs/search" className={navItemClass(isActive("/jobs/search"))}>
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Job Search & Portals</span>
          </Link>
          <Link href="/jobs" className={navItemClass(pathname === "/jobs")}>
            <Briefcase className="w-4 h-4 text-purple-400" />
            <span>My Target Jobs</span>
          </Link>
          <Link href="/jobs/new" className={navItemClass(pathname === "/jobs/new")}>
            <PlusCircle className="w-4 h-4 text-slate-400" />
            <span>Add Job Description</span>
          </Link>
        </div>

        {/* Career Analysis */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Career Analysis
          </div>
          <Link href="/analysis/latest" className={navItemClass(isActive("/analysis"))}>
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Match Analysis</span>
          </Link>
          <Link href="/skill-gap" className={navItemClass(isActive("/skill-gap"))}>
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Skill Gap</span>
          </Link>
          <Link href="/resume/improve" className={navItemClass(isActive("/resume/improve"))}>
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Resume Optimization</span>
          </Link>
        </div>

        {/* Preparation & Roadmap */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Preparation
          </div>
          <Link href="/career-roadmap" className={navItemClass(isActive("/career-roadmap"))}>
            <Map className="w-4 h-4 text-cyan-400" />
            <span>Career Roadmap</span>
          </Link>
          <Link href="/interview" className={navItemClass(isActive("/interview"))}>
            <HelpCircle className="w-4 h-4 text-violet-400" />
            <span>Interview Prep</span>
          </Link>
        </div>

        {/* Learning Hub & Resources */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Learning & Portals
          </div>
          <Link href="/resources" className={navItemClass(isActive("/resources"))}>
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>DSA & Interview Hub</span>
          </Link>
        </div>

        {/* AI Career Coach */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            AI Assistant
          </div>
          <Link href="/career-coach" className={navItemClass(isActive("/career-coach"))}>
            <Bot className="w-4 h-4 text-pink-400" />
            <span>AI Career Coach</span>
          </Link>
        </div>
      </div>

      {/* Profile & Settings Footer */}
      <div className="pt-4 border-t border-slate-800/80 space-y-1">
        <Link href="/profile" className={navItemClass(isActive("/profile"))}>
          <User className="w-4 h-4 text-slate-400" />
          <span>My Profile</span>
        </Link>
        <Link href="/settings" className={navItemClass(isActive("/settings"))}>
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
