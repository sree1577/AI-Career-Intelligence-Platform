"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Briefcase, 
  Search, 
  ExternalLink, 
  Sparkles, 
  Trophy, 
  Building2, 
  Globe, 
  Zap, 
  ArrowRight, 
  PlusCircle, 
  CheckCircle2,
  Filter,
  Bookmark,
  Share2,
  Cpu
} from "lucide-react";

interface JobPortal {
  id: string;
  name: string;
  category: "Job Portals" | "Product Companies" | "Hackathons" | "Startups & Remote";
  description: string;
  url: string;
  tags: string[];
  featured?: boolean;
  type: string;
  badge: string;
  badgeColor: string;
}

const JOB_PORTALS_DATA: JobPortal[] = [
  // 1. Tech Job Search & Hiring Platforms
  {
    id: "talentd",
    name: "Talent500 / Talentd.in",
    category: "Job Portals",
    description: "AI-powered hiring platform connecting elite tech talent in India and globally to Fortune 500 Global Capability Centers (GCCs) and top-tier product startups.",
    url: "https://talent500.co/",
    tags: ["GCCs", "Fortune 500", "AI Matching", "Product Roles"],
    featured: true,
    type: "AI Tech Hiring Portal",
    badge: "Fast Track GCCs",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
  },
  {
    id: "unstop-jobs",
    name: "Unstop (formerly Dare2Compete)",
    category: "Job Portals",
    description: "Premier early-career and campus hiring ecosystem featuring direct job openings, off-campus hiring drives, hackathons, and corporate case competitions.",
    url: "https://unstop.com/jobs",
    tags: ["Campus Hiring", "Fresher Drives", "Competitions", "Internships"],
    featured: true,
    type: "Jobs & Competitions",
    badge: "Top for Freshers",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    id: "instahyre",
    name: "Instahyre",
    category: "Job Portals",
    description: "AI-driven direct sourcing platform connecting software engineers, backend developers, and tech leads to high-growth Indian tech unicorns and product companies.",
    url: "https://www.instahyre.com/",
    tags: ["Product Tech", "Startups", "Direct Recruiter Reach"],
    featured: true,
    type: "Direct Tech Sourcing",
    badge: "High Response Rate",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
  },
  {
    id: "wellfound",
    name: "Wellfound (AngelList Talent)",
    category: "Startups & Remote",
    description: "130,000+ tech startup jobs with transparent compensation, verified equity stakes, direct founder messaging, and flexible remote work options.",
    url: "https://wellfound.com/jobs",
    tags: ["Startups", "Remote Tech", "Transparent Salary", "Equity"],
    featured: true,
    type: "Global Startup Jobs",
    badge: "Transparent Pay",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
  },
  {
    id: "yc-startup",
    name: "Work at a Startup (Y Combinator)",
    category: "Startups & Remote",
    description: "Official Y Combinator platform to apply directly to thousands of high-velocity YC-funded startups and founding engineer roles worldwide.",
    url: "https://www.workatastartup.com/",
    tags: ["Y Combinator", "Founding Engineer", "High Growth", "Silicon Valley"],
    featured: true,
    type: "YC Startup Portal",
    badge: "Top Seed/Series-A",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30"
  },
  {
    id: "cutshort",
    name: "Cutshort",
    category: "Job Portals",
    description: "AI-driven professional matchmaking network with direct recruiter messaging, verified company trust scores, and fast-track hiring for tech pros.",
    url: "https://cutshort.io/",
    tags: ["Matchmaking", "Verified Startups", "Direct Chat"],
    type: "Tech Hiring Community",
    badge: "Direct Chat",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30"
  },
  {
    id: "hirist",
    name: "Hirist.tech",
    category: "Job Portals",
    description: "Exclusive technology and engineering job portal focused on backend, full-stack, mobile, cloud computing, and machine learning roles.",
    url: "https://www.hirist.tech/",
    tags: ["Software Engineering", "India Tech", "Enterprise Roles"],
    type: "Dedicated Tech Jobs",
    badge: "Tech Only",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
  },
  {
    id: "linkedin-jobs",
    name: "LinkedIn Jobs & Tech Network",
    category: "Job Portals",
    description: "World's largest professional networking platform. Search global tech openings, configure automated role alerts, and connect with hiring managers.",
    url: "https://www.linkedin.com/jobs/",
    tags: ["Global Network", "Job Alerts", "Referrals", "Enterprise"],
    featured: true,
    type: "Global Network",
    badge: "Must Have",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30"
  },
  {
    id: "levels-jobs",
    name: "Levels.fyi Jobs & Compensation",
    category: "Job Portals",
    description: "Verified tech compensation benchmarks paired with active job openings across Big Tech, Tier-1 product firms, and global remote companies.",
    url: "https://www.levels.fyi/jobs",
    tags: ["Verified Pay", "Big Tech", "Band Insights", "SDE Leveling"],
    type: "Compensation & Jobs",
    badge: "Salary Data",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
  },
  {
    id: "naukri-tech",
    name: "Naukri.com Tech & FastForward",
    category: "Job Portals",
    description: "India's largest job database for software developers, IT professionals, Cloud architects, and enterprise engineering roles.",
    url: "https://www.naukri.com/it-jobs",
    tags: ["IT India", "Software Roles", "Enterprise Scale"],
    type: "Mass Tech Portal",
    badge: "Huge Volume",
    badgeColor: "bg-slate-500/20 text-slate-300 border-slate-500/30"
  },

  // 2. Top Product-Based Company Careers
  {
    id: "google-careers",
    name: "Google Careers",
    category: "Product Companies",
    description: "Software engineering, distributed systems, Android, Cloud, AI Research (Gemini/DeepMind), and scalable infrastructure roles across global offices.",
    url: "https://www.google.com/about/careers/applications/jobs",
    tags: ["Big Tech", "Distributed Systems", "AI/ML", "Cloud"],
    featured: true,
    type: "Tier-1 Product",
    badge: "MAANG / Tier-1",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30"
  },
  {
    id: "microsoft-careers",
    name: "Microsoft Careers",
    category: "Product Companies",
    description: "Azure Cloud, Developer Tools (VS Code, TypeScript), Windows, Copilot AI, Gaming (Xbox), and high-scale enterprise platforms.",
    url: "https://jobs.careers.microsoft.com/global/en/search",
    tags: ["Big Tech", "Azure", "AI Copilot", "Dev Tools"],
    featured: true,
    type: "Tier-1 Product",
    badge: "MAANG / Tier-1",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
  },
  {
    id: "amazon-jobs",
    name: "Amazon & AWS Jobs",
    category: "Product Companies",
    description: "High-throughput cloud services (AWS), planetary logistics platforms, Prime Video, Alexa AI, and large-scale microservices.",
    url: "https://www.amazon.jobs/en/",
    tags: ["Big Tech", "AWS", "E-Commerce", "High Scale"],
    featured: true,
    type: "Tier-1 Product",
    badge: "MAANG / Tier-1",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    id: "meta-careers",
    name: "Meta Careers",
    category: "Product Companies",
    description: "Open-source AI research (Llama, PyTorch), Instagram, WhatsApp backend, Reality Labs, and planetary graph databases.",
    url: "https://www.metacareers.com/jobs",
    tags: ["Big Tech", "Open Source AI", "High Concurrency", "Social"],
    featured: true,
    type: "Tier-1 Product",
    badge: "MAANG / Tier-1",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
  },
  {
    id: "apple-careers",
    name: "Apple Careers",
    category: "Product Companies",
    description: "iOS/macOS operating systems, Swift development, silicon architecture, privacy systems, and iCloud distributed services.",
    url: "https://jobs.apple.com/en-us/search",
    tags: ["Big Tech", "Systems Programming", "Swift", "Hardware/Software"],
    type: "Tier-1 Product",
    badge: "MAANG / Tier-1",
    badgeColor: "bg-slate-500/20 text-slate-300 border-slate-500/30"
  },
  {
    id: "atlassian-careers",
    name: "Atlassian Careers",
    category: "Product Companies",
    description: "Jira, Confluence, Trello, and Bitbucket distributed collaboration platforms. Pioneer in asynchronous and remote-first engineering culture.",
    url: "https://www.atlassian.com/company/careers",
    tags: ["Product Firm", "Remote First", "Collaboration Tech", "SaaS"],
    type: "Product SaaS",
    badge: "Remote Friendly",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
  },
  {
    id: "uber-careers",
    name: "Uber Engineering Careers",
    category: "Product Companies",
    description: "Real-time dispatching engines, global geolocation routing, marketplace dynamic pricing, and mission-critical distributed systems.",
    url: "https://www.uber.com/us/en/careers/list/",
    tags: ["Real-time Systems", "High Scale", "Distributed Routing", "Fintech"],
    type: "Product Tech",
    badge: "High Scale",
    badgeColor: "bg-slate-500/20 text-slate-300 border-slate-500/30"
  },
  {
    id: "adobe-careers",
    name: "Adobe Careers",
    category: "Product Companies",
    description: "Creative Cloud, Document Cloud, Firefly Generative AI, high-performance rendering engines, and digital marketing platforms.",
    url: "https://careers.adobe.com/us/en",
    tags: ["Product Leader", "Generative AI", "Graphics", "Cloud"],
    type: "Product SaaS",
    badge: "Top Employer",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30"
  },
  {
    id: "goldman-careers",
    name: "Goldman Sachs Engineering",
    category: "Product Companies",
    description: "High-frequency financial trading systems, quantitative algorithms, risk engines, and low-latency cloud infrastructure.",
    url: "https://www.goldmansachs.com/careers/index.html",
    tags: ["Fintech", "Quant Tech", "Low Latency", "High Compensation"],
    type: "Top Tier Fintech",
    badge: "Top Fintech",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
  },

  // 3. Big Company Hackathons & Contests
  {
    id: "devfolio",
    name: "Devfolio Hackathons",
    category: "Hackathons",
    description: "India's premier hackathon hosting ecosystem. Discover national hackathons, ETHIndia, collegiate events, and sponsored corporate buildathons.",
    url: "https://devfolio.co/hackathons",
    tags: ["Devfolio", "Hackathons", "Cash Prizes", "Hiring Bounties", "Web3/AI"],
    featured: true,
    type: "Premier Hackathon Hub",
    badge: "Top Hackathon Hub",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
  },
  {
    id: "unstop-hackathons",
    name: "Unstop Hackathons & Hiring Challenges",
    category: "Hackathons",
    description: "Corporate flagship hackathons (Flipkart GRiD, Amazon WOW, Tata Imagination Challenge, Walmart CodeHers) offering direct PPIs and cash rewards.",
    url: "https://unstop.com/hackathons",
    tags: ["Corporate Hackathons", "Flipkart GRiD", "Direct PPIs", "Cash Rewards"],
    featured: true,
    type: "Corporate Hackathons",
    badge: "Direct PPIs",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    id: "mlh-hackathons",
    name: "Major League Hacking (MLH)",
    category: "Hackathons",
    description: "The global student and developer hackathon league running weekend hackathons with industry mentors, prizes, and developer gear.",
    url: "https://mlh.io/seasons/2026/events",
    tags: ["Global League", "Weekend Sprints", "Student & Pro", "Workshops"],
    featured: true,
    type: "Global Hackathon League",
    badge: "Global League",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30"
  },
  {
    id: "gsoc",
    name: "Google Summer of Code (GSoC)",
    category: "Hackathons",
    description: "Global 12-week open-source programming fellowship with stipends, direct mentorship from world-class open-source maintainers, and massive resume impact.",
    url: "https://summerofcode.withgoogle.com/",
    tags: ["Open Source", "Google Mentorship", "Global Fellowship", "Stipend"],
    featured: true,
    type: "Open Source Fellowship",
    badge: "Prestigious Fellowship",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
  },
  {
    id: "devpost",
    name: "Devpost Hackathons",
    category: "Hackathons",
    description: "World's largest hackathon registry featuring global virtual hackathons hosted by OpenAI, AWS, Google Cloud, Meta, and major tech foundations.",
    url: "https://devpost.com/hackathons",
    tags: ["Global Virtual", "AI Hackathons", "OpenAI / AWS", "Massive Prizes"],
    type: "Global Hackathon Platform",
    badge: "Huge Prize Pools",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
  },
  {
    id: "sih",
    name: "Smart India Hackathon (SIH)",
    category: "Hackathons",
    description: "Nationwide innovation initiative providing students a platform to solve pressing problems of ministries, departments, and leading industries.",
    url: "https://www.sih.gov.in/",
    tags: ["National Hackathon", "Industry Problems", "Government Challenges"],
    type: "National Initiative",
    badge: "National Challenge",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30"
  },
  {
    id: "hackerearth-hackathons",
    name: "HackerEarth Contests & Challenges",
    category: "Hackathons",
    description: "Competitive coding sprints, enterprise innovation hackathons, and company-sponsored talent assessments.",
    url: "https://www.hackerearth.com/challenges/",
    tags: ["Coding Contests", "Enterprise Challenges", "Hiring Sprints"],
    type: "Contests & Challenges",
    badge: "Hiring Sprints",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30"
  }
];

