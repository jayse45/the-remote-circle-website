"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/upwork-guide", label: "Upwork Guide" },
  { href: "/programs", label: "Programs" },
  { href: "/results", label: "Results & Proof" },
  { href: "/about", label: "About" },
];

export function HeaderNav() {
  const pathname = usePathname();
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
        <Link
          href="/"
          className="brand-link"
          id="brand-logo-link"
          aria-label="The Remote Circle Home"
          onClick={() => setDrawerOpen(false)}
        >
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
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " nav-link-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link href="/programs#quiz" className="btn btn-ghost btn-sm" id="nav-quiz-btn">
            Free Quiz
          </Link>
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
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/programs#quiz"
              className="mobile-nav-link"
              onClick={() => setDrawerOpen(false)}
            >
              2-Min Readiness Quiz
            </Link>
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
