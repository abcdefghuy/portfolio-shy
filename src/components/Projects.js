"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block font-mono text-xs font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full border border-primary-100 uppercase tracking-wider mb-4">
            What I&apos;ve built
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured Projects
          </h2>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const isExpanded = expandedIdx === i;

            return (
              <div
                key={project.title}
                className={`group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: visible ? `${i * 100}ms` : "0ms",
                }}
              >
                {/* Image/gradient header */}
                <div className="aspect-[16/10] relative w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  {/* Shimmer overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />

                  {/* Team & period badge */}
                  <div className="absolute top-4 right-4 flex gap-2 z-10">
                    <span className="text-[0.65rem] font-semibold bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full">
                      {project.team}
                    </span>
                    <span className="text-[0.65rem] font-semibold bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full">
                      {project.period}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-7 flex-1 flex flex-col">
                  <span className="font-mono text-[0.7rem] text-primary-500 font-semibold uppercase tracking-wider mb-2">
                    {project.type}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  {project.highlights && (
                    <div className="mb-5">
                      <ul className="space-y-1.5 text-sm text-slate-500 transition-all duration-300">
                        {project.highlights
                          .slice(0, isExpanded ? undefined : 2)
                          .map((h, idx) => (
                            <li key={idx} className="flex gap-2 leading-relaxed">
                              <span className="text-primary-400 mt-1 flex-shrink-0">
                                ▸
                              </span>
                              {h}
                            </li>
                          ))}
                      </ul>
                      {project.highlights.length > 2 && (
                        <button
                          onClick={() =>
                            setExpandedIdx(isExpanded ? null : i)
                          }
                          className="text-xs font-semibold text-primary-500 hover:text-primary-700 mt-2 transition-colors cursor-pointer"
                        >
                          {isExpanded
                            ? "Show less ↑"
                            : `Show all ${project.highlights.length} highlights ↓`}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1 bg-primary-50 text-primary-600 rounded-full border border-primary-100 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 px-4 py-2 rounded-lg border border-slate-200 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 22v-4a4.8 4.8 0 00-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 004 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        Code
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 px-4 py-2 rounded-lg border border-slate-200 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" x2="21" y1="14" y2="3" />
                        </svg>
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
