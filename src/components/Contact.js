"use client";

import { useRef, useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState("idle"); // idle | sending | sent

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState("sending");

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (response.ok) {
        setFormState("sent");
        e.target.reset();
      } else {
        alert(data.error || "Failed to send email.");
        setFormState("idle");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to send email. Please check your internet connection.");
      setFormState("idle");
    }

    // Reset button after success state
    setTimeout(() => {
      setFormState((state) => (state === "sent" ? "idle" : state));
    }, 3000);
  };

  const contactItems = [];

  if (personalInfo.email) {
    contactItems.push({
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    });
  }

  if (personalInfo.location) {
    contactItems.push({
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: "Location",
      value: personalInfo.location,
      href: null,
    });
  }

  if (personalInfo.github) {
    contactItems.push({
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      label: "GitHub",
      value: personalInfo.github.replace("https://", ""),
      href: personalInfo.github,
    });
  }

  if (personalInfo.linkedin) {
    contactItems.push({
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      label: "Linkedin",
      value: decodeURIComponent(personalInfo.linkedin.replace("https://", "")),
      href: personalInfo.linkedin,
    });
  }

  return (
    <section id="contact" className="py-24 bg-white" ref={ref}>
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
            Let&apos;s connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-500 max-w-lg mx-auto mt-4 leading-relaxed">
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-5 gap-12 transition-all duration-700 delay-200 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactItems.map((item) => {
              const Wrapper = item.href ? "a" : "div";
              const wrapperProps = item.href
                ? {
                    href: item.href,
                    target: item.href.startsWith("http")
                      ? "_blank"
                      : undefined,
                    rel: item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined,
                  }
                : {};

              return (
                <Wrapper
                  key={item.label}
                  {...wrapperProps}
                  className="flex items-center gap-5 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:translate-x-1.5 hover:border-primary-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 text-white flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[0.7rem] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm text-slate-700 font-medium">
                      {item.value}
                    </div>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contactName"
                className="text-sm font-semibold text-slate-700"
              >
                Name
              </label>
              <input
                type="text"
                id="contactName"
                placeholder="Your name"
                required
                className="px-5 py-3.5 border-2 border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-800 outline-none focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contactEmail"
                className="text-sm font-semibold text-slate-700"
              >
                Email
              </label>
              <input
                type="email"
                id="contactEmail"
                placeholder="your@email.com"
                required
                className="px-5 py-3.5 border-2 border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-800 outline-none focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contactMessage"
                className="text-sm font-semibold text-slate-700"
              >
                Message
              </label>
              <textarea
                id="contactMessage"
                placeholder="Tell me about your project..."
                rows={5}
                required
                className="px-5 py-3.5 border-2 border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-800 outline-none focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all resize-y min-h-[120px] placeholder:text-slate-400"
              />
            </div>
            <button
              type="submit"
              disabled={formState !== "idle"}
              className={`inline-flex items-center justify-center gap-2 w-full px-7 py-3.5 font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
                formState === "sent"
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30"
                  : "bg-gradient-to-r from-primary-500 via-primary-600 to-violet-600 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5"
              } ${formState === "sending" ? "opacity-70" : ""}`}
            >
              {formState === "idle" && (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  Send Message
                </>
              )}
              {formState === "sending" && (
                <>
                  <svg className="w-5 h-5 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                  Sending...
                </>
              )}
              {formState === "sent" && (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12"/></svg>
                  Message Sent!
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
