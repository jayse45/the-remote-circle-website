"use client";

import { useState } from "react";
import { ACCOUNT_SETUP_CHECKLIST } from "@/data/guide";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SetupChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() =>
    ACCOUNT_SETUP_CHECKLIST.map(() => false)
  );

  const completedCount = checked.filter(Boolean).length;
  const total = ACCOUNT_SETUP_CHECKLIST.length;
  const pct = Math.round((completedCount / total) * 100);

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <div className="checklist-card" id="setup-checklist">
      <div className="checklist-top">
        <div>
          <span className="checklist-kicker">INTERACTIVE PRE-APPLICATION CHECKLIST</span>
          <h3>Your Upwork Account Setup Checklist</h3>
          <p>Tick each step off before submitting your first proposal on Upwork.</p>
        </div>
        <div className="checklist-progress-badge">
          <strong>
            {completedCount} / {total}
          </strong>
          <span>{pct}% Ready</span>
        </div>
      </div>

      <div className="quiz-progress-track checklist-bar">
        <div className="quiz-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <ul className="checklist-items">
        {ACCOUNT_SETUP_CHECKLIST.map((item, idx) => (
          <li key={item}>
            <label className={`checklist-row${checked[idx] ? " is-checked" : ""}`}>
              <input
                type="checkbox"
                checked={checked[idx]}
                onChange={() => toggle(idx)}
              />
              <span className="checklist-box" aria-hidden="true">
                {checked[idx] ? "✓" : ""}
              </span>
              <span className="checklist-text">{item}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="checklist-footer">
        <p>
          Want Theophilus to personally review your profile before you spend Connects?
        </p>
        <a
          href={buildWhatsAppUrl(
            `Hi Theophilus! I went through The Remote Circle Upwork Starter Guide (${completedCount}/${total} checklist items done) and I'd love help getting my profile ready for clients.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-whatsapp"
          id="checklist-whatsapp-btn"
        >
          <WhatsAppIcon />
          <span>Get a Profile Audit on WhatsApp ({WHATSAPP_DISPLAY}) &rarr;</span>
        </a>
      </div>
    </div>
  );
}
