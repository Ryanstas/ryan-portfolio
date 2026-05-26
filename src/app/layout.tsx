import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displaySerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const bodySans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ryan Staskun — Graduate Software Engineer",
  description:
    "Graduate software engineer based in Sydney. Full-stack JavaScript (React, Node, MySQL) with React Native and Flutter on mobile.",
  openGraph: {
    title: "Ryan Staskun — Graduate Software Engineer",
    description:
      "Graduate software engineer based in Sydney. Full-stack JavaScript (React, Node, MySQL) with React Native and Flutter on mobile.",
    type: "website",
    locale: "en_AU",
    siteName: "Ryan Staskun",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan Staskun — Graduate Software Engineer",
    description:
      "Graduate software engineer based in Sydney. Full-stack JavaScript (React, Node, MySQL) with React Native and Flutter on mobile.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="warm"
      data-density="regular"
      data-projlayout="grid"
      data-motion="subtle"
      className={`${displaySerif.variable} ${bodySans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
