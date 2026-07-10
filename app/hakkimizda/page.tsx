import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import heroImg from "@/public/card5_mountain_road.jpg";
import storyImg from "@/public/card1_road_ordu.jpg";
import "./hakkimizda.css";

export const metadata: Metadata = {
  title: "Hakkımızda | SFKC İnşaat Harita San. ve Tic. Ltd. Şti.",
  description:
    "SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ. hakkında — vizyonumuz, misyonumuz, ekibimiz ve iletişim bilgileri.",
};

const VALUES = [
  {
    title: "Güvenilirlik",
    text: "Taahhüt ettiğimiz her projeyi, belirlenen zaman ve bütçe çerçevesinde eksiksiz teslim ederiz.",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: "Hassasiyet",
    text: "Milimetrik ölçüm hassasiyeti, mühendislik standartlarımızın vazgeçilmez unsurudur.",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </>
    ),
  },
  {
    title: "İnovasyon",
    text: "İHA teknolojisi ve dijital harita sistemlerini aktif olarak kullanan az sayıdaki entegre firmadan biriyiz.",
    icon: (
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    ),
  },
  {
    title: "Ekip Ruhu",
    text: "Deneyimli harita mühendisleri ve saha kadrosundan oluşan entegre ekibimizle her projede tam uyum sağlarız.",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
];

