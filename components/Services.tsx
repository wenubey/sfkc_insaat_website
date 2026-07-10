import type { ReactNode } from "react";

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

type Service = {
  badge: string;
  title: string;
  desc: string;
  features: string[];
  deco: ReactNode;
  delay?: string;
};

const SERVICES: Service[] = [
  {
    badge: "ALTYAPI & TAAHHÜT",
    title: "Yol & Altyapı İnşaatı",
    desc: "Otoyollar, şehir içi bağlantı yolları, sanat yapıları, köprüler, asfalt serimi, stabilize dolgu ve her türlü altyapı işlerini geniş makine parkımızla üstleniyoruz.",
    features: [
      "Otoyol & Asfalt Yapımı",
      "Köprü & Sanat Yapıları",
      "Hafriyat & Kazı Dolgu",
      "Alt Yapı Boru Hatları",
    ],
    deco: (
      <>
        <path d="M10 80 L90 80 M10 70 L90 70" strokeWidth={0.5} strokeDasharray="1 1" />
        <path d="M50 5 L50 95" strokeWidth={0.5} strokeDasharray="3 3" />
      </>
    ),
  },
  {
    badge: "JEODEZİ & KADASTRO",
    title: "Harita Hizmetleri",
    desc: "İmar planı uygulamaları, parselasyon, sınır tespiti (aplikasyon), plankote, kadastro ölçümleri, kat irtifakı ve yol/kanal güzergah projeleri hazırlıyoruz.",
    features: [
      "İmar Uygulaması (Madde 18)",
      "Sınır Aplikasyonu",
      "Plankote & Boykesit",
      "Yol Güzergah Projeleri",
    ],
    delay: "delay-1",
    deco: (
      <>
        <circle cx="50" cy="50" r="30" strokeWidth={0.3} />
        <circle cx="50" cy="50" r="45" strokeWidth={0.3} />
        <line x1="50" y1="5" x2="50" y2="95" strokeWidth={0.3} strokeDasharray="2 2" />
        <line x1="5" y1="50" x2="95" y2="50" strokeWidth={0.3} strokeDasharray="2 2" />
      </>
    ),
  },
  {
    badge: "FOTOGRAMETRİ & İHA",
    title: "Drone ile Ölçümler",
    desc: "İnsansız Hava Araçları (İHA) ile geniş arazileri havadan tarıyor; ortofoto haritalar, 3D arazi modelleri, maden kübaj hesapları ve nokta bulutu verileri üretiyoruz.",
    features: [
      "Havadan Ortofoto Harita",
      "3D Arazi Modelleme",
      "Maden Kübaj Hesabı",
      "Sayısal Yükseklik Modeli",
    ],
    delay: "delay-2",
    deco: (
      <>
        <path d="M10 20 L25 10 L50 25 L75 10 L90 20 L50 50 Z" strokeWidth={0.3} />
        <circle cx="50" cy="50" r="10" strokeWidth={0.3} />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header scroll-anim animate-slide-up">
          <span className="section-subtitle">UZMANLIK ALANLARIMIZ</span>
          <h2 className="section-title">
            Hizmet <span className="gradient-text">Kapsamımız</span>
          </h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className={`service-panel glass-panel scroll-anim animate-slide-up${
                s.delay ? ` ${s.delay}` : ""
              }`}
            >
              <svg className="topo-deco" viewBox="0 0 100 100" fill="none">
                {s.deco}
              </svg>
              <div className="service-panel-header">
                <span className="service-type-badge">{s.badge}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <div className="service-features-list">
                {s.features.map((f) => (
                  <div key={f} className="service-feature-item">
                    <Check />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
