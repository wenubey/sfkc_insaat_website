import Image from "next/image";
import Link from "next/link";
import logo from "@/public/sfkc_logo_transparent.png";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="logo-link">
              <Image
                src={logo}
                alt="SFKC İnşaat Harita Logo"
                className="logo-img"
                style={{ height: 77, width: "auto" }}
              />
            </Link>
            <p className="footer-tagline">
              <strong>SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ.</strong>{" "}
              bünyesinde imar tescillerinden modern taahhüt inşalarına kadar tüm
              teknik mühendislik süreçlerini titizlikle uyguluyoruz.
            </p>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/company/sfkcinsaat/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-col">
            <h3>Hizmetlerimiz</h3>
            <ul className="footer-links">
              <li><Link href="/#services">Yol &amp; Altyapı İnşaatı</Link></li>
              <li><Link href="/#services">İmar Uygulamaları</Link></li>
              <li><Link href="/#services">Plankote Ölçümü</Link></li>
              <li><Link href="/#services">Yol &amp; Altyapı Projeleri</Link></li>
              <li><Link href="/#services">İHA Fotogrametri</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h3>Kurumsal</h3>
            <ul className="footer-links">
              <li><Link href="/#about">Şirket Profili</Link></li>
              <li><Link href="/hakkimizda">Kalite Belgelerimiz</Link></li>
              <li><Link href="/hakkimizda">İş Sağlığı ve Güvenliği</Link></li>
              <li><Link href="/#contact">Ofis Lokasyonlarımız</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h3>İletişim</h3>
            <ul className="footer-links">
              <li><Link href="/#contact">Proje Teklifi İste</Link></li>
              <li><a href="tel:+903124916604">0312 491 66 04</a></li>
              <li><a href="mailto:info@sfkcinsaat.com">info@sfkcinsaat.com</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright">
            &copy; 2026 SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ. Tüm Hakları
            Saklıdır.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Kullanım Şartları</a>
            <a href="#">Gizlilik Politikası</a>
            <a href="#">Çerez Tercihleri</a>
            <a href="#">KVKK Aydınlatma Metni</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
