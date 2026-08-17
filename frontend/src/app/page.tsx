"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AppLogo } from "@/components/common/AppLogo";
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle,
  HelpCircle, 
  Map, 
  Bot, 
  Zap, 
  TrendingUp, 
  Check, 
  Lock, 
  Activity,
  ArrowUp,
  ChevronDown,
  Menu,
  X
} from "lucide-react";

export default function LandingPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"match" | "gaps" | "rewrite" | "roadmap">("match");
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Smooth scroll handler with offset for sticky navbar
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "hero" || id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Scroll listener for progress bar, active section, and back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate reading progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      // 2. Show/hide scroll to top button
      if (window.scrollY > 380) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // 3. Detect active section (ScrollSpy)
      const sections = ["hero", "live-preview", "how-it-works", "features", "comparison", "cta"];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        if (sectionId === "hero") {
          if (window.scrollY < 300) {
            setActiveSection("hero");
            break;
          }
        } else {
          const el = document.getElementById(sectionId);
          if (el && el.offsetTop <= scrollPosition) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="hero" className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 z-[100] transition-all duration-150 ease-out shadow-[0_0_12px_rgba(99,102,241,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-radial-gradient pointer-events-none -z-10" />
      <div className="absolute top-[600px] right-0 w-[600px] h-[600px] bg-radial-spotlight pointer-events-none -z-10" />

      {/* Floating Modern Header */}
      <header className="sticky top-4 z-50 w-full max-w-6xl mx-auto px-4">
        <div className="glass-panel rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl shadow-black/70 border border-white/10 backdrop-blur-xl">
          <button 
            onClick={() => scrollToSection("hero")} 
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 p-1 shadow-lg shadow-indigo-500/10 group-hover:scale-105 transition-transform flex items-center justify-center">
              <AppLogo size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 font-heading">
                AI Career Intelligence Platform
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Resume ↔ JD Matching & Optimization</span>
            </div>
          </button>

          {/* Desktop Navigation with Smooth Scroll Action & Active Section Highlights */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/5 backdrop-blur-md">
            <button
              onClick={() => scrollToSection("live-preview")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeSection === "live-preview"
                  ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Live Demo
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeSection === "how-it-works"
                  ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeSection === "features"
                  ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("comparison")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeSection === "comparison"
                  ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Why Us
            </button>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 text-white"
              >
                Go to Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 font-bold text-xs text-white shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-3 rounded-2xl glass-panel border border-white/10 shadow-2xl flex flex-col gap-1.5 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <button
              onClick={() => scrollToSection("live-preview")}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
            >
              <span>Live Interactive Demo</span>
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
            >
              <span>How It Works</span>
              <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
            >
              <span>Core Features</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </button>
            <button
              onClick={() => scrollToSection("comparison")}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
            >
              <span>Why Not ChatGPT?</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </button>
            {!user && (
              <div className="pt-2 border-t border-slate-800/80 mt-1 flex items-center justify-between px-2">
                <Link
                  href="/login"
                  className="text-xs font-semibold text-slate-300 hover:text-white py-1"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 py-1"
                >
                  Create Account →
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-12 md:pt-24 md:pb-20 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Animated Feature Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8 shadow-inner shadow-indigo-500/10 animate-subtle-pulse">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span className="text-white font-bold">Strict 0% Fabrication</span>
          <span className="text-slate-500">•</span>
          <span>Explainable ATS Scoring Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-6 font-heading">
          Stop Guessing Why You Don't Get Interview Calls.
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-3xl font-normal leading-relaxed mb-10">
          The <span className="text-white font-semibold">AI Career Intelligence Platform</span> compares your actual Resume against your target Job Description to deliver explainable match scoring, categorized skill gap matrices, safe resume rewrites, and custom interview prep.
        </p>

        {/* Call to Actions with Smooth Scroll trigger */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
          <Link
            href={user ? "/dashboard" : "/register"}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-indigo-600/35 transition-all hover:scale-105"
          >
            <span>Analyze Your Resume Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          
          <button
            onClick={() => scrollToSection("live-preview")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 text-slate-200 font-semibold text-sm transition-all hover:border-cyan-500/50 cursor-pointer group"
          >
            <Activity className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>View Interactive Demo</span>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full text-left">
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-300">PDF & DOCX Support</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-300">Zero Hallucinations</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-indigo-400 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-300">6-Factor Match Fit</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-purple-400 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-300">100% Data Privacy</span>
          </div>
        </div>

        {/* Smooth Scroll Down Indicator */}
        <button
          onClick={() => scrollToSection("live-preview")}
          className="mt-14 flex flex-col items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors group cursor-pointer focus:outline-none"
          aria-label="Scroll down to demo showcase"
        >
          <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 group-hover:text-slate-200 transition-colors">
            Explore Engine
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-slate-700/80 group-hover:border-indigo-500/80 p-1 flex justify-center transition-colors shadow-inner">
            <div className="w-1.5 h-2.5 bg-indigo-400 rounded-full animate-bounce mt-0.5" />
          </div>
        </button>
      </section>

      {/* Centerpiece: Interactive Product Showcase / Live Preview Mockup */}
      <section id="live-preview" className="scroll-mt-24 md:scroll-mt-28 px-6 py-12 max-w-6xl mx-auto w-full">
        <div className="relative rounded-3xl p-1 bg-gradient-to-b from-indigo-500/30 via-slate-800/20 to-transparent shadow-2xl shadow-indigo-950/50">
          <div className="rounded-[23px] bg-[#090e1a] border border-white/10 p-6 md:p-8 space-y-6">
            
            {/* Mockup Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-xs font-mono text-slate-400 pl-2">
                  analysis_view: Senior_Backend_Engineer ↔ Resume_v4.pdf
                </span>
              </div>

              {/* Showcase Interactive Tab Switcher */}
              <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start sm:self-auto text-xs">
                <button
                  onClick={() => setActiveTab("match")}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                    activeTab === "match" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Score Engine
                </button>
                <button
                  onClick={() => setActiveTab("gaps")}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                    activeTab === "gaps" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Skill Gap Matrix
                </button>
                <button
                  onClick={() => setActiveTab("rewrite")}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                    activeTab === "rewrite" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  0% Fabrication Rewrite
                </button>
                <button
                  onClick={() => setActiveTab("roadmap")}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                    activeTab === "roadmap" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  6-Week Roadmap
                </button>
              </div>
            </div>

            {/* Tab 1: Match Scores */}
            {activeTab === "match" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="glass-card rounded-2xl p-4 text-center border-indigo-500/30 bg-gradient-to-b from-indigo-950/20 to-slate-900/50">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Overall Match</span>
                    <div className="text-3xl font-extrabold text-white my-1 font-heading">84%</div>
                    <span className="text-[10px] text-emerald-400 font-medium">Strong Fit Profile</span>
                  </div>

                  <div className="glass-card rounded-2xl p-4 text-center border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-slate-900/50">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">ATS Parsing Rank</span>
                    <div className="text-3xl font-extrabold text-white my-1 font-heading">91%</div>
                    <span className="text-[10px] text-slate-400 font-medium">Passes Keyword Filters</span>
                  </div>

                  <div className="glass-card rounded-2xl p-4 text-center border-blue-500/30 bg-gradient-to-b from-blue-950/20 to-slate-900/50">
                    <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Tech Skill Alignment</span>
                    <div className="text-3xl font-extrabold text-white my-1 font-heading">88%</div>
                    <span className="text-[10px] text-slate-400 font-medium">14 of 16 Stacks Match</span>
                  </div>

                  <div className="glass-card rounded-2xl p-4 text-center border-purple-500/30 bg-gradient-to-b from-purple-950/20 to-slate-900/50">
                    <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Interview Readiness</span>
                    <div className="text-3xl font-extrabold text-white my-1 font-heading">78%</div>
                    <span className="text-[10px] text-slate-400 font-medium">Ready for Screening</span>
                  </div>
                </div>

                {/* Explainable Factor Bars */}
                <div className="glass-card rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                    6-Factor Weighted Scoring Model
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Technical Skills (30%)</span>
                        <span className="text-indigo-400">88%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="w-[88%] h-full bg-indigo-500 rounded-full"></div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Experience & Ownership (20%)</span>
                        <span className="text-cyan-400">82%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="w-[82%] h-full bg-cyan-500 rounded-full"></div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Responsibilities Coverage (20%)</span>
                        <span className="text-purple-400">85%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="w-[85%] h-full bg-purple-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Skill Gaps */}
            {activeTab === "gaps" && (
              <div className="space-y-4 animate-in fade-in duration-300 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1.5 font-heading">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Strong Matches (Verified)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Python 3.12", "FastAPI", "PostgreSQL", "Docker", "REST APIs", "Git"].map((s, idx) => (
                        <span key={idx} className="badge-strong px-2 py-1 rounded-md text-[11px] font-medium">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1.5 font-heading">
                      <Zap className="w-3.5 h-3.5" /> Partial Matches (Foundational)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Kubernetes (Basic)", "Redis Caching", "CI/CD Pipelines"].map((s, idx) => (
                        <span key={idx} className="badge-partial px-2 py-1 rounded-md text-[11px] font-medium">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-rose-400 flex items-center gap-1.5 font-heading">
                      <XCircle className="w-3.5 h-3.5" /> Missing Skills (Roadmap Target)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {["AWS ECS / EKS", "Apache Kafka", "Terraform"].map((s, idx) => (
                        <span key={idx} className="badge-missing px-2 py-1 rounded-md text-[11px] font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Rewrites */}
            {activeTab === "rewrite" && (
              <div className="space-y-4 animate-in fade-in duration-300 text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-heading">Experience Bullet Optimization</span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 0% Fabrication Checked
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                      <span className="text-[10px] text-rose-400 font-bold uppercase block">Original Weak Phrasing</span>
                      <p className="text-slate-400">"Worked on backend APIs using FastAPI and helped fix database speed issues."</p>
                    </div>
                    
                    <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 space-y-1">
                      <span className="text-[10px] text-indigo-300 font-bold uppercase block">Optimized High-Impact (XYZ Formula)</span>
                      <p className="text-slate-200">"Architected 12+ high-throughput async REST endpoints in FastAPI, optimizing PostgreSQL indexing to decrease p95 response latencies by 42%."</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Roadmap */}
            {activeTab === "roadmap" && (
              <div className="space-y-3 animate-in fade-in duration-300 text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-mono font-bold">
                      W1
                    </div>
                    <div>
                      <h5 className="font-bold text-white font-heading">Apache Kafka & Event-Driven Architecture</h5>
                      <span className="text-[10px] text-slate-400">Capstone: Distributed Order Ingestion Microservice</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    Completed
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono font-bold">
                      W2
                    </div>
                    <div>
                      <h5 className="font-bold text-white font-heading">AWS ECS Fargate & Cloud Infrastructure</h5>
                      <span className="text-[10px] text-slate-400">Capstone: Zero-Downtime Containerized Deployment</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                    In Progress
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* The 4-Step Intelligence Workflow */}
      <section id="how-it-works" className="scroll-mt-24 md:scroll-mt-28 py-20 border-t border-slate-800/80 bg-[#060a14]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3 font-heading">
              The 4-Step Career Engine
            </h2>
            <p className="text-slate-400 text-sm">
              Resume + Job Description → AI Analysis → Job Match → Skill Gap → Resume Optimization → Interview Preparation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-card rounded-2xl p-6 relative group hover:border-indigo-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-lg mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-heading">Upload Resume</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Native parsing for PDF & DOCX. Extracts skills, experience, quantified achievements, and education into normalized entities.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 relative group hover:border-cyan-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-lg mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-heading">Add Target JD</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload or paste target job description. Isolates mandatory vs preferred criteria, tech stacks, and core day-to-day duties.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 relative group hover:border-purple-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-lg mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-heading">Multi-Factor AI Fit</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Calculates weighted fit across technical proficiency, tenure, responsibility alignment, and ATS keyword density.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 relative group hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-lg mb-4">
                04
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-heading">Actionable Readiness</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate safe bullet rewrites, a 6-week learning roadmap, targeted interview practice banks, and interactive coaching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="scroll-mt-24 md:scroll-mt-28 py-20 max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3 font-heading">
            Built for Serious Software Engineers
          </h2>
          <p className="text-slate-400 text-sm">
            Everything you need to systematically bridge the gap between your resume and dream engineering position.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">ATS & Hybrid Match Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Multi-dimensional scoring across technical skills (30%), experience (20%), responsibilities (20%), projects (10%), keywords (10%), and education (10%).
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Categorized Skill Gap Matrix</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Categorizes requirements into Strong Match, Partial Match, and Missing Skills with prioritized learning recommendations.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">0% Fabrication Optimization</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Restyle existing bullet points with high-impact action verbs and XYZ metric formulas without fabricating fake experience.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Map className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Personalized Career Roadmap</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Structured multi-week milestone plan with interactive status tracking (Not Started, In Progress, Completed) and portfolio project prompts.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Targeted Interview Prep</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Questions derived specifically from your resume, target JD requirements, and identified skill gaps with STAR frameworks and revealable hints.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3 glass-card-hover">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">Contextual AI Career Coach</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              An interactive conversational assistant grounded in your full analysis context that explains match score rationale and application readiness.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Section: Why Career Intelligence Beats Generic AI Chatbots */}
      <section id="comparison" className="scroll-mt-24 md:scroll-mt-28 py-20 border-t border-slate-800/80 bg-[#060a14]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2 font-heading">
              Why Not Just Use ChatGPT?
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Generic LLM chatbots hallucinate fake experience and lack persistent ATS data architectures.
            </p>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 text-xs">
            <div className="grid grid-cols-12 bg-slate-900/90 p-4 font-bold border-b border-slate-800 text-slate-300">
              <div className="col-span-6">Capability</div>
              <div className="col-span-3 text-center text-indigo-400 font-heading">AI Career Platform</div>
              <div className="col-span-3 text-center text-slate-500">Generic Chatbots</div>
            </div>

            <div className="divide-y divide-slate-800/60">
              <div className="grid grid-cols-12 p-4 items-center">
                <div className="col-span-6 font-medium text-white">Strict 0% Experience Fabrication Guarantee</div>
                <div className="col-span-3 text-center text-emerald-400 font-bold flex justify-center"><Check className="w-4 h-4" /></div>
                <div className="col-span-3 text-center text-rose-500 font-bold flex justify-center"><XCircle className="w-4 h-4" /></div>
              </div>

              <div className="grid grid-cols-12 p-4 items-center bg-slate-900/20">
                <div className="col-span-6 font-medium text-white">Duty-by-Duty Responsibility Alignment Matrix</div>
                <div className="col-span-3 text-center text-emerald-400 font-bold flex justify-center"><Check className="w-4 h-4" /></div>
                <div className="col-span-3 text-center text-rose-500 font-bold flex justify-center"><XCircle className="w-4 h-4" /></div>
              </div>

              <div className="grid grid-cols-12 p-4 items-center">
                <div className="col-span-6 font-medium text-white">Multi-Dimensional Weighted Mathematical ATS Scoring</div>
                <div className="col-span-3 text-center text-emerald-400 font-bold flex justify-center"><Check className="w-4 h-4" /></div>
                <div className="col-span-3 text-center text-rose-500 font-bold flex justify-center"><XCircle className="w-4 h-4" /></div>
              </div>

              <div className="grid grid-cols-12 p-4 items-center bg-slate-900/20">
                <div className="col-span-6 font-medium text-white">Interactive 6-Week Learning Roadmap with Status Tracking</div>
                <div className="col-span-3 text-center text-emerald-400 font-bold flex justify-center"><Check className="w-4 h-4" /></div>
                <div className="col-span-3 text-center text-rose-500 font-bold flex justify-center"><XCircle className="w-4 h-4" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact CTA Banner */}
      <section id="cta" className="scroll-mt-24 md:scroll-mt-28 py-20 max-w-5xl mx-auto px-6 text-center">
        <div className="glass-card rounded-3xl p-10 md:p-14 border border-indigo-500/30 bg-gradient-to-b from-indigo-950/40 via-slate-900/80 to-[#090d16] space-y-6 relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center mx-auto text-indigo-400">
            <Sparkles className="w-8 h-8" />
          </div>
          
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Create your account in 30 seconds, upload your resume, and discover your exact job fit.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-indigo-600/40 transition-all hover:scale-105"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 py-8 px-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto w-full gap-4">
        <p>© 2026 AI Career Intelligence Platform. Built for engineering precision.</p>
        <button
          onClick={() => scrollToSection("hero")}
          className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-indigo-400" />
        </button>
      </footer>

      {/* Floating Smooth Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => scrollToSection("hero")}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-2xl bg-indigo-600/80 hover:bg-indigo-500 text-white border border-indigo-400/40 shadow-xl shadow-indigo-950/80 backdrop-blur-xl transition-all duration-300 hover:scale-110 cursor-pointer animate-in fade-in zoom-in-75 group"
          aria-label="Scroll smoothly to top"
          title="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </div>
  );
}
