"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, User, ArrowRight, Check, Loader2, Briefcase, GraduationCap, Code2 } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    target_role: "",
    experience_level: "Entry",
    education: "",
    college: "",
    graduation_year: "" as string | number,
    technical_skills: "",
    career_goals: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        target_role: formData.target_role.trim() || "Software Engineer",
        experience_level: formData.experience_level,
        education: formData.education.trim() || null,
        college: formData.college.trim() || null,
        graduation_year: formData.graduation_year ? Number(formData.graduation_year) : null,
        technical_skills: formData.technical_skills ? formData.technical_skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
        career_goals: formData.career_goals.trim() || null,
      };

      await fetchApi<any>("/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to save profile. You can continue to dashboard and complete it later.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col justify-center items-center px-4 py-12 bg-grid-pattern relative">
      <div className="w-full max-w-xl space-y-6">
        {/* Welcome Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Welcome to AI Career Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Let's Set Up Your Career Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Tell us about your target role, education, and technical skills so our AI can calibrate your job match scores and recommendations.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border border-white/10 shadow-2xl">
          {/* Target Role & Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">Target Role / Ambition *</label>
              <input
                type="text"
                required
                value={formData.target_role}
                onChange={(e) => setFormData({ ...formData, target_role: e.target.value })}
                placeholder="e.g. Software Engineer, Full Stack Developer..."
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">Experience Level *</label>
              <select
                value={formData.experience_level}
                onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="Entry">Fresher / Student (0-2 years)</option>
                <option value="Mid">Mid Level (2-5 years)</option>
                <option value="Senior">Senior Level (5-8 years)</option>
                <option value="Lead">Lead / Architect (8+ years)</option>
              </select>
            </div>
          </div>

          {/* Education & College */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-300 block">Degree & Major</label>
              <input
                type="text"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                placeholder="e.g. B.Tech in Computer Science"
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">Grad Year</label>
              <input
                type="number"
                value={formData.graduation_year}
                onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                placeholder="e.g. 2025"
                className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">College / University Name</label>
            <input
              type="text"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              placeholder="e.g. Shri Vishnu Engineering College for Women, IIT..."
              className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Technical Skills */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">
              Core Technical Skills (comma separated)
            </label>
            <input
              type="text"
              value={formData.technical_skills}
              onChange={(e) => setFormData({ ...formData, technical_skills: e.target.value })}
              placeholder="e.g. Python, Java, React, SQL, Git, Docker, Node.js..."
              className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Career Goals */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Career Aspirations</label>
            <textarea
              rows={2}
              value={formData.career_goals}
              onChange={(e) => setFormData({ ...formData, career_goals: e.target.value })}
              placeholder="What are your career goals over the next 1-2 years?"
              className="w-full p-3 bg-slate-900/90 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-3">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <>
                  <span>Save Profile & Open Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="px-5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/80 transition-colors"
            >
              Skip for Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
