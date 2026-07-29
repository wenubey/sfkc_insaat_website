"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export type HeroImage = { url: string; alt: string };

const FALLBACK_SLIDES: HeroImage[] = [
  { url: "/card1_road_ordu.jpg", alt: "Ordu Mesudiye Yolu" },
];

type Direction = "next" | "prev";

export default function Hero({ slides }: { slides?: HeroImage[] }) {
  const list = slides && slides.length > 0 ? slides : FALLBACK_SLIDES;
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [direction, setDirection] = useState<Direction>("next");
  const [mounted, setMounted] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (target: number, dir: Direction = "next") => {
      setCurrent((c) => {
        if (c === target) return c;
        setPrev(c);
        setDirection(dir);
        return target;
      });
    },
    []
  );

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (list.length <= 1) return;
    timer.current = setInterval(() => {
      setCurrent((c) => {
        const next = (c + 1) % list.length;
        setPrev(c);
        setDirection("next");
        return next;
      });
    }, 6000);
  }, [list.length]);

  useEffect(() => {
    setMounted(true);
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  const handleNav = useCallback(
    (target: number, dir: Direction) => {
      go((target + list.length) % list.length, dir);
      start();
    },
    [go, list.length, start]
  );

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const SWIPE_THRESHOLD = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    if (list.length <= 1) return;
    const t = e.touches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null || touchStartY.current == null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) handleNav(current + 1, "next");
    else handleNav(current - 1, "prev");
  };

  return (
    <section className="hero-section" id="hero">
      <div
        className="hero-slides"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {list.map((slide, i) => {
          if (i > 0 && !mounted) return null;
          const isExternal =
            /^https?:\/\//.test(slide.url) &&
            !/\.public\.blob\.vercel-storage\.com/.test(slide.url);

          const isActive = i === current;
          const isLeaving = i === prev;
          let cls = "hero-slide";
          if (isActive) cls += ` is-active enter-${direction}`;
          else if (isLeaving) cls += ` is-leaving leave-${direction}`;

          return (
            <div key={`${slide.url}-${i}`} className={cls}>
              <Image
                src={slide.url}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                quality={70}
                unoptimized={isExternal}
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
            Türkiye&apos;nin Yollarını{" "}
            <span className="gradient-text">İnşa Ediyoruz</span>
          </h1>
          <p className="hero-description scroll-anim animate-slide-up delay-1">
            SFKC İnşaat; otoyol ve karayolu taahhüt projelerinde, modern harita
            mühendisliği ve İHA/drone destekli yüksek hassasiyetli ölçüm
            teknolojileriyle, uzman kadromuzla geleceğin yollarını inşa ediyor.
          </p>
          <div className="hero-actions scroll-anim animate-slide-up delay-2">
            <Link href="/#services" className="btn btn-primary">
              Hizmet Alanları
            </Link>
            <Link href="/projelerimiz" className="btn btn-secondary">
              Projelerimiz
            </Link>
          </div>
        </div>
      </div>

      {list.length > 1 && (
        <>
          <div className="hero-controls">
            <button
              className="hero-control-btn"
              aria-label="Önceki Görsel"
              onClick={() => handleNav(current - 1, "prev")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="hero-control-btn"
              aria-label="Sonraki Görsel"
              onClick={() => handleNav(current + 1, "next")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div className="hero-dots">
            {list.map((s, i) => (
              <button
                key={`dot-${s.url}-${i}`}
                className={`hero-dot${i === current ? " active" : ""}`}
                aria-label={`${i + 1}. Slayt`}
                onClick={() =>
                  handleNav(i, i > current ? "next" : "prev")
                }
              />
            ))}
          </div>
        </>
      )}

      <Link href="/#about" className="scroll-indicator" aria-label="Aşağı Kaydır">
        <span className="indicator-mouse">
          <span className="indicator-wheel" />
        </span>
        <span className="indicator-text">Aşağı Kaydır</span>
      </Link>
    </section>
  );
}
