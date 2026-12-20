"use client";

import { useState } from "react";
import { STUDENT_WINS, type ProgramFilter } from "@/data/content";

type FilterOption = "all" | ProgramFilter;

const WIN_FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All Wins" },
  { id: "bootcamp", label: "Group Bootcamp" },
  { id: "coaching", label: "1:1 Coaching" },
  { id: "audit", label: "Profile Audit" },
  { id: "course", label: "Self-Paced Course" },
];

export function WinsSection() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const filtered =
    filter === "all" ? STUDENT_WINS : STUDENT_WINS.filter((w) => w.program === filter);

  const openStory = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-story-modal", { detail: id }));
  };

  return (
    <>
      <div className="filter-bar" role="tablist" aria-label="Filter student wins by program">
        {WIN_FILTERS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`filter-btn${active ? " active" : ""}`}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="wins-grid" id="wins-grid">
        {filtered.map((win) => (
          <article
            key={win.id}
            className="win-card"
            tabIndex={0}
            role="button"
            aria-label={`Read ${win.name}'s story`}
            onClick={() => openStory(win.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openStory(win.id);
              }
            }}
          >
            <div className="win-card-top">
              <span className="win-program-pill">{win.programLabel}</span>
              <span className="win-timeframe">{win.timeframe}</span>
            </div>
            <div className="win-outcome">{win.outcome}</div>
            <div className="win-before-after">
              <div className="ba-before">
                <strong>Before:</strong> {win.before}
              </div>
              <div className="ba-after">
                <strong>After:</strong> {win.after}
              </div>
            </div>
            <p className="win-snippet">&ldquo;{win.snippet}&rdquo;</p>
            <div className="win-card-footer">
              <span className="win-student">
                {win.name} &middot; {win.location}
              </span>
              <span className="win-expand">Read Story &rarr;</span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
