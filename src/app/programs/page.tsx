import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { ReadinessQuiz } from "@/components/ReadinessQuiz";
import { FaqAccordion } from "@/components/FaqAccordion";
import { OpenModalButton } from "@/components/OpenModalButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Programs, Coaching & Readiness Quiz",
  description:
    "Explore The Remote Circle's 4 Upwork training programs — Upwork Starter Course, Profile & Proposal Audit, Group Bootcamp, and Private 1:1 Coaching — plus the free 2-minute Upwork Readiness Quiz.",
};

export default function ProgramsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow eyebrow-gold">4 WAYS TO WORK WITH THE REMOTE CIRCLE</p>
          <h1>Find Your Starting Point. Land Your Next Upwork Client.</h1>
          <p className="page-hero-desc">
            Whether you want a self-paced roadmap, a rapid expert teardown, live group
            accountability, or private 1:1 mentorship with Theophilus Akuaku &mdash; choose the
            format built for where you are right now.
          </p>
          <div className="page-hero-actions">
            <a href="#quiz" className="btn btn-gold btn-lg">
              Take the 2-Min Readiness Quiz &darr;
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi Theophilus! I'm comparing The Remote Circle programs and would love help picking the right option."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg btn-whatsapp-light"
            >
              <WhatsAppIcon className="wa-icon wa-icon-brand" />
              <span>Ask on WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4 Programs & Services */}
      <section className="section programs-section" id="programs">
        <div className="container">
          <ProgramsGrid showQuizLink={false} />
        </div>
      </section>

      {/* Pain Points */}
      <section className="section pain-section" id="problems">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">DOES THIS SOUND LIKE YOU?</p>
            <h2 className="section-title">
              You Know You&rsquo;re Skilled Enough. So Why Aren&rsquo;t Clients Replying?
            </h2>
            <p className="section-desc">
              You have the skill and the work ethic. What&rsquo;s missing isn&rsquo;t motivation
              &mdash; it&rsquo;s a practical, client-focused Upwork acquisition system.
            </p>
          </div>

          <div className="pain-grid">
            <article className="pain-card">
              <span className="pain-num">01</span>
              <h3>Your Profile Reads Like an Online CV</h3>
              <p>
                You listed tools, degrees, and past job titles, but clients scanning search results
                still can&rsquo;t tell what specific problem you solve for them.
              </p>
            </article>

            <article className="pain-card">
              <span className="pain-num">02</span>
              <h3>Proposals Disappear Into Silence</h3>
              <p>
                You spend Connects every week explaining how hardworking and passionate you are
                &mdash; yet your proposals barely get viewed, let alone answered.
              </p>
            </article>

            <article className="pain-card">
              <span className="pain-num">03</span>
              <h3>Trapped in the &ldquo;Zero Reviews&rdquo; Loop</h3>
              <p>
                Clients want proof before hiring, and you need a hire to get proof. Without a clear
                first-client strategy, breaking that wall feels impossible.
              </p>
            </article>

            <article className="pain-card">
              <span className="pain-num">04</span>
              <h3>Stuck Competing on Cheap Rates</h3>
              <p>
                You underprice your work just to get noticed, attracting demanding low-budget
                buyers while serious global clients hire other freelancers at 3x your rate.
              </p>
            </article>

            <article className="pain-card">
              <span className="pain-num">05</span>
              <h3>One-Off Gigs With No Predictable Pipeline</h3>
              <p>
                Even when a contract lands, it ends and you&rsquo;re back at square one &mdash; no
                repeat business, no retainers, and constant stress over next month&rsquo;s income.
              </p>
            </article>

            <article className="pain-card">
              <span className="pain-num">06</span>
              <h3>Overwhelmed by Conflicting Free Advice</h3>
              <p>
                You&rsquo;ve watched dozens of tutorials and read endless forum threads, yet nobody
                sat down with your actual profile and showed you what to fix today.
              </p>
            </article>
          </div>

          <div className="pain-callout">
            <div className="pain-callout-text">
              <h3>None of this means you aren&rsquo;t cut out for Upwork.</h3>
              <p>
                It simply means you need clarity, positioning, and a proven roadmap from someone who
                actually plays and wins the Upwork game at a Top Rated, 100% Job Success Score (JSS)
                level.
              </p>
            </div>
            <Link href="/results" className="btn btn-gold btn-lg">
              See Student Receipts &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* The Remote Circle Method */}
      <section className="section method-section" id="method">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">THE REMOTE CIRCLE FRAMEWORK</p>
            <h2 className="section-title">
              From Profile to Paid Client: The Two Shifts That Change Everything
            </h2>
            <p className="section-desc">
              Built directly on the core principles Theophilus Akuaku teaches inside The Remote
              Circle and on stage at Hive Gathering Accra 2026.
            </p>
          </div>

          <div className="shifts-grid">
            <div className="shift-card shift-navy">
              <div className="shift-tag">CORE SHIFT 01</div>
              <h3>Your Upwork Profile Is More Than an Online CV.</h3>
              <p>
                Having an Upwork account is not enough. Your profile must immediately communicate{" "}
                <strong>who you help</strong>, <strong>what problems you solve</strong>, and{" "}
                <strong>how you deliver measurable value</strong>. Instead of simply listing
                skills, we position your services around specific client needs and outcomes so
                buyers have an obvious reason to choose you.
              </p>
            </div>

            <div className="shift-card shift-emerald">
              <div className="shift-tag">CORE SHIFT 02</div>
              <h3>Stop Applying for Jobs. Start Solving Problems.</h3>
              <p>
                A winning proposal isn&rsquo;t about telling clients how hardworking, passionate, or
                desperate you are. It&rsquo;s about proving you understand their exact challenge,
                presenting a practical next-step approach, and sharing relevant proof you can
                deliver.{" "}
                <strong>
                  Clients aren&rsquo;t hiring someone who needs work &mdash; they&rsquo;re hiring
                  someone who gets the work done.
                </strong>
              </p>
            </div>
          </div>

          <div className="roadmap-grid">
            <div className="roadmap-step">
              <div className="step-index">STEP 01</div>
              <h4>Build a Service, Not Just a Profile</h4>
              <p>
                Package your skills into a clear, outcome-driven offer with a keyword-smart
                headline, client-first opening hook, and focused portfolio proof.
              </p>
            </div>
            <div className="roadmap-step">
              <div className="step-index">STEP 02</div>
              <h4>Filter for High-Intent Buyers</h4>
              <p>
                Stop burning Connects on dead or low-quality postings. Learn how to read client hire
                rates, spend history, and brief signals in 60 seconds.
              </p>
            </div>
            <div className="roadmap-step">
              <div className="step-index">STEP 03</div>
              <h4>Write Problem-First Proposals</h4>
              <p>
                Replace generic copy-paste cover letters with concise, diagnostic proposals that
                earn opens, spark conversations, and book discovery calls.
              </p>
            </div>
            <div className="roadmap-step">
              <div className="step-index">STEP 04</div>
              <h4>Close, Deliver &amp; Reach Top Rated</h4>
              <p>
                Run confident client interviews, price sustainably, deliver 5-star outcomes, and
                turn your first Upwork client into long-term retainers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2-Minute Upwork Readiness Quiz */}
      <section className="section quiz-section" id="quiz">
        <div className="container">
          <div className="quiz-shell">
            <div className="quiz-intro">
              <p className="eyebrow">FREE &middot; 2 MINUTES &middot; HONEST DIAGNOSIS</p>
              <h2 className="section-title">Where Does Your Upwork Strategy Actually Stand?</h2>
              <p className="section-desc">
                Answer 4 quick questions to get your Upwork Readiness Score, pinpoint your #1
                bottleneck, and inquire directly on WhatsApp ({WHATSAPP_DISPLAY}) with your
                personalized result.
              </p>
            </div>

            <ReadinessQuiz />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div className="faq-sidebar">
            <p className="eyebrow">STILL DECIDING?</p>
            <h2 className="section-title">We&rsquo;ll Point You to the Right Fit</h2>
            <div className="faq-contact-box" style={{ marginTop: "20px" }}>
              <h4>Have a question or inquiry?</h4>
              <p>
                Message us directly on WhatsApp at <strong>{WHATSAPP_DISPLAY}</strong> and
                we&rsquo;ll help you pick the right Remote Circle program.
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I have an inquiry about The Remote Circle Upwork training."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm btn-whatsapp"
                id="faq-whatsapp-btn"
              >
                <WhatsAppIcon />
                <span>Inquire on WhatsApp &rarr;</span>
              </a>
            </div>
          </div>

          <div className="faq-list-wrap">
            <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
            <h3 className="faq-heading">Everything Beginners Ask Before Joining</h3>
            <FaqAccordion />
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <p className="eyebrow eyebrow-gold">NEXT COHORT OPEN</p>
          <h2>Ready to Turn Your Upwork Profile Into Paid Contracts?</h2>
          <p>Apply for the upcoming Group Bootcamp or reach out directly on WhatsApp.</p>
          <div className="final-cta-buttons">
            <OpenModalButton service="Group Bootcamp" className="btn btn-gold btn-lg">
              Reserve My Bootcamp Seat &rarr;
            </OpenModalButton>
            <Link href="/upwork-guide" className="btn btn-outline-light btn-lg">
              Read Free Starter Guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
