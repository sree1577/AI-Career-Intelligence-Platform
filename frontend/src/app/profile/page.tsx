"use client";

import React, { useState, useEffect } from "react";
import { fetchApi } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, GraduationCap, Briefcase, MapPin, Github, Linkedin, Globe, Check, Loader2, Info } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    headline: "",
    education: "",
    college: "",
    graduation_year: "" as string | number,
    experience_level: "Entry",
    target_role: "",
    preferred_locations: "",
    career_goals: "",
    technical_skills: "",
    soft_skills: "",
    github_url: "",
    linkedin_url: "",
    portfolio_url: "",
  });

  useEffect(() => {
    fetchApi<any>("/profile")
      .then((data) => {
        setProfile(data);
        if (data) {
          setFormData({
            headline: data.headline || "",
            education: data.education || "",
            college: data.college || "",
            graduation_year: data.graduation_year || "",
            experience_level: data.experience_level || "Entry",
            target_role: data.target_role || "",
            preferred_locations: Array.isArray(data.preferred_locations) ? data.preferred_locations.join(", ") : (data.preferred_locations || ""),
            career_goals: data.career_goals || "",
            technical_skills: Array.isArray(data.technical_skills) ? data.technical_skills.join(", ") : (data.technical_skills || ""),
            soft_skills: Array.isArray(data.soft_skills) ? data.soft_skills.join(", ") : (data.soft_skills || ""),
            github_url: data.github_url || "",
            linkedin_url: data.linkedin_url || "",
            portfolio_url: data.portfolio_url || "",
          });
        }
      })
      .catch((err) => setError(err.message || "Failed to load profile."))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    setSavedSuccess(false);

    try {
      const payload = {
        headline: formData.headline.trim() || null,
        education: formData.education.trim() || null,
        college: formData.college.trim() || null,
        graduation_year: formData.graduation_year ? Number(formData.graduation_year) : null,
        experience_level: formData.experience_level,
        target_role: formData.target_role.trim() || null,
        preferred_locations: formData.preferred_locations ? formData.preferred_locations.split(",").map((s) => s.trim()).filter(Boolean) : [],
        career_goals: formData.career_goals.trim() || null,
        technical_skills: formData.technical_skills ? formData.technical_skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
        soft_skills: formData.soft_skills ? formData.soft_skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
        github_url: formData.github_url.trim() || null,
        linkedin_url: formData.linkedin_url.trim() || null,
        portfolio_url: formData.portfolio_url.trim() || null,
      };

      const updated = await fetchApi<any>("/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      setProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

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
          <User className="w-6 h-6 text-indigo-400" /> Candidate Career Profile
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Complete your profile information below. This provides auxiliary context for your AI career recommendations and target job match calculations.
        </p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {savedSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <Check className="w-4 h-4" /> Profile updated successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-6">
        {/* Account Info */}
        <div className="flex items-center gap-4 pb-5 border-b border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-lg">
            {user?.full_name ? user.full_name[0].toUpperCase() : user?.email ? user.email[0].toUpperCase() : "U"}
          </div>
          <div>
            <h2 className="text-base font-bold text-white">{user?.full_name || "New Candidate"}</h2>
            <span className="text-xs text-slate-400 font-mono">{user?.email}</span>
          </div>
        </div>

        {/* Primary Role & Level */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Target Role / Designation</label>
            <input
              type="text"
              value={formData.target_role}
              onChange={(e) => setFormData({ ...formData, target_role: e.target.value })}
              placeholder="e.g. Software Development Engineer, Frontend Developer, Data Analyst..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Experience Level</label>
            <select
              value={formData.experience_level}
              onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="Entry">Student / Fresher / Entry Level (0-2 years)</option>
              <option value="Mid">Mid Level Engineer (2-5 years)</option>
              <option value="Senior">Senior Engineer (5-8 years)</option>
              <option value="Lead">Lead / Staff Architect (8+ years)</option>
              <option value="Executive">Engineering Manager / Director</option>
            </select>
          </div>
        </div>

        {/* Education & College */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-slate-300 block">Degree / Major</label>
            <input
              type="text"
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              placeholder="e.g. B.Tech in Computer Science, B.S. in Software Engineering..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Graduation Year</label>
            <input
              type="number"
              value={formData.graduation_year}
              onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
              placeholder="e.g. 2025"
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">College / University Name</label>
            <input
              type="text"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              placeholder="e.g. Shri Vishnu Engineering College for Women, IIT, NIT..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Preferred Work Locations</label>
            <input
              type="text"
              value={formData.preferred_locations}
              onChange={(e) => setFormData({ ...formData, preferred_locations: e.target.value })}
              placeholder="e.g. Bangalore, Hyderabad, Remote, Pune..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">
              Your Technical Skills (comma separated)
            </label>
            <input
              type="text"
              value={formData.technical_skills}
              onChange={(e) => setFormData({ ...formData, technical_skills: e.target.value })}
              placeholder="e.g. Python, Java, C++, React, SQL, Node.js, Git..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">
              Soft Skills & Areas of Interest (comma separated)
            </label>
            <input
              type="text"
              value={formData.soft_skills}
              onChange={(e) => setFormData({ ...formData, soft_skills: e.target.value })}
              placeholder="e.g. Problem Solving, Teamwork, Communication, Agile..."
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Professional Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">GitHub Profile</label>
            <input
              type="url"
              value={formData.github_url}
              onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
              placeholder="https://github.com/your-username"
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">LinkedIn Profile</label>
            <input
              type="url"
              value={formData.linkedin_url}
              onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
              placeholder="https://linkedin.com/in/your-profile"
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Portfolio / Website</label>
            <input
              type="url"
              value={formData.portfolio_url}
              onChange={(e) => setFormData({ ...formData, portfolio_url: e.target.value })}
              placeholder="https://your-portfolio.dev"
              className="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Career Goals */}
        <div className="space-y-1.5 pt-2">
          <label className="text-xs font-semibold text-slate-300 block">Career Goals & Aspirations</label>
          <textarea
            rows={3}
            value={formData.career_goals}
            onChange={(e) => setFormData({ ...formData, career_goals: e.target.value })}
            placeholder="e.g. Looking to crack software engineering roles, master full-stack development, and contribute to scalable products..."
            className="w-full p-4 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Save Career Profile</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
