"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import card1 from "@/public/card1_road_ordu.jpg";
import card2 from "@/public/card2_market_building.jpg";
import card3 from "@/public/card3_drone_highway.jpg";
import card4 from "@/public/card4_gps_survey.jpg";
import card5 from "@/public/card5_mountain_road.jpg";
import card6 from "@/public/card6_photogrammetry.jpg";

type Filter = "all" | "yol" | "harita" | "drone";

type Project = {
  img: StaticImageData;
  alt: string;
  category: string;
  name: string;
  location: string;
  tag: Exclude<Filter, "all">;
  delay?: string;
  ongoing?: boolean;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "yol", label: "Yol & Altyapı" },
  { key: "harita", label: "Harita & İmar" },
  { key: "drone", label: "Drone Ölçüm" },
];

const PROJECTS: Project[] = [
  {
    img: card1,
    alt: "Ordu Mesudiye Yol İnşaatı",
    category: "Yol & Altyapı",
    name: "Ordu Mesudiye Yol Yapım İşi",
    location: "Mesudiye / Ordu",
    tag: "yol",
  },
  {
    img: card2,
    alt: "Turhal Pazar Yeri Bina Yapım İşi",
    category: "Yapı & İnşaat",
    name: "Turhal Pazar Yeri Bina Yapım İşi",
    location: "Turhal / Tokat",
    tag: "yol",
    delay: "delay-1",
  },
  {
    img: card3,
    alt: "Otoyol Ağında Drone ile Ölçüm",
    category: "Drone Ölçüm",
    name: "Otoyol Ağında İHA ile Ölçüm İşi",
    location: "Türkiye",
    tag: "drone",
    delay: "delay-2",
  },
  {
    img: card4,
    alt: "Niksar Şube Şefliği Harita İşi",
    category: "Harita & İmar",
    name: "Niksar Şube Şefliği Harita & Ölçüm İşi",
    location: "Niksar / Tokat",
    tag: "harita",
  },
  {
    img: card5,
    alt: "Erzincan Otlukbeli Bayburt Bağlantı Yolu",
    category: "Devam Ediyor",
    name: "Erzincan Otlukbeli – Bayburt Bağlantı Yolu",
    location: "Erzincan – Bayburt",
    tag: "yol",
    delay: "delay-1",
    ongoing: true,
  },
  {
    img: card6,
    alt: "Drone Fotogrametrik Ölçüm",
    category: "Drone Ölçüm",
    name: "Fotogrametrik Arazi Tarama & 3D Modelleme",
    location: "Türkiye",
    tag: "drone",
    delay: "delay-2",
  },
];

export default function Portfolio({ showAllProjectsLink = false }: { showAllProjectsLink?: boolean } = {}) {
  const [filter, setFilter] = useState<Filter>("all");
  // reveal state is React-managed so it survives re-renders when filtering
  // (a re-render would otherwise reset the class added imperatively by ScrollReveal).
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
          {PROJECTS.map((p) => {
            const hidden = filter !== "all" && p.tag !== filter;
            return (
              <div
                key={p.name}
                className={`portfolio-card scroll-anim animate-fade-in${
                  p.delay ? ` ${p.delay}` : ""
                }${rv}${hidden ? " hide" : ""}`}
              >
                <Image src={p.img} alt={p.alt} className="portfolio-img" placeholder="blur" />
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
                    <h4 className="portfolio-name">{p.name}</h4>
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
