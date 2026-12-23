import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { ProofGallerySection } from "@/components/ProofGallerySection";
import { WinsSection } from "@/components/WinsSection";
import { OpenModalButton } from "@/components/OpenModalButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Student Results & 18 Verified Upwork Receipts",
  description:
    "Inspect 18 unedited Upwork screenshots — student hires, job offers, Rising Talent badges, 5-to-1 organic proposal conversion stats, and mentor receipts — plus full student transformation stories.",
};

export default function ResultsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow eyebrow-gold">REAL UPWORK RECEIPTS &middot; 500+ STUDENTS HELPED</p>
          <h1>Verified Upwork Alerts, Offers &amp; Student Wins.</h1>
          <p className="page-hero-desc">
            Real job offers, active contracts, Rising Talent badges, organic proposal conversion
            stats, and client invitations from Theophilus Akuaku and Remote Circle students. Click
            any screenshot to inspect it full-size.
          </p>
          <div className="page-hero-actions">
            <Link href="/programs" className="btn btn-gold btn-lg">
              Explore Our Programs &rarr;
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hi Theophilus! I saw the verified Upwork results on The Remote Circle website and would like to get started."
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

      {/* Verified Upwork Proof Gallery (All 18 Screenshots) */}
      <section className="section proof-section" id="proof">
        <div className="container">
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

      {/* Filterable Student Transformation Stories */}
      <section className="section wins-section" id="wins">
        <div className="container">
          <div className="section-header section-header-center">
            <p className="eyebrow">BEFORE &amp; AFTER TRANSFORMATIONS</p>
            <h2 className="section-title">How Students Went From Silence to Paid Clients</h2>
            <p className="section-desc">
              Filter stories by program and click any card to read the full breakdown.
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
    </>
  );
}
