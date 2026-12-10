import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://fedegewis.vercel.app"),
  title: "Federico Gewisgold — Backend & Automation Developer",
  description:
    "Software Developer especializado en desarrollo backend, automatización de procesos, pipelines de datos y workflows con n8n. Buenos Aires, Argentina.",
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
    description:
      "Software Developer especializado en desarrollo backend, automatización de procesos, pipelines de datos y workflows con n8n.",
    url: "https://fedegewis.vercel.app",
    siteName: "Federico Gewisgold",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Federico Gewisgold — Backend & Automation Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Federico Gewisgold — Backend & Automation Developer",
    description:
      "Software Developer especializado en desarrollo backend, automatización de procesos, pipelines de datos y workflows con n8n.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&display=swap"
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