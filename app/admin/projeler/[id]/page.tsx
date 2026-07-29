import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects } from "@/lib/projects";
import ProjectForm from "../../ProjectForm";
import "../../admin.css";

export const metadata: Metadata = {
  title: "Proje Düzenle | SFKC Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function EditProjectPage({ params }: { params: Params }) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="admin-topbar">
          <div>
            <span className="brand-tag">SFKC ADMIN</span>
            <h1>Proje Düzenle</h1>
          </div>
          <Link href="/admin" className="admin-btn ghost small">
            ← Listeye Dön
          </Link>
        </div>

        <div className="admin-card">
          <h2 style={{ marginBottom: 18 }}>{project.name}</h2>
          <ProjectForm mode="edit" project={project} />
        </div>
      </div>
    </div>
  );
}
