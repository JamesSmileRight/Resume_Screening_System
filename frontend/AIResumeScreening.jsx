import { useState, useEffect } from "react";
import {
  FileSearch,
  Brain,
  LayoutDashboard,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Users,
  TrendingUp,
  Upload,
  ChevronRight,
  Star,
  Zap,
  Shield,
  Clock,
  BarChart3,
  Filter,
} from "lucide-react";

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Upload Resume", href: "#upload" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-xl border-b border-cyan-500/10 shadow-lg shadow-cyan-500/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg rotate-3" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Brain size={16} className="text-white" />
              </div>
            </div>
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Recr<span className="text-cyan-400">AI</span>t
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-slate-400 hover:text-cyan-400 text-sm font-medium transition-all duration-200 rounded-lg hover:bg-cyan-400/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200">
              Sign In
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-96 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 text-slate-400 hover:text-cyan-400 text-sm font-medium rounded-lg hover:bg-cyan-400/5 transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 mt-2 px-4">
              <button className="flex-1 py-2 text-slate-400 border border-slate-700 text-sm rounded-lg hover:border-cyan-500/50 transition-colors">
                Sign In
              </button>
              <button className="flex-1 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-lg">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── Dashboard Preview Card ────────────────────────────────────────────────────
function DashboardPreview() {
  const candidates = [
    { name: "Sarah Chen", role: "Sr. Frontend Dev", score: 94, status: "top" },
    { name: "Marcus Johnson", role: "Full Stack Eng.", score: 87, status: "good" },
    { name: "Priya Patel", role: "React Developer", score: 91, status: "top" },
    { name: "Alex Rivera", role: "UI/UX Engineer", score: 78, status: "good" },
  ];

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-3xl blur-2xl" />

      <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-5 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">
              Live Screening
            </p>
            <h3
              className="text-white font-bold text-base"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Candidate Pipeline
            </h3>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-medium">Live</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Screened", value: "1,284", icon: FileSearch, color: "cyan" },
            { label: "Shortlisted", value: "47", icon: CheckCircle, color: "emerald" },
            { label: "Score Avg", value: "83%", icon: TrendingUp, color: "violet" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className={`bg-slate-800/60 border border-slate-700/40 rounded-xl p-2.5 text-center`}
            >
              <Icon
                size={14}
                className={`mx-auto mb-1 ${
                  color === "cyan"
                    ? "text-cyan-400"
                    : color === "emerald"
                    ? "text-emerald-400"
                    : "text-violet-400"
                }`}
              />
              <p
                className="text-white font-bold text-sm"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {value}
              </p>
              <p className="text-slate-500 text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Candidates */}
        <div className="space-y-2">
          {candidates.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-between bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/30 rounded-xl px-3 py-2.5 transition-all duration-200 group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center">
                  <span className="text-cyan-400 text-xs font-bold">
                    {c.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">
                    {c.name}
                  </p>
                  <p className="text-slate-500 text-xs">{c.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      c.score >= 90
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500"
                        : "bg-gradient-to-r from-violet-400 to-purple-500"
                    }`}
                    style={{ width: `${c.score}%` }}
                  />
                </div>
                <span
                  className={`text-xs font-bold ${
                    c.score >= 90 ? "text-cyan-400" : "text-violet-400"
                  }`}
                >
                  {c.score}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-3 pt-3 border-t border-slate-700/40 flex items-center justify-between">
          <span className="text-slate-500 text-xs">Updated 2s ago</span>
          <button className="text-cyan-400 text-xs font-medium hover:text-cyan-300 transition-colors flex items-center gap-1">
            View All <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-700/5 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#00e5ff 1px, transparent 1px), linear-gradient(90deg, #00e5ff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-full mb-6">
              <Sparkles size={13} className="text-cyan-400" />
              <span className="text-cyan-400 text-xs font-semibold tracking-wide uppercase">
                Powered by Advanced AI
              </span>
            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-6"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              AI Resume{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Screening
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 rounded-full" />
              </span>{" "}
              System
            </h1>

            {/* Subtitle */}
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              Automate resume analysis, candidate filtering, and recruitment
              workflows using{" "}
              <span className="text-cyan-400 font-medium">AI-powered screening</span>{" "}
              that saves time and surfaces the best talent instantly.
            </p>

            {/* Bullets */}
            <div className="flex flex-col gap-2.5 mb-8">
              {[
                "Screen 1000+ resumes in under 60 seconds",
                "97% accuracy in candidate-role matching",
                "Reduce hiring time by up to 80%",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={11} className="text-cyan-400" />
                  </div>
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 text-sm">
                Get Started Free
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-slate-600 text-white font-semibold rounded-xl transition-all duration-300 text-sm">
                <LayoutDashboard size={16} className="text-cyan-400" />
                View Dashboard
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-slate-800">
              <div className="flex -space-x-2">
                {["SC", "MJ", "PP", "AR"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 border-2 border-slate-950 flex items-center justify-center"
                  >
                    <span className="text-slate-300 text-xs font-bold">{initials}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-500 text-xs">
                  Trusted by <span className="text-slate-300 font-medium">2,400+</span>{" "}
                  HR teams
                </p>
              </div>
            </div>
          </div>

          {/* Right — Dashboard Card */}
          <div className="flex justify-center lg:justify-end">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, description, accent, highlights }) {
  return (
    <div className="group relative bg-slate-900/60 border border-slate-700/40 hover:border-cyan-500/30 rounded-2xl p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1 cursor-pointer overflow-hidden">
      {/* Hover glow */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${accent} rounded-2xl`}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600/40 group-hover:border-cyan-500/30 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
          <Icon size={22} className="text-cyan-400" />
        </div>

        {/* Title */}
        <h3
          className="text-white font-bold text-xl mb-2"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>

        {/* Highlights */}
        <div className="space-y-2">
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Zap size={11} className="text-cyan-400 flex-shrink-0" />
              <span className="text-slate-400 text-xs">{item}</span>
            </div>
          ))}
        </div>

        {/* Learn more */}
        <div className="mt-5 flex items-center gap-1.5 text-cyan-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Learn more <ChevronRight size={14} />
        </div>
      </div>
    </div>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: FileSearch,
      title: "Resume Parsing",
      description:
        "Extract and structure data from any resume format — PDF, DOCX, or plain text — with intelligent OCR and NLP-powered parsing.",
      accent: "bg-gradient-to-br from-cyan-500/5 to-transparent",
      highlights: [
        "Supports PDF, DOCX, LinkedIn exports",
        "Extracts skills, experience & education",
        "Handles 50+ languages automatically",
      ],
    },
    {
      icon: Brain,
      title: "AI Candidate Scoring",
      description:
        "Score every candidate against your job description using our multi-dimensional AI model — removing bias and saving hours of manual review.",
      accent: "bg-gradient-to-br from-violet-500/5 to-transparent",
      highlights: [
        "97% match accuracy vs manual review",
        "Bias-free, explainable scoring",
        "Custom scoring rubrics per role",
      ],
    },
    {
      icon: LayoutDashboard,
      title: "Recruiter Dashboard",
      description:
        "One unified view for your entire pipeline — visualize candidate rankings, export shortlists, and collaborate with your hiring team in real time.",
      accent: "bg-gradient-to-br from-blue-500/5 to-transparent",
      highlights: [
        "Real-time pipeline analytics",
        "One-click shortlist export",
        "Team collaboration & notes",
      ],
    },
  ];

  return (
    <section id="features" className="relative py-24 bg-slate-950">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-full mb-4">
            <Filter size={13} className="text-violet-400" />
            <span className="text-violet-400 text-xs font-semibold tracking-wide uppercase">
              Core Features
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Everything your team needs to{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              hire smarter
            </span>
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Three powerful modules working together to transform your recruitment
            process from days to minutes.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {features.map((feat) => (
            <FeatureCard key={feat.title} {...feat} />
          ))}
        </div>

        {/* Bottom stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 pt-14 border-t border-slate-800">
          {[
            { value: "1M+", label: "Resumes Processed", icon: FileSearch },
            { value: "80%", label: "Faster Screening", icon: Clock },
            { value: "97%", label: "Match Accuracy", icon: Shield },
            { value: "2,400+", label: "Teams Using RecrAIt", icon: Users },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="text-center">
              <Icon size={18} className="text-cyan-400 mx-auto mb-2" />
              <p
                className="text-white text-2xl font-black"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {value}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Dashboard Section ────────────────────────────────────────────────────────
function DashboardSection() {
  const mockData = [
    { label: "Mon", filled: 65 },
    { label: "Tue", filled: 80 },
    { label: "Wed", filled: 45 },
    { label: "Thu", filled: 90 },
    { label: "Fri", filled: 72 },
    { label: "Sat", filled: 30 },
  ];

  return (
    <section id="dashboard" className="relative py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: mock analytics UI */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 to-violet-600/10 rounded-3xl blur-2xl" />
            <div className="relative bg-slate-900/70 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-medium">
                    Weekly Analytics
                  </p>
                  <h3
                    className="text-white font-bold text-lg"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    Screening Activity
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 size={14} className="text-cyan-400" />
                  <span className="text-emerald-400 text-sm font-semibold">
                    +23%
                  </span>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="flex items-end gap-2 h-32 mb-5">
                {mockData.map(({ label, filled }) => (
                  <div key={label} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col justify-end" style={{ height: "100px" }}>
                      <div
                        className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-md opacity-80 hover:opacity-100 transition-opacity"
                        style={{ height: `${filled}%` }}
                      />
                    </div>
                    <span className="text-slate-500 text-xs">{label}</span>
                  </div>
                ))}
              </div>

              {/* Role breakdown */}
              <div className="space-y-2.5">
                {[
                  { role: "Frontend Engineer", count: 234, pct: 78 },
                  { role: "Data Scientist", count: 187, pct: 62 },
                  { role: "Product Manager", count: 143, pct: 47 },
                ].map(({ role, count, pct }) => (
                  <div key={role} className="flex items-center gap-3">
                    <span className="text-slate-400 text-xs w-32 flex-shrink-0">{role}</span>
                    <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-slate-400 text-xs w-8 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-full mb-5">
              <BarChart3 size={13} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wide uppercase">
                Recruiter Dashboard
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Your recruitment ops,{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                fully visible
              </span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-base">
              Monitor your entire hiring funnel from a single dashboard. See
              screening volume, candidate scores, and role-specific trends — all
              updated in real time.
            </p>
            <div className="space-y-3 mb-8">
              {[
                { icon: TrendingUp, label: "Real-time pipeline metrics" },
                { icon: Users, label: "Collaborative team workspace" },
                { icon: Shield, label: "GDPR-compliant candidate data" },
                { icon: Zap, label: "One-click integrations with ATS tools" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700/50 flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-cyan-400" />
                  </div>
                  <span className="text-slate-300 text-sm">{label}</span>
                </div>
              ))}
            </div>
            <button className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 text-sm">
              Explore Dashboard
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Upload CTA Section ───────────────────────────────────────────────────────
function UploadSection() {
  return (
    <section id="upload" className="relative py-24 bg-slate-950">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />
      </div>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-3xl p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center mx-auto mb-5">
              <Upload size={28} className="text-cyan-400" />
            </div>
            <h2
              className="text-3xl font-black text-white mb-3"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Ready to transform your hiring?
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Upload your first batch of resumes and watch AI do the heavy lifting.
              No setup required — results in under 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="group flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105">
                <Upload size={16} />
                Upload Resumes
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </button>
              <button className="flex items-center justify-center gap-2 px-7 py-4 bg-transparent border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all duration-300">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-md flex items-center justify-center">
              <Brain size={12} className="text-white" />
            </div>
            <span
              className="text-white font-bold text-sm"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Recr<span className="text-cyan-400">AI</span>t
            </span>
          </div>
          <p className="text-slate-500 text-xs">
            © 2026 RecrAIt. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Landing Page (root) ──────────────────────────────────────────────────────
export default function LandingPage() {
  useEffect(() => {
    // Load Sora font
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 antialiased">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DashboardSection />
      <UploadSection />
      <Footer />
    </div>
  );
}
