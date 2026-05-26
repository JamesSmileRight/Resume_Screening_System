import { useState, useEffect, useRef } from "react";
import {
  Brain,
  LayoutDashboard,
  FileSearch,
  Upload,
  Settings,
  Users,
  ChevronRight,
  Menu,
  X,
  Briefcase,
  Code2,
  GraduationCap,
  Clock,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Plus,
  Trash2,
  Bell,
  Search,
  ChevronDown,
  Sparkles,
  TrendingUp,
  BarChart3,
  LogOut,
} from "lucide-react";

// ─── Google Font Loader ───────────────────────────────────────────────────────
function useSoraFont() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ activePage, onNavigate, collapsed, onToggle }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "job-criteria", label: "Job Criteria", icon: Briefcase },
    { id: "resume-upload", label: "Upload Resumes", icon: Upload },
    { id: "screening", label: "AI Screening", icon: FileSearch },
    { id: "candidates", label: "Candidates", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300 ease-in-out
        ${collapsed ? "w-16" : "w-56"}
        bg-slate-950 border-r border-slate-800/60`}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-800/60 gap-3 overflow-hidden">
        <div className="w-8 h-8 flex-shrink-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
          <Brain size={16} className="text-white" />
        </div>
        {!collapsed && (
          <span
            className="text-white font-bold text-base tracking-tight whitespace-nowrap"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Recr<span className="text-cyan-400">AI</span>t
          </span>
        )}
        <button
          onClick={onToggle}
          className="ml-auto text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0"
        >
          <ChevronRight
            size={16}
            className={`transition-transform duration-300 ${collapsed ? "" : "rotate-180"}`}
          />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        <div className={`${collapsed ? "px-2" : "px-3"} space-y-0.5`}>
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                title={collapsed ? label : undefined}
                className={`w-full flex items-center gap-3 rounded-xl transition-all duration-200 group
                  ${collapsed ? "justify-center px-0 py-3" : "px-3 py-2.5"}
                  ${
                    active
                      ? "bg-gradient-to-r from-cyan-500/15 to-blue-600/10 text-cyan-400 border border-cyan-500/20"
                      : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/50"
                  }`}
              >
                <Icon size={17} className={`flex-shrink-0 ${active ? "text-cyan-400" : ""}`} />
                {!collapsed && (
                  <span
                    className="text-sm font-medium whitespace-nowrap"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    {label}
                  </span>
                )}
                {active && !collapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* User */}
      <div className={`border-t border-slate-800/60 p-3`}>
        <div
          className={`flex items-center gap-3 rounded-xl p-2 hover:bg-slate-800/50 transition-colors cursor-pointer group ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="w-7 h-7 flex-shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">HR</span>
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0">
                <p className="text-white text-xs font-semibold truncate" style={{ fontFamily: "'Sora', sans-serif" }}>
                  HR Admin
                </p>
                <p className="text-slate-500 text-xs truncate">admin@company.com</p>
              </div>
              <LogOut size={13} className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────
function Topbar({ onMobileMenuOpen, sidebarCollapsed }) {
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { text: "142 new resumes pending review", time: "2m ago", dot: "cyan" },
    { text: "Job criteria 'SWE-III' updated", time: "1h ago", dot: "emerald" },
    { text: "AI scoring completed for batch #7", time: "3h ago", dot: "violet" },
  ];

  return (
    <header
      className={`fixed top-0 right-0 h-16 z-30 flex items-center justify-between px-5 border-b border-slate-800/60 bg-slate-950/95 backdrop-blur-sm transition-all duration-300
        ${sidebarCollapsed ? "left-16" : "left-56"}`}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuOpen}
          className="md:hidden text-slate-400 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 w-56 group focus-within:border-cyan-500/40 transition-colors">
          <Search size={14} className="text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input
            type="text"
            placeholder="Search jobs, candidates..."
            className="bg-transparent text-slate-300 text-sm outline-none placeholder-slate-600 w-full"
            style={{ fontFamily: "'Sora', sans-serif" }}
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all relative"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 w-72 bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl shadow-slate-950/60 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <span className="text-white text-sm font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
                  Notifications
                </span>
                <span className="bg-cyan-500/15 text-cyan-400 text-xs px-2 py-0.5 rounded-full border border-cyan-500/20">
                  {notifications.length} new
                </span>
              </div>
              {notifications.map((n, i) => (
                <div
                  key={i}
                  className="px-4 py-3 border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors cursor-pointer flex items-start gap-3"
                >
                  <span
                    className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      n.dot === "cyan"
                        ? "bg-cyan-400"
                        : n.dot === "emerald"
                        ? "bg-emerald-400"
                        : "bg-violet-400"
                    }`}
                  />
                  <div>
                    <p className="text-slate-300 text-xs leading-relaxed">{n.text}</p>
                    <p className="text-slate-600 text-xs mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-violet-500/20 transition-all">
          <span className="text-white text-xs font-bold">HR</span>
        </div>
      </div>
    </header>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-2xl border transition-all duration-300
        ${
          type === "success"
            ? "bg-emerald-950/90 border-emerald-500/30 shadow-emerald-500/10"
            : "bg-red-950/90 border-red-500/30 shadow-red-500/10"
        }
        backdrop-blur-xl`}
    >
      {type === "success" ? (
        <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
      ) : (
        <AlertCircle size={18} className="text-red-400 mt-0.5 flex-shrink-0" />
      )}
      <div>
        <p
          className={`text-sm font-semibold ${type === "success" ? "text-emerald-300" : "text-red-300"}`}
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {type === "success" ? "Criteria Saved!" : "Validation Error"}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">{message}</p>
      </div>
      <button onClick={onClose} className="ml-2 text-slate-500 hover:text-slate-300 transition-colors">
        <X size={14} />
      </button>
    </div>
  );
}

