"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/sfkc_logo_transparent.png";

const NAV_LINKS = [
  { href: "/#about", label: "Kurumsal" },
  { href: "/#services", label: "Hizmetlerimiz" },
  { href: "/#portfolio", label: "Projelerimiz" },
  { href: "/#visualizer", label: "Ölçüm & Uygulama" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/#contact", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`main-header${scrolled ? " scrolled" : ""}`} id="main-header">
        <div className="container header-container">
          <Link href="/" className="logo-link">
            <Image
              src={logo}
              alt="SFKC İnşaat Harita Logo"
              className="logo-img"
              style={{ height: 77, width: "auto" }}
              priority
            />
          </Link>

          <nav className="desktop-nav" aria-label="Ana Menü">
            <ul className="nav-list">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nav-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              className={`mobile-nav-toggle${menuOpen ? " open" : ""}`}
              aria-label="Menüyü Aç/Kapat"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav-drawer${menuOpen ? " open" : ""}`}>
        <ul className="mobile-nav-list">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
