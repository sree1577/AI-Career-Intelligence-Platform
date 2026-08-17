"use client";

import React, { useState } from "react";
import { 
  BookOpen, 
  ExternalLink, 
  Search, 
  Code2, 
  Layers, 
  Youtube, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  Star,
  Bookmark,
  Share2
} from "lucide-react";

interface Resource {
  id: string;
  title: string;
  category: "DSA" | "System Design" | "Interview Sheets" | "YouTube" | "Web & Docs" | "Job Search & Portals";
  description: string;
  url: string;
  tags: string[];
  featured?: boolean;
  authorOrPlatform: string;
  badgeText: string;
}

const RESOURCES_DATA: Resource[] = [
  // 1. DSA & Problem Solving
  {
    id: "striver-sde-sheet",
    title: "Striver's SDE Sheet & A2Z DSA Course",
    category: "Interview Sheets",
    description: "The gold standard 180+ curated problem sheet covering all top tech company DSA interview topics with video solutions and editorial code in C++, Java, and Python.",
    url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
    tags: ["Striver", "TakeUForward", "SDE Sheet", "A2Z DSA", "Top Interview Questions"],
    featured: true,
    authorOrPlatform: "Take U Forward",
    badgeText: "Must Practice"
  },
  {
    id: "neetcode-io",
    title: "NeetCode 150 & NeetCode All",
    category: "DSA",
    description: "Interactive visual DSA roadmap, video solutions, and problem sets including Blind 75, NeetCode 150, and NeetCode 250 with clean pattern categorization.",
    url: "https://neetcode.io/practice",
    tags: ["NeetCode", "Blind 75", "NeetCode 150", "Patterns", "Roadmap"],
    featured: true,
    authorOrPlatform: "NeetCode",
    badgeText: "Highly Recommended"
  },
  {
    id: "leetcode",
    title: "LeetCode Practice & Top Interview 150",
    category: "DSA",
    description: "The premier platform for coding interview preparation with over 3,000+ problems, weekly rated contests, company-tagged questions, and active community discussion forums.",
    url: "https://leetcode.com/problemset/",
    tags: ["LeetCode", "Top 150", "Weekly Contests", "Coding Screen"],
    featured: true,
    authorOrPlatform: "LeetCode",
    badgeText: "Industry Standard"
  },
  {
    id: "geeksforgeeks",
    title: "GeeksforGeeks (GFG) Computer Science Portal",
    category: "DSA",
    description: "Comprehensive library for Data Structures, Algorithms, CS fundamentals (OS, DBMS, CN), company interview archives, and interactive coding practice.",
    url: "https://www.geeksforgeeks.org/",
    tags: ["GFG", "Algorithms", "OS", "DBMS", "Computer Networks"],
    authorOrPlatform: "GeeksforGeeks",
    badgeText: "CS Fundamentals"
  },
  {
    id: "hackerrank",
    title: "HackerRank Skills Certification",
    category: "DSA",
    description: "Structured problem-solving tracks, language proficiency certifications (Python, Java, SQL, Problem Solving), and online assessment simulators.",
    url: "https://www.hackerrank.com/",
    tags: ["HackerRank", "Certifications", "SQL Practice", "Online Assessments"],
    authorOrPlatform: "HackerRank",
    badgeText: "Certifications"
  },
  {
    id: "codeforces",
    title: "Codeforces Competitive Programming",
    category: "DSA",
    description: "The world's leading competitive programming platform hosting Division 1-4 rated contests, advanced algorithm problems, and global leaderboards.",
    url: "https://codeforces.com/",
    tags: ["Codeforces", "Competitive Programming", "Div 2/3 Contests", "Advanced Math"],
    authorOrPlatform: "Codeforces",
    badgeText: "Competitive Level"
  },
  {
    id: "codechef",
    title: "CodeChef Contests & Learning Paths",
    category: "DSA",
    description: "Rated Starters & Cook-Off contests, beginner-friendly DSA learning paths, and an active coding community with video explanations.",
    url: "https://www.codechef.com/",
    tags: ["CodeChef", "Starters", "DSA Tracks", "Practice"],
    authorOrPlatform: "CodeChef",
    badgeText: "Weekly Sprints"
  },

  // 2. System Design & Distributed Architecture
  {
    id: "system-design-primer",
    title: "System Design Primer (Donne Martin)",
    category: "System Design",
    description: "The #1 open-source guide to learning how to design large-scale systems. Covers Scalability, Microservices, Caching (Redis), Load Balancing, SQL vs NoSQL, and CAP Theorem.",
    url: "https://github.com/donnemartin/system-design-primer",
    tags: ["System Design", "Distributed Systems", "GitHub", "Scalability", "Open Source"],
    featured: true,
    authorOrPlatform: "GitHub / Donne Martin",
    badgeText: "Must Read"
  },
  {
    id: "bytebytego",
    title: "ByteByteGo & Alex Xu System Design Guide",
    category: "System Design",
    description: "Visual system design blueprints, animated architecture diagrams, and real-world system breakdowns (YouTube, WhatsApp, Uber, Rate Limiters) by Alex Xu.",
    url: "https://bytebytego.com/",
    tags: ["ByteByteGo", "Alex Xu", "Architecture Diagrams", "System Design Patterns"],
    featured: true,
    authorOrPlatform: "ByteByteGo",
    badgeText: "Visual Architecture"
  },
  {
    id: "gaurav-sen-sd",
    title: "Gaurav Sen System Design Series",
    category: "System Design",
    description: "In-depth video lessons breaking down Monoliths vs Microservices, Consistent Hashing, Distributed Message Queues (Kafka), and Database Sharding.",
    url: "https://www.youtube.com/@gkcs",
    tags: ["Gaurav Sen", "GKCS", "Consistent Hashing", "Message Queues", "Kafka"],
    authorOrPlatform: "YouTube / Gaurav Sen",
    badgeText: "Top Tier Explanations"
  },
  {
    id: "arpit-bhayani-sd",
    title: "Arpit Bhayani System Design & Internals",
    category: "System Design",
    description: "Deep-dive engineering masterclasses into database internals, LSM Trees, Redis architecture, Bitcask, and high-concurrency backend design.",
    url: "https://www.youtube.com/@ArpitBhayani",
    tags: ["Arpit Bhayani", "DB Internals", "LSM Trees", "Redis Deep Dive", "Backend"],
    authorOrPlatform: "YouTube / Arpit Bhayani",
    badgeText: "Deep Internals"
  },
  {
    id: "high-scalability",
    title: "High Scalability Real-World Case Studies",
    category: "System Design",
    description: "Detailed architecture breakdowns of how Reddit, Discord, Netflix, and StackOverflow scale to billions of requests per second.",
    url: "http://highscalability.com/",
    tags: ["Case Studies", "Real World Scaling", "High Throughput", "Architecture"],
    authorOrPlatform: "High Scalability",
    badgeText: "Case Studies"
  },

  // 3. YouTube Playlists & Creators
  {
    id: "yt-striver",
    title: "Take U Forward / Striver YouTube Channel",
    category: "YouTube",
    description: "Complete DSA playlist, Dynamic Programming series, Graph series, and Blind 75 video explanations with crystal-clear intuition and code.",
    url: "https://www.youtube.com/@takeUforward",
    tags: ["YouTube", "Striver", "TakeUForward", "Dynamic Programming", "Graphs"],
    featured: true,
    authorOrPlatform: "YouTube / Striver",
    badgeText: "Essential SDE Prep"
  },
  {
    id: "yt-neetcode",
    title: "NeetCode YouTube Channel",
    category: "YouTube",
    description: "Clean whiteboard visualizations and optimal Python/Java solutions for NeetCode 150, System Design, and Object-Oriented Design.",
    url: "https://www.youtube.com/@NeetCode",
    tags: ["YouTube", "NeetCode", "LeetCode Solutions", "Visual Algorithms"],
    featured: true,
    authorOrPlatform: "YouTube / NeetCode",
    badgeText: "Clear & Concise"
  },
  {
    id: "yt-abdul-bari",
    title: "Abdul Bari - Algorithms & Complexity Masterclass",
    category: "YouTube",
    description: "World-renowned theoretical lectures on Divide & Conquer, Greedy Techniques, Dynamic Programming, and Asymptotic Complexity.",
    url: "https://www.youtube.com/@abdul_bari",
    tags: ["YouTube", "Abdul Bari", "Algorithms Theory", "Big-O", "Graph Algorithms"],
    authorOrPlatform: "YouTube / Abdul Bari",
    badgeText: "Best Theoretical Rigor"
  },
  {
    id: "yt-hussein-nasser",
    title: "Hussein Nasser - Backend Engineering & Networking",
    category: "YouTube",
    description: "Masterclass backend channel diving into Database Engines (PostgreSQL, MySQL), Protocols (HTTP/2, HTTP/3, gRPC, WebSockets), Connection Pooling, and OS Sockets.",
    url: "https://www.youtube.com/@hnasr",
    tags: ["YouTube", "Hussein Nasser", "Backend Engineering", "PostgreSQL", "Networking"],
    authorOrPlatform: "YouTube / Hussein Nasser",
    badgeText: "Backend Master"
  },
  {
    id: "yt-kunal-kushwaha",
    title: "Kunal Kushwaha - Complete Java DSA Bootcamp",
    category: "YouTube",
    description: "Free comprehensive Java & DSA bootcamp covering basic to advanced data structures, Git/GitHub, and open-source contributions from scratch.",
    url: "https://www.youtube.com/@KunalKushwaha",
    tags: ["YouTube", "Kunal Kushwaha", "Java DSA", "Git", "Bootcamp"],
    authorOrPlatform: "YouTube / Kunal Kushwaha",
    badgeText: "Free Bootcamp"
  },
  {
    id: "yt-freecodecamp",
    title: "freeCodeCamp.org - Full Courses & Certifications",
    category: "YouTube",
    description: "Comprehensive 5-to-10 hour courses covering Python, Full-Stack Next.js, Cloud Architectures (AWS, GCP, Azure), Docker, Kubernetes, and Machine Learning.",
    url: "https://www.youtube.com/@freecodecamp",
    tags: ["YouTube", "freeCodeCamp", "Full Stack", "Cloud", "Python"],
    authorOrPlatform: "YouTube / freeCodeCamp",
    badgeText: "Full Courses"
  },

  // 4. Developer Roadmaps & Architecture Paths
  {
    id: "roadmap-sh",
    title: "Roadmap.sh - Interactive Developer Roadmaps",
    category: "Interview Sheets",
    description: "The #6 most starred open-source project on GitHub. Community-driven, interactive visual roadmaps and step-by-step learning paths for Backend, DevOps, System Design, Frontend, and Cloud Architecture.",
    url: "https://roadmap.sh/",
    tags: ["Roadmap.sh", "Developer Guides", "Backend Roadmap", "System Design", "DevOps", "Open Source"],
    featured: true,
    authorOrPlatform: "Roadmap.sh / GitHub",
    badgeText: "Essential Roadmap"
  },
  {
    id: "roadmap-backend",
    title: "Roadmap.sh - Backend Developer Study Path",
    category: "System Design",
    description: "Definitive step-by-step backend roadmap covering Languages, Version Control, Relational/NoSQL Databases, Caching (Redis), REST/GraphQL APIs, CI/CD, Containerization, and Scaling.",
    url: "https://roadmap.sh/backend",
    tags: ["Roadmap.sh", "Backend Path", "Databases", "APIs", "Microservices"],
    featured: true,
    authorOrPlatform: "Roadmap.sh",
    badgeText: "Backend Guide"
  },
  {
    id: "roadmap-system-design",
    title: "Roadmap.sh - System Design Guide",
    category: "System Design",
    description: "Interactive visual system design curriculum covering Horizontal vs Vertical Scaling, Load Balancers, CDN, Caching, CAP Theorem, Database Sharding, and Microservice Architectures.",
    url: "https://roadmap.sh/system-design",
    tags: ["Roadmap.sh", "System Design", "Distributed Systems", "Scalability"],
    featured: true,
    authorOrPlatform: "Roadmap.sh",
    badgeText: "Architecture Path"
  },
  {
    id: "roadmap-devops",
    title: "Roadmap.sh - DevOps & Cloud Path",
    category: "Web & Docs",
    description: "Comprehensive study path for Linux internals, Networking protocols, Docker, Kubernetes, Terraform, Cloud providers (AWS, GCP, Azure), and Prometheus/Grafana monitoring.",
    url: "https://roadmap.sh/devops",
    tags: ["Roadmap.sh", "DevOps", "Docker", "Kubernetes", "AWS", "CI/CD"],
    authorOrPlatform: "Roadmap.sh",
    badgeText: "Cloud & DevOps"
  },

  // 5. Job Search, Hackathons & Hiring Portals
  {
    id: "talentd-in",
    title: "Talent500 / Talentd.in Tech Hiring",
    category: "Job Search & Portals",
    description: "AI-powered hiring platform connecting tech talent to Fortune 500 Global Capability Centers (GCCs) and product startups.",
    url: "https://talent500.co/",
    tags: ["Talent500", "GCCs", "Fortune 500", "AI Matching"],
    featured: true,
    authorOrPlatform: "Talent500",
    badgeText: "GCCs & Tech"
  },
  {
    id: "unstop-portal",
    title: "Unstop Jobs, Internships & Competitions",
    category: "Job Search & Portals",
    description: "Top platform for campus hiring, corporate hackathons (Flipkart GRiD, Tata Imagination), and off-campus tech drives.",
    url: "https://unstop.com/jobs",
    tags: ["Unstop", "Campus Hiring", "Competitions", "Hackathons"],
    featured: true,
    authorOrPlatform: "Unstop",
    badgeText: "Fresher Drives"
  },
  {
    id: "devfolio-portal",
    title: "Devfolio Hackathon Ecosystem",
    category: "Job Search & Portals",
    description: "India's premier hackathon platform featuring national hackathons, ETHIndia, collegiate hackathons, and corporate prize bounties.",
    url: "https://devfolio.co/hackathons",
    tags: ["Devfolio", "Hackathons", "Cash Prizes", "Bounties"],
    featured: true,
    authorOrPlatform: "Devfolio",
    badgeText: "Top Hackathons"
  },
  {
    id: "product-careers",
    title: "Big Tech & Product Company Careers (Google, Microsoft, Amazon)",
    category: "Job Search & Portals",
    description: "Direct career portals for Google, Microsoft, Amazon/AWS, Meta, Apple, Uber, and Atlassian software engineering positions.",
    url: "/jobs/search",
    tags: ["Google", "Microsoft", "Amazon", "Meta", "Direct Portals"],
    featured: true,
    authorOrPlatform: "MAANG / Tier-1",
    badgeText: "Direct Apply"
  },
  {
    id: "wellfound-portal",
    title: "Wellfound (AngelList) & YC Startups",
    category: "Job Search & Portals",
    description: "130,000+ tech startup jobs with transparent compensation, verified equity, and direct founder outreach.",
    url: "https://wellfound.com/jobs",
    tags: ["Wellfound", "YC Startups", "Remote Tech", "Equity"],
    authorOrPlatform: "Wellfound",
    badgeText: "Startup Jobs"
  },

  // 6. Web & Official Docs
  {
    id: "w3schools",
    title: "W3Schools Web & Programming Reference",
    category: "Web & Docs",
    description: "Interactive tutorials, syntax references, and quick playgrounds for Python, SQL, JavaScript, HTML/CSS, Git, and REST APIs.",
    url: "https://www.w3schools.com/",
    tags: ["W3Schools", "Python", "SQL", "HTML/CSS", "JavaScript"],
    authorOrPlatform: "W3Schools",
    badgeText: "Quick Reference"
  }
];

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "DSA",
    "System Design",
    "Interview Sheets",
    "Job Search & Portals",
    "YouTube",
    "Web & Docs"
  ];

  const filteredResources = RESOURCES_DATA.filter((res) => {
    const matchesCategory = selectedCategory === "All" || res.category === selectedCategory;
    const matchesSearch = 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.authorOrPlatform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-indigo-500/30 bg-gradient-to-r from-indigo-950/30 via-slate-900/60 to-purple-950/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Curated Engineering Learning Hub
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Essential Engineering & Interview Resources
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Curated collections of the world's best DSA sheets, system design architectures, coding platforms, and top-rated YouTube playlists to help you crack tech interviews.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center min-w-[100px]">
              <span className="text-lg font-bold text-cyan-400 block font-mono">{RESOURCES_DATA.length}+</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Curated Portals</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center min-w-[100px]">
              <span className="text-lg font-bold text-emerald-400 block font-mono">100%</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Free Quality Content</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat === "YouTube" ? (
                <span className="flex items-center gap-1.5">
                  <Youtube className="w-3.5 h-3.5 text-red-400" /> YouTube Playlists
                </span>
              ) : (
                cat
              )}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by topic, creator, platform..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => {
          const isYouTube = res.category === "YouTube";
          const isSystemDesign = res.category === "System Design";
          const isSheet = res.category === "Interview Sheets";

          return (
            <div
              key={res.id}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4 border transition-all duration-200 hover:-translate-y-1 ${
                res.featured
                  ? "border-indigo-500/40 bg-gradient-to-b from-indigo-950/20 via-slate-900/70 to-slate-900/90 shadow-xl shadow-indigo-950/30"
                  : "border-slate-800/80 hover:border-slate-700"
              }`}
            >
              <div className="space-y-3">
                {/* Badge Header */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                      isYouTube
                        ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                        : isSystemDesign
                        ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/30"
                        : isSheet
                        ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                        : "bg-indigo-500/15 text-indigo-300 border-indigo-500/30"
                    }`}
                  >
                    {res.category}
                  </span>

                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {res.badgeText}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight leading-snug group-hover:text-indigo-400 transition-colors">
                    {res.title}
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">
                    by {res.authorOrPlatform}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {res.description}
                </p>
              </div>

              {/* Footer Tags & Link CTA */}
              <div className="space-y-3 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {res.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded-md border border-slate-700/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-bold transition-all shadow-sm group"
                >
                  <span>Explore Portal / Playlist</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="glass-card rounded-2xl p-12 text-center space-y-3">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No Resources Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search keyword or selecting "All" to view the complete directory.
          </p>
        </div>
      )}
    </div>
  );
}
