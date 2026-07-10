"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

const SLIDES = [
  "/hero_road_construction_site.jpg",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(
      () => setCurrent((c) => (c + 1) % SLIDES.length),
      6000
    );
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  const go = (idx: number) => {
    setCurrent((idx + SLIDES.length) % SLIDES.length);
    start();
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-slides">
        {SLIDES.map((src, i) => (
          <div
            key={src}
            className={`hero-slide${i === current ? " active" : ""}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-text-wrapper">
          <span className="hero-tagline scroll-anim animate-fade-in">
            YOL • ALTYAPI • HARİTA • İNŞAAT
          </span>
          <h1 className="hero-title scroll-anim animate-slide-up">
            Altyapıda Güç, Ölçümde{" "}
            <span className="gradient-text">Milimetrik Hassasiyet</span>
          </h1>
          <p className="hero-description scroll-anim animate-slide-up delay-1">
            SFKC İnşaat Harita; otoyol taahhüt projeleri, modern harita
            mühendisliği ve İHA / drone destekli yüksek hassasiyetli arazi ölçüm
            teknolojilerinde, uzun süredir birlikte çalıştığımız alanında uzman
            kadromuzla geleceğin altyapısını inşa ediyor.
          </p>
          <div className="hero-actions scroll-anim animate-slide-up delay-2">
            <Link href="/#services" className="btn btn-primary">
              Hizmet Alanları
            </Link>
            <Link href="/#contact" className="btn btn-secondary">
              Projeleri Planlayalım
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <button
          className="hero-control-btn"
          aria-label="Önceki Görsel"
          onClick={() => go(current - 1)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          className="hero-control-btn"
          aria-label="Sonraki Görsel"
          onClick={() => go(current + 1)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="hero-dots">
        {SLIDES.map((src, i) => (
          <button
            key={src}
            className={`hero-dot${i === current ? " active" : ""}`}
            aria-label={`${i + 1}. Slayt`}
            onClick={() => go(i)}
          />
        ))}
      </div>

      <Link href="/#about" className="scroll-indicator" aria-label="Aşağı Kaydır">
        <span className="indicator-mouse">
          <span className="indicator-wheel" />
        </span>
        <span className="indicator-text">Aşağı Kaydır</span>
      </Link>
    </section>
  );
}
