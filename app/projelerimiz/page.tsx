import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import ScrollReveal from "@/components/ScrollReveal";
import "../hakkimizda/hakkimizda.css";

export const metadata: Metadata = {
  title: "Projelerimiz | SFKC İnşaat Harita San. ve Tic. Ltd. Şti.",
  description:
    "SFKC İnşaat Harita'nın geçmişten bugüne tamamladığı ve devam eden yol, altyapı, harita ve İHA/drone ölçüm projeleri.",
};

export default function ProjelerimizPage() {
  return (
    <div className="about-page">
      <Header />

      <section className="about-hero">
        <div className="container">
          <div>
            <div className="breadcrumb">
              <Link href="/">Ana Sayfa</Link>
              <span style={{ color: "var(--border-color)", fontSize: "1rem" }}>›</span>
              <span>Projelerimiz</span>
            </div>
            <span className="section-subtitle">REFERANSLARIMIZ</span>
            <h1 className="about-hero-title">
              Geçmişten Bugüne{" "}
              <span className="gradient-text">Projelerimiz</span>
            </h1>
            <p
              className="about-hero-lead"
              style={{ maxWidth: 780, marginTop: 20 }}
            >
              2006&apos;dan bu yana yol, altyapı, harita mühendisliği ve
              İHA/drone destekli ölçüm alanlarında tamamladığımız ve devam eden
              projelerimizden bir seçki.
            </p>
          </div>
        </div>
      </section>

      <Portfolio />

      <Footer />
      <ScrollReveal />
    </div>
  );
}
