import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import N8nShowcase from "@/components/N8nShowcase";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Federico Gewisgold — Backend & Automation Developer",
  description:
    "Software Developer specializing in backend development, process automation, data pipelines, and n8n workflows. Based in Buenos Aires, Argentina.",
  keywords: ["backend developer", "automation", "n8n", "python", "javascript", "web scraping", "data pipelines"],
  openGraph: {
    title: "Federico Gewisgold — Backend & Automation Developer",
    description: "Software Developer specializing in backend development and process automation.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-gray-100">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <N8nShowcase />
      <Projects />
      <Contact />
      <footer className="py-8 text-center border-t border-dark-border">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Federico Gewisgold. Built with Next.js + Tailwind.
        </p>
      </footer>
    </main>
  );
}