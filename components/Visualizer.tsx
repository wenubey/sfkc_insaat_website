"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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

export default function Visualizer() {
  const [pct, setPct] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useRef(false);

  useEffect(() => {
    const sync = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const move = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(0, Math.min(100, next)));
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
    };
  }, [move]);

  const start = () => {
    active.current = true;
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
            <h4 className="ba-title">
              Arazi Ölçümünden Bitmiş Otoyola Geçiş (Simülasyon)
            </h4>
            <div className="ba-slider-container" ref={containerRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
                alt="Bitmiş Otoyol Altyapısı"
                className="ba-image-after"
              />
              <div
                className="ba-image-before-wrapper"
                style={{ width: `${pct}%` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Arazi Ölçüm Safhası"
                  className="ba-image-before"
                  style={{ width: containerWidth || "100%" }}
                />
              </div>

              <div
                className="ba-slider-handle"
                style={{ left: `${pct}%` }}
                onMouseDown={start}
                onTouchStart={start}
              >
                <div className="handle-line" />
                <div className="handle-button" aria-label="Kaydırıcıyı Hareket Ettir">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
