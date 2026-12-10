"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/config/translations";
import { profile } from "@/config/content";

const navItems = [
  { id: "about", key: "about" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "n8n", key: "n8n" },
  { id: "projects", key: "projects" },
  { id: "contact", key: "contact" },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Over the hero the background is always dark, so force light text until we scroll
  const onDark = !isScrolled && !mobileOpen;

  const linkTone = onDark
    ? "text-bone/70 hover:text-bone"
    : "text-gray-600 dark:text-bone/70 hover:text-gray-900 dark:hover:text-bone";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-6 ${
          onDark
            ? "border-transparent bg-transparent"
            : "border-light-border/80 dark:border-white/10 bg-light/75 dark:bg-ink/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        }`}
      >
        <a
          href="#"
          className={`flex items-center gap-1 font-display text-2xl leading-none tracking-wide transition-colors ${
            onDark ? "text-bone" : "text-gray-900 dark:text-bone"
          }`}
          aria-label="Inicio"
        >
          FG<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`group relative text-sm transition-colors duration-200 ${linkTone}`}
              >
                {t[item.key]}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageToggle onDark={onDark} />
          <ThemeToggle onDark={onDark} />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-9 w-9 items-center justify-center transition-colors ${linkTone}`}
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-9 w-9 items-center justify-center transition-colors ${linkTone}`}
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
        </div>

        <button
          className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
            onDark
              ? "border-white/15 text-bone"
              : "border-light-border dark:border-white/15 text-gray-800 dark:text-bone"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-light-border dark:border-white/10 bg-light/95 dark:bg-ink/95 backdrop-blur-xl lg:hidden">
          <ul className="px-6 py-4">
            {navItems.map((item, i) => (
              <li key={item.id} className="border-b border-light-border dark:border-white/5 last:border-0">
                <a
                  href={`#${item.id}`}
                  className="flex items-baseline gap-3 py-3 font-display text-3xl uppercase text-gray-900 dark:text-bone transition-colors hover:text-accent"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="font-grotesk text-xs text-accent">0{i + 1}</span>
                  {t[item.key]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 px-6 pb-5">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
