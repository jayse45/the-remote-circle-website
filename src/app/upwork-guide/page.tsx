import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import {
  BEFORE_YOU_REGISTER,
  HOW_UPWORK_WORKS_STEPS,
  PLAYBOOK_STEPS,
  SAFETY_TIPS,
  SERVICE_CATEGORIES,
} from "@/data/guide";
import { SetupChecklist } from "@/components/SetupChecklist";
import { OpenModalButton } from "@/components/OpenModalButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Free Upwork Starter Guide — First, What Is Upwork?",
  description:
    "A practical, beginner-friendly guide by The Remote Circle explaining what Upwork is, how it works, the 11-step profile and proposal playbook, safety rules, and an interactive pre-application setup checklist.",
};

export default function UpworkGuidePage() {
  const phases: Array<"Account Registration" | "Build Your Profile" | "Verify, Connects & Proposals"> =
    ["Account Registration", "Build Your Profile", "Verify, Connects & Proposals"];

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow eyebrow-gold">FREE EDUCATIONAL RESOURCE &middot; UPWORK STARTER GUIDE</p>
          <h1>Your First Steps on Upwork: From Profile to Paid Client.</h1>
          <p className="page-hero-desc">
            A practical, beginner-friendly playbook by The Remote Circle covering what Upwork is,
            how to register safely, how to build a client-focused profile, how Connects and
            proposals work, and what to check before applying.
          </p>
          <div className="page-hero-actions">
            <a
              href="/guides/The_Remote_Circle_Upwork_Starter_Guide.pptx"
              download
              className="btn btn-gold btn-lg"
              id="guide-download-pptx"
            >
              Download Starter Guide (.pptx) &darr;
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi Theophilus! I'm reading The Remote Circle Upwork Starter Guide and I'd love guidance on getting my first client."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg btn-whatsapp-light"
              id="guide-hero-whatsapp"
            >
              <WhatsAppIcon className="wa-icon wa-icon-brand" />
              <span>Ask a Question on WhatsApp</span>
            </a>
          </div>
          <div className="guide-jump-pills" aria-label="Jump to section">
            <a href="#what-is-upwork">What Is Upwork?</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#prepare">Before You Register</a>
            <a href="#playbook">11-Step Playbook</a>
            <a href="#safety">Account Safety</a>
            <a href="#setup-checklist">Setup Checklist</a>
          </div>
        </div>
      </section>

      {/* Section 1: First, What Is Upwork? */}
      <section className="section edu-section" id="what-is-upwork">
        <div className="container">
          <div className="edu-intro-grid">
            <div>
              <p className="eyebrow">UNDERSTAND THE MARKETPLACE</p>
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
                professionals and hire people with the skills they need &mdash; not an employer that
                automatically assigns you work.
              </p>
              <p>
                Whether you are a Virtual Assistant, Graphic Designer, Writer, Developer, Data
                Analyst, Digital Marketer or Customer Support Specialist, Upwork gives you an
                opportunity to showcase your expertise and connect with clients from different parts
                of the world.
              </p>
            </div>
          </div>

          <div className="guide-niches-block">
            <div className="edu-how-header">
              <h3>What Services Can You Offer?</h3>
              <p>
                Start with a service you can deliver reliably. You do not need to offer everything.
              </p>
            </div>
            <div className="guide-niches-grid">
              {SERVICE_CATEGORIES.map((cat) => (
                <article className="guide-niche-card" key={cat.title}>
                  <h4>{cat.title}</h4>
                  <ul>
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How Does Upwork Work? */}
      <section className="section guide-alt-section" id="how-it-works">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">THE 5-STEP CLIENT JOURNEY</p>
            <h2 className="section-title">How Does Upwork Work?</h2>
            <p className="section-desc">
              The process is straightforward, but succeeding requires the right strategy.
            </p>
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
              <Link href="/programs" className="btn btn-gold btn-lg">
                Explore Our Programs &rarr;
              </Link>
              <OpenModalButton service="Group Bootcamp" className="btn btn-outline-light">
                Apply for Next Bootcamp
              </OpenModalButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Before You Register */}
      <section className="section edu-section" id="prepare">
        <div className="container">
          <div className="guide-prep-box">
            <div>
              <p className="eyebrow">BEFORE YOU REGISTER</p>
              <h2 className="section-title">Prepare These 7 Things First</h2>
              <p className="section-desc">
                Gathering your details before creating your account keeps setup smooth and avoids
                verification headaches later.
              </p>
              <p className="guide-warning-note">
                <strong>Important:</strong> Never use another person&rsquo;s identity, buy an
                account, or invent experience and qualifications.
              </p>
            </div>
            <ul className="guide-prep-list">
              {BEFORE_YOU_REGISTER.map((item, idx) => (
                <li key={item}>
                  <span className="guide-prep-index">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: The 11-Step Strategy Playbook */}
      <section className="section guide-alt-section" id="playbook">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">THE REMOTE CIRCLE PLAYBOOK &middot; 11 PRACTICAL STEPS</p>
            <h2 className="section-title">Step-by-Step Upwork Setup &amp; Positioning Guide</h2>
            <p className="section-desc">
              Everything from The Remote Circle Upwork Starter Guide &mdash; structured into 3 clear
              phases so you can execute without guesswork.
            </p>
          </div>

          {/* Highlighted Title & Overview Frameworks (Slides 12 & 13) */}
          <div className="guide-formula-grid">
            <div className="guide-formula-card">
              <span className="proof-badge proof-badge-navy">PROFILE TITLE FORMULA</span>
              <h3>Service + Speciality</h3>
              <div className="formula-compare">
                <div className="formula-bad">
                  <span>Too General</span>
                  <strong>Freelancer | Hardworking | Looking for a job</strong>
                </div>
                <div className="formula-good">
                  <span>Clear &amp; Searchable</span>
                  <strong>Virtual Assistant | Email, Calendar &amp; Admin Support</strong>
                </div>
              </div>
            </div>

            <div className="guide-formula-card">
              <span className="proof-badge proof-badge-green">CLIENT-FOCUSED OVERVIEW</span>
              <h3>3-Part Bio Structure</h3>
              <ol className="formula-steps">
                <li>
                  <strong>Client Need:</strong> &ldquo;Need help keeping your inbox and schedule
                  organised?&rdquo;
                </li>
                <li>
                  <strong>Your Solution:</strong> &ldquo;I organise inboxes, calendars, and
                  follow-ups so nothing slips.&rdquo;
                </li>
                <li>
                  <strong>Proof &amp; Next Step:</strong> Mention tools or samples and invite the
                  client to discuss their project.
                </li>
              </ol>
            </div>
          </div>

          {phases.map((phaseName, pIdx) => {
            const stepsInPhase = PLAYBOOK_STEPS.filter((s) => s.phase === phaseName);
            return (
              <div className="playbook-phase" key={phaseName}>
                <div className="playbook-phase-head">
                  <span className="playbook-phase-num">PHASE 0{pIdx + 1}</span>
                  <h3>{phaseName}</h3>
                </div>
                <div className="playbook-grid">
                  {stepsInPhase.map((s) => (
                    <article className="playbook-card" key={s.step}>
                      <span className="playbook-step-tag">{s.step}</span>
                      <h4>{s.title}</h4>
                      <p className="playbook-summary">{s.summary}</p>
                      <ul className="playbook-bullets">
                        {s.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      {s.callout ? <div className="playbook-callout">{s.callout}</div> : null}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5: Common Mistakes & Account Safety */}
      <section className="section edu-section" id="safety">
        <div className="container">
          <div className="safety-panel">
            <div className="safety-head">
              <p className="eyebrow">ACCOUNT SAFETY &amp; RULES</p>
              <h2 className="section-title">Common Mistakes &amp; Safety Tips</h2>
              <p>
                Protect your Upwork account, identity, money, and professional reputation from day
                one. If something feels rushed, unusually generous, or asks you to break platform
                rules, pause and check first.
              </p>
            </div>
            <ul className="safety-grid">
              {SAFETY_TIPS.map((tip) => (
                <li key={tip} className="safety-item">
                  <span className="safety-dot" aria-hidden="true">
                    !
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 6: Interactive 12-Item Setup Checklist */}
      <section className="section guide-alt-section">
        <div className="container">
          <SetupChecklist />

          <div className="official-resources-bar">
            <div>
              <strong>Official Upwork Resources</strong>
              <span>
                Always verify current Connects rules, fees, and policies directly on Upwork.
              </span>
            </div>
            <div className="official-resource-links">
              <a
                href="https://www.upwork.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                upwork.com ↗
              </a>
              <a
                href="https://support.upwork.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                support.upwork.com ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final Guide CTA */}
      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <p className="eyebrow eyebrow-gold">READY TO TURN KNOWLEDGE INTO CLIENTS?</p>
          <h2>Want Hands-On Coaching to Land Your First Paying Client?</h2>
          <p>
            Creating an account is only the beginning. Join The Remote Circle to get direct profile
            teardowns, proposal reviews, and step-by-step mentorship from Theophilus Akuaku.
          </p>
          <div className="final-cta-buttons">
            <Link href="/programs" className="btn btn-gold btn-lg">
              View All 4 Programs &rarr;
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hi Theophilus! I just finished reading the Upwork Starter Guide and I'd like to inquire about joining The Remote Circle."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg btn-whatsapp-light"
            >
              <WhatsAppIcon className="wa-icon wa-icon-brand" />
              <span>Chat on WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
