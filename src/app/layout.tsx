/**
 * PER Landing Page — Root Layout
 * T005: Inter font via next/font/google
 * T012: Global metadata, JSON-LD, semantic structure
 * T022 [US6]: Navbar + Footer integration
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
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

export const metadata: Metadata = {
  title: 'Photon Engineering Realm | Premium Solutions',
  description: 'Photon Engineering Realm delivers cutting-edge infrastructure and energy solutions.',
  openGraph: {
    title: 'Photon Engineering Realm',
    description: 'Engineering solutions for a better future',
    url: 'https://www.per.com.pk',
    siteName: 'Photon',
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Photon Engineering Realm',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
};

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
