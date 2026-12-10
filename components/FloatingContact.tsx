"use client";

import { profile } from "@/config/content";
import { MessageCircle, Linkedin } from "lucide-react";

const base =
  "group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-bone shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        aria-label="LinkedIn"
      >
        <Linkedin size={19} />
      </a>
      <a
        href={`https://wa.me/${profile.phone.replace(/\s/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        aria-label="WhatsApp"
      >
        <MessageCircle size={19} />
      </a>
    </div>
  );
}
