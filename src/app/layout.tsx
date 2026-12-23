import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { TICKER_WINS, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { HeaderNav } from "@/components/HeaderNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ModalsRoot } from "@/components/ModalsRoot";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  metadataBase: new URL("https://the-remote-circle-website.vercel.app"),
  title: {
    default: "The Remote Circle — From Profile to Paid Client on Upwork | Theophilus Akuaku",
    template: "%s | The Remote Circle",
  },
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
  const tickerItems = [...TICKER_WINS, ...TICKER_WINS];

  return (
    <html lang="en">
      <body>
        {/* Shared Live Student Wins Ticker */}
        <div className="wins-ticker" aria-label="Recent student wins">
          <div className="ticker-badge">
            <span className="ticker-label">STUDENT WINS</span>
          </div>
          <div className="ticker-viewport">
            <div className="ticker-track" id="ticker-track">
              {tickerItems.map((item, idx) => (
                <span className="ticker-item" key={`${item.name}-${idx}`}>
                  <span className="ticker-name">{item.name}</span>
                  <span>{item.win}</span>
                  <span className="ticker-sep">&bull;</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Shared Sticky Navigation */}
        <HeaderNav />

        <main id="top">{children}</main>

        {/* Shared Footer */}
        <SiteFooter />

        {/* Always-Visible Floating WhatsApp Quick-Chat Button */}
        <a
          href={buildWhatsAppUrl(
            "Hi Theophilus! I visited The Remote Circle website and I'd like to inquire about your Upwork training programs."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-wa-btn"
          id="floating-whatsapp-btn"
          aria-label={`Inquire directly on WhatsApp (${WHATSAPP_DISPLAY})`}
        >
          <WhatsAppIcon />
          <span className="floating-wa-label">WhatsApp Us</span>
        </a>

        {/* Lazily-mounted Interactive Modals & Lightbox */}
        <ModalsRoot />
      </body>
    </html>
  );
}
