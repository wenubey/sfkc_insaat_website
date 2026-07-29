import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portfolio, { type PortfolioProject } from "@/components/Portfolio";
import ScrollReveal from "@/components/ScrollReveal";
import { getProjects } from "@/lib/projects";
import "../hakkimizda/hakkimizda.css";

export const metadata: Metadata = {
  title: "Projelerimiz | SFKC İnşaat Harita San. ve Tic. Ltd. Şti.",
  description:
    "SFKC İnşaat Harita'nın geçmişten bugüne tamamladığı ve devam eden yol, altyapı, harita ve İHA/drone ölçüm projeleri.",
};

export const dynamic = "force-dynamic";

export default async function ProjelerimizPage() {
  const projects = (await getProjects()) as PortfolioProject[];
  return (
    <div className="about-page">
      <Header />

      <div className="projects-page-top">
        <Portfolio projects={projects} />
      </div>

      <Footer />
      <ScrollReveal />
    </div>
  );
}
