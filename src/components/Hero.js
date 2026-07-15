import Link from "next/link";
import { personalInfo, skillCategories } from "@/data/portfolio";

export default function Hero() {
  // Grab top skills from frontend and backend categories
  const topSkills = [
    ...skillCategories[0].skills.slice(0, 3),
    ...skillCategories[1].skills.slice(0, 2),
  ].map((s) => s.name);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(160deg, #eef2ff 0%, #faf5ff 30%, #fff1f2 60%, #f0f9ff 100%)",
      }}
    >
      {/* Floating bg shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-500/10 blur-[80px] animate-float" />
        <div className="absolute -bottom-12 -left-12 w-72 h-72 rounded-full bg-purple-500/10 blur-[80px] animate-float [animation-delay:-5s]" />
        <div className="absolute top-[40%] left-[30%] w-48 h-48 rounded-full bg-rose-500/8 blur-[80px] animate-float [animation-delay:-10s]" />
        <div className="absolute top-[20%] right-[30%] w-56 h-56 rounded-full bg-blue-500/8 blur-[80px] animate-float [animation-delay:-15s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left — Text content */}
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 px-5 py-2 rounded-full text-sm font-medium text-slate-600 shadow-sm animate-fade-in-up mb-6">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-dot" />
            {personalInfo.tagline}
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 mb-4 animate-fade-in-up delay-100">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-primary-500 via-purple-500 to-violet-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl font-semibold text-primary-500 font-mono mb-5 animate-fade-in-up delay-200">
            {personalInfo.role}
          </p>

          {/* Description */}
          <p className="text-lg text-slate-500 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-in-up delay-300">
            {personalInfo.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10 animate-fade-in-up delay-400">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary-500 via-primary-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
              View Projects
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 shadow-sm hover:border-primary-300 hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Get In Touch
            </Link>
          </div>

          {/* Social Links — GitHub Linkedin */}
          <div className="flex gap-3 justify-center lg:justify-start animate-fade-in-up delay-500">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-500 shadow-sm hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 00-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 004 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
            </a>
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin"
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-500 shadow-sm hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            )}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-500 shadow-sm hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right — Code Window */}
        <div className="flex justify-center animate-fade-in-up delay-300">
          <div className="w-full max-w-md bg-slate-900 rounded-2xl overflow-hidden shadow-2xl shadow-primary-500/10 lg:[transform:perspective(1000px)_rotateY(-5deg)_rotateX(2deg)] lg:hover:[transform:perspective(1000px)_rotateY(0deg)_rotateX(0deg)] transition-transform duration-500">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-3.5 bg-white/5 border-b border-white/10">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                developer.ts
              </span>
            </div>
            {/* Code */}
            <pre className="p-6 font-mono text-sm leading-7 overflow-x-auto">
              <code>
                <span className="text-purple-300">const</span>{" "}
                <span className="text-blue-300">developer</span>
                {" = {\n"}
                {"  "}
                <span className="text-orange-300">name</span>
                {": "}
                <span className="text-green-300">
                  &quot;{personalInfo.name}&quot;
                </span>
                {",\n"}
                {"  "}
                <span className="text-orange-300">role</span>
                {": "}
                <span className="text-green-300">
                  &quot;{personalInfo.role}&quot;
                </span>
                {",\n"}
                {"  "}
                <span className="text-orange-300">skills</span>
                {": [\n"}
                {topSkills.map((s, i) => (
                  <span key={s}>
                    {"    "}
                    <span className="text-green-300">&quot;{s}&quot;</span>
                    {i < topSkills.length - 1 ? ",\n" : "\n"}
                  </span>
                ))}
                {"  ],\n"}
                {"  "}
                <span className="text-orange-300">passionate</span>
                {": "}
                <span className="text-amber-300">true</span>
                {",\n"}
                {"  "}
                <span className="text-orange-300">hireable</span>
                {": "}
                <span className="text-amber-300">true</span>
                {"\n};\n\n"}
                <span className="text-purple-300">export default</span>{" "}
                developer;
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 animate-bounce-gentle"
      >
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 9l-7 7-7-7"/></svg>
      </Link>
    </section>
  );
}
