"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setFeedback(`Subscribed ${trimmed} — watch your inbox for weekly Upwork insights!`);
    setEmail("");
  };

  return (
    <>
      <form className="newsletter-form" id="newsletter-form" onSubmit={handleSubmit}>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          type="email"
          id="newsletter-email"
          placeholder="Get weekly Upwork tips (email)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Subscribe
        </button>
      </form>
      <p className="newsletter-feedback" id="newsletter-feedback" aria-live="polite">
        {feedback}
      </p>
    </>
  );
}
