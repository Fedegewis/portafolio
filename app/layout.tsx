import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Federico Gewisgold — Backend & Automation Developer",
  description:
    "Software Developer specializing in backend development, process automation, data pipelines, and n8n workflows.",
  keywords: [
    "Automation Engineer",
    "Backend Developer",
    "Buenos Aires",
    "Process Automation",
    "n8n",
    "Python",
    "Data Pipelines",
    "Web Scraping",
    "OpenAI",
  ],
  openGraph: {
    title: "Federico Gewisgold — Backend & Automation Developer",
    description: "Software Developer specializing in backend development, process automation, data pipelines, and n8n workflows.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-light text-gray-900 dark:bg-dark dark:text-gray-100 transition-colors duration-300">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}