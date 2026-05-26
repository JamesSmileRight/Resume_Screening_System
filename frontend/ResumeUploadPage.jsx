import { useState, useRef, useCallback, useEffect } from "react";
import {
  Brain,
  LayoutDashboard,
  FileSearch,
  Upload,
  Settings,
  Users,
  Briefcase,
  BarChart3,
  LogOut,
  ChevronRight,
  Menu,
  X,
  FileText,
  CloudUpload,
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2,
  Sparkles,
  Eye,
  Trash2,
  RefreshCw,
  Info,
  ShieldCheck,
  Zap,
  Bell,
  Search,
  TrendingUp,
  Download,
  MoreHorizontal,
  FilePlus,
  ArrowRight,
  Star,
  Activity,
} from "lucide-react";

// ─── Font Loader ──────────────────────────────────────────────────────────────
function useFonts() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
}

const FONT = "'Plus Jakarta Sans', sans-serif";
const MONO = "'JetBrains Mono', monospace";

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ active, onNav, collapsed, onToggle }) {
  const nav = [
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
      className={`fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300
        ${collapsed ? "w-[60px]" : "w-[220px]"}
        bg-[#0a0f1e] border-r border-white/[0.06]`}
      style={{ fontFamily: FONT }}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/[0.06] gap-3 overflow-hidden flex-shrink-0">
        <div className="w-8 h-8 flex-shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Brain size={15} className="text-white" />
        </div>
        {!collapsed && (
          <span className="text-white font-extrabold text-[15px] tracking-tight whitespace-nowrap">
            Recr<span className="text-cyan-400">AI</span>t
          </span>
        )}
        <button
          onClick={onToggle}
          className="ml-auto text-white/20 hover:text-white/60 transition-colors flex-shrink-0"
        >
          <ChevronRight
            size={14}
            className={`transition-transform duration-300 ${collapsed ? "" : "rotate-180"}`}
          />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden">
        <div className={`${collapsed ? "px-2" : "px-3"} space-y-0.5`}>
          {nav.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                onClick={() => onNav(id)}
                title={collapsed ? label : undefined}
                className={`w-full flex items-center gap-3 rounded-xl transition-all duration-200
                  ${collapsed ? "justify-center py-3 px-0" : "px-3 py-2.5"}
                  ${
                    isActive
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "text-white/30 hover:text-white/70 hover:bg-white/[0.04]"
                  }`}
              >
                <Icon size={16} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-[13px] font-semibold whitespace-nowrap">{label}</span>
                )}
                {isActive && !collapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* User */}
      <div className="border-t border-white/[0.06] p-3 flex-shrink-0">
        <div
          className={`flex items-center gap-2.5 rounded-xl p-2 hover:bg-white/[0.04] transition-colors cursor-pointer group ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="w-7 h-7 flex-shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">HR</span>
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0">
                <p className="text-white/80 text-xs font-semibold truncate">HR Admin</p>
                <p className="text-white/30 text-[10px] truncate">admin@company.io</p>
              </div>
              <LogOut size={12} className="ml-auto text-white/20 group-hover:text-white/40 transition-colors flex-shrink-0" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────
function Topbar({ onMobileMenu, sidebarCollapsed }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifs = [
    { text: "Resume batch #12 analyzed", time: "Just now", color: "indigo" },
    { text: "3 top candidates shortlisted", time: "15m ago", color: "emerald" },
    { text: "New job criteria 'ML Engineer' saved", time: "2h ago", color: "cyan" },
  ];

  return (
    <header
      className={`fixed top-0 right-0 h-16 z-30 flex items-center justify-between px-5 border-b border-white/[0.06] bg-[#0a0f1e]/95 backdrop-blur-sm transition-all duration-300
        ${sidebarCollapsed ? "left-[60px]" : "left-[220px]"}`}
      style={{ fontFamily: FONT }}
    >
      <div className="flex items-center gap-3">
        <button onClick={onMobileMenu} className="md:hidden text-white/40 hover:text-white transition-colors">
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-2 w-52 focus-within:border-indigo-500/40 transition-colors">
          <Search size={13} className="text-white/30" />
          <input
            placeholder="Search resumes, candidates..."
            className="bg-transparent text-white/70 text-xs outline-none placeholder-white/20 w-full"
            style={{ fontFamily: FONT }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-white/20 flex items-center justify-center text-white/40 hover:text-white/80 transition-all relative"
          >
            <Bell size={15} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-400 rounded-full" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-11 w-72 bg-[#0d1426] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-white text-xs font-bold">Notifications</span>
                <span className="bg-indigo-500/15 text-indigo-400 text-[10px] px-2 py-0.5 rounded-full border border-indigo-500/20">
                  {notifs.length} new
                </span>
              </div>
              {notifs.map((n, i) => (
                <div key={i} className="px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors cursor-pointer flex items-start gap-3">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    n.color === "indigo" ? "bg-indigo-400" : n.color === "emerald" ? "bg-emerald-400" : "bg-cyan-400"
                  }`} />
                  <div>
                    <p className="text-white/60 text-xs leading-relaxed">{n.text}</p>
                    <p className="text-white/20 text-[10px] mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
          <span className="text-white text-xs font-bold">HR</span>
        </div>
      </div>
    </header>
  );
}

