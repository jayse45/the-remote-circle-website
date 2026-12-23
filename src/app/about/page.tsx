import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LINKEDIN_URL, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { OpenModalButton } from "@/components/OpenModalButton";
import { OpenProofButton } from "@/components/OpenProofButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Theophilus Akuaku — Founder of The Remote Circle",
  description:
    "Meet Theophilus Akuaku, founder of The Remote Circle — a Top Rated Upwork freelancer with a 100% Job Success Score (JSS), $10K+ Upwork earnings, and 500+ students mentored.",
};

export default function AboutPage() {
  return (
    <>
      {/* Full Mentor Editorial Section */}
      <section className="section mentor-section" id="mentor">
        <div className="container mentor-grid">
          <div className="mentor-media">
            <div className="mentor-photo-frame">
              <div className="mentor-image-wrap">
                <Image
                  src="/assets/workshop.jpg"
                  alt="The Remote Circle coaching workshop and freelance strategy session in Accra"
                  fill
                  sizes="(max-width: 900px) 100vw, 540px"
                  className="mentor-image-next"
                  priority
                />
              </div>
              <div className="mentor-overlay-card">
                <Image
                  src="/assets/logo.jpg"
                  alt="The Remote Circle"
                  className="mini-seal"
                  width={44}
                  height={44}
                />
                <div>
                  <div className="overlay-title">Theophilus Akuaku</div>
                  <div className="overlay-sub">
                    Top Rated &middot; 100% Job Success Score (JSS) &middot; Founder
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mentor-proof-panel"
              aria-label="Verified Upwork credentials for Theophilus Akuaku"
            >
              <div className="mentor-proof-header">
                <span className="mentor-proof-kicker">VERIFIED UPWORK RECEIPTS</span>
                <span className="mentor-proof-hint">Click any screenshot to zoom</span>
              </div>
              <div className="mentor-proof-thumbs">
                <OpenProofButton
                  proofId="mentor-profile"
                  src="/assets/proof/theophilus-top-rated-profile.jpg"
                  alt="Theophilus A. Upwork profile showing 100% Job Success and Top Rated badge"
                  caption="100% JSS"
                  className="mentor-proof-thumb mentor-proof-thumb-main"
                  ariaLabel="View Theophilus 100% Job Success Score and Top Rated Upwork profile screenshot"
                />
                <OpenProofButton
                  proofId="mentor-contract-dec"
                  src="/assets/proof/theophilus-contract-dec.jpg"
                  alt="Upwork contract confirmation email for Theophilus started Dec 14, 2026"
                  caption="Dec Contract"
                  ariaLabel="View Theophilus December 2026 Upwork contract screenshot"
                />
                <OpenProofButton
                  proofId="mentor-invite"
                  src="/assets/proof/theophilus-job-invitation.jpg"
                  alt="Upwork invitation to apply for Nonprofit Operations Virtual Assistant"
                  caption="Client Invite"
                  ariaLabel="View Theophilus Upwork invitation to apply screenshot"
                />
                <OpenProofButton
                  proofId="mentor-alerts"
                  src="/assets/proof/theophilus-top-applicant-alerts.jpg"
                  alt="Upwork alerts showing Top Applicant across multiple jobs"
                  caption="Top Applicant"
                  ariaLabel="View Theophilus Top Applicant Upwork alerts screenshot"
                />
              </div>
            </div>
          </div>

          <div className="mentor-content">
            <p className="eyebrow eyebrow-gold">MEET YOUR MENTOR</p>
            <h1 className="mentor-title">
              Built by a Freelancer Who Knows the Upwork Journey Firsthand.
            </h1>
            <p className="mentor-lead">
              I&rsquo;m <strong>Theophilus Akuaku</strong>, founder of{" "}
              <strong>The Remote Circle</strong>, Upwork trainer, consultant, and a{" "}
              <strong>Top Rated freelancer with a 100% Job Success Score (JSS)</strong> and over{" "}
              <strong>$10,000+ earned on Upwork</strong>.
            </p>
            <p className="mentor-body">
              Like most beginners, I learned early on that simply opening an Upwork account and
              sending generic applications gets you nowhere. Clients don&rsquo;t reward desperation
              &mdash; they reward clarity, proof, and problem-solving.
            </p>
            <p className="mentor-body">
              Through <strong>The Remote Circle</strong>, I&rsquo;ve helped{" "}
              <strong>500+ students</strong> replace guesswork with a repeatable system built on
              four non-negotiable pillars:{" "}
              <strong>clarity, consistency, patience, and intentional effort</strong>.
            </p>

            <blockquote className="mentor-quote">
              &ldquo;Don&rsquo;t just create a profile. Build a service, demonstrate your value, and
              learn how to communicate it. From Profile to Paid Client &mdash; that&rsquo;s the
              journey.&rdquo;
            </blockquote>

            <div className="mentor-metrics">
              <div className="mentor-metric">
                <span className="mm-val">500+</span>
                <span className="mm-label">Students Mentored</span>
              </div>
              <div className="mentor-metric">
                <span className="mm-val">100%</span>
                <span className="mm-label">Job Success Score (JSS)</span>
              </div>
              <div className="mentor-metric">
                <span className="mm-val">$10K+</span>
                <span className="mm-label">Upwork Earnings</span>
              </div>
            </div>

            <div className="mentor-actions">
              <OpenModalButton service="1:1 Coaching" className="btn btn-gold">
                Work With Theophilus &rarr;
              </OpenModalButton>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                Connect on LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking & Community Highlight */}
      <section className="section faq-section">
        <div className="container about-speaking-grid">
          <div>
            <p className="eyebrow">SPEAKING &amp; COMMUNITY</p>
            <h2 className="section-title">Featured in the Remote Work Ecosystem</h2>
            <p className="section-desc" style={{ marginTop: "12px" }}>
              Beyond 1:1 coaching and cohorts, Theophilus speaks on practical Upwork strategy for
              beginners across Ghana and Africa&rsquo;s growing remote-work communities.
            </p>
            <div style={{ marginTop: "24px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/upwork-guide" className="btn btn-secondary">
                Read the Free Upwork Guide
              </Link>
              <Link href="/results" className="btn btn-outline-navy">
                View All 18 Verified Receipts &rarr;
              </Link>
            </div>
          </div>

          <div>
            <article className="spotlight-event-card" style={{ marginTop: 0 }}>
              <span className="event-tag">KEYNOTE SPEAKER &middot; ACCRA 2026</span>
              <h3>RemoteHive Academy &mdash; Hive Gathering Accra</h3>
              <p>
                Theophilus shared his signature session,{" "}
                <em>
                  &ldquo;From Profile to Paid Client: A Practical Upwork Strategy for
                  Beginners&rdquo;
                </em>
                , equipping aspiring freelancers with actionable profile positioning and
                problem-first pitching frameworks.
              </p>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                View LinkedIn Recap ↗
              </a>
            </article>

            <div className="faq-contact-box">
              <h4>Reach Theophilus directly</h4>
              <p>
                Have a question about coaching, speaking, or upcoming cohorts? Message us on
                WhatsApp at <strong>{WHATSAPP_DISPLAY}</strong>.
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I read your story on The Remote Circle website and I'd like to connect."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm btn-whatsapp"
              >
                <WhatsAppIcon />
                <span>Inquire on WhatsApp &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
