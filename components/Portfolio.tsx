"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Filter = "all" | "yol" | "harita" | "drone";

export type PortfolioProject = {
  id: string;
  imgUrl: string;
  alt: string;
  category: string;
  name: string;
  location: string;
  tag: Exclude<Filter, "all">;
  ongoing?: boolean;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "yol", label: "Yol & Altyapı" },
  { key: "harita", label: "Harita & İmar" },
  { key: "drone", label: "Drone Ölçüm" },
];

const DELAY_CYCLE = ["", "delay-1", "delay-2"];

export default function Portfolio({
  projects,
  showAllProjectsLink = false,
}: {
  projects: PortfolioProject[];
  showAllProjectsLink?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const rv = revealed ? " reveal" : "";

  return (
    <section className="portfolio-section" id="portfolio" ref={sectionRef}>
      <div className="container">
        <div className={`portfolio-header-row scroll-anim animate-slide-up${rv}`}>
          <div className="section-header">
            <span className="section-subtitle">BAŞARI TABLOMUZ</span>
            <h2 className="section-title">
              Tamamlanan <span className="gradient-text">Projelerimiz</span>
            </h2>
          </div>
          {showAllProjectsLink && (
            <Link href="/projelerimiz" className="all-projects-btn">
              Tüm Projelerimiz
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          )}
        </div>

        <div className={`filter-controls-row scroll-anim animate-fade-in${rv}`}>
          <div className="filter-controls">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-btn${filter === f.key ? " active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {projects.map((p, i) => {
            const hidden = filter !== "all" && p.tag !== filter;
            const delay = DELAY_CYCLE[i % DELAY_CYCLE.length];
            const hasImage = Boolean(p.imgUrl);
            const isExternal =
              hasImage &&
              /^https?:\/\//.test(p.imgUrl) &&
              !/\.public\.blob\.vercel-storage\.com/.test(p.imgUrl);
            return (
              <div
                key={p.id}
                className={`portfolio-card scroll-anim animate-fade-in${
                  delay ? ` ${delay}` : ""
                }${rv}${hidden ? " hide" : ""}`}
              >
                {hasImage ? (
                  <Image
                    src={p.imgUrl}
                    alt={p.alt}
                    width={800}
                    height={600}
                    className="portfolio-img"
                    unoptimized={isExternal}
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                  />
                ) : (
                  <div className="portfolio-img-placeholder" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18" />
                      <path d="M5 21V8l7-5 7 5v13" />
                      <path d="M9 21v-6h6v6" />
                    </svg>
                  </div>
                )}
                <div className="portfolio-overlay">
                  <div className="portfolio-details">
                    <span
                      className="portfolio-category"
                      style={
                        p.ongoing
                          ? { background: "rgba(255,160,0,0.85)" }
                          : undefined
                      }
                    >
                      {p.category}
                    </span>
                    <h3 className="portfolio-name">{p.name}</h3>
                    <p className="portfolio-location">{p.location}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
