/**
 * PER Landing Page — Root Layout
 * T005: Inter font via next/font/google
 * T012: Global metadata, JSON-LD, semantic structure
 * T022 [US6]: Navbar + Footer integration
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteMetadata } from "@/lib/metadata";
import { generateAllStructuredData } from "@/lib/structured-data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = generateAllStructuredData();

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {structuredData.map((schema, index) => (
          <script
            key={`ld-json-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
