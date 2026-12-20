"use client";

import { useState } from "react";
import {
  QUIZ_QUESTIONS,
  QUIZ_RECOMMENDATIONS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  type ProgramFilter,
} from "@/data/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

const INITIAL_COUNTS: Record<ProgramFilter, number> = {
  course: 0,
  audit: 0,
  bootcamp: 0,
  coaching: 0,
};

export function ReadinessQuiz() {
  const [step, setStep] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [tagCounts, setTagCounts] = useState<Record<ProgramFilter, number>>(INITIAL_COUNTS);

  const isDone = step >= QUIZ_QUESTIONS.length;
  const progressPct = isDone
    ? 100
    : ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleChoose = (score: number, tag: ProgramFilter) => {
    setTotalScore((prev) => prev + score);
    setTagCounts((prev) => ({ ...prev, [tag]: (prev[tag] || 0) + 1 }));
    setStep((prev) => prev + 1);
  };

  const handleRestart = () => {
    setStep(0);
    setTotalScore(0);
    setTagCounts(INITIAL_COUNTS);
  };

  let resultView: React.ReactNode = null;
  if (isDone) {
    const clampedScore = Math.min(96, Math.max(28, totalScore));
    const bestTag = (Object.keys(tagCounts) as ProgramFilter[]).sort(
      (a, b) => tagCounts[b] - tagCounts[a]
    )[0];
    const rec = QUIZ_RECOMMENDATIONS[bestTag];
    const waText = `Hi Theophilus! I just completed The Remote Circle Upwork Readiness Quiz.\n\nReadiness Score: ${clampedScore}%\nRecommended Program: ${rec.title}\n\nI'd like to make an inquiry and learn how to get started.`;
    const waHref = buildWhatsAppUrl(waText);

    resultView = (
      <div className="quiz-result-box">
        <div className="quiz-score-banner">
          <div>
            <div className="quiz-kicker-gold">UPWORK READINESS SCORE</div>
            <div className="quiz-diagnosis-text">{rec.diagnosis}</div>
          </div>
          <div className="quiz-score-num">{clampedScore}%</div>
        </div>

        <div className="quiz-rec-card">
          <div className="quiz-kicker-green">RECOMMENDED NEXT STEP</div>
          <h4>{rec.title}</h4>
          <p className="quiz-rec-detail">{rec.detail}</p>
        </div>

        <div className="quiz-result-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-whatsapp"
            id="quiz-whatsapp-cta"
          >
            <WhatsAppIcon />
            <span>Inquire on WhatsApp ({WHATSAPP_DISPLAY}) &rarr;</span>
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            id="quiz-restart-btn"
            onClick={handleRestart}
          >
            Retake Quiz
          </button>
        </div>
        <p className="quiz-result-note">
          Clicking opens WhatsApp with your quiz score and recommended program pre-filled so you
          can inquire directly at <strong>{WHATSAPP_DISPLAY}</strong>.
        </p>
      </div>
    );
  }

  return (
    <div className="quiz-card" id="quiz-card">
      <div className="quiz-progress-row">
        <span className="quiz-step-label" id="quiz-step-label">
          {isDone
            ? "Your Readiness Diagnosis"
            : `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`}
        </span>
        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            id="quiz-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div id="quiz-body">
        {isDone ? (
          resultView
        ) : (
          <>
            <h3 className="quiz-question-title">{QUIZ_QUESTIONS[step].question}</h3>
            <div className="quiz-options">
              {QUIZ_QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className="quiz-option-btn"
                  onClick={() => handleChoose(opt.score, opt.tag)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
