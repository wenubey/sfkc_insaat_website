"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import heroLocal from "@/public/hero_road_construction_site.jpg";

const SLIDES: (StaticImageData | string)[] = [
  heroLocal,
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  // Non-critical slides are only rendered after the first paint so they don't
  // compete with the LCP image for bandwidth on mobile.
  const [mounted, setMounted] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(
      () => setCurrent((c) => (c + 1) % SLIDES.length),
      6000
    );
  }, []);

  useEffect(() => {
    setMounted(true);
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
        {SLIDES.map((src, i) => {
          // Defer non-critical slides until after mount to protect the LCP.
          if (i > 0 && !mounted) return null;
          return (
            <div
              key={i}
              className={`hero-slide${i === current ? " active" : ""}`}
            >
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                quality={70}
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
          );
        })}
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
        {SLIDES.map((_, i) => (
          <button
            key={i}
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
