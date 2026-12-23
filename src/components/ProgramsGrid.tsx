import Link from "next/link";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { OpenModalButton } from "./OpenModalButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ProgramsGridProps {
  showQuizLink?: boolean;
}

export function ProgramsGrid({ showQuizLink = true }: ProgramsGridProps) {
  return (
    <>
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
              <strong>Best for:</strong> Self-starters who want a clear, affordable blueprint right
              away.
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
              <strong>Best for:</strong> Freelancers with an active profile getting zero views or
              replies.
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
              Structured live training that takes beginners from zero to paid clients together.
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
              <strong>Best for:</strong> Beginners who thrive on structure, deadlines, and community
              momentum.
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
              <strong>Best for:</strong> Professionals who want the fastest, most personalized path
              to clients.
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
        {showQuizLink ? (
          <Link href="/programs#quiz" className="inline-link">
            Take the 2-minute readiness quiz &rarr;
          </Link>
        ) : (
          <a href="#quiz" className="inline-link">
            Take the 2-minute readiness quiz below &darr;
          </a>
        )}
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
          <span>Message us on WhatsApp ({WHATSAPP_DISPLAY}) ↗</span>
        </a>
      </div>
    </>
  );
}