export default function JobSearchDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Job Portals", "Product Companies", "Hackathons", "Startups & Remote"];

  const filteredPortals = JOB_PORTALS_DATA.filter((portal) => {
    const matchesCategory = selectedCategory === "All" || portal.category === selectedCategory;
    const matchesSearch = 
      portal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            Global Tech Opportunities Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Job Search & Career Portals Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Explore curated job boards, product company career portals, and high-impact hackathons. Find your target job, then analyze its JD directly with your resume!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/jobs/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add & Analyze a JD</span>
          </Link>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-colors"
          >
            <span>DSA & Prep Hub</span>
          </Link>
        </div>
      </div>

      {/* Quick Action Banner */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 flex-shrink-0">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Found an exciting job or hackathon?</h3>
            <p className="text-[11px] sm:text-xs text-slate-300">Copy the job requirements and run our AI Match & Skill Gap Engine to tailor your resume.</p>
          </div>
        </div>

        <Link
          href="/jobs/new"
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <span>Analyze Job Requirements</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company, platform, or keyword (e.g. Unstop, Google, Hackathon)..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold"
                  : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Opportunities & Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPortals.map((portal) => (
          <div
            key={portal.id}
            className={`glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
              portal.featured 
                ? "border-indigo-500/30 hover:border-indigo-500/60 shadow-indigo-500/5" 
                : "border-slate-800/80 hover:border-slate-700"
            }`}
          >
            <div className="space-y-3">
              {/* Header Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">
                  {portal.category}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${portal.badgeColor}`}>
                  {portal.badge}
                </span>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-base font-bold text-white flex items-center justify-between group">
                  <span>{portal.name}</span>
                </h3>
                <span className="text-[11px] text-indigo-400/90 font-medium">{portal.type}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {portal.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {portal.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-900/90 border border-slate-800 text-slate-400 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <Link
                href="/jobs/new"
                className="text-[11px] text-slate-400 hover:text-indigo-300 font-semibold flex items-center gap-1 transition-colors"
                title="Paste job description from this portal into your AI Career analysis"
              >
                <PlusCircle className="w-3.5 h-3.5 text-indigo-400" />
                <span>Analyze JD</span>
              </Link>

              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold transition-all shadow-sm group"
              >
                <span>Visit Portal</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredPortals.length === 0 && (
        <div className="glass-card rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <Search className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm">No career portals or hackathons matched your search query.</p>
          <button
            onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
            className="text-xs text-indigo-400 hover:underline font-semibold"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
