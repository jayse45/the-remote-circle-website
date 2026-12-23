import Link from "next/link";
import Image from "next/image";
import {
  LINKEDIN_URL,
  PROOF_RECEIPTS,
  STUDENT_WINS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/content";
import { HOW_UPWORK_WORKS_STEPS } from "@/data/guide";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { OpenModalButton } from "@/components/OpenModalButton";
import { OpenProofButton } from "@/components/OpenProofButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const CHECK_ICON = (
  <svg className="check-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M16.667 5L7.5 14.167 3.333 10"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function HomePage() {
  const featuredProof = PROOF_RECEIPTS.slice(0, 3);
  const featuredWins = STUDENT_WINS.slice(0, 3);

  return (
    <>
      {/* 1. Laser-Focused Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">THE REMOTE CIRCLE &middot; UPWORK TRAINING &amp; CONSULTING</p>
            <h1 className="hero-title">
              Go From Profile to <span className="text-emerald">Paid Client</span> on Upwork.
            </h1>
            <p className="hero-subtitle">
              Stop applying for jobs and start solving problems. Learn the exact Upwork positioning,
              problem-first proposal framework, and closing system taught by{" "}
              <strong>Theophilus Akuaku</strong> &mdash; a Top Rated Upwork freelancer with a{" "}
              <strong>100% Job Success Score (JSS)</strong> who has guided{" "}
              <strong>500+ students</strong> into global remote work.
            </p>

            <ul className="hero-checklist">
              <li>
                {CHECK_ICON}
                <span>
                  <strong>Zero Upwork reviews?</strong> Built specifically to help beginners win
                  their critical first clients.
                </span>
              </li>
              <li>
                {CHECK_ICON}
                <span>
                  <strong>Works across niches:</strong> VAs, writers, designers, developers, data
                  analysts, marketers &amp; ops specialists.
                </span>
              </li>
              <li>
                {CHECK_ICON}
                <span>
                  <strong>Practical &amp; global:</strong> Earn in USD from Ghana, Africa, or
                  anywhere in the world with a repeatable system.
                </span>
              </li>
            </ul>

            <div className="hero-cta-group">
              <a href="#programs" className="btn btn-primary btn-lg" id="hero-programs-cta">
                Explore Programs <span aria-hidden="true">&rarr;</span>
              </a>
              <Link href="/upwork-guide" className="btn btn-secondary btn-lg" id="hero-guide-cta">
                New to Upwork? Free Guide
              </Link>
            </div>

            <div className="hero-wa-quick">
              <span>Have a quick question?</span>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I just visited The Remote Circle website and I'd like to inquire about your Upwork training programs."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link inline-link-wa"
                id="hero-whatsapp-link"
              >
                <WhatsAppIcon className="wa-icon wa-icon-brand" />
                <span>Inquire directly on WhatsApp ({WHATSAPP_DISPLAY}) ↗</span>
              </a>
            </div>

            <div className="hero-trust-note">
              <span className="stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <span>
                Trusted by <strong>500+ aspiring &amp; growing freelancers</strong> across cohorts,
                audits &amp; 1:1 sessions
              </span>
            </div>
          </div>

          {/* Hero Right: Featured Outcome + Verified Metrics */}
          <div className="hero-proof-column">
            <div className="featured-win-card">
              <div className="featured-win-top">
                <span className="program-tag tag-gold">FEATURED BOOTCAMP RESULT</span>
                <span className="verified-chip">First Client in 3 Weeks</span>
              </div>
              <blockquote className="featured-quote">
                &ldquo;Before joining The Remote Circle, I spent four months sending generic
                proposals and burning Connects with zero replies. Theophilus tore down my profile,
                showed me how to pitch solutions instead of my CV, and within three weeks I closed
                my first $850 Upwork contract.&rdquo;
              </blockquote>
              <div className="featured-author">
                <div className="avatar-circle avatar-navy">KA</div>
                <div>
                  <div className="author-name">
                    Kwame A. <span className="author-loc">&middot; Accra, Ghana</span>
                  </div>
                  <div className="author-meta">
                    Operations &amp; Virtual Assistant &middot;{" "}
                    <strong>0 replies &rarr; $850 first contract</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-grid" aria-label="Key credibility metrics">
              <div className="stat-card">
                <div className="stat-value">500+</div>
                <div className="stat-label">Students Helped</div>
              </div>
              <div className="stat-card stat-card-accent">
                <div className="stat-value">100%</div>
                <div className="stat-label">Job Success Score (JSS)</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">$10K+</div>
                <div className="stat-label">Upwork Earnings</div>
              </div>
            </div>

            <div className="speaking-mini-bar">
              <div className="speaking-mini-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M19 11a7 7 0 01-14 0M12 18v4M8 22h8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="speaking-mini-text">
                <strong>Featured Speaker:</strong> RemoteHive Academy&rsquo;s{" "}
                <em>Hive Gathering Accra 2026</em> &mdash; &ldquo;From Profile to Paid Client&rdquo;
              </div>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="speaking-mini-link"
              >
                Read Post ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Educational Foundation: First, What Is Upwork? */}
      <section className="section edu-section" id="what-is-upwork">
        <div className="container">
          <div className="edu-intro-grid">
            <div>
              <p className="eyebrow">UPWORK 101 &middot; START HERE</p>
              <h2 className="section-title">First, What Is Upwork?</h2>
              <p className="edu-lead-quote">
                <em>Your skills can take you beyond your local job market.</em>
              </p>
            </div>
            <div className="edu-intro-copy">
              <p>
                Upwork is a global freelancing marketplace that connects businesses, entrepreneurs
                and individuals with independent professionals who can help them get work done.
              </p>
              <p>
                Think of it as a marketplace where businesses post projects, search for
                professionals and hire people with the skills they need.
              </p>
              <p>
                Whether you are a Virtual Assistant, Graphic Designer, Writer, Developer, Data
                Analyst, Digital Marketer or Customer Support Specialist, Upwork gives you an
                opportunity to showcase your expertise and connect with clients from different parts
                of the world.
              </p>
            </div>
          </div>

          <div className="edu-how-header">
            <h3>How Does Upwork Work?</h3>
            <p>The process is straightforward, but succeeding requires the right strategy.</p>
          </div>

          <div className="edu-steps-grid">
            {HOW_UPWORK_WORKS_STEPS.map((item) => (
              <article className="edu-step-card" key={item.num}>
                <span className="edu-step-num">{item.num}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="edu-reality-callout">
            <div className="edu-reality-copy">
              <p className="eyebrow eyebrow-gold">BUT HERE IS WHAT YOU NEED TO UNDERSTAND&hellip;</p>
              <h3>
                Creating an Upwork account does not automatically bring clients.
              </h3>
              <p>
                Having skills does not automatically translate into contracts, and sending hundreds
                of proposals does not guarantee success. You need to understand how to position your
                services, demonstrate your value, identify the right opportunities and communicate
                with clients effectively.
              </p>
              <p className="edu-reality-highlight">
                <em>That is where The Remote Circle comes in.</em> We help you understand the
                platform, position your skills, communicate your value and develop a practical
                strategy for moving from creating an Upwork profile to securing your first paying
                client.
              </p>
            </div>
            <div className="edu-reality-actions">
              <Link href="/upwork-guide" className="btn btn-gold btn-lg" id="home-full-guide-cta">
                Read the 11-Step Starter Guide &rarr;
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I'd like to request a copy of The Remote Circle Upwork Starter Guide."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-whatsapp-light"
              >
                <WhatsAppIcon className="wa-icon wa-icon-brand" />
                <span>Request Guide Deck from Theo</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services / 4 Programs (Placed BEFORE Testimonials & Proof) */}
      <section className="section programs-section" id="programs">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">4 WAYS TO WORK WITH THE REMOTE CIRCLE</p>
            <h2 className="section-title">Find Your Starting Point. Land Your Next Client.</h2>
            <p className="section-desc">
              Whether you want a self-paced roadmap, a rapid profile teardown, live group
              accountability, or private 1:1 mentorship &mdash; pick the format that fits where you
              are right now.
            </p>
          </div>

          <ProgramsGrid showQuizLink />
        </div>
      </section>

      {/* 4. Focused Results & Verified Proof Preview (Links to full /results page) */}
      <section className="section wins-section" id="wins">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">REAL UPWORK RECEIPTS &middot; 500+ STUDENTS HELPED</p>
            <h2 className="section-title">Results That Speak for Themselves</h2>
            <p className="section-desc">
              A quick look at verified Upwork job offers, organic proposal conversion stats, and
              student transformations. Explore all 18 unedited screenshots on our Results page.
            </p>
          </div>

          <div className="home-proof-preview-grid">
            {featuredProof.map((item) => (
              <OpenProofButton
                key={item.id}
                proofId={item.id}
                src={item.src}
                alt={item.title}
                caption={item.title}
                className="home-proof-card"
                ariaLabel={`Inspect verified Upwork screenshot: ${item.title}`}
              />
            ))}
          </div>

          <div className="wins-grid home-wins-preview">
            {featuredWins.map((win) => (
              <article key={win.id} className="win-card win-card-static">
                <div className="win-card-top">
                  <span className="win-program-pill">{win.programLabel}</span>
                  <span className="win-timeframe">{win.timeframe}</span>
                </div>
                <div className="win-outcome">{win.outcome}</div>
                <p className="win-snippet">&ldquo;{win.snippet}&rdquo;</p>
                <div className="win-card-footer">
                  <span className="win-student">
                    {win.name} &middot; {win.location}
                  </span>
                  <span className="win-expand">{win.niche}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="wins-cta-strip">
            <div>
              <strong>Want to see all 18 unedited Upwork screenshots &amp; student stories?</strong>
              <span>
                Filter job offers, active contracts, Rising Talent badges, and Theophilus&rsquo;s
                own Upwork receipts.
              </span>
            </div>
            <Link href="/results" className="btn btn-primary" id="home-all-results-cta">
              See All 18 Verified Receipts &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Compact Mentor Spotlight & Final Conversion CTA */}
      <section className="section home-mentor-strip">
        <div className="container home-mentor-grid">
          <div className="home-mentor-media">
            <Image
              src="/assets/workshop.jpg"
              alt="The Remote Circle coaching workshop led by Theophilus Akuaku"
              fill
              sizes="(max-width: 900px) 100vw, 460px"
              className="mentor-image-next"
            />
          </div>
          <div className="home-mentor-copy">
            <p className="eyebrow eyebrow-gold">LED BY A PRACTITIONER</p>
            <h2>Mentored by Theophilus Akuaku</h2>
            <p>
              Top Rated Upwork freelancer with a <strong>100% Job Success Score (JSS)</strong>,{" "}
              <strong>$10K+ earned on Upwork</strong>, and <strong>500+ students mentored</strong>{" "}
              across Ghana, Africa, and worldwide.
            </p>
            <div className="mentor-actions">
              <Link href="/about" className="btn btn-gold" id="home-about-cta">
                Meet Theophilus &rarr;
              </Link>
              <Link href="/programs#quiz" className="btn btn-outline-light">
                Take the 2-Min Readiness Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <p className="eyebrow eyebrow-gold">STOP GUESSING. START CLOSING.</p>
          <h2>Your First Upwork Client Is Closer Than You Think.</h2>
          <p>
            Join 500+ freelancers who stopped treating Upwork like a lottery and started running a
            clear, repeatable client-acquisition system.
          </p>
          <div className="final-cta-buttons">
            <OpenModalButton service="Group Bootcamp" className="btn btn-gold btn-lg">
              Join The Remote Circle Bootcamp &rarr;
            </OpenModalButton>
            <a
              href={buildWhatsAppUrl(
                "Hi Theophilus! I'd like to inquire about The Remote Circle Upwork coaching and training."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg btn-whatsapp-light"
              id="final-whatsapp-btn"
            >
              <WhatsAppIcon className="wa-icon wa-icon-brand" />
              <span>Inquire on WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
