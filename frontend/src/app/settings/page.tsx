"use client";

import React, { useState, useEffect } from "react";
import { fetchApi } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useTheme, ThemeName } from "@/context/ThemeContext";
import { 
  Settings, 
  Cpu, 
  Palette, 
  Zap, 
  Database, 
  Key, 
  Check, 
  Loader2, 
  ShieldCheck, 
  Sparkles,
  Sun,
  Moon,
  Flame,
  Radio,
  FileText,
  LogOut
} from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const [provider, setProvider] = useState("demo");
  const [apiKey, setApiKey] = useState("");
  const [hasApiKeySet, setHasApiKeySet] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApi<any>("/settings")
      .then((data) => {
        if (data) {
          setProvider(data.ai_provider || "demo");
          setHasApiKeySet(data.ai_api_key_set || false);
        }
      })
      .catch((err) => {
        console.error("Failed to load settings:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: any = {
        theme,
        ai_provider: provider,
      };
      if (apiKey.trim()) {
        payload.ai_api_key = apiKey.trim();
      }

      await fetchApi<any>("/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      if (apiKey.trim()) {
        setHasApiKeySet(true);
        setApiKey("");
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update settings.");
    } finally {
      setSaving(false);
    }
  };

  const themesList: { id: ThemeName; name: string; desc: string; colors: string; icon: any }[] = [
    {
      id: "obsidian",
      name: "Obsidian Slate",
      desc: "Default sleek deep cosmic dark with indigo and cyan glow",
      colors: "bg-[#030712] border-indigo-500",
      icon: Moon
    },
    {
      id: "cyberpunk",
      name: "Midnight Cyberpunk",
      desc: "Deep purple with neon cyan and electric violet accents",
      colors: "bg-[#0b0416] border-purple-500",
      icon: Sparkles
    },
    {
      id: "emerald",
      name: "Emerald Matrix",
      desc: "Deep forest dark with high-contrast glowing mint accents",
      colors: "bg-[#02140e] border-emerald-500",
      icon: Radio
    },
    {
      id: "crimson",
      name: "Sunset Crimson",
      desc: "Deep dark burgundy with sunset rose and amber accents",
      colors: "bg-[#140508] border-rose-500",
      icon: Flame
    },
    {
      id: "titanium",
      name: "Titanium Slate",
      desc: "Clean high-contrast titanium dark slate with sharp blue accents",
      colors: "bg-[#0f172a] border-blue-500",
      icon: Sun
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" /> System Settings & Preferences
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize your application theme, configure AI reasoning providers, and manage API keys.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <Check className="w-4 h-4" /> System settings and AI provider configuration updated successfully!
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {/* 1. Theme Customizer */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
          <Palette className="w-4 h-4 text-cyan-400" /> Application Theme & Styling
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {themesList.map((t) => {
            const isSelected = theme === t.id;
            const Icon = t.icon;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? "bg-indigo-600/20 border-indigo-500 ring-2 ring-indigo-500/40 shadow-lg"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isSelected ? "text-indigo-400" : "text-slate-500"}`} />
                    <span className="text-xs font-bold text-white">{t.name}</span>
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">{t.desc}</p>
                <div className={`w-full h-2 rounded-full ${t.colors} mt-1 border`}></div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. AI Reasoning Providers */}
      <form onSubmit={handleSave} className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
          <Cpu className="w-4 h-4 text-indigo-400" /> AI Intelligence Provider Engine
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setProvider("demo")}
            className={`p-4 rounded-xl border text-left space-y-1 transition-all ${
              provider === "demo"
                ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white flex items-center justify-between">
              <span>Built-in Engine</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">Free</span>
            </div>
            <div className="text-[10px] text-slate-400">Offline, NLP Heuristics & Deterministic Scoring</div>
          </button>

          <button
            type="button"
            onClick={() => setProvider("gemini")}
            className={`p-4 rounded-xl border text-left space-y-1 transition-all ${
              provider === "gemini"
                ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white flex items-center justify-between">
              <span>Google Gemini</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono">LLM</span>
            </div>
            <div className="text-[10px] text-slate-400">gemini-2.5-flash / Pro Live Reasoning</div>
          </button>

          <button
            type="button"
            onClick={() => setProvider("openai")}
            className={`p-4 rounded-xl border text-left space-y-1 transition-all ${
              provider === "openai"
                ? "bg-indigo-600/20 border-indigo-500 text-white shadow-lg"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white flex items-center justify-between">
              <span>OpenAI</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono">LLM</span>
            </div>
            <div className="text-[10px] text-slate-400">gpt-4o / gpt-4o-mini Live Models</div>
          </button>
        </div>

        {provider !== "demo" && (
          <div className="space-y-2 pt-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-indigo-400" />
                <span>{provider.toUpperCase()} API Key</span>
              </span>
              {hasApiKeySet && (
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <Check className="w-3 h-3" /> Key Stored in Environment
                </span>
              )}
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={hasApiKeySet ? "••••••••••••••••••••••••••••• (Leave blank to keep current key)" : `Paste your ${provider.toUpperCase()} API key here...`}
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs font-mono placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <span className="text-[10px] text-slate-500 block">
              Keys are securely encrypted and used server-side only for your resume parsing and coaching calls.
            </span>
          </div>
        )}

        {/* Database & Storage Diagnostics */}
        <div className="pt-4 border-t border-slate-800 space-y-3 text-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-blue-400" /> Database & System Architecture
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Relational Store</span>
              <span className="text-slate-200 font-mono">SQLite (Local Dev) / PostgreSQL (Prod)</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Storage Engine</span>
              <span className="text-slate-200 font-mono">LocalStorageProvider (./uploads)</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link
            href="/terms"
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
          >
            <FileText className="w-3.5 h-3.5" /> View Terms of Service & Privacy
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="py-2.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Save Settings</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* 3. Account Session & Logout Section */}
      <div className="glass-card rounded-2xl p-6 space-y-4 border border-rose-500/20 bg-rose-950/5">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
          <LogOut className="w-4 h-4 text-rose-400" /> Account Session & Security
        </h3>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-white">Signed in as</span>
            <div className="text-xs text-slate-300 font-mono flex items-center gap-2">
              <span>{user?.email || "Current User"}</span>
              {user?.full_name && <span className="text-slate-400">({user.full_name})</span>}
            </div>
            <p className="text-[11px] text-slate-500">End your active session and sign out of this device.</p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 hover:scale-105"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out / Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