export default function HakkimizdaPage() {
  return (
    <div className="about-page">
      <Header />

      {/* HERO */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-inner">
            <div>
              <div className="breadcrumb">
                <Link href="/">Ana Sayfa</Link>
                <span style={{ color: "var(--border-color)", fontSize: "1rem" }}>›</span>
                <span>Hakkımızda</span>
              </div>
              <span className="section-subtitle">BİZ KİMİZ</span>
              <h1 className="about-hero-title">
                Mühendislik Altyapısında
                <br />
                <span className="gradient-text">Güvenilir Çözüm Ortağınız</span>
              </h1>
              <p className="about-hero-lead">
                SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ.; yol yapımı, altyapı
                taahhüdü, harita mühendisliği ve İHA destekli arazi ölçümü
                alanlarında faaliyet gösteren köklü bir Türk mühendislik
                firmasıdır. Devlet ihaleleri, karayolu projeleri ve belediye
                altyapı işlerinde, uzun süredir birlikte çalıştığımız alanında
                uzman kadromuzla; kamu kurumlarına teknik mükemmeliyeti ve
                zamanında teslimi garanti ediyoruz.
              </p>
              <div className="about-hero-stats">
                <div className="stat-item scroll-anim">
                  <div className="stat-num">20+</div>
                  <div className="stat-label">Yıllık Deneyim</div>
                </div>
                <div className="stat-item scroll-anim delay-1">
                  <div className="stat-num">20+</div>
                  <div className="stat-label">Tamamlanan Proje</div>
                </div>
                <div className="stat-item scroll-anim delay-2">
                  <div className="stat-num">100%</div>
                  <div className="stat-label">Müşteri Memnuniyeti</div>
                </div>
              </div>
            </div>
            <div className="about-hero-visual scroll-anim">
              <Image
                src={heroImg}
                alt="SFKC Erzincan Yol İnşaatı Saha Çalışması"
                className="about-hero-img"
                placeholder="blur"
              />
              <div className="about-hero-badge">
                <div className="badge-num">2006</div>
                <div className="badge-label">Kuruluş Yılı</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* MİSYON / VİZYON */}
      <section className="section-spacer">
        <div className="container">
          <div className="section-header-centered scroll-anim">
            <span className="section-subtitle">TEMEL İLKELERİMİZ</span>
            <h2 className="section-title">
              Misyonumuz &amp; <span className="gradient-text">Vizyonumuz</span>
            </h2>
          </div>
          <div className="mv-grid">
            <div className="mv-card scroll-anim">
              <div className="mv-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                </svg>
              </div>
              <h3 className="mv-title">Misyonumuz</h3>
              <p className="mv-text">
                Devlet ihaleleri, karayolu ve bağlantı yolu yapımı ile belediye
                altyapı projelerinde; yüksek teknik standartlarla, süre ve bütçe
                disiplini içinde inşaat taahhüdü ve mühendislik hizmetleri
                sunmak. Çalıştığımız her kamu kurumunda ve belediyede referans
                proje sicili oluşturarak güvenilirliğimizi kalıcı kılmak.
              </p>
            </div>
            <div className="mv-card scroll-anim delay-1">
              <div className="mv-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M1 6l11 7L23 6" />
                  <path d="M1 12l11 7 11-7" />
                </svg>
              </div>
              <h3 className="mv-title">Vizyonumuz</h3>
              <p className="mv-text">
                Yol yapımı ve altyapı taahhüdünü; harita mühendisliği ve İHA
                teknolojisiyle tam entegre biçimde sunarak Türkiye&apos;nin lider
                uçtan uca mühendislik firmalarından biri olmak. Karayolu,
                bağlantı yolu ve şehir içi altyapı projelerinde arazi ölçümünden
                asfalt serme aşamasına kadar tüm süreci tek elden yönetme
                kapasitesini geliştirmeye devam etmek; dijital ölçüm, 3D
                modelleme ve hassas yol aplikasyonu süreçlerini standartlaştırarak
                hem yerel hem de bölgesel projelerde teknoloji öncüsü konumuna
                yükselmek.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ŞİRKET HİKAYESİ */}
      <section className="section-spacer">
        <div className="container">
          <div className="story-grid">
            <div className="scroll-anim">
              <Image
                src={storyImg}
                alt="SFKC Ordu Mesudiye Yol Çalışması"
                className="story-img"
                placeholder="blur"
              />
            </div>
            <div className="scroll-anim delay-1">
              <span className="section-subtitle">FİRMAMIZ</span>
              <h2 className="story-content-title">
                Tecrübeyle Şekillenen
                <br />
                <span className="gradient-text">Bir Mühendislik Kültürü</span>
              </h2>
              <p className="story-text">
                SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ., 2006 yılında
                Türkiye&apos;nin hız kazanan karayolu ve altyapı yatırımları
                sürecinde, alanında uzman mühendislerin bir araya gelmesiyle
                kurulmuştur. Kuruluşundan bu yana, uzun süredir birlikte
                çalıştığımız alanında uzman kadromuzla ağırlıklı olarak devlet
                ihaleleri ve belediye işleri kapsamında faaliyet gösteren
                firmamız; yol yapımı ve harita ölçümü alanlarını tek çatı altında
                buluşturan özgün yapısıyla sektörde farklı bir konum edinmiştir.
              </p>
              <p className="story-text">
                Erzincan, Bayburt, Ordu, Niksar, Konya ve Kocaeli gibi pek çok
                ilde karayolları genel müdürlükleri, il özel idareleri ve
                büyükşehir belediyeleri bünyesinde ihale usulüyle
                gerçekleştirdiğimiz projeler; kamu kurumlarının bize duyduğu
                güvenin en somut göstergesidir. RTK GPS, total station ve İHA
                fotogrametrisiyle ürettiğimiz hassas harita verileri, kamu
                ihalelerinde öngörülen teknik şartnameleri eksiksiz karşılamamızı
                sağlamaktadır.
              </p>
              <p className="story-text">
                Teknik yetkinliğin yanı sıra iş ahlakı ve şeffaflığı temel değer
                olarak benimsemiş olan SFKC; çalıştığı her kamu kurumuna ve
                belediyeye yalnızca bir müteahhit değil, süreç boyunca yanında
                olan güvenilir bir mühendislik ortağı olarak hizmet etmeyi esas
                almaktadır.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* DEĞERLER */}
      <section className="section-spacer values-section">
        <div className="container">
          <div className="section-header-centered scroll-anim">
            <span className="section-subtitle">KURUMSAL DEĞERLER</span>
            <h2 className="section-title">
              Neden <span className="gradient-text">SFKC?</span>
            </h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className={`value-card scroll-anim${i > 0 ? ` delay-${i}` : ""}`}
              >
                <div className="value-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    {v.icon}
                  </svg>
                </div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* İLETİŞİM */}
      <section className="section-spacer" id="iletisim">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="section-subtitle scroll-anim">İLETİŞİM</span>
              <h2 className="contact-info-title scroll-anim">Bize Ulaşın</h2>
              <p className="contact-info-lead scroll-anim">
                Proje teklifiniz, saha ölçüm ihtiyacınız veya herhangi bir
                sorunuz için aşağıdaki kanallardan bize ulaşabilirsiniz. En kısa
                sürede dönüş sağlayacağız.
              </p>
              <div className="contact-items">
                <div className="contact-item scroll-anim">
                  <div className="ci-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className="ci-label">E-posta</div>
                    <div className="ci-value">
                      <a href="mailto:info@sfkcinsaat.com">info@sfkcinsaat.com</a>
                    </div>
                  </div>
                </div>
                <div className="contact-item scroll-anim delay-1">
                  <div className="ci-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.4 2 2 0 0 1 3.58 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div className="ci-label">Telefon</div>
                    <div className="ci-value">
                      <a href="tel:+903124916604">0312 491 66 04</a>
                    </div>
                  </div>
                </div>
                <div className="contact-item scroll-anim delay-2">
                  <div className="ci-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="ci-label">Adres</div>
                    <div className="ci-value">
                      İlkbahar Mah. 590 Sok. 3 Oran,
                      <br />
                      Çankaya, Ankara
                    </div>
                  </div>
                </div>
                <div className="contact-item scroll-anim delay-3">
                  <div className="ci-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div className="ci-label">Çalışma Saatleri</div>
                    <div className="ci-value">
                      Pazartesi – Cuma: 08:00 – 18:00
                      <br />
                      Cumartesi: 09:00 – 14:00
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-anim delay-1 contact-map">
              <iframe
                title="SFKC İnşaat Harita — Ofis Konumu (Çankaya, Ankara)"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  "İlkbahar Mah. 590 Sok. No:3 Oran, Çankaya, Ankara"
                )}&output=embed`}
                width="100%"
                height={360}
                style={{
                  border: 0,
                  borderRadius: "var(--border-radius-lg)",
                  display: "block",
                  boxShadow: "0 20px 50px rgba(40,32,107,0.1)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-inner">
            <div>
              <h2 className="cta-title">
                Projeniz için teklif almak ister misiniz?
              </h2>
              <p className="cta-sub">
                Yol, harita veya drone ölçüm ihtiyaçlarınız için hemen iletişime
                geçin.
              </p>
            </div>
            <Link href="/#contact" className="btn-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Bize Yazın
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollReveal />
    </div>
  );
}
