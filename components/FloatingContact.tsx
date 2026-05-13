"use client";

import { profile } from "@/config/content";
import { MessageCircle, Linkedin } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        aria-label="LinkedIn"
      >
        <Linkedin size={20} />
      </a>
      <a
        href={`https://wa.me/${profile.phone.replace(/\s/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle size={20} />
      </a>
    </div>
  );
}