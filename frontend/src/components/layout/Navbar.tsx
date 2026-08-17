"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AppLogo } from "@/components/common/AppLogo";
import { 
  Sparkles, 
  User as UserIcon, 
  LogOut, 
  ShieldCheck, 
  Bell
} from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center shadow-lg shadow-indigo-500/10 group-hover:scale-105 transition-transform p-1">
            <AppLogo size={32} />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 font-heading">
              AI Career Intelligence Platform
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Resources Portal Link */}
        <Link
          href="/resources"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-all hover:scale-105"
        >
          <span>DSA & System Design Hub</span>
        </Link>

        {/* Production Engine Status */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>AI Intelligence Engine Active</span>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 text-slate-200 text-sm transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-indigo-600/30 flex items-center justify-center text-indigo-300 font-semibold text-xs border border-indigo-500/40">
                {user.full_name ? user.full_name[0].toUpperCase() : user.email[0].toUpperCase()}
              </div>
              <span className="max-w-[140px] truncate text-xs font-medium text-slate-300">
                {user.full_name || user.email}
              </span>
            </Link>

            <button
              onClick={logout}
              title="Sign Out"
              className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 rounded-lg shadow-md shadow-indigo-600/30 transition-all hover:shadow-indigo-600/50"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
