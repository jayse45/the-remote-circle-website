"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function HeaderNav() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openModal = (service: string) => {
    setDrawerOpen(false);
    window.dispatchEvent(new CustomEvent("open-apply-modal", { detail: service }));
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link" id="brand-logo-link" aria-label="The Remote Circle Home">
          <Image
            src="/assets/logo.jpg"
            alt="The Remote Circle Logo"
            className="brand-logo"
            width={46}
            height={46}
            priority
          />
          <div className="brand-wordmark">
            <span className="brand-name">
              The Remote <span className="brand-name-accent">Circle</span>
            </span>
            <span className="brand-sub">by Theophilus Akuaku</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#programs" className="nav-link">
            Programs
          </a>
          <a href="#method" className="nav-link">
            The Method
          </a>
          <a href="#wins" className="nav-link">
            Student Wins
          </a>
          <a href="#proof" className="nav-link">
            Proof Gallery
          </a>
          <a href="#mentor" className="nav-link">
            About Theophilus
          </a>
          <a href="#quiz" className="nav-link">
            Readiness Quiz
          </a>
        </nav>

        <div className="header-actions">
          <a href="#quiz" className="btn btn-ghost btn-sm" id="nav-quiz-btn">
            Free Quiz
          </a>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            id="nav-apply-btn"
            onClick={() => openModal("Group Bootcamp")}
          >
            Join Bootcamp <span aria-hidden="true">&rarr;</span>
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {drawerOpen ? (
        <div className="mobile-nav" id="mobile-nav">
          <div className="container mobile-nav-inner">
            <a href="#programs" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              Programs &amp; Coaching
            </a>
            <a href="#method" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              The Method
            </a>
            <a href="#wins" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              Student Wins
            </a>
            <a href="#proof" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              Verified Proof Gallery
            </a>
            <a href="#mentor" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              About Theophilus
            </a>
            <a href="#quiz" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              2-Min Readiness Quiz
            </a>
            <a href="#faq" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
              FAQ
            </a>
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => openModal("Group Bootcamp")}
            >
              Join Next Bootcamp &rarr;
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
