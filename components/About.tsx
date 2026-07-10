import Image from "next/image";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div
        className="container grid-pattern"
        style={{ paddingTop: 20, paddingBottom: 20 }}
      >
        <div className="section-header scroll-anim animate-slide-up">
          <span className="section-subtitle">KURUMSAL KİMLİK</span>
          <h2 className="section-title">
            SFKC İNŞAAT HARİTA SAN. VE TİC.LTD.ŞTİ.
          </h2>
        </div>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 50,
            alignItems: "center",
          }}
        >
          <div className="scroll-anim animate-fade-in">
            <Image
              src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80"
              alt="Harita Ölçüm Cihazı Mühendislik Çalışması"
              width={800}
              height={350}
              style={{
                borderRadius: "var(--border-radius-md)",
                boxShadow: "0 15px 30px var(--shadow-color)",
                width: "100%",
                height: 350,
                objectFit: "cover",
              }}
            />
          </div>

          <div
            className="scroll-anim animate-slide-up delay-1"
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "var(--brand-navy)",
              }}
            >
              Hassas Koordinatlar, Güçlü Altyapı
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
              }}
            >
              SFKC İNŞAAT HARİTA, karayolu ve altyapı inşası, harita
              mühendisliği ve drone tabanlı arazi ölçüm teknolojilerinde
              uzmanlaşmıştır. Güçlü makine parkımız ve uzun süredir birlikte
              çalıştığımız alanında uzman kadromuzla, projelerinizi milimetrik
              hassasiyetle ölçüyor ve en yüksek kalitede inşa ediyoruz.
            </p>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
              }}
            >
              İnsansız hava araçlarımız (İHA) ile geniş arazileri havadan
              fotogrametrik olarak tarayarak santimetre düzeyinde doğrulukla
              sayısal arazi modelleri çıkarıyor, elde edilen verileri yol,
              kavşak ve hafriyat projelerimizde altlık olarak kullanıyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