// ─── Skill Tag ────────────────────────────────────────────────────────────────
function SkillTag({ skill, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium px-2.5 py-1.5 rounded-lg group">
      <Code2 size={11} />
      {skill}
      <button
        onClick={() => onRemove(skill)}
        className="text-cyan-600 hover:text-red-400 transition-colors"
      >
        <X size={11} />
      </button>
    </span>
  );
}

// ─── Form Field Wrapper ───────────────────────────────────────────────────────
function FieldWrapper({ label, icon: Icon, error, required, hint, children }) {
  return (
    <div>
      <label
        className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        <Icon size={14} className="text-cyan-400" />
        {label}
        {required && <span className="text-red-400 text-xs">*</span>}
        {hint && <span className="ml-auto text-slate-600 text-xs font-normal">{hint}</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-red-400 text-xs">
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Job Form ─────────────────────────────────────────────────────────────────
function JobForm() {
  const initialState = {
    jobTitle: "",
    skillInput: "",
    skills: [],
    minCGPA: "",
    minExperience: "",
    jobType: "full-time",
    department: "",
    description: "",
  };

  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const skillInputRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.jobTitle.trim()) e.jobTitle = "Job title is required.";
    else if (form.jobTitle.trim().length < 3) e.jobTitle = "Title must be at least 3 characters.";
    if (form.skills.length === 0) e.skills = "Add at least one required skill.";
    if (!form.minCGPA) e.minCGPA = "Minimum CGPA is required.";
    else if (isNaN(form.minCGPA) || +form.minCGPA < 0 || +form.minCGPA > 10)
      e.minCGPA = "CGPA must be between 0 and 10.";
    if (!form.minExperience) e.minExperience = "Minimum experience is required.";
    else if (isNaN(form.minExperience) || +form.minExperience < 0)
      e.minExperience = "Experience must be a positive number.";
    return e;
  };

  const addSkill = (raw) => {
    const parsed = raw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !form.skills.includes(s));
    if (parsed.length > 0) {
      setForm((f) => ({ ...f, skills: [...f.skills, ...parsed], skillInput: "" }));
      setErrors((e) => ({ ...e, skills: undefined }));
    } else {
      setForm((f) => ({ ...f, skillInput: "" }));
    }
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(form.skillInput);
    }
  };

  const removeSkill = (skill) => {
    setForm((f) => ({ ...f, skills: f.skills.filter((s) => s !== skill) }));
  };

  // Dummy axios placeholder
  const fakeApiSave = async (payload) => {
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: { success: true, id: "JOB-" + Date.now() } }), 1800)
    );
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      setToast({ type: "error", message: "Please fix the highlighted fields." });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const payload = {
        jobTitle: form.jobTitle.trim(),
        requiredSkills: form.skills,
        minimumCGPA: parseFloat(form.minCGPA),
        minimumExperience: parseFloat(form.minExperience),
        jobType: form.jobType,
        department: form.department,
        description: form.description,
      };

      // axios.post('/api/job-criteria', payload) — placeholder
      const res = await fakeApiSave(payload);

      setToast({
        type: "success",
        message: `Job criteria saved successfully. ID: ${res.data.id}`,
      });
    } catch (err) {
      setToast({ type: "error", message: "Server error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(initialState);
    setErrors({});
  };

  const jobTypes = ["full-time", "part-time", "contract", "internship"];

  return (
    <div className="space-y-6">
      {/* Form Card */}
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl overflow-hidden">
        {/* Card header */}
        <div className="px-6 py-4 border-b border-slate-800/60 bg-slate-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center">
              <Briefcase size={16} className="text-cyan-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-base" style={{ fontFamily: "'Sora', sans-serif" }}>
                Job Requirements
              </h2>
              <p className="text-slate-500 text-xs">Define what you need in a candidate</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-medium">Draft</span>
          </div>
        </div>

        {/* Fields */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Job Title */}
          <div className="md:col-span-2">
            <FieldWrapper label="Job Title" icon={Briefcase} error={errors.jobTitle} required>
              <input
                type="text"
                value={form.jobTitle}
                onChange={(e) => {
                  setForm((f) => ({ ...f, jobTitle: e.target.value }));
                  if (errors.jobTitle) setErrors((er) => ({ ...er, jobTitle: undefined }));
                }}
                placeholder="e.g. Senior Frontend Engineer"
                className={`w-full bg-slate-800/60 border rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 placeholder-slate-600
                  ${errors.jobTitle ? "border-red-500/50 focus:border-red-500" : "border-slate-700/60 focus:border-cyan-500/60"}
                  focus:bg-slate-800 focus:shadow-lg focus:shadow-cyan-500/5`}
                style={{ fontFamily: "'Sora', sans-serif" }}
              />
            </FieldWrapper>
          </div>

          {/* Department */}
          <FieldWrapper label="Department" icon={Users} hint="Optional">
            <input
              type="text"
              value={form.department}
              onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
              placeholder="e.g. Engineering"
              className="w-full bg-slate-800/60 border border-slate-700/60 focus:border-cyan-500/60 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 placeholder-slate-600 focus:bg-slate-800"
              style={{ fontFamily: "'Sora', sans-serif" }}
            />
          </FieldWrapper>

          {/* Job Type */}
          <FieldWrapper label="Job Type" icon={Clock}>
            <div className="grid grid-cols-2 gap-2">
              {jobTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, jobType: t }))}
                  className={`py-2.5 rounded-xl text-xs font-medium capitalize transition-all duration-200
                    ${
                      form.jobType === t
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/15 border border-cyan-500/30 text-cyan-400"
                        : "bg-slate-800/60 border border-slate-700/60 text-slate-500 hover:text-slate-300 hover:border-slate-600"
                    }`}
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  {t}
                </button>
              ))}
            </div>
          </FieldWrapper>

          {/* Skills */}
          <div className="md:col-span-2">
            <FieldWrapper
              label="Required Skills"
              icon={Code2}
              error={errors.skills}
              required
              hint="Press Enter or comma to add"
            >
              {/* Tag area */}
              <div
                onClick={() => skillInputRef.current?.focus()}
                className={`min-h-[52px] bg-slate-800/60 border rounded-xl px-3 py-2.5 flex flex-wrap gap-2 items-center cursor-text transition-all duration-200
                  ${errors.skills ? "border-red-500/50" : "border-slate-700/60 focus-within:border-cyan-500/60"}
                  focus-within:bg-slate-800 focus-within:shadow-lg focus-within:shadow-cyan-500/5`}
              >
                {form.skills.map((s) => (
                  <SkillTag key={s} skill={s} onRemove={removeSkill} />
                ))}
                <input
                  ref={skillInputRef}
                  type="text"
                  value={form.skillInput}
                  onChange={(e) => setForm((f) => ({ ...f, skillInput: e.target.value }))}
                  onKeyDown={handleSkillKeyDown}
                  onBlur={() => form.skillInput.trim() && addSkill(form.skillInput)}
                  placeholder={form.skills.length === 0 ? "React, Node.js, Python..." : "Add more..."}
                  className="flex-1 min-w-[140px] bg-transparent text-white text-sm outline-none placeholder-slate-600"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                />
                {form.skillInput && (
                  <button
                    onClick={() => addSkill(form.skillInput)}
                    className="flex-shrink-0 w-6 h-6 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Plus size={12} className="text-cyan-400" />
                  </button>
                )}
              </div>
            </FieldWrapper>
          </div>

          {/* CGPA */}
          <FieldWrapper label="Minimum CGPA" icon={GraduationCap} error={errors.minCGPA} required hint="0 – 10 scale">
            <div className="relative">
              <input
                type="number"
                value={form.minCGPA}
                onChange={(e) => {
                  setForm((f) => ({ ...f, minCGPA: e.target.value }));
                  if (errors.minCGPA) setErrors((er) => ({ ...er, minCGPA: undefined }));
                }}
                placeholder="7.5"
                min="0"
                max="10"
                step="0.1"
                className={`w-full bg-slate-800/60 border rounded-xl px-4 py-3 pr-16 text-white text-sm outline-none transition-all duration-200 placeholder-slate-600
                  ${errors.minCGPA ? "border-red-500/50 focus:border-red-500" : "border-slate-700/60 focus:border-cyan-500/60"}
                  focus:bg-slate-800`}
                style={{ fontFamily: "'DM Mono', monospace" }}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-medium">
                / 10.0
              </span>
            </div>
            {form.minCGPA && !errors.minCGPA && (
              <div className="mt-2 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${(parseFloat(form.minCGPA) / 10) * 100}%` }}
                />
              </div>
            )}
          </FieldWrapper>

          {/* Experience */}
          <FieldWrapper label="Minimum Experience" icon={Clock} error={errors.minExperience} required hint="in years">
            <div className="relative">
              <input
                type="number"
                value={form.minExperience}
                onChange={(e) => {
                  setForm((f) => ({ ...f, minExperience: e.target.value }));
                  if (errors.minExperience) setErrors((er) => ({ ...er, minExperience: undefined }));
                }}
                placeholder="2"
                min="0"
                step="0.5"
                className={`w-full bg-slate-800/60 border rounded-xl px-4 py-3 pr-14 text-white text-sm outline-none transition-all duration-200 placeholder-slate-600
                  ${errors.minExperience ? "border-red-500/50 focus:border-red-500" : "border-slate-700/60 focus:border-cyan-500/60"}
                  focus:bg-slate-800`}
                style={{ fontFamily: "'DM Mono', monospace" }}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-medium">
                yrs
              </span>
            </div>
          </FieldWrapper>

          {/* Description */}
          <div className="md:col-span-2">
            <FieldWrapper label="Job Description" icon={Sparkles} hint="Optional">
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Briefly describe the role, responsibilities, and what you're looking for in a candidate..."
                rows={4}
                className="w-full bg-slate-800/60 border border-slate-700/60 focus:border-cyan-500/60 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 placeholder-slate-600 focus:bg-slate-800 resize-none"
                style={{ fontFamily: "'Sora', sans-serif" }}
              />
              <p className="text-slate-600 text-xs mt-1 text-right">
                {form.description.length}/500
              </p>
            </FieldWrapper>
          </div>
        </div>

        {/* Action Bar */}
        <div className="px-6 py-4 border-t border-slate-800/60 bg-slate-900/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            Fields marked <span className="text-red-400">*</span> are required
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-slate-400 hover:text-white text-sm font-medium rounded-xl transition-all duration-200"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <RotateCcw size={14} />
              Reset Form
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 disabled:hover:scale-100"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={15} />
                  Save Job Criteria
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

