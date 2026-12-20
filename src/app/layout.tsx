import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-remote-circle-website.vercel.app"),
  title: "The Remote Circle — From Profile to Paid Client on Upwork | Theophilus Akuaku",
  description:
    "Land your first paying clients on Upwork with Theophilus Akuaku and The Remote Circle. Top Rated Upwork freelancer with a 100% Job Success Score (JSS) and 500+ students helped through Group Bootcamps, 1:1 Coaching, Profile & Proposal Audits, and Self-Paced Courses.",
  icons: {
    icon: "/assets/logo.jpg",
  },
  openGraph: {
    title: "The Remote Circle — From Profile to Paid Client on Upwork",
    description:
      "Learn the exact Upwork positioning, problem-first proposal framework, and closing system taught by Theophilus Akuaku (Top Rated · 100% JSS).",
    images: ["/assets/workshop.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
