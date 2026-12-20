import Image from "next/image";
import {
  LINKEDIN_URL,
  TICKER_WINS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/content";
import { HeaderNav } from "@/components/HeaderNav";
import { OpenModalButton } from "@/components/OpenModalButton";
import { OpenProofButton } from "@/components/OpenProofButton";
import { WinsSection } from "@/components/WinsSection";
import { ProofGallerySection } from "@/components/ProofGallerySection";
import { ReadinessQuiz } from "@/components/ReadinessQuiz";
import { FaqAccordion } from "@/components/FaqAccordion";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ModalsRoot } from "@/components/ModalsRoot";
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
  const tickerItems = [...TICKER_WINS, ...TICKER_WINS];

  return (
    <>
      {/* Live Student Wins Ticker */}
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

      {/* Sticky Navigation */}
      <HeaderNav />

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">THE REMOTE CIRCLE &middot; UPWORK TRAINING &amp; CONSULTING</p>
              <h1 className="hero-title">
                Go From Profile to <span className="text-emerald">Paid Client</span> on Upwork.
              </h1>
              <p className="hero-subtitle">
                Stop applying for jobs and start solving problems. Learn the exact Upwork
                positioning, problem-first proposal framework, and closing system taught by{" "}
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
                  Fix My Upwork Strategy <span aria-hidden="true">&rarr;</span>
                </a>
                <a href="#quiz" className="btn btn-secondary btn-lg" id="hero-quiz-cta">
                  Take the 2-Min Readiness Quiz
                </a>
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
                  <span>Inquire directly on WhatsApp ({WHATSAPP_DISPLAY}) &nearr;</span>
                </a>
              </div>

              <div className="hero-trust-note">
                <span className="stars" aria-label="5 out of 5 stars">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>
                <span>
                  Trusted by <strong>500+ aspiring &amp; growing freelancers</strong> across
                  cohorts, audits &amp; 1:1 sessions
                </span>
              </div>
            </div>

            {/* Hero Right: Featured Outcome + Verified Proof */}
            <div className="hero-proof-column">
              <div className="featured-win-card">
                <div className="featured-win-top">
                  <span className="program-tag tag-gold">FEATURED BOOTCAMP RESULT</span>
                  <span className="verified-chip">First Client in 3 Weeks</span>
                </div>
                <blockquote className="featured-quote">
                  &ldquo;Before joining The Remote Circle, I spent four months sending generic
                  proposals and burning Connects with zero replies. Theophilus tore down my
                  profile, showed me how to pitch solutions instead of my CV, and within three
                  weeks I closed my first $850 Upwork contract.&rdquo;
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
                  <em>Hive Gathering Accra 2026</em> &mdash; &ldquo;From Profile to Paid
                  Client&rdquo;
                </div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="speaking-mini-link"
                >
                  Read Post &nearr;
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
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
                  You listed tools, degrees, and past job titles, but clients scanning search
                  results still can&rsquo;t tell what specific problem you solve for them.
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
                  Clients want proof before hiring, and you need a hire to get proof. Without a
                  clear first-client strategy, breaking that wall feels impossible.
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
                  You&rsquo;ve watched dozens of tutorials and read endless forum threads, yet
                  nobody sat down with your actual profile and showed you what to fix today.
                </p>
              </article>
            </div>

            <div className="pain-callout">
              <div className="pain-callout-text">
                <h3>None of this means you aren&rsquo;t cut out for Upwork.</h3>
                <p>
                  It simply means you need clarity, positioning, and a proven roadmap from someone
                  who actually plays and wins the Upwork game at a Top Rated, 100% Job Success Score
                  (JSS) level.
                </p>
              </div>
              <a href="#programs" className="btn btn-gold btn-lg">
                Show Me the System &rarr;
              </a>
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
                  A winning proposal isn&rsquo;t about telling clients how hardworking, passionate,
                  or desperate you are. It&rsquo;s about proving you understand their exact
                  challenge, presenting a practical next-step approach, and sharing relevant proof
                  you can deliver.{" "}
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
                  Stop burning Connects on dead or low-quality postings. Learn how to read client
                  hire rates, spend history, and brief signals in 60 seconds.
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

        {/* 4 Programs & Services Section (Placed BEFORE Testimonials & Proof) */}
        <section className="section programs-section" id="programs">
          <div className="container">
            <div className="section-header section-header-center">
              <p className="eyebrow">4 WAYS TO WORK WITH THE REMOTE CIRCLE</p>
              <h2 className="section-title">Find Your Starting Point. Land Your Next Client.</h2>
              <p className="section-desc">
                Whether you want a self-paced roadmap, a rapid profile teardown, live group
                accountability, or private 1:1 mentorship &mdash; pick the format that fits where
                you are right now.
              </p>
            </div>

            <div className="programs-grid">
              {/* 1. Self-Paced Course */}
              <article className="program-card">
                <div className="program-card-head">
                  <span className="program-format">SELF-PACED &middot; LIFETIME ACCESS</span>
                  <h3>Upwork Starter Course</h3>
                  <p className="program-tagline">
                    Master profile positioning and winning proposals at your own pace.
                  </p>
                </div>
                <ul className="program-features">
                  <li>Complete &ldquo;From Profile to Paid Client&rdquo; video curriculum</li>
                  <li>Step-by-step Upwork profile optimization checklist</li>
                  <li>Problem-first proposal frameworks &amp; real breakdowns</li>
                  <li>Job-filtering &amp; Connects-saving playbook</li>
                  <li>Portfolio creation guide for zero-review beginners</li>
                </ul>
                <div className="program-card-foot">
                  <div className="program-best-for">
                    <strong>Best for:</strong> Self-starters who want a clear, affordable blueprint
                    right away.
                  </div>
                  <OpenModalButton
                    service="Self-Paced Course"
                    className="btn btn-outline-navy btn-block"
                    id="btn-course"
                  >
                    Enroll in Course &rarr;
                  </OpenModalButton>
                </div>
              </article>

              {/* 2. Profile / Proposal Audit */}
              <article className="program-card">
                <div className="program-card-head">
                  <span className="program-format">FAST TURNAROUND &middot; 1-ON-1 REVIEW</span>
                  <h3>Profile &amp; Proposal Audit</h3>
                  <p className="program-tagline">
                    Stop guessing why clients scroll past you. Get an expert teardown.
                  </p>
                </div>
                <ul className="program-features">
                  <li>Line-by-line review of your Upwork title, bio &amp; portfolio</li>
                  <li>Teardown of 3 recent proposals you&rsquo;ve sent</li>
                  <li>Custom positioning &amp; opening-hook rewrite suggestions</li>
                  <li>Recorded video walkthrough + written action sheet</li>
                  <li>Pricing &amp; niche alignment recommendations</li>
                </ul>
                <div className="program-card-foot">
                  <div className="program-best-for">
                    <strong>Best for:</strong> Freelancers with an active profile getting zero views
                    or replies.
                  </div>
                  <OpenModalButton
                    service="Profile & Proposal Audit"
                    className="btn btn-outline-navy btn-block"
                    id="btn-audit"
                  >
                    Book My Audit &rarr;
                  </OpenModalButton>
                </div>
              </article>

              {/* 3. Group Bootcamp (Flagship / Most Popular) */}
              <article className="program-card program-card-featured">
                <div className="popular-ribbon">MOST POPULAR &middot; NEXT BATCH OPEN</div>
                <div className="program-card-head">
                  <span className="program-format">LIVE COHORT &middot; GROUP ACCOUNTABILITY</span>
                  <h3>The Remote Circle Bootcamp</h3>
                  <p className="program-tagline">
                    Structured live training that takes beginners from zero to paid clients
                    together.
                  </p>
                </div>
                <ul className="program-features">
                  <li>Live interactive training sessions led by Theophilus Akuaku</li>
                  <li>Live hot-seat profile &amp; proposal teardowns every week</li>
                  <li>Daily accountability inside The Remote Circle peer group</li>
                  <li>Interview roleplay, pricing confidence &amp; closing scripts</li>
                  <li>All templates, session recordings &amp; alumni community access</li>
                </ul>
                <div className="program-card-foot">
                  <div className="program-best-for">
                    <strong>Best for:</strong> Beginners who thrive on structure, deadlines, and
                    community momentum.
                  </div>
                  <OpenModalButton
                    service="Group Bootcamp"
                    className="btn btn-gold btn-block"
                    id="btn-bootcamp"
                  >
                    Reserve My Bootcamp Seat &rarr;
                  </OpenModalButton>
                </div>
              </article>

              {/* 4. 1:1 Coaching */}
              <article className="program-card">
                <div className="program-card-head">
                  <span className="program-format">PRIVATE MENTORSHIP &middot; HIGH-TOUCH</span>
                  <h3>Private 1:1 Coaching</h3>
                  <p className="program-tagline">
                    Direct, customized guidance built 100% around your skills and goals.
                  </p>
                </div>
                <ul className="program-features">
                  <li>Private weekly 1:1 strategy &amp; execution calls with Theophilus</li>
                  <li>Done-with-you service packaging &amp; Upwork profile overhaul</li>
                  <li>Real-time proposal feedback before you hit submit</li>
                  <li>Mock client interviews &amp; rate-negotiation coaching</li>
                  <li>Direct priority check-ins between sessions</li>
                </ul>
                <div className="program-card-foot">
                  <div className="program-best-for">
                    <strong>Best for:</strong> Professionals who want the fastest, most personalized
                    path to clients.
                  </div>
                  <OpenModalButton
                    service="1:1 Coaching"
                    className="btn btn-primary btn-block"
                    id="btn-coaching"
                  >
                    Apply for 1:1 Coaching &rarr;
                  </OpenModalButton>
                </div>
              </article>
            </div>

            <div className="programs-helper">
              <span>Not sure which option fits your stage?</span>
              <a href="#quiz" className="inline-link">
                Take the 2-minute readiness quiz &rarr;
              </a>
              <span>or</span>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I'd like to inquire about The Remote Circle Upwork programs."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link inline-link-wa"
              >
                <WhatsAppIcon className="wa-icon wa-icon-brand" />
                <span>Message us on WhatsApp ({WHATSAPP_DISPLAY}) &nearr;</span>
              </a>
            </div>
          </div>
        </section>

        {/* Student Wins / Testimonials Section */}
        <section className="section wins-section" id="wins">
          <div className="container">
            <div className="section-header section-header-center">
              <p className="eyebrow">500+ STUDENTS HELPED &amp; COUNTING</p>
              <h2 className="section-title">Results That Speak for Themselves</h2>
              <p className="section-desc">
                Filter student transformations by program to see how beginners and stuck freelancers
                turned quiet Upwork accounts into active client pipelines.
              </p>
            </div>

            <WinsSection />

            <div className="wins-cta-strip">
              <div>
                <strong>Ready to be our next first-client story?</strong>
                <span>
                  Join the upcoming Remote Circle cohort or book a personalized profile audit today.
                </span>
              </div>
              <OpenModalButton service="Group Bootcamp" className="btn btn-primary">
                Apply for Next Batch &rarr;
              </OpenModalButton>
            </div>
          </div>
        </section>

        {/* Verified Upwork Proof & Student Receipts Gallery */}
        <section className="section proof-section" id="proof">
          <div className="container">
            <div className="section-header section-header-center">
              <p className="eyebrow">REAL UPWORK RECEIPTS &middot; UNEDITED SCREENSHOTS</p>
              <h2 className="section-title">
                Don&rsquo;t Just Read Stories &mdash; See the Actual Upwork Alerts
              </h2>
              <p className="section-desc">
                Real job offers, active contracts, Rising Talent badges, organic proposal conversion
                stats, and client invitations from Theophilus Akuaku and Remote Circle students.
                Click any screenshot to inspect it full-size.
              </p>
            </div>

            <div className="proof-highlights" aria-label="Verified proof highlights">
              <div className="proof-highlight-item">
                <span className="proof-highlight-num">18</span>
                <span className="proof-highlight-label">Verified Upwork Screenshots</span>
              </div>
              <div className="proof-highlight-item">
                <span className="proof-highlight-num">5 &rarr; 3 &rarr; 1</span>
                <span className="proof-highlight-label">
                  Organic Proposals &rarr; Interviews &rarr; Hire
                </span>
              </div>
              <div className="proof-highlight-item">
                <span className="proof-highlight-num">100% JSS</span>
                <span className="proof-highlight-label">
                  Top Rated Mentor &amp; Rising Talent Students
                </span>
              </div>
            </div>

            <ProofGallerySection />

            <div className="proof-wa-banner">
              <div>
                <strong>Want your own Upwork inbox looking like this?</strong>
                <span>
                  Message Theophilus directly on WhatsApp and get pointed to the right Remote Circle
                  program for your stage.
                </span>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Hi Theophilus! I saw the Upwork results on The Remote Circle website and would like to get started."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-whatsapp"
                id="proof-whatsapp-btn"
              >
                <WhatsAppIcon />
                <span>Chat on WhatsApp &rarr;</span>
              </a>
            </div>
          </div>
        </section>

        {/* Meet Your Mentor: Theophilus Akuaku */}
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
              <h2 className="mentor-title">
                Built by a Freelancer Who Knows the Upwork Journey Firsthand.
              </h2>
              <p className="mentor-lead">
                I&rsquo;m <strong>Theophilus Akuaku</strong>, founder of{" "}
                <strong>The Remote Circle</strong>, Upwork trainer, consultant, and a{" "}
                <strong>Top Rated freelancer with a 100% Job Success Score (JSS)</strong> and over{" "}
                <strong>$10,000+ earned on Upwork</strong>.
              </p>
              <p className="mentor-body">
                Like most beginners, I learned early on that simply opening an Upwork account and
                sending generic applications gets you nowhere. Clients don&rsquo;t reward
                desperation &mdash; they reward clarity, proof, and problem-solving.
              </p>
              <p className="mentor-body">
                Through <strong>The Remote Circle</strong>, I&rsquo;ve helped{" "}
                <strong>500+ students</strong> replace guesswork with a repeatable system built on
                four non-negotiable pillars:{" "}
                <strong>clarity, consistency, patience, and intentional effort</strong>.
              </p>

              <blockquote className="mentor-quote">
                &ldquo;Don&rsquo;t just create a profile. Build a service, demonstrate your value,
                and learn how to communicate it. From Profile to Paid Client &mdash; that&rsquo;s
                the journey.&rdquo;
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
                  Connect on LinkedIn &nearr;
                </a>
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

        {/* Speaking & Community Highlight + FAQ */}
        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-sidebar">
              <p className="eyebrow">SPEAKING &amp; COMMUNITY</p>
              <h2 className="section-title">Featured in the Remote Work Ecosystem</h2>
              <article className="spotlight-event-card">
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
                  View LinkedIn Recap &nearr;
                </a>
              </article>

              <div className="faq-contact-box">
                <h4>Have a question or inquiry?</h4>
                <p>
                  Message us directly on WhatsApp at <strong>{WHATSAPP_DISPLAY}</strong> and
                  we&rsquo;ll point you to the right Remote Circle program.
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

        {/* Final Conversion CTA */}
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
      </main>

      {/* Footer */}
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
                <a href="#programs">Programs &amp; Services</a>
              </li>
              <li>
                <a href="#method">The Remote Circle Method</a>
              </li>
              <li>
                <a href="#wins">Student Wins</a>
              </li>
              <li>
                <a href="#proof">Verified Proof Gallery</a>
              </li>
              <li>
                <a href="#mentor">About Theophilus Akuaku</a>
              </li>
              <li>
                <a href="#quiz">2-Min Readiness Quiz</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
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
                  <span>WhatsApp: {WHATSAPP_DISPLAY} &nearr;</span>
                </a>
              </li>
              <li>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  Theophilus on LinkedIn &nearr;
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
    </>
  );
}
