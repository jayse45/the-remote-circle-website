import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
