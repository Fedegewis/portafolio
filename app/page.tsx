import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import ProductivityStack from "@/components/ProductivityStack";
import N8nShowcase from "@/components/N8nShowcase";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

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
    <main className="min-h-screen bg-light dark:bg-dark text-gray-900 dark:text-gray-100">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <ProductivityStack />
      <N8nShowcase />
      <Projects />
      <Contact />
      <Footer />
      <FloatingContact />
    </main>
  );
}