"use client";

import React, { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { fetchApi } from "@/lib/api";
import { 
  FileText, 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  Briefcase, 
  GraduationCap, 
  FolderGit2, 
  Cpu, 
  Award, 
  Loader2,
  Edit3,
  Check,
  Plus,
  Trash2,
  Save,
  X,
  MapPin,
  Globe,
  Sparkles
} from "lucide-react";

export default function ResumeDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = params?.id;

  const [resume, setResume] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form State for editing
  const [formData, setFormData] = useState<{
    title: string;
    parsed_name: string;
    parsed_contact: {
      email?: string;
      phone?: string;
      github?: string;
      linkedin?: string;
      location?: string;
      website?: string;
    };
    parsed_summary: string;
    parsed_experience: Array<{
      role: string;
      company: string;
      duration: string;
      location?: string;
      achievements: string[];
    }>;
    parsed_education: Array<{
      degree: string;
      institution: string;
      year?: string;
      details?: string;
    }>;
    parsed_projects: Array<{
      title: string;
      tech_stack?: string;
      duration?: string;
      description: string;
      highlights?: string[];
    }>;
    parsed_skills: Array<{
      name: string;
      category?: string;
      confidence?: number;
    }>;
  }>({
    title: "",
    parsed_name: "",
    parsed_contact: {},
    parsed_summary: "",
    parsed_experience: [],
    parsed_education: [],
    parsed_projects: [],
    parsed_skills: [],
  });

  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Technical");

  useEffect(() => {
    if (!id) return;
    fetchApi<any>(`/resumes/${id}`)
      .then((data) => {
        setResume(data);
        populateFormData(data);
        if (searchParams.get("edit") === "true") {
          setIsEditing(true);
        }
      })
      .catch((err) => setError(err.message || "Failed to load resume details."))
      .finally(() => setLoading(false));
  }, [id, searchParams]);

  const populateFormData = (data: any) => {
    setFormData({
      title: data.title || "My Resume",
      parsed_name: data.parsed_name || "",
      parsed_contact: {
        email: data.parsed_contact?.email || "",
        phone: data.parsed_contact?.phone || "",
        github: data.parsed_contact?.github || "",
        linkedin: data.parsed_contact?.linkedin || "",
        location: data.parsed_contact?.location || "",
        website: data.parsed_contact?.website || "",
      },
      parsed_summary: data.parsed_summary || "",
      parsed_experience: (data.parsed_experience || []).map((exp: any) => ({
        role: exp.role || "",
        company: exp.company || "",
        duration: exp.duration || "",
        location: exp.location || "",
        achievements: Array.isArray(exp.achievements) ? [...exp.achievements] : [],
      })),
      parsed_education: (data.parsed_education || []).map((edu: any) => ({
        degree: edu.degree || "",
        institution: edu.institution || "",
        year: edu.year ? String(edu.year) : "",
        details: edu.details || "",
      })),
      parsed_projects: (data.parsed_projects || []).map((proj: any) => ({
        title: proj.title || "",
        tech_stack: proj.tech_stack || "",
        duration: proj.duration || "",
        description: proj.description || "",
        highlights: Array.isArray(proj.highlights) ? [...proj.highlights] : [],
      })),
      parsed_skills: (data.parsed_skills || []).map((s: any) => 
        typeof s === "object" ? { name: s.name, category: s.category || "Technical", confidence: s.confidence || 1.0 } : { name: String(s), category: "Technical", confidence: 1.0 }
      ),
    });
  };

  const handleSaveChanges = async () => {
    if (!id) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await fetchApi<any>(`/resumes/${id}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      setResume(updated);
      populateFormData(updated);
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err: any) {
      setError(err.message || "Failed to save resume changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (resume) {
      populateFormData(resume);
    }
    setIsEditing(false);
  };

  // Helper functions for Experience edits
  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      parsed_experience: [
        ...prev.parsed_experience,
        { role: "Software Engineer", company: "Company / Organization", duration: "2023 - Present", location: "", achievements: ["Developed key components and features."] },
      ],
    }));
  };

  const removeExperience = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      parsed_experience: prev.parsed_experience.filter((_, i) => i !== index),
    }));
  };

  const updateExperienceField = (index: number, field: string, value: string) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_experience];
      copy[index] = { ...copy[index], [field]: value };
      return { ...prev, parsed_experience: copy };
    });
  };

  const addAchievementBullet = (expIndex: number) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_experience];
      copy[expIndex] = {
        ...copy[expIndex],
        achievements: [...copy[expIndex].achievements, "New achievement or responsibility bullet"],
      };
      return { ...prev, parsed_experience: copy };
    });
  };

  const updateAchievementBullet = (expIndex: number, bulletIndex: number, value: string) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_experience];
      const newAchievements = [...copy[expIndex].achievements];
      newAchievements[bulletIndex] = value;
      copy[expIndex] = { ...copy[expIndex], achievements: newAchievements };
      return { ...prev, parsed_experience: copy };
    });
  };

  const removeAchievementBullet = (expIndex: number, bulletIndex: number) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_experience];
      copy[expIndex] = {
        ...copy[expIndex],
        achievements: copy[expIndex].achievements.filter((_, i) => i !== bulletIndex),
      };
      return { ...prev, parsed_experience: copy };
    });
  };

  // Helper functions for Education edits
  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      parsed_education: [
        ...prev.parsed_education,
        { degree: "Bachelor of Technology", institution: "University / Institute", year: "2020 - 2024", details: "CGPA: 8.5/10" },
      ],
    }));
  };

  const removeEducation = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      parsed_education: prev.parsed_education.filter((_, i) => i !== index),
    }));
  };

  const updateEducationField = (index: number, field: string, value: string) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_education];
      copy[index] = { ...copy[index], [field]: value };
      return { ...prev, parsed_education: copy };
    });
  };

  // Helper functions for Projects edits
  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      parsed_projects: [
        ...prev.parsed_projects,
        { title: "New Project", tech_stack: "React, Node.js", duration: "2023", description: "Project description and key technical features.", highlights: [] },
      ],
    }));
  };

  const removeProject = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      parsed_projects: prev.parsed_projects.filter((_, i) => i !== index),
    }));
  };

  const updateProjectField = (index: number, field: string, value: string) => {
    setFormData((prev) => {
      const copy = [...prev.parsed_projects];
      copy[index] = { ...copy[index], [field]: value };
      return { ...prev, parsed_projects: copy };
    });
  };

  // Helper functions for Skills edits
  const addSkill = () => {
    if (!newSkillName.trim()) return;
    if (formData.parsed_skills.some((s) => s.name.toLowerCase() === newSkillName.trim().toLowerCase())) {
      setNewSkillName("");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      parsed_skills: [
        ...prev.parsed_skills,
        { name: newSkillName.trim(), category: newSkillCategory, confidence: 1.0 },
      ],
    }));
    setNewSkillName("");
  };

  const removeSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      parsed_skills: prev.parsed_skills.filter((_, i) => i !== index),
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 text-slate-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-medium">Loading resume details...</span>
      </div>
    );
  }

  if (error && !resume) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <Link href="/resume" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Resumes
        </Link>
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          {error || "Resume not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Notification Toast */}
      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Resume details updated and saved successfully!</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <X className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Header Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/resume"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
              {isEditing ? (
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1 text-lg font-bold text-white focus:outline-none focus:border-indigo-500"
                  placeholder="Resume Title"
                />
              ) : (
                resume.title
              )}
            </h1>
            <span className="text-[11px] text-slate-400 font-mono">
              Format: {resume.file_type || "text"} • Parsed: {new Date(resume.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleCancelEdit}
                disabled={saving}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChanges}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-md shadow-emerald-600/30"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save Changes
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-400 hover:text-indigo-300 font-semibold text-xs transition-colors border border-slate-700"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Details
              </button>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-md shadow-indigo-600/30"
              >
                Compare in Dashboard
              </Link>
            </>
          )}
        </div>
      </div>

      {/* ======================= EDIT MODE UI ======================= */}
      {isEditing ? (
        <div className="space-y-6">
          {/* 1. Candidate Personal & Contact Information */}
          <div className="glass-card rounded-2xl p-6 space-y-4 border border-indigo-500/20">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2">
              <User className="w-4 h-4" /> Personal & Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.parsed_name}
                  onChange={(e) => setFormData({ ...formData, parsed_name: e.target.value })}
                  placeholder="Candidate Full Name"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location / City</label>
                <input
                  type="text"
                  value={formData.parsed_contact.location || ""}
                  onChange={(e) => setFormData({
                    ...formData,
                    parsed_contact: { ...formData.parsed_contact, location: e.target.value },
                  })}
                  placeholder="e.g. Hyderabad, India"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.parsed_contact.email || ""}
                  onChange={(e) => setFormData({
                    ...formData,
                    parsed_contact: { ...formData.parsed_contact, email: e.target.value },
                  })}
                  placeholder="email@example.com"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={formData.parsed_contact.phone || ""}
                  onChange={(e) => setFormData({
                    ...formData,
                    parsed_contact: { ...formData.parsed_contact, phone: e.target.value },
                  })}
                  placeholder="+91 9876543210"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  value={formData.parsed_contact.linkedin || ""}
                  onChange={(e) => setFormData({
                    ...formData,
                    parsed_contact: { ...formData.parsed_contact, linkedin: e.target.value },
                  })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub Profile</label>
                <input
                  type="text"
                  value={formData.parsed_contact.github || ""}
                  onChange={(e) => setFormData({
                    ...formData,
                    parsed_contact: { ...formData.parsed_contact, github: e.target.value },
                  })}
                  placeholder="https://github.com/username"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* 2. Professional Summary */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">Professional Summary</h2>
            <textarea
              rows={4}
              value={formData.parsed_summary}
              onChange={(e) => setFormData({ ...formData, parsed_summary: e.target.value })}
              placeholder="Provide a concise summary highlighting your engineering experience and strengths..."
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl p-3.5 text-xs text-white leading-relaxed placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* 3. Skills Section */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400" /> Extracted Skills ({formData.parsed_skills.length})
              </h2>
            </div>

            {/* Add New Skill Input */}
            <div className="flex flex-wrap gap-2 items-center">
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                placeholder="Add skill (e.g. Docker, Next.js, Python)"
                className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 w-64"
              />
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="Technical">Technical</option>
                <option value="Programming Language">Programming Language</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="DevOps & Cloud">DevOps & Cloud</option>
                <option value="Soft Skills">Soft Skills</option>
              </select>
              <button
                type="button"
                onClick={addSkill}
                className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>

            {/* Skills Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {formData.parsed_skills.map((s, idx) => (
                <span
                  key={idx}
                  className="badge-indigo text-xs font-medium px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                >
                  {s.name}
                  <button
                    type="button"
                    onClick={() => removeSkill(idx)}
                    className="hover:text-rose-400 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* 4. Professional Experience */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-400" /> Work Experience ({formData.parsed_experience.length})
              </h2>
              <button
                type="button"
                onClick={addExperience}
                className="px-3 py-1.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Job
              </button>
            </div>

            <div className="space-y-4">
              {formData.parsed_experience.map((exp, expIdx) => (
                <div key={expIdx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400">Position #{expIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeExperience(expIdx)}
                      className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Remove Position"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Job Role / Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateExperienceField(expIdx, "role", e.target.value)}
                        placeholder="e.g. Senior Backend Developer"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperienceField(expIdx, "company", e.target.value)}
                        placeholder="e.g. Tech Innovations Inc."
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Duration / Dates</label>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => updateExperienceField(expIdx, "duration", e.target.value)}
                        placeholder="e.g. Aug 2023 - Present or 2021 - 2023"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Location</label>
                      <input
                        type="text"
                        value={exp.location || ""}
                        onChange={(e) => updateExperienceField(expIdx, "location", e.target.value)}
                        placeholder="e.g. Hyderabad, India (Optional)"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-400">Responsibilities & Achievements</span>
                      <button
                        type="button"
                        onClick={() => addAchievementBullet(expIdx)}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Add Bullet
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {exp.achievements.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2">
                          <span className="text-slate-500 text-xs">•</span>
                          <input
                            type="text"
                            value={bullet}
                            onChange={(e) => updateAchievementBullet(expIdx, bIdx, e.target.value)}
                            placeholder="Describe your achievement with metrics..."
                            className="flex-1 bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                          />
                          <button
                            type="button"
                            onClick={() => removeAchievementBullet(expIdx, bIdx)}
                            className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Education & Qualifications */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-400" /> Education & Qualifications ({formData.parsed_education.length})
              </h2>
              <button
                type="button"
                onClick={addEducation}
                className="px-3 py-1.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Degree
              </button>
            </div>

            <div className="space-y-3">
              {formData.parsed_education.map((edu, eduIdx) => (
                <div key={eduIdx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400">Education Milestone #{eduIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeEducation(eduIdx)}
                      className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Degree / Certificate</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducationField(eduIdx, "degree", e.target.value)}
                        placeholder="e.g. B.Tech in Computer Science"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Institution / College</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => updateEducationField(eduIdx, "institution", e.target.value)}
                        placeholder="e.g. VNR Vignana Jyothi Institute"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Graduation Year / Range</label>
                      <input
                        type="text"
                        value={edu.year || ""}
                        onChange={(e) => updateEducationField(eduIdx, "year", e.target.value)}
                        placeholder="e.g. 2020 - 2024 or 2024"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">GPA / Score / Details</label>
                      <input
                        type="text"
                        value={edu.details || ""}
                        onChange={(e) => updateEducationField(eduIdx, "details", e.target.value)}
                        placeholder="e.g. CGPA: 8.8 / 10"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Key Projects */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-purple-400" /> Key Projects ({formData.parsed_projects.length})
              </h2>
              <button
                type="button"
                onClick={addProject}
                className="px-3 py-1.5 rounded-xl bg-purple-600/80 hover:bg-purple-600 text-white font-semibold text-xs flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>

            <div className="space-y-3">
              {formData.parsed_projects.map((proj, projIdx) => (
                <div key={projIdx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400">Project #{projIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeProject(projIdx)}
                      className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => updateProjectField(projIdx, "title", e.target.value)}
                        placeholder="e.g. AI Career Intelligent Platform"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Tech Stack</label>
                      <input
                        type="text"
                        value={proj.tech_stack || ""}
                        onChange={(e) => updateProjectField(projIdx, "tech_stack", e.target.value)}
                        placeholder="e.g. Next.js, FastAPI, PostgreSQL"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Description / Summary</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => updateProjectField(projIdx, "description", e.target.value)}
                      placeholder="Key achievements, architecture, and impact..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Save Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={handleCancelEdit}
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveChanges}
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-emerald-600/30"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save All Changes
            </button>
          </div>
        </div>
      ) : (
        /* ======================= VIEW MODE UI ======================= */
        <div className="glass-card rounded-2xl p-6 space-y-6">
          {/* Candidate Profile Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                {resume.parsed_name || "Candidate"}
              </h2>
              {resume.parsed_contact?.location && (
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" /> {resume.parsed_contact.location}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              {resume.parsed_contact?.email && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" /> {resume.parsed_contact.email}
                </span>
              )}
              {resume.parsed_contact?.phone && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700">
                  <Phone className="w-3.5 h-3.5 text-indigo-400" /> {resume.parsed_contact.phone}
                </span>
              )}
              {resume.parsed_contact?.linkedin && (
                <a
                  href={resume.parsed_contact.linkedin.startsWith("http") ? resume.parsed_contact.linkedin : `https://${resume.parsed_contact.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 hover:text-indigo-400 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
                </a>
              )}
              {resume.parsed_contact?.github && (
                <a
                  href={resume.parsed_contact.github.startsWith("http") ? resume.parsed_contact.github : `https://${resume.parsed_contact.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 hover:text-indigo-400 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-slate-300" /> GitHub
                </a>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {resume.parsed_summary && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Professional Summary</h3>
              <p className="text-xs text-slate-200 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                {resume.parsed_summary}
              </p>
            </div>
          )}

          {/* Skills Section */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Extracted Skills ({resume.parsed_skills?.length || 0})
            </h3>
            <div className="flex flex-wrap gap-2">
              {resume.parsed_skills?.map((s: any, idx: number) => (
                <span
                  key={idx}
                  className="badge-indigo text-xs font-medium px-2.5 py-1 rounded-lg shadow-sm"
                >
                  {typeof s === "object" ? s.name : s}
                </span>
              ))}
            </div>
          </div>

          {/* Work Experience Section */}
          {resume.parsed_experience?.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-blue-400" /> Professional Experience ({resume.parsed_experience.length})
              </h3>
              <div className="space-y-3.5">
                {resume.parsed_experience.map((exp: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <span className="text-sm font-bold text-white">{exp.role}</span>
                        <div className="text-xs text-indigo-300 font-medium">{exp.company}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-300 font-mono bg-slate-800/90 px-2.5 py-0.5 rounded border border-slate-700">
                          {exp.duration}
                        </span>
                        {exp.location && (
                          <div className="text-[10px] text-slate-400 mt-0.5">{exp.location}</div>
                        )}
                      </div>
                    </div>
                    {exp.achievements?.length > 0 && (
                      <ul className="space-y-1 pt-1.5">
                        {exp.achievements.map((a: string, bIdx: number) => (
                          <li key={bIdx} className="text-xs text-slate-300 list-disc list-inside leading-relaxed">
                            {a}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects Section */}
          {resume.parsed_projects?.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5 text-purple-400" /> Key Projects ({resume.parsed_projects.length})
              </h3>
              <div className="space-y-3">
                {resume.parsed_projects.map((proj: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-bold text-white">{proj.title}</span>
                      {proj.tech_stack && (
                        <span className="text-[10px] text-purple-300 font-mono bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/30">
                          {proj.tech_stack}
                        </span>
                      )}
                    </div>
                    {proj.duration && (
                      <span className="text-[10px] text-slate-400 font-mono">{proj.duration}</span>
                    )}
                    <p className="text-xs text-slate-300 leading-relaxed">{proj.description}</p>
                    {proj.highlights?.length > 0 && (
                      <ul className="space-y-1 pt-1">
                        {proj.highlights.map((h: string, hIdx: number) => (
                          <li key={hIdx} className="text-xs text-slate-300 list-disc list-inside">
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {resume.parsed_education?.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> Education & Qualifications ({resume.parsed_education.length})
              </h3>
              <div className="space-y-2.5">
                {resume.parsed_education.map((edu: any, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-white">{edu.degree}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{edu.institution}</div>
                      {edu.details && (
                        <div className="text-[11px] text-emerald-400/90 font-medium mt-0.5">{edu.details}</div>
                      )}
                    </div>
                    {edu.year && (
                      <span className="text-xs text-slate-300 font-mono bg-slate-800/80 px-2 py-1 rounded border border-slate-700 self-start sm:self-center">
                        {edu.year}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications Section */}
          {resume.parsed_certifications?.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" /> Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {resume.parsed_certifications.map((c: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-200">{typeof c === "object" ? c.name : c}</span>
                    {c.year && <span className="text-[10px] text-amber-400 font-mono">{c.year}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
