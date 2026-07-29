import type { Metadata } from "next";
import Link from "next/link";
import { getHeroSlides } from "@/lib/hero";
import HeroAdminClient from "./HeroClient";
import "../admin.css";

export const metadata: Metadata = {
  title: "Hero Yönetimi | SFKC Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminHeroPage() {
  const slides = await getHeroSlides();
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="admin-topbar">
          <div>
            <span className="brand-tag">SFKC ADMIN</span>
            <h1>Hero Slaytları</h1>
          </div>
          <Link href="/admin" className="admin-btn ghost small">
            ← Ana Panele Dön
          </Link>
        </div>

        {!blobConfigured && (
          <div className="admin-notice">
            <strong>Uyarı:</strong> Vercel Blob yapılandırılmamış — ekleme /
            değiştirme çalışmaz.
          </div>
        )}

        <div className="admin-notice" style={{ background: "#eef1fb", borderColor: "#c9d1ec", color: "#28206b" }}>
          Ana sayfa hero bölümündeki slaytlar. Sıra yukarıdan aşağıya olacak
          şekilde gösterilir; sitede otomatik olarak 6 saniyede bir döner. İlk
          slayt sayfa açılışında görünür (LCP), önceliği en yüksektir.
        </div>

        <HeroAdminClient slides={slides} />
      </div>
    </div>
  );
}
