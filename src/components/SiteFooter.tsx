import Link from "next/link";
import Image from "next/image";
import { LINKEDIN_URL, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { OpenModalButton } from "./OpenModalButton";
import { NewsletterForm } from "./NewsletterForm";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Image
              src="/assets/logo.jpg"
              alt="The Remote Circle"
              className="footer-logo"
              width={48}
              height={48}
            />
            <div>
              <div className="footer-brand-name">The Remote Circle</div>
              <div className="footer-brand-tag">From Profile to Paid Client</div>
            </div>
          </div>
          <p className="footer-desc">
            Practical Upwork training, audits, bootcamps, and 1:1 mentorship founded by Top Rated
            freelancer Theophilus Akuaku (100% Job Success Score).
          </p>
          <NewsletterForm />
        </div>

        <div className="footer-col">
          <h4>Programs</h4>
          <ul>
            <li>
              <OpenModalButton service="Group Bootcamp" className="footer-modal-link">
                Group Bootcamp
              </OpenModalButton>
            </li>
            <li>
              <OpenModalButton service="1:1 Coaching" className="footer-modal-link">
                Private 1:1 Coaching
              </OpenModalButton>
            </li>
            <li>
              <OpenModalButton service="Profile & Proposal Audit" className="footer-modal-link">
                Profile &amp; Proposal Audit
              </OpenModalButton>
            </li>
            <li>
              <OpenModalButton service="Self-Paced Course" className="footer-modal-link">
                Upwork Starter Course
              </OpenModalButton>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/upwork-guide">Upwork Starter Guide</Link>
            </li>
            <li>
              <Link href="/programs">Programs &amp; Services</Link>
            </li>
            <li>
              <Link href="/results">Results &amp; Proof (18)</Link>
            </li>
            <li>
              <Link href="/about">About Theophilus</Link>
            </li>
            <li>
              <Link href="/programs#quiz">2-Min Readiness Quiz</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect &amp; Inquiries</h4>
          <ul>
            <li>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I have an inquiry about The Remote Circle."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-link"
              >
                <WhatsAppIcon className="wa-icon wa-icon-brand" />
                <span>WhatsApp: {WHATSAPP_DISPLAY} ↗</span>
              </a>
            </li>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                Theophilus on LinkedIn ↗
              </a>
            </li>
            <li>
              <span className="footer-loc">Accra, Ghana &middot; Worldwide Remote</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          &copy; 2026 The Remote Circle. Founded by Theophilus Akuaku. All rights reserved.
        </span>
        <span className="footer-disclaimer">
          Not affiliated with or endorsed by Upwork Global Inc.
        </span>
      </div>
    </footer>
  );
}
