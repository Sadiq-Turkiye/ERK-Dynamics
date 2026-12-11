"use client";
import { Arrow } from "@/components/ui/Arrow";
import { IndustriesHeroArtwork, IndustryGlyphArt } from "./IndustriesArtwork";
import { industries } from "@/content/industries";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MOBILE_QUERY = "(max-width: 900px)";

export function IndustriesExperience() {
  // Null means nothing is selected. The desktop panel is always on screen, so it
  // takes a default; on mobile the detail is a modal, so nothing is highlighted
  // until one is opened and the highlight clears again when it is dismissed.
  const [active, setActive] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const current = industries[active ?? 0];

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const applyDesktopDefault = () => setActive((value) => (query.matches ? value : (value ?? 0)));

    applyDesktopDefault();
    query.addEventListener("change", applyDesktopDefault);
    return () => query.removeEventListener("change", applyDesktopDefault);
  }, []);

  const closeModal = () => {
    setModalOpen(false);
    if (window.matchMedia(MOBILE_QUERY).matches) setActive(null);
  };

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [modalOpen]);

  const selectIndustry = (index: number) => {
    setActive(index);
    if (window.matchMedia(MOBILE_QUERY).matches) setModalOpen(true);
  };

  return (
    <main className="industries-page">
      <section
        className="page-hero hero-partners technology-hero hero-industries"
        aria-labelledby="ind-title"
      >
        <div className="technology-hero__background" aria-hidden="true" />

        <IndustriesHeroArtwork />

        <div className="technology-hero__wash" aria-hidden="true" />

        <div className="partners-hero-copy technology-hero__content">
          <h1 id="ind-title">
            <span>Technology for every</span>
            <span>industrial challenge</span>
          </h1>
          <p>
            From manufacturing and logistics to energy and shipbuilding, we connect industries with
            proven technologies built for real operational needs.
          </p>
          <div className="ind-hero-actions">
            <a className="ind-button ind-button--primary" href="#industry-directory">
              Explore industries <Arrow />
            </a>
            <Link className="ind-button ind-button--secondary" href="/contact">
              Talk to our team <Arrow />
            </Link>
          </div>
        </div>

        <a className="page-scroll-cue" href="#industry-directory">
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section id="industry-directory" className="ind-directory" aria-labelledby="ind-dir-title">
        <div className="ind-directory-inner">
          <div className="ind-directory-head">
            <h2 id="ind-dir-title">
              <span>Technology matched</span>
              <span>to your industry.</span>
            </h2>
            <p className="ind-directory-intro">
              Select an industry to see the tasks we focus on and the technology designed for it.
            </p>
            <ol className="ind-tablist" role="tablist" aria-label="Industries">
              {industries.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === index}
                    className={active === index ? "is-active" : ""}
                    onClick={() => selectIndustry(index)}
                  >
                    <span className="ind-tab-num">{item.number}</span>
                    <span className="ind-tab-name">{item.name}</span>
                    <span className="site-arrow ind-tab-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="ind-panel" key={current.id} role="tabpanel">
            <div className="ind-panel-visual" aria-hidden="true">
              <IndustryGlyphArt id={current.id} />
              <span className="ind-panel-tag">
                {current.number} / {current.name}
              </span>
            </div>
            <div className="ind-panel-copy">
              <p className="ind-kicker">{current.tagline}</p>
              <h3>{current.name}</h3>
              <p className="ind-panel-desc">{current.description}</p>
              <dl className="ind-panel-meta">
                <div>
                  <dt>Recommended technologies</dt>
                  <dd>{current.support}</dd>
                </div>
              </dl>
              <Link className="ind-button ind-button--primary" href="/contact">
                Discuss this application <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div
          className="ind-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            className="ind-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ind-modal-title"
          >
            <button
              ref={closeButtonRef}
              className="ind-modal-close"
              type="button"
              aria-label="Close industry details"
              onClick={closeModal}
            >
              <span aria-hidden="true">&times;</span>
            </button>

            <div className="ind-modal-copy">
              <p className="ind-modal-kicker">
                {current.number} / {current.tagline}
              </p>
              <h3 id="ind-modal-title">{current.name}</h3>
              <p>{current.description}</p>
            </div>

            <div className="ind-modal-visual" aria-hidden="true">
              <IndustryGlyphArt id={current.id} />
            </div>

            <div className="ind-modal-support">
              <span>Recommended technologies</span>
              <strong>{current.support}</strong>
            </div>

            <Link className="ind-button ind-button--primary" href="/contact">
              Discuss this application <Arrow />
            </Link>
          </section>
        </div>
      )}
    </main>
  );
}
