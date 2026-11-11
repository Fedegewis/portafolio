"use client";

import { profile, education, languages } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { Mail, Phone, Linkedin, Github, MapPin, GraduationCap, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section-padding bg-light/50 dark:bg-dark/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[200px]" />

      <div ref={ref} className={`max-w-4xl mx-auto relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="text-center mb-16">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <span className="text-accent font-mono text-sm">07.</span>
            <h2 className="section-title text-gray-900 dark:text-white">{t.title}</h2>
          </div>
          <p className="section-subtitle dark:text-gray-400 text-gray-600">{t.subtitle}</p>
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            {t.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="card card-hover bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border">
            <h3 className="text-gray-900 dark:text-white font-semibold mb-6">{t.contactInfo}</h3>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Mail size={18} className="text-accent" />
                </div>
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Phone size={18} className="text-accent" />
                </div>
                <span>+54 11 6432-9613</span>
              </a>
              <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin size={18} className="text-accent" />
                </div>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="card card-hover bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border">
            <h3 className="text-gray-900 dark:text-white font-semibold mb-6">{t.educationLang}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                  <GraduationCap size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">{education.degree}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-sm">{education.institution}</p>
                  <p className="text-gray-400 dark:text-gray-600 text-xs mt-1">{education.period} — {education.status}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                  <Globe size={18} className="text-green-400" />
                </div>
                <div className="flex flex-wrap gap-3">
                  {languages.map((l, i) => (
                    <div key={i} className="text-sm">
                      <span className="text-gray-900 dark:text-white">{l.name}</span>
                      <span className="text-gray-500 dark:text-gray-500 text-xs ml-1">({l.level})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-light-border dark:border-dark-border hover:border-accent/50 hover:bg-accent/5 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-200 group"
          >
            <Linkedin size={18} className="group-hover:text-accent transition-colors" />
            <span>{t.linkedin}</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-light-border dark:border-dark-border hover:border-accent/50 hover:bg-accent/5 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-200 group"
          >
            <Github size={18} className="group-hover:text-accent transition-colors" />
            <span>{t.github}</span>
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent("Hola Federico, me gustaría contactarte")}`}
            className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-light text-white rounded-xl transition-all duration-200 font-medium hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
          >
            <Mail size={18} />
            <span>{t.emailMe}</span>
          </a>
        </div>
      </div>
    </section>
  );
}