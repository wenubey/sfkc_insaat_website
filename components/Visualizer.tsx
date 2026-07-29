"use client";

import { useEffect, useRef } from "react";

type SliderProps = {
  beforeUrl: string;
  beforeAlt: string;
  afterUrl: string;
  afterAlt: string;
  locationLabel: string;
};

const STEPS = [
  {
    title: "GPS & İHA Destekli Ölçüm",
    text: "Arazi sınırlarının RTK GPS ile tespiti, ardından İHA insansız hava araçlarıyla fotogrametrik nokta bulutu ve sayısal arazi modelinin çıkarılması.",
  },
  {
    title: "Yol Projelendirme & Kazı Planı",
    text: "Elde edilen milimetrik yükseklik eğrileri üzerinde yol kırmızı kot projelerinin hazırlanması ve kübaj (hafriyat hacim) hesaplarının yapılması.",
  },
  {
    title: "Aplikasyon & Asfaltlama",
    text: "Yol akslarının total station ile sahaya aplikasyonu, altyapı dolguları, mekanik serim ve son aşamada asfalt kaplama işlerinin tamamlanması.",
  },
];

export default function Visualizer({
  beforeUrl = "/ba_before.jpeg",
  beforeAlt = "Proje Öncesi — Arazi Ölçüm Safhası",
  afterUrl = "/ba_after.jpeg",
  afterAlt = "Proje Sonrası — Tamamlanan Yol",
  locationLabel = "Erzincan / Otlukbeli",
}: Partial<SliderProps> = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const beforeWrapRef = useRef<HTMLDivElement>(null);
  const beforeImgRef = useRef<HTMLImageElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const raf = useRef<number | null>(null);
  const lastX = useRef(0);

  // Sürükleme boyunca DOM'u doğrudan güncelle (React re-render'ı yok = akıcı).
  const apply = () => {
    const el = containerRef.current;
    if (!el || !beforeWrapRef.current || !handleRef.current) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(
      0,
      Math.min(100, ((lastX.current - rect.left) / rect.width) * 100)
    );
    beforeWrapRef.current.style.width = `${pct}%`;
    handleRef.current.style.left = `${pct}%`;
  };

  const move = (clientX: number) => {
    lastX.current = clientX;
    if (raf.current != null) return; // kareye bir kez güncelle
    raf.current = requestAnimationFrame(() => {
      raf.current = null;
      apply();
    });
  };

  // Before görselini konteyner genişliğine sabitle (sıkışmasın).
  useEffect(() => {
    const sync = () => {
      if (containerRef.current && beforeImgRef.current) {
        beforeImgRef.current.style.width = `${containerRef.current.getBoundingClientRect().width}px`;
      }
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (active.current) move(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (active.current && e.touches.length > 0) move(e.touches[0].clientX);
    };
    const stop = () => {
      active.current = false;
      containerRef.current?.classList.remove("dragging");
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, []);

  const start = () => {
    active.current = true;
    containerRef.current?.classList.add("dragging");
  };

  return (
    <section className="visualizer-section" id="visualizer">
      <div className="container">
        <div className="visualizer-grid">
          <div className="visualizer-info scroll-anim animate-slide-up">
            <div className="section-header">
              <span className="section-subtitle">ÖLÇÜMDEN YOL YAPIMINA</span>
              <h2 className="section-title">
                Entegrasyon <span className="gradient-text">Sürecimiz</span>
              </h2>
            </div>
            <p className="visualizer-lead">
              Hassas harita ölçümü ve İHA taramalarıyla başlayan projelerimizi,
              sıfır sapmayla kusursuz otoyol ve altyapı projelerine
              dönüştürüyoruz.
            </p>
            <p className="visualizer-text">
              Arazinin koordinatlarının İnsansız Hava Araçları (İHA) yardımıyla
              sayısal ortofoto altlıklara dökülmesinden, otoyolun aks
              aplikasyonuna ve asfalt serim işlemlerine kadar olan tüm süreçleri
              kendi bünyemizdeki Harita Mühendisleri ve altyapı şantiye
              kadromuzla yönetiyoruz.
            </p>

            <div className="visualizer-steps">
              {STEPS.map((s, i) => (
                <div key={s.title} className="visualizer-step-item">
                  <div className="step-num">{i + 1}</div>
                  <div className="step-content">
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ba-visualizer scroll-anim animate-fade-in">
            <h3 className="ba-title">
              Arazi Ölçümünden Bitmiş Otoyola Geçiş (Simülasyon)
            </h3>
            <div className="ba-slider-container" ref={containerRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={afterUrl}
                alt={afterAlt}
                className="ba-image-after"
                loading="lazy"
              />
              <div className="ba-image-before-wrapper" ref={beforeWrapRef}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={beforeImgRef}
                  src={beforeUrl}
                  alt={beforeAlt}
                  className="ba-image-before"
                  loading="lazy"
                />
              </div>

              <div
                className="ba-slider-handle"
                ref={handleRef}
                role="separator"
                aria-orientation="vertical"
                aria-label="Öncesi / Sonrası kaydırıcı"
                onMouseDown={start}
                onTouchStart={start}
              >
                <div className="handle-line" />
                <div className="handle-button" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} style={{ width: 10, height: 10, marginRight: -2 }}>
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} style={{ width: 10, height: 10 }}>
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <div className="handle-line" />
              </div>

              <span className="ba-label before-label">Ölçüm Aşaması</span>
              <span className="ba-label after-label">Bitmiş Yol</span>
              {locationLabel && (
                <span className="ba-location-label">{locationLabel}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