// ─── Stats Strip ──────────────────────────────────────────────────────────────
function StatsStrip() {
  const stats = [
    { label: "Active Jobs", value: "12", icon: Briefcase, color: "cyan" },
    { label: "Total Resumes", value: "1,284", icon: FileSearch, color: "violet" },
    { label: "Screened Today", value: "248", icon: TrendingUp, color: "emerald" },
    { label: "Shortlisted", value: "47", icon: Users, color: "blue" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-slate-900/60 border border-slate-700/40 hover:border-slate-600/50 rounded-xl p-4 flex items-center gap-3 transition-all duration-200 hover:shadow-lg group cursor-default"
        >
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0
              ${
                color === "cyan"
                  ? "bg-cyan-500/10 border border-cyan-500/20"
                  : color === "violet"
                  ? "bg-violet-500/10 border border-violet-500/20"
                  : color === "emerald"
                  ? "bg-emerald-500/10 border border-emerald-500/20"
                  : "bg-blue-500/10 border border-blue-500/20"
              }`}
          >
            <Icon
              size={16}
              className={
                color === "cyan"
                  ? "text-cyan-400"
                  : color === "violet"
                  ? "text-violet-400"
                  : color === "emerald"
                  ? "text-emerald-400"
                  : "text-blue-400"
              }
            />
          </div>
          <div>
            <p
              className="text-white font-bold text-lg leading-tight"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {value}
            </p>
            <p className="text-slate-500 text-xs">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Mobile Drawer ────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose, activePage, onNavigate }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed left-0 top-0 bottom-0 w-64 z-50 bg-slate-950 border-r border-slate-800 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
              <Brain size={14} className="text-white" />
            </div>
            <span className="text-white font-bold text-base" style={{ fontFamily: "'Sora', sans-serif" }}>
              Recr<span className="text-cyan-400">AI</span>t
            </span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>
        <Sidebar
          activePage={activePage}
          onNavigate={(id) => { onNavigate(id); onClose(); }}
          collapsed={false}
          onToggle={() => {}}
        />
      </div>
    </>
  );
}

// ─── Job Criteria Page ────────────────────────────────────────────────────────
export default function JobCriteriaPage() {
  useSoraFont();

  const [activePage, setActivePage] = useState("job-criteria");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased" style={{ fontFamily: "'Sora', sans-serif" }}>
      {/* Sidebar — desktop */}
      <div className="hidden md:block">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      {/* Mobile drawer */}
      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {/* Topbar */}
      <Topbar
        onMobileMenuOpen={() => setMobileOpen(true)}
        sidebarCollapsed={sidebarCollapsed}
      />

      {/* Main Content */}
      <main
        className={`transition-all duration-300 pt-16 min-h-screen
          ${sidebarCollapsed ? "md:ml-16" : "md:ml-56"}`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {/* Page Header */}
          <div className="mb-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-slate-600 text-xs mb-3">
              <span>Dashboard</span>
              <ChevronRight size={12} />
              <span className="text-cyan-400">Job Criteria</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1
                  className="text-2xl sm:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Create Job{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Criteria
                  </span>
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                  Define requirements that AI will use to screen and score candidates.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white text-xs font-medium rounded-xl transition-all">
                  <FileSearch size={13} />
                  View All Jobs
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <StatsStrip />

          {/* Form */}
          <JobForm />
        </div>
      </main>
    </div>
  );
}
