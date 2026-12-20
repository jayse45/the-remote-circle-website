"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  PROOF_RECEIPTS,
  STUDENT_WINS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  type ProofReceipt,
  type StudentWin,
} from "@/data/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ModalsRoot() {
  // Apply modal state
  const [applyOpen, setApplyOpen] = useState(false);
  const [service, setService] = useState("Group Bootcamp");
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantNiche, setApplicantNiche] = useState("");
  const [applicantGoal, setApplicantGoal] = useState("");
  const [submittedWaHref, setSubmittedWaHref] = useState<string | null>(null);

  // Story modal state
  const [activeStory, setActiveStory] = useState<StudentWin | null>(null);

  // Lightbox state
  const [lightboxList, setLightboxList] = useState<ProofReceipt[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number>(-1);

  const anyOpen = applyOpen || activeStory !== null || lightboxIdx >= 0;

  useEffect(() => {
    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyOpen]);

  useEffect(() => {
    const onOpenApply = (e: Event) => {
      const custom = e as CustomEvent<string>;
      setService(custom.detail || "Group Bootcamp");
      setApplicantName("");
      setApplicantEmail("");
      setApplicantNiche("");
      setApplicantGoal("");
      setSubmittedWaHref(null);
      setActiveStory(null);
      setApplyOpen(true);
    };

    const onOpenStory = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const found = STUDENT_WINS.find((w) => w.id === custom.detail) || null;
      if (found) setActiveStory(found);
    };

    const onOpenProof = (e: Event) => {
      const custom = e as CustomEvent<{ id: string; listIds?: string[] }>;
      const list = custom.detail.listIds?.length
        ? PROOF_RECEIPTS.filter((item) => custom.detail.listIds!.includes(item.id))
        : PROOF_RECEIPTS;
      const idx = list.findIndex((item) => item.id === custom.detail.id);
      setLightboxList(list.length ? list : PROOF_RECEIPTS);
      setLightboxIdx(idx >= 0 ? idx : 0);
    };

    window.addEventListener("open-apply-modal", onOpenApply);
    window.addEventListener("open-story-modal", onOpenStory);
    window.addEventListener("open-proof-lightbox", onOpenProof);
    return () => {
      window.removeEventListener("open-apply-modal", onOpenApply);
      window.removeEventListener("open-story-modal", onOpenStory);
      window.removeEventListener("open-proof-lightbox", onOpenProof);
    };
  }, []);

  useEffect(() => {
    if (!anyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIdx >= 0) setLightboxIdx(-1);
        else if (applyOpen) setApplyOpen(false);
        else if (activeStory) setActiveStory(null);
      } else if (lightboxIdx >= 0 && lightboxList.length > 0) {
        if (e.key === "ArrowLeft") {
          setLightboxIdx((prev) => (prev - 1 + lightboxList.length) % lightboxList.length);
        } else if (e.key === "ArrowRight") {
          setLightboxIdx((prev) => (prev + 1) % lightboxList.length);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anyOpen, applyOpen, activeStory, lightboxIdx, lightboxList.length]);

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    const waMessage = `Hi Theophilus! My name is ${applicantName.trim()} (${applicantEmail.trim()}). I'm inquiring about *${service}* at The Remote Circle.\n\nMy skill/niche: ${applicantNiche.trim()}\nMy current Upwork challenge: ${applicantGoal.trim()}`;
    setSubmittedWaHref(buildWhatsAppUrl(waMessage));
  };

  const currentSlide = lightboxIdx >= 0 ? lightboxList[lightboxIdx] : null;

  return (
    <>
      {applyOpen ? (
        <div
          className="modal-backdrop"
          id="apply-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setApplyOpen(false);
          }}
        >
          <div className="modal-dialog">
            <button
              type="button"
              className="modal-close"
              id="modal-close"
              aria-label="Close modal"
              onClick={() => setApplyOpen(false)}
            >
              &times;
            </button>

            {submittedWaHref ? (
              <div id="modal-success-view" className="modal-success">
                <div className="success-icon-circle" aria-hidden="true">
                  &#10003;
                </div>
                <h3>Ready to Chat on WhatsApp!</h3>
                <p id="modal-success-message">
                  Thanks, <strong>{applicantName.trim()}</strong>! Your inquiry for{" "}
                  <strong>{service}</strong> is ready. Tap below to send it directly to
                  Theophilus on WhatsApp (<strong>{WHATSAPP_DISPLAY}</strong>) for the fastest
                  response.
                </p>
                <div className="modal-success-actions">
                  <a
                    href={submittedWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-whatsapp"
                    id="modal-whatsapp-link"
                  >
                    <WhatsAppIcon />
                    <span>Open WhatsApp ({WHATSAPP_DISPLAY}) &rarr;</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    id="modal-done-btn"
                    onClick={() => setApplyOpen(false)}
                  >
                    Back to Website
                  </button>
                </div>
              </div>
            ) : (
              <div id="modal-form-view">
                <p className="eyebrow">THE REMOTE CIRCLE APPLICATION</p>
                <h3 id="modal-title">
                  {service === "General Inquiry"
                    ? "Ask The Remote Circle Team"
                    : `Apply for ${service}`}
                </h3>
                <p className="modal-subtitle">
                  Share your details below to send your inquiry straight to Theophilus on
                  WhatsApp ({WHATSAPP_DISPLAY}).
                </p>

                <form id="enrollment-form" className="modal-form" onSubmit={handleApplySubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="applicant-name">Full Name</label>
                      <input
                        type="text"
                        id="applicant-name"
                        required
                        placeholder="e.g. Ama Mensah"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="applicant-email">Email Address</label>
                      <input
                        type="email"
                        id="applicant-email"
                        required
                        placeholder="you@example.com"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="applicant-program">Selected Service</label>
                      <select
                        id="applicant-program"
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                      >
                        <option value="Group Bootcamp">The Remote Circle Group Bootcamp</option>
                        <option value="1:1 Coaching">Private 1:1 Upwork Coaching</option>
                        <option value="Profile & Proposal Audit">Profile &amp; Proposal Audit</option>
                        <option value="Self-Paced Course">Upwork Starter Course (Self-Paced)</option>
                        <option value="General Inquiry">General Inquiry / Not Sure Yet</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="applicant-niche">Your Skill / Niche</label>
                      <input
                        type="text"
                        id="applicant-niche"
                        required
                        placeholder="e.g. Virtual Assistant, UI Designer, Writer"
                        value={applicantNiche}
                        onChange={(e) => setApplicantNiche(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="applicant-goal">
                      What&rsquo;s your biggest Upwork challenge right now?
                    </label>
                    <textarea
                      id="applicant-goal"
                      rows={3}
                      required
                      placeholder="e.g. I created my profile 2 months ago and sent 15 proposals with no responses..."
                      value={applicantGoal}
                      onChange={(e) => setApplicantGoal(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-block btn-lg btn-whatsapp">
                    <WhatsAppIcon />
                    <span>Continue to WhatsApp Inquiry &rarr;</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {activeStory ? (
        <div
          className="modal-backdrop"
          id="story-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveStory(null);
          }}
        >
          <div className="modal-dialog modal-dialog-sm">
            <button
              type="button"
              className="modal-close"
              id="story-modal-close"
              aria-label="Close story modal"
              onClick={() => setActiveStory(null)}
            >
              &times;
            </button>
            <div id="story-modal-content">
              <div className="story-modal-author">
                <div className={`avatar-circle ${activeStory.avatarClass}`}>
                  {activeStory.initials}
                </div>
                <div>
                  <div className="author-name">
                    {activeStory.name}{" "}
                    <span className="author-loc">&middot; {activeStory.location}</span>
                  </div>
                  <div className="author-meta">
                    {activeStory.niche} &middot; {activeStory.programLabel}
                  </div>
                </div>
              </div>
              <h3 id="story-modal-title" className="story-modal-heading">
                {activeStory.outcome} ({activeStory.timeframe})
              </h3>
              <div className="win-before-after story-modal-ba">
                <div className="ba-before">
                  <strong>Before:</strong> {activeStory.before}
                </div>
                <div className="ba-after">
                  <strong>After:</strong> {activeStory.after}
                </div>
              </div>
              <p className="story-modal-body">{activeStory.fullStory}</p>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => {
                  const targetService =
                    activeStory.programLabel === "Profile Audit"
                      ? "Profile & Proposal Audit"
                      : activeStory.programLabel;
                  setActiveStory(null);
                  setService(targetService);
                  setSubmittedWaHref(null);
                  setApplyOpen(true);
                }}
              >
                Explore {activeStory.programLabel} &rarr;
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {currentSlide ? (
        <div
          className="modal-backdrop lightbox-backdrop"
          id="proof-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(-1);
          }}
        >
          <div className="lightbox-dialog">
            <button
              type="button"
              className="lightbox-close"
              id="lightbox-close"
              aria-label="Close screenshot viewer"
              onClick={() => setLightboxIdx(-1)}
            >
              &times;
            </button>
            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                id="lightbox-prev"
                aria-label="Previous screenshot"
                onClick={() =>
                  setLightboxIdx((prev) => (prev - 1 + lightboxList.length) % lightboxList.length)
                }
              >
                &#8249;
              </button>
              <div className="lightbox-image-wrap">
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  width={1200}
                  height={1200}
                  sizes="(max-width: 900px) 90vw, 800px"
                  className="lightbox-img"
                  id="lightbox-img"
                  priority
                />
              </div>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                id="lightbox-next"
                aria-label="Next screenshot"
                onClick={() =>
                  setLightboxIdx((prev) => (prev + 1) % lightboxList.length)
                }
              >
                &#8250;
              </button>
            </div>
            <div className="lightbox-meta">
              <div className="lightbox-meta-main">
                <span className={`proof-badge proof-badge-${currentSlide.badgeType}`} id="lightbox-badge">
                  {currentSlide.badge}
                </span>
                <h3 id="lightbox-title">{currentSlide.title}</h3>
                <p id="lightbox-desc">{currentSlide.caption}</p>
              </div>
              <span className="lightbox-counter" id="lightbox-counter">
                {lightboxIdx + 1} / {lightboxList.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
