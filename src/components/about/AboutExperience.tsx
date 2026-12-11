"use client";
import { Arrow as ArrowIcon } from "@/components/ui/Arrow";
import { HeroArtwork } from "./HeroArtwork";
import { principles } from "@/content/about";

import Link from "next/link";
import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GlobalRouteGlobe } from "@/components/maps/GlobalRouteGlobe";

export function AboutExperience() {
  const principlesRef = useRef<HTMLOListElement>(null);
  // The principles are the whole right-hand panel, so they must never stay blank.
  useScrollReveal(principlesRef, {
    selector: ".erkAboutPrinciple",
    visibleClass: "is-visible",
    threshold: 0.28,
    failsafeMs: 2000,
  });

  return (
    <main className="erkAboutPage" id="about-top">
      <section className="erkAboutHero" aria-labelledby="about-title">
        <div className="erkAboutHeroGrid" aria-hidden="true" />
        <div className="erkAboutHeroGlow" aria-hidden="true" />
        <HeroArtwork />
        <div className="erkAboutHeroInner">
          <div className="erkAboutHeroCopy">
            <h1 id="about-title" className="erkAboutHeroTitle">
              Global Technology
              <br />
              Local Expertise
            </h1>
            <p className="erkAboutHeroLead">
              ERK Dynamics brings advanced technologies from global manufacturers to the Turkish
              market, providing industrial businesses with solutions in wearable robotics, condition
              monitoring, smart technologies, and automation.
            </p>
            <div className="erkAboutHeroActions">
              <a className="erkAboutButton erkAboutButton--primary" href="#our-point-of-view">
                <span>How we create value</span>
                <ArrowIcon />
              </a>
              <Link className="erkAboutButton erkAboutButton--secondary" href="/contact">
                <span>Talk to our team</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
        <a className="page-scroll-cue" href="#our-point-of-view">
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section id="our-point-of-view" className="erkAboutPointOfView" aria-labelledby="point-title">
        <div className="erkAboutStatementPanel">
          <div className="erkAboutStatementDecoration" aria-hidden="true" />
          <div className="erkAboutStatementInner">
            <h2 id="point-title" className="erkAboutStatementTitle">
              Technology should create progress, not complexity
            </h2>
            <p className="erkAboutStatementCopy">
              We bring proven industrial technologies from global manufacturers to businesses in
              Türkiye, combining local market knowledge, product expertise, and support beyond the
              sale.
            </p>
            <div className="erkAboutOutcomes">
              <span>Safer work</span>
              <span>Higher productivity</span>
              <span>Lower operating cost</span>
            </div>
          </div>
        </div>
        <div className="erkAboutPrinciplesPanel">
          <ol className="erkAboutPrinciplesList" ref={principlesRef}>
            {principles.map((principle, index) => (
              <li className="erkAboutPrinciple" key={principle.title}>
                <span className="erkAboutPrincipleNumber">0{index + 1}</span>
                <div className="erkAboutPrincipleCopy">
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="erkAboutBridge" aria-labelledby="bridge-title">
        <div className="erkAboutBridgeInner">
          <div className="erkAboutBridgeHeading">
            <h2 id="bridge-title">One bridge Two worlds</h2>
          </div>
          <div className="erkAboutBridgeCopy">
            <p>
              We connect proven global technology manufacturers with industrial businesses across
              Türkiye. By combining product expertise, local market knowledge, and ongoing support,
              we turn advanced technologies into practical operational value.
            </p>
          </div>
          <div
            className="erkAboutJourney"
            aria-label="İstanbul connected with global industrial markets"
          >
            <div className="erkAboutGlobe erkAboutGlobe--interactive">
              <GlobalRouteGlobe />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
