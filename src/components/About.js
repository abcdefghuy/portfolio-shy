"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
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
            Get to know me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-5 gap-16 items-center transition-all duration-700 delay-200 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Image placeholder */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative w-[320px] h-[400px]">
              <div className="w-full h-full rounded-3xl overflow-hidden border-2 border-primary-100 relative">
                <Image
                  src="https://lh3.googleusercontent.com/d/1_MVZ03OrJocpUg1fsrTmp0h_qZyo3oNm"
                  alt={personalInfo.name}
                  fill
                  sizes="256px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-gradient-to-br from-primary-500 to-violet-500 opacity-15 -z-10" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {personalInfo.aboutText.map((text, i) => (
              <p
                key={i}
                className="text-lg text-slate-600 leading-relaxed mb-5"
              >
                {text}
              </p>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5 mt-8">
              {[
                {
                  value: personalInfo.stats.projects,
                  label: "Projects",
                },
                {
                  value: personalInfo.stats.technologies,
                  label: "Technologies",
                },
                {
                  value: personalInfo.stats.gpa,
                  label: "GPA / 4.0",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 bg-slate-50 rounded-xl border border-slate-100 hover:-translate-y-1 hover:shadow-lg hover:border-primary-100 transition-all duration-300 group"
                >
                  <span className="block text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-primary-500 to-violet-500 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </span>
                  <span className="text-sm text-slate-500 font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
