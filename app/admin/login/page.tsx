import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import LoginForm from "./LoginForm";
import "../admin.css";

export const metadata: Metadata = {
  title: "Admin Girişi | SFKC",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ next?: string }>;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (await isAuthenticated()) redirect("/admin");
  const { next } = await searchParams;
  const nextPath = typeof next === "string" && next.startsWith("/admin") ? next : "/admin";

  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="admin-login-card">
          <span className="brand-tag">SFKC ADMIN</span>
          <h1>Yönetim Paneli</h1>
          <p className="sub">Devam etmek için giriş yapın.</p>
          <LoginForm nextPath={nextPath} />
        </div>
      </div>
    </div>
  );
}