// ─── Upload Zone ──────────────────────────────────────────────────────────────
function UploadZone({ onFileSelected, uploadedFile, uploading, uploadProgress, analyzed, onAnalyze, onClear }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") onFileSelected(file);
  }, [onFileSelected]);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);
  const handleInput = (e) => {
    const file = e.target.files[0];
    if (file) onFileSelected(file);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  return (
    <div className="bg-[#0d1426]/80 border border-white/[0.07] rounded-2xl overflow-hidden" style={{ fontFamily: FONT }}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <CloudUpload size={17} className="text-indigo-400" />
          </div>
          <div>
            <h2 className="text-white font-bold text-[15px]">Upload Resume</h2>
            <p className="text-white/30 text-xs">PDF format, up to 10 MB</p>
          </div>
        </div>
        {uploadedFile && !uploading && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-white/30 hover:text-white/70 text-xs transition-colors"
          >
            <RefreshCw size={12} /> New Upload
          </button>
        )}
      </div>

      <div className="p-6">
        {/* Drop Zone */}
        {!uploadedFile ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => inputRef.current?.click()}
            className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 py-14 px-6
              ${dragging
                ? "border-indigo-400/60 bg-indigo-500/5 scale-[1.01]"
                : "border-white/10 hover:border-indigo-400/30 hover:bg-indigo-500/[0.03]"
              }`}
          >
            {/* Animated background rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className={`w-32 h-32 rounded-full border border-indigo-400 transition-all duration-700 ${dragging ? "scale-110 opacity-100" : "opacity-0"}`} />
              <div className={`absolute w-48 h-48 rounded-full border border-indigo-400/50 transition-all duration-700 delay-75 ${dragging ? "scale-110 opacity-100" : "opacity-0"}`} />
            </div>

            {/* Icon */}
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300
              ${dragging
                ? "bg-indigo-500/20 border border-indigo-400/40 scale-110"
                : "bg-white/[0.04] border border-white/10 group-hover:border-indigo-500/20"
              }`}
            >
              <CloudUpload size={34} className={`transition-colors duration-300 ${dragging ? "text-indigo-400" : "text-white/20"}`} />
            </div>

            <p className="text-white/80 font-bold text-base mb-1">
              {dragging ? "Drop your resume here" : "Drag & drop your resume"}
            </p>
            <p className="text-white/30 text-sm mb-4">or click to browse files</p>

            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <FileText size={13} className="text-indigo-400" />
              <span className="text-indigo-400 text-xs font-semibold">PDF files only</span>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept=".pdf"
              onChange={handleInput}
              className="hidden"
            />
          </div>
        ) : (
          /* File card */
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
            {/* File info */}
            <div className="flex items-center gap-4 px-5 py-4 border-b border-white/[0.06]">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                <FileText size={22} className="text-red-400" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-white font-semibold text-sm truncate" style={{ fontFamily: MONO }}>
                  {uploadedFile.name}
                </p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-white/30 text-xs">{formatSize(uploadedFile.size)}</span>
                  <span className="text-white/10">·</span>
                  <span className="text-white/30 text-xs">PDF Document</span>
                </div>
              </div>
              {analyzed ? (
                <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                  <CheckCircle2 size={12} className="text-emerald-400" />
                  <span className="text-emerald-400 text-xs font-semibold">Analyzed</span>
                </div>
              ) : uploading ? (
                <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                  <Loader2 size={12} className="text-indigo-400 animate-spin" />
                  <span className="text-indigo-400 text-xs font-semibold">Processing</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                  <Clock size={12} className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-semibold">Ready</span>
                </div>
              )}
            </div>

            {/* Progress bar */}
            {uploading && (
              <div className="px-5 py-4 border-b border-white/[0.06]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/50 text-xs font-medium">Uploading & analyzing...</span>
                  <span className="text-indigo-400 text-xs font-bold" style={{ fontFamily: MONO }}>
                    {uploadProgress}%
                  </span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-300 relative overflow-hidden"
                    style={{ width: `${uploadProgress}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_1.5s_infinite]" />
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  {["Parsing text", "Extracting skills", "Scoring fit", "Generating report"].map((step, i) => (
                    <div key={step} className="flex items-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        uploadProgress > i * 25 + 20 ? "bg-indigo-400" : "bg-white/10"
                      }`} />
                      <span className={`text-[10px] transition-colors duration-300 ${
                        uploadProgress > i * 25 + 20 ? "text-indigo-400" : "text-white/20"
                      }`}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analyzed result */}
            {analyzed && (
              <div className="px-5 py-4 border-b border-white/[0.06] bg-emerald-500/[0.03]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-emerald-400 font-bold text-sm">Analysis Complete!</p>
                    <p className="text-white/40 text-xs mt-0.5">
                      Resume parsed successfully. AI match score and candidate profile are ready.
                    </p>
                  </div>
                  <div className="ml-auto text-right flex-shrink-0">
                    <p className="text-white font-black text-2xl" style={{ fontFamily: MONO }}>87</p>
                    <p className="text-white/30 text-[10px]">AI Score</p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="px-5 py-3.5 flex items-center justify-between gap-3">
              <button
                onClick={onClear}
                className="flex items-center gap-1.5 text-white/30 hover:text-white/60 text-xs transition-colors"
              >
                <Trash2 size={12} /> Remove
              </button>
              {!uploading && !analyzed && (
                <button
                  onClick={onAnalyze}
                  className="group flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: FONT }}
                >
                  <Sparkles size={14} />
                  Analyze Resume
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
              {analyzed && (
                <button className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 text-white/70 hover:text-white text-xs font-semibold rounded-xl transition-all">
                  <Eye size={13} /> View Report
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Upload Guidelines ────────────────────────────────────────────────────────
function UploadGuidelines() {
  const tips = [
    { icon: ShieldCheck, color: "emerald", title: "Accepted Format", desc: "PDF files only. DOC/DOCX not supported currently." },
    { icon: Zap, color: "indigo", title: "File Size Limit", desc: "Maximum 10 MB per resume upload. Compress if needed." },
    { icon: Star, color: "amber", title: "Better Matching", desc: "Use standard section headers: Skills, Experience, Education." },
    { icon: Activity, color: "cyan", title: "AI Parsing Tips", desc: "Avoid image-only PDFs. Text-based PDFs yield best results." },
  ];

  return (
    <div className="bg-[#0d1426]/80 border border-white/[0.07] rounded-2xl overflow-hidden" style={{ fontFamily: FONT }}>
      <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
          <Info size={15} className="text-amber-400" />
        </div>
        <div>
          <h3 className="text-white font-bold text-[14px]">Upload Guidelines</h3>
          <p className="text-white/30 text-xs">For best AI analysis results</p>
        </div>
      </div>
      <div className="p-4 space-y-3">
        {tips.map(({ icon: Icon, color, title, desc }) => (
          <div
            key={title}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors group cursor-default"
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5
              ${color === "emerald" ? "bg-emerald-500/10 border border-emerald-500/20"
                : color === "indigo" ? "bg-indigo-500/10 border border-indigo-500/20"
                : color === "amber" ? "bg-amber-500/10 border border-amber-500/20"
                : "bg-cyan-500/10 border border-cyan-500/20"}`}
            >
              <Icon size={13} className={
                color === "emerald" ? "text-emerald-400"
                : color === "indigo" ? "text-indigo-400"
                : color === "amber" ? "text-amber-400"
                : "text-cyan-400"
              } />
            </div>
            <div>
              <p className="text-white/80 text-xs font-semibold">{title}</p>
              <p className="text-white/30 text-[11px] mt-0.5 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Supported tags */}
      <div className="px-5 pb-4 pt-1 border-t border-white/[0.06] mt-1">
        <p className="text-white/25 text-[10px] font-semibold uppercase tracking-widest mb-2">
          Skills Extracted
        </p>
        <div className="flex flex-wrap gap-1.5">
          {["Python", "React", "Node.js", "SQL", "ML", "AWS", "Docker", "Java"].map((s) => (
            <span
              key={s}
              className="text-[10px] px-2 py-1 bg-white/[0.04] border border-white/[0.07] text-white/40 rounded-lg"
              style={{ fontFamily: MONO }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Recent Uploads ───────────────────────────────────────────────────────────
function RecentUploads() {
  const uploads = [
    { name: "sarah_chen_resume.pdf", candidate: "Sarah Chen", time: "2 min ago", score: 94, status: "analyzed", role: "Frontend Engineer" },
    { name: "marcus_johnson_cv.pdf", candidate: "Marcus Johnson", time: "18 min ago", score: 87, status: "analyzed", role: "Full Stack Dev" },
    { name: "priya_patel_resume.pdf", candidate: "Priya Patel", time: "1h ago", score: 91, status: "analyzed", role: "Data Scientist" },
    { name: "alex_rivera_cv.pdf", candidate: "Alex Rivera", time: "2h ago", score: 73, status: "analyzed", role: "DevOps Engineer" },
    { name: "jordan_kim_resume.pdf", candidate: "Jordan Kim", time: "3h ago", score: null, status: "processing", role: "ML Engineer" },
    { name: "taylor_brooks_cv.pdf", candidate: "Taylor Brooks", time: "5h ago", score: 61, status: "analyzed", role: "Backend Engineer" },
  ];

  const statusConfig = {
    analyzed: { label: "Analyzed", color: "emerald", dot: "bg-emerald-400" },
    processing: { label: "Processing", color: "indigo", dot: "bg-indigo-400 animate-pulse" },
    failed: { label: "Failed", color: "red", dot: "bg-red-400" },
  };

  const scoreColor = (s) => {
    if (s >= 85) return "text-emerald-400";
    if (s >= 70) return "text-cyan-400";
    return "text-amber-400";
  };

  const [menuOpen, setMenuOpen] = useState(null);

  return (
    <div className="bg-[#0d1426]/80 border border-white/[0.07] rounded-2xl overflow-hidden" style={{ fontFamily: FONT }}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
            <Clock size={15} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-[14px]">Recent Uploads</h3>
            <p className="text-white/30 text-xs">{uploads.length} resumes today</p>
          </div>
        </div>
        <button className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-xs font-semibold transition-colors">
          View All <ChevronRight size={12} />
        </button>
      </div>

      {/* Table header */}
      <div className="px-5 py-2.5 grid grid-cols-12 gap-2 border-b border-white/[0.04]">
        <span className="col-span-5 text-[10px] text-white/25 font-semibold uppercase tracking-widest">Candidate</span>
        <span className="col-span-3 text-[10px] text-white/25 font-semibold uppercase tracking-widest hidden sm:block">Role</span>
        <span className="col-span-2 text-[10px] text-white/25 font-semibold uppercase tracking-widest text-center">Score</span>
        <span className="col-span-2 text-[10px] text-white/25 font-semibold uppercase tracking-widest text-right">Status</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-white/[0.04]">
        {uploads.map((u, i) => {
          const { label, color, dot } = statusConfig[u.status];
          return (
            <div
              key={i}
              className="px-5 py-3.5 grid grid-cols-12 gap-2 items-center hover:bg-white/[0.02] transition-colors group"
            >
              {/* Candidate */}
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full flex-shrink-0 bg-gradient-to-br from-indigo-500/30 to-purple-600/20 border border-white/[0.08] flex items-center justify-center">
                  <span className="text-white/60 text-[10px] font-bold">
                    {u.candidate.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-white/80 text-xs font-semibold truncate">{u.candidate}</p>
                  <p className="text-white/25 text-[10px] truncate" style={{ fontFamily: MONO }}>
                    {u.name}
                  </p>
                </div>
              </div>

              {/* Role */}
              <div className="col-span-3 hidden sm:block">
                <span className="text-white/35 text-xs">{u.role}</span>
              </div>

              {/* Score */}
              <div className="col-span-2 flex flex-col items-center">
                {u.score ? (
                  <>
                    <span className={`font-black text-sm ${scoreColor(u.score)}`} style={{ fontFamily: MONO }}>
                      {u.score}
                    </span>
                    <div className="w-10 h-1 bg-white/[0.06] rounded-full overflow-hidden mt-0.5">
                      <div
                        className={`h-full rounded-full ${
                          u.score >= 85 ? "bg-emerald-400" : u.score >= 70 ? "bg-cyan-400" : "bg-amber-400"
                        }`}
                        style={{ width: `${u.score}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <Loader2 size={14} className="text-indigo-400 animate-spin" />
                )}
              </div>

              {/* Status */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                <div className={`hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-${color}-500/10 border border-${color}-500/20`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                  <span className={`text-${color}-400 text-[10px] font-semibold`}>{label}</span>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen(menuOpen === i ? null : i)}
                    className="w-6 h-6 rounded-lg hover:bg-white/[0.06] flex items-center justify-center text-white/20 hover:text-white/50 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <MoreHorizontal size={13} />
                  </button>
                  {menuOpen === i && (
                    <div className="absolute right-0 top-7 w-36 bg-[#0d1426] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden z-50">
                      {[
                        { icon: Eye, label: "View Report" },
                        { icon: Download, label: "Download" },
                        { icon: Trash2, label: "Delete", red: true },
                      ].map(({ icon: Icon, label: l, red }) => (
                        <button
                          key={l}
                          onClick={() => setMenuOpen(null)}
                          className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors hover:bg-white/[0.04] ${
                            red ? "text-red-400 hover:text-red-300" : "text-white/50 hover:text-white/80"
                          }`}
                        >
                          <Icon size={12} /> {l}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer stats */}
      <div className="px-5 py-3 border-t border-white/[0.06] bg-white/[0.01] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-white/30 text-[10px]">5 analyzed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-white/30 text-[10px]">1 processing</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-white/20 text-[10px]">
          <TrendingUp size={11} className="text-indigo-400" />
          <span className="text-indigo-400">Avg. 83 score today</span>
        </div>
      </div>
    </div>
  );
}

// ─── Quick Stats Bar ──────────────────────────────────────────────────────────
function QuickStats() {
  const stats = [
    { label: "Uploaded Today", value: "24", icon: Upload, color: "indigo", delta: "+8" },
    { label: "Analyzed", value: "19", icon: FileSearch, color: "emerald", delta: "+5" },
    { label: "Avg AI Score", value: "83%", icon: Sparkles, color: "cyan", delta: "+2%" },
    { label: "Shortlisted", value: "7", icon: Star, color: "amber", delta: "+3" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {stats.map(({ label, value, icon: Icon, color, delta }) => (
        <div
          key={label}
          className="bg-[#0d1426]/80 border border-white/[0.07] hover:border-white/[0.12] rounded-2xl p-4 transition-all duration-200 hover:shadow-lg group cursor-default"
          style={{ fontFamily: FONT }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center
              ${color === "indigo" ? "bg-indigo-500/10 border border-indigo-500/20"
                : color === "emerald" ? "bg-emerald-500/10 border border-emerald-500/20"
                : color === "cyan" ? "bg-cyan-500/10 border border-cyan-500/20"
                : "bg-amber-500/10 border border-amber-500/20"}`}
            >
              <Icon size={15} className={
                color === "indigo" ? "text-indigo-400"
                : color === "emerald" ? "text-emerald-400"
                : color === "cyan" ? "text-cyan-400"
                : "text-amber-400"
              } />
            </div>
            <span className="text-emerald-400 text-[10px] font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">
              {delta}
            </span>
          </div>
          <p className="text-white font-black text-2xl" style={{ fontFamily: MONO }}>{value}</p>
          <p className="text-white/30 text-[11px] mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Mobile Drawer ────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose, active, onNav }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" onClick={onClose} />}
      <div className={`fixed left-0 top-0 bottom-0 w-[220px] z-50 bg-[#0a0f1e] border-r border-white/[0.06] transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/[0.06]" style={{ fontFamily: FONT }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Brain size={13} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-[14px]">Recr<span className="text-cyan-400">AI</span>t</span>
          </div>
          <button onClick={onClose} className="text-white/30 hover:text-white transition-colors"><X size={16} /></button>
        </div>
        <Sidebar active={active} onNav={(id) => { onNav(id); onClose(); }} collapsed={false} onToggle={() => {}} />
      </div>
    </>
  );
}

// ─── Resume Upload Page ───────────────────────────────────────────────────────
export default function ResumeUploadPage() {
  useFonts();

  const [active, setActive] = useState("resume-upload");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analyzed, setAnalyzed] = useState(false);

  // Fake axios upload + analysis simulation
  const handleAnalyze = async () => {
    setUploading(true);
    setUploadProgress(0);

    // Simulate: axios.post('/api/resume/upload', formData, { onUploadProgress })
    for (let p = 0; p <= 100; p += 4) {
      await new Promise((r) => setTimeout(r, 60));
      setUploadProgress(Math.min(p, 100));
    }

    setUploading(false);
    setAnalyzed(true);
  };

  const handleClear = () => {
    setUploadedFile(null);
    setUploading(false);
    setUploadProgress(0);
    setAnalyzed(false);
  };

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

      <div className="min-h-screen bg-[#070c18] text-white antialiased" style={{ fontFamily: FONT }}>
        {/* Sidebar desktop */}
        <div className="hidden md:block">
          <Sidebar active={active} onNav={setActive} collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
        </div>

        {/* Mobile drawer */}
        <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} active={active} onNav={setActive} />

        {/* Topbar */}
        <Topbar onMobileMenu={() => setMobileOpen(true)} sidebarCollapsed={collapsed} />

        {/* Main */}
        <main className={`transition-all duration-300 pt-16 min-h-screen ${collapsed ? "md:ml-[60px]" : "md:ml-[220px]"}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

            {/* Page header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-white/25 text-xs mb-3">
                <span>Dashboard</span>
                <ChevronRight size={11} />
                <span className="text-indigo-400">Upload Resumes</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Resume{" "}
                    <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      Upload
                    </span>
                  </h1>
                  <p className="text-white/30 text-sm mt-1">
                    Upload PDF resumes for instant AI screening and candidate scoring.
                  </p>
                </div>
                <button className="flex items-center gap-2 px-3.5 py-2 bg-indigo-500/10 hover:bg-indigo-500/15 border border-indigo-500/20 text-indigo-400 text-xs font-semibold rounded-xl transition-all self-start sm:self-auto">
                  <FilePlus size={13} /> Bulk Upload
                </button>
              </div>
            </div>

            {/* Stats */}
            <QuickStats />

            {/* Main grid */}
            <div className="grid lg:grid-cols-3 gap-5 mb-6">
              {/* Upload zone — 2 cols */}
              <div className="lg:col-span-2">
                <UploadZone
                  onFileSelected={(f) => { setUploadedFile(f); setAnalyzed(false); setUploadProgress(0); }}
                  uploadedFile={uploadedFile}
                  uploading={uploading}
                  uploadProgress={uploadProgress}
                  analyzed={analyzed}
                  onAnalyze={handleAnalyze}
                  onClear={handleClear}
                />
              </div>

              {/* Guidelines — 1 col */}
              <div>
                <UploadGuidelines />
              </div>
            </div>

            {/* Recent uploads — full width */}
            <RecentUploads />
          </div>
        </main>
      </div>
    </>
  );
}
