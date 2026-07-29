import type { Metadata } from "next";
import Link from "next/link";
import { FEATURED_LIMIT, getProjects } from "@/lib/projects";
import { logoutAction } from "./actions";
import AddProjectSection from "./AddProjectSection";
import {
  DeleteButton,
  FeaturedToggle,
  MoveButtons,
} from "./ProjectListActions";
import "./admin.css";

export const metadata: Metadata = {
  title: "Yönetim Paneli | SFKC",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const projects = await getProjects();
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  const featuredCount = projects.filter((p) => p.featured).length;
  const featuredFull = featuredCount >= FEATURED_LIMIT;

  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="admin-topbar">
          <div>
            <span className="brand-tag">SFKC ADMIN</span>
            <h1>Projeler</h1>
          </div>
          <form action={logoutAction}>
            <button className="admin-logout-btn" type="submit">
              Çıkış Yap
            </button>
          </form>
        </div>

        {!blobConfigured && (
          <div className="admin-notice">
            <strong>Uyarı:</strong> Vercel Blob henüz yapılandırılmadı
            (<code>BLOB_READ_WRITE_TOKEN</code> eksik). Şimdilik varsayılan
            projeler listeleniyor; ekleme/güncelleme/silme çalışmaz. Vercel
            dashboard → Storage → Blob'u aktifleştirip token'ı projenin
            Environment Variables kısmına eklemek gerek.
          </div>
        )}

        <div className="admin-card" style={{ marginBottom: 20 }}>
          <div className="admin-card-row">
            <div>
              <h2 style={{ margin: 0 }}>Hero Slaytları</h2>
              <span style={{ color: "#6b6f8a", fontSize: "0.85rem" }}>
                Ana sayfadaki üstteki büyük slider görsellerini yönet.
              </span>
            </div>
            <Link href="/admin/hero" className="admin-btn small">
              Hero&apos;ya Git →
            </Link>
          </div>
        </div>

        <div className="admin-card" style={{ marginBottom: 20 }}>
          <div className="admin-card-row">
            <div>
              <h2 style={{ margin: 0 }}>Slider Yönetimi</h2>
              <span style={{ color: "#6b6f8a", fontSize: "0.85rem" }}>
                Ana sayfadaki before/after görsellerini ve konum yazısını
                düzenle.
              </span>
            </div>
            <Link href="/admin/slider" className="admin-btn small">
              Slider&apos;a Git →
            </Link>
          </div>
        </div>

        <AddProjectSection />

        <div className="admin-card" style={{ marginTop: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
              marginBottom: 6,
            }}
          >
            <h2 style={{ margin: 0 }}>Mevcut Projeler ({projects.length})</h2>
            <span style={{ color: "#6b6f8a", fontSize: "0.85rem" }}>
              Ana sayfada gösterilen: <strong>{featuredCount}</strong> /{" "}
              {FEATURED_LIMIT}
              {featuredCount === 0 && projects.length > 0 && (
                <> — hiç seçim yoksa ilk {FEATURED_LIMIT} proje gösterilir.</>
              )}
            </span>
          </div>
          {projects.length === 0 ? (
            <p style={{ color: "#6b6f8a", margin: 0 }}>
              Henüz proje yok. Yukarıdan yeni bir tane ekle.
            </p>
          ) : (
            <div className="projects-list">
              {projects.map((p, i) => (
                <div key={p.id} className="project-row">
                  <div className="project-row-thumb">
                    {p.imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.imgUrl} alt={p.alt} />
                    ) : (
                      <div
                        aria-hidden="true"
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background:
                            "linear-gradient(135deg, rgba(11,42,74,0.08), rgba(11,42,74,0.18))",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/sfkc_logo_transparent.png"
                          alt=""
                          style={{
                            maxWidth: "70%",
                            maxHeight: "70%",
                            objectFit: "contain",
                            opacity: 0.85,
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <div className="project-row-meta">
                    <strong>{p.name}</strong>
                    <span>
                      {p.category} · {p.location}
                      {p.ongoing ? " · devam ediyor" : ""}
                    </span>
                  </div>
                  <div className="project-row-actions">
                    <FeaturedToggle
                      id={p.id}
                      featured={Boolean(p.featured)}
                      disabled={featuredFull}
                    />
                    <MoveButtons
                      id={p.id}
                      isFirst={i === 0}
                      isLast={i === projects.length - 1}
                    />
                    <Link
                      href={`/admin/projeler/${p.id}`}
                      className="admin-btn ghost small"
                    >
                      Düzenle
                    </Link>
                    <DeleteButton id={p.id} name={p.name} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
