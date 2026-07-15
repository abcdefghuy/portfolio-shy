"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 bg-slate-50" ref={ref}>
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
            What I work with
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Technologies
          </h2>
        </div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={`bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-lg hover:border-primary-100 transition-all duration-500 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: visible ? `${catIdx * 100}ms` : "0ms",
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-lg font-bold text-slate-900">
                  {category.title}
                </h3>
                <div className="flex-1 h-px bg-slate-100 ml-2" />
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-4 sm:grid-cols-4 gap-4">
                {category.skills.map((skill, i) => (
                  <div
                    key={skill.name}
                    className={`group flex flex-col items-center gap-2.5 p-4 rounded-xl hover:bg-primary-50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default ${
                      visible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                    style={{
                      transitionDelay: visible
                        ? `${catIdx * 100 + i * 50}ms`
                        : "0ms",
                    }}
                  >
                    <div className="w-10 h-10 relative">
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        width={40}
                        height={40}
                        className="object-contain group-hover:scale-110 transition-transform duration-300"
                        unoptimized
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-600 group-hover:text-primary-600 text-center leading-tight transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
