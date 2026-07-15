"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = document.querySelectorAll("section[id]");
      const scrollPos = window.scrollY + 120;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-black/5 shadow-sm py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          className="font-mono text-lg font-bold text-slate-900"
        >
          <span className="text-primary-500">&lt;</span>
          Portfolio
          <span className="text-primary-500"> /&gt;</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                  activeSection === item.href.slice(1)
                    ? "text-primary-600 bg-primary-50"
                    : "text-slate-600 hover:text-primary-600 hover:bg-primary-50"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center z-50"
          aria-label="Toggle navigation"
        >
          <span
            className={`block w-6 h-0.5 bg-slate-700 transition-all duration-300 absolute ${
              mobileOpen ? "rotate-45 top-1/2" : "top-[calc(50%-4px)]"
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-slate-700 transition-all duration-300 absolute ${
              mobileOpen ? "-rotate-45 top-1/2" : "top-[calc(50%+4px)]"
            }`}
          />
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 w-72 h-screen bg-white shadow-2xl flex flex-col pt-20 px-6 gap-1 transition-transform duration-300 md:hidden ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium px-4 py-3 rounded-lg transition-all ${
                activeSection === item.href.slice(1)
                  ? "text-primary-600 bg-primary-50"
                  : "text-slate-600 hover:text-primary-600 hover:bg-primary-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
