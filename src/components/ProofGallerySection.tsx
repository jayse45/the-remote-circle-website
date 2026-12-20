"use client";

import { useState } from "react";
import Image from "next/image";
import { PROOF_RECEIPTS, type ProofCategory } from "@/data/content";

type ProofFilter = "all" | ProofCategory;

const PROOF_TABS: { id: ProofFilter; label: string }[] = [
  { id: "all", label: "All Screenshots (18)" },
  { id: "hires", label: "Hires & Offers (7)" },
  { id: "traction", label: "Badges & Views (6)" },
  { id: "mentor", label: "Mentor Proof (5)" },
];

const INITIAL_VISIBLE = 9;

export function ProofGallerySection() {
  const [filter, setFilter] = useState<ProofFilter>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === "all"
      ? PROOF_RECEIPTS
      : PROOF_RECEIPTS.filter((item) => item.category === filter);

  const shouldTruncate = filter === "all" && !showAll && filtered.length > INITIAL_VISIBLE;
  const visible = shouldTruncate ? filtered.slice(0, INITIAL_VISIBLE) : filtered;

  const openLightbox = (id: string) => {
    window.dispatchEvent(
      new CustomEvent("open-proof-lightbox", {
        detail: { id, listIds: filtered.map((item) => item.id) },
      })
    );
  };

  return (
    <>
      <div
        className="filter-bar proof-filter-bar"
        role="tablist"
        aria-label="Filter verified Upwork screenshots"
      >
        {PROOF_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`filter-btn proof-filter-btn${active ? " active" : ""}`}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(tab.id);
                setShowAll(tab.id !== "all");
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="proof-grid" id="proof-grid">
        {visible.map((item) => (
          <article
            key={item.id}
            className="proof-card"
            tabIndex={0}
            role="button"
            aria-label={`Inspect full screenshot: ${item.title}`}
            onClick={() => openLightbox(item.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(item.id);
              }
            }}
          >
            <div className="proof-thumb-wrap">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 380px"
                className="proof-thumb"
                style={{ objectFit: "cover", objectPosition: item.position }}
              />
              <span className="proof-zoom-chip">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M9 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.5-1.5L17 17M9 6.5v5M6.5 9h5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Inspect Full
              </span>
            </div>
            <div className="proof-card-body">
              <span className={`proof-badge proof-badge-${item.badgeType}`}>
                {item.badge}
              </span>
              <h3 className="proof-card-title">{item.title}</h3>
              <p className="proof-card-caption">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {filter === "all" && filtered.length > INITIAL_VISIBLE ? (
        <div className="proof-actions-bar" id="proof-actions-bar">
          <button
            type="button"
            className="btn btn-secondary"
            id="proof-toggle-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show Fewer Screenshots ↑"
              : `Show All ${filtered.length} Verified Screenshots ↓`}
          </button>
        </div>
      ) : null}
    </>
  );
}
