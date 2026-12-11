"use client";
import { Arrow } from "@/components/ui/Arrow";
import { categories, exoskeletons, type CategoryId } from "@/content/portfolio";
import { externalLinkProps } from "@/lib/links";
import { LidarArtwork, PowerArtwork } from "./PortfolioArtwork";

import Image from "next/image";
import Link from "next/link";
import { MouseEvent, useEffect, useState } from "react";

export function ProductsServicesExperience() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [category, setCategory] = useState<CategoryId>("exoskeletons");
  const product = exoskeletons[activeProduct];

  // Deep links such as /products-services#lidar must open that category, since
  // every other one is unmounted.
  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.slice(1);
      if (categories.some((item) => item.id === id)) setCategory(id as CategoryId);
    };
    syncFromHash();
    addEventListener("hashchange", syncFromHash);
    return () => removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectCategory = (event: MouseEvent<HTMLAnchorElement>, id: CategoryId) => {
    setCategory(id);
    // Only the chosen category stays mounted, so the anchor target has moved:
    // scroll back to the tab bar instead of letting the browser jump.
    event.preventDefault();
    requestAnimationFrame(() => {
      document
        .getElementById("technology-portfolio")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <main className="portfolio-page" data-active-category={category}>
      <section className="portfolio-hero" aria-labelledby="portfolio-title">
        <div className="portfolio-hero-grid" aria-hidden="true" />
        <div className="portfolio-hero-glow" aria-hidden="true" />
        <div className="portfolio-hero-inner">
          <div className="portfolio-hero-copy">
            <h1 id="portfolio-title">
              Technology selected <br />
              for real operations
            </h1>
            <p className="portfolio-hero-intro">
              ERK Dynamics connects industrial teams with wearable robotics, sensing systems, and
              remote power technologies then supports the evaluation, adoption, and deployment
              around them.
            </p>
            <div className="portfolio-hero-actions">
              <a
                className="portfolio-button portfolio-button--primary"
                href="#technology-portfolio"
              >
                Explore the portfolio <Arrow />
              </a>
              <Link className="portfolio-button portfolio-button--secondary" href="/contact">
                Discuss a requirement <Arrow />
              </Link>
            </div>
          </div>

          <div className="portfolio-hero-visual" aria-hidden="true">
            <div className="portfolio-hero-image portfolio-hero-image--rear">
              <Image
                src="/media/liftsuit-hero.webp"
                alt=""
                fill
                preload
                sizes="(max-width: 900px) 72vw, 36vw"
              />
            </div>
            <div className="portfolio-hero-image portfolio-hero-image--front">
              <Image
                src="/media/omnisuit-work.webp"
                alt=""
                fill
                preload
                sizes="(max-width: 900px) 72vw, 39vw"
              />
            </div>
          </div>
        </div>
        <a className="page-scroll-cue" href="#technology-portfolio">
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <nav
        id="technology-portfolio"
        className="portfolio-category-nav"
        aria-label="Technology categories"
      >
        {categories.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={category === item.id ? "is-active" : ""}
            aria-current={category === item.id ? "true" : undefined}
            onClick={(event) => selectCategory(event, item.id)}
          >
            <strong>{item.label}</strong>
            <i></i>
          </a>
        ))}
      </nav>

      <section
        id="exoskeletons"
        data-category="exoskeletons"
        className="portfolio-exo"
        aria-labelledby="exo-title"
      >
        <header className="portfolio-section-heading">
          <div>
            <span>Wearable robotics</span>
            <h2 id="exo-title" className="portfolio-visually-hidden">
              Exoskeleton
            </h2>
          </div>
        </header>

        <div className="portfolio-product-stage">
          <div className="portfolio-product-media">
            {exoskeletons.map((item, index) => (
              <div
                className={`portfolio-product-image ${activeProduct === index ? "is-active" : ""}`}
                key={item.id}
              >
                <Image
                  src={item.image}
                  alt={activeProduct === index ? item.alt : ""}
                  fill
                  sizes="(max-width: 900px) 100vw, 64vw"
                />
              </div>
            ))}
            <div className="portfolio-product-detail" aria-hidden="true">
              <Image src={product.detail} alt="" fill sizes="240px" key={product.detail} />
            </div>
          </div>

          <div className="portfolio-product-panel">
            <div
              className="portfolio-product-switcher"
              role="tablist"
              aria-label="Choose an exoskeleton"
            >
              {exoskeletons.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeProduct === index}
                  className={activeProduct === index ? "is-active" : ""}
                  onClick={() => setActiveProduct(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="portfolio-product-copy" key={product.id}>
              <p>{product.description}</p>
              <div className="portfolio-task-list">
                {product.tasks.map((task) => (
                  <span key={task}>{task}</span>
                ))}
              </div>
              <dl>
                <div>
                  <dt>System</dt>
                  <dd>Passive / battery free</dd>
                </div>
                <div>
                  <dt>{product.specLabel}</dt>
                  <dd>{product.specValue}</dd>
                </div>
              </dl>
              <Link className="portfolio-button portfolio-button--primary" href={product.href}>
                {product.cta} <Arrow />
              </Link>
            </div>
            <div className="portfolio-group-note portfolio-group-note--exclusive">
              <span>Exclusive distributor for Türkiye</span>
              <strong>
                ERK Dynamics is the exclusive distributor of Auxivo exoskeletons in Türkiye.
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section
        id="lidar"
        data-category="lidar"
        className="portfolio-tech portfolio-tech--lidar"
        aria-labelledby="lidar-title"
      >
        <div className="portfolio-tech-visual portfolio-lidar-visual" aria-hidden="true">
          <LidarArtwork />
          <span className="portfolio-data-tag portfolio-data-tag--one">Wind field / live</span>
          <span className="portfolio-data-tag portfolio-data-tag--two">Remote sensing</span>
          <span className="portfolio-data-tag portfolio-data-tag--three">360° scan</span>
        </div>
        <div className="portfolio-tech-copy">
          <p className="portfolio-kicker">LiDAR systems</p>
          <h2 id="lidar-title">
            See the atmosphere
            <br />
            in motion
          </h2>
          <p>
            Advanced LiDAR systems for measurement led applications across wind power, meteorology,
            environmental monitoring, and aviation.
          </p>
          <ul>
            <li>Wind measurement</li>
            <li>Meteorology</li>
            <li>Environmental monitoring</li>
            <li>Aviation applications</li>
          </ul>
          <div className="portfolio-group-note">
            <span>ERK Group Company</span>
            <strong>Explore this category through Think Metric.</strong>
          </div>
          <a
            className="portfolio-button portfolio-button--primary"
            href="https://think-metric.co/products/lidars"
            {...externalLinkProps}
          >
            Explore LiDAR systems <Arrow />
          </a>
        </div>
      </section>

      <section
        id="remote-power"
        data-category="remote-power"
        className="portfolio-tech portfolio-tech--power"
        aria-labelledby="power-title"
      >
        <div className="portfolio-tech-copy">
          <p className="portfolio-kicker">Remote power supply</p>
          <h2 id="power-title">
            Power beyond
            <br />
            the conventional grid
          </h2>
          <p>
            Remote power supply systems for equipment and monitoring infrastructure deployed where
            conventional power access is limited or unavailable.
          </p>
          <ul>
            <li>Remote monitoring sites</li>
            <li>Field infrastructure</li>
            <li>System-level evaluation</li>
            <li>Application-led configuration</li>
          </ul>
          <div className="portfolio-group-note">
            <span>ERK Group Company</span>
            <strong>Explore this category through Think Metric.</strong>
          </div>
          <a
            className="portfolio-button portfolio-button--light"
            href="https://think-metric.co/products/remote-power-supply-systems"
            {...externalLinkProps}
          >
            Explore power systems <Arrow />
          </a>
        </div>
        <div className="portfolio-tech-visual portfolio-power-visual" aria-hidden="true">
          <PowerArtwork />
          <span className="portfolio-power-status">System status / active</span>
        </div>
      </section>
    </main>
  );
}
