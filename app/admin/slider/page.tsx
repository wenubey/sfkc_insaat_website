import type { Metadata } from "next";
import Link from "next/link";
import { getSliderConfig } from "@/lib/slider";
import SliderForm from "./SliderForm";
import "../admin.css";

export const metadata: Metadata = {
  title: "Slider Yönetimi | SFKC Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminSliderPage() {
  const cfg = await getSliderConfig();
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="admin-topbar">
          <div>
            <span className="brand-tag">SFKC ADMIN</span>
            <h1>Slider (Before / After)</h1>
          </div>
          <Link href="/admin" className="admin-btn ghost small">
            ← Ana Panele Dön
          </Link>
        </div>

        {!blobConfigured && (
          <div className="admin-notice">
            <strong>Uyarı:</strong> Vercel Blob yapılandırılmamış — kaydetme
            çalışmaz.
          </div>
        )}

        <div className="admin-card">
          <h2>Görseller ve Konum Yazısı</h2>
          <SliderForm initial={cfg} />
        </div>
      </div>
    </div>
  );
}
