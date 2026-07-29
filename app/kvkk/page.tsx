import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import "../hakkimizda/hakkimizda.css";
import "./kvkk.css";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | SFKC İnşaat Harita San. ve Tic. Ltd. Şti.",
  description:
    "SFKC İnşaat Harita San. ve Tic. Ltd. Şti. tarafından web sitesi üzerinden toplanan kişisel verilere ilişkin KVKK aydınlatma metni.",
  robots: { index: true, follow: true },
};

export default function KvkkPage() {
  return (
    <div className="about-page">
      <Header />

      <section className="about-hero">
        <div className="container">
          <div>
            <div className="breadcrumb">
              <Link href="/">Ana Sayfa</Link>
              <span style={{ color: "var(--border-color)", fontSize: "1rem" }}>›</span>
              <span>KVKK Aydınlatma Metni</span>
            </div>
            <span className="section-subtitle">YASAL BİLGİLENDİRME</span>
            <h1 className="about-hero-title">
              KVKK <span className="gradient-text">Aydınlatma Metni</span>
            </h1>
            <p className="about-hero-lead" style={{ marginTop: 16 }}>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;)
              kapsamında, veri sorumlusu sıfatıyla SFKC İnşaat Harita San. ve
              Tic. Ltd. Şti. olarak sizi bilgilendirmek isteriz.
            </p>
          </div>
        </div>
      </section>

      <section className="kvkk-body">
        <div className="container">
          <article className="kvkk-doc">
            <p className="kvkk-updated">
              <strong>Son güncelleme:</strong> 22 Temmuz 2026
            </p>

            <h2>1. Veri Sorumlusu</h2>
            <p>
              Kişisel verileriniz, veri sorumlusu sıfatıyla{" "}
              <strong>
                SFKC İnşaat Harita San. ve Tic. Ltd. Şti.
              </strong>{" "}
              (&quot;SFKC&quot; veya &quot;Şirket&quot;) tarafından işbu
              Aydınlatma Metni çerçevesinde işlenmektedir.
            </p>
            <ul className="kvkk-info">
              <li>
                <strong>Adres:</strong> İlkbahar Mah. 590 Sok. No:3 Oran,
                Çankaya / Ankara
              </li>
              <li>
                <strong>Telefon:</strong>{" "}
                <a href="tel:+903124916604">0312 491 66 04</a>
              </li>
              <li>
                <strong>E-posta:</strong>{" "}
                <a href="mailto:info@sfkcinsaat.com">info@sfkcinsaat.com</a>
              </li>
              <li>
                <strong>Web:</strong>{" "}
                <a href="https://www.sfkcinsaat.com">www.sfkcinsaat.com</a>
              </li>
            </ul>

            <h2>2. İşlenen Kişisel Veriler</h2>
            <p>
              Web sitemiz üzerinden bize ulaştığınızda, iletişim formu
              aracılığıyla aşağıdaki kişisel verileriniz işlenmektedir:
            </p>
            <ul>
              <li>
                <strong>Kimlik Bilgileri:</strong> Ad, soyad
              </li>
              <li>
                <strong>İletişim Bilgileri:</strong> E-posta adresi, telefon
                numarası
              </li>
              <li>
                <strong>Mesleki / Kurumsal Bilgiler:</strong> Kurum veya şirket
                adı (opsiyonel)
              </li>
              <li>
                <strong>Talep / Mesaj İçeriği:</strong> Bize ilettiğiniz
                talebin konusu ve mesaj metni
              </li>
              <li>
                <strong>İşlem Güvenliği Verileri:</strong> IP adresi ve
                tarayıcı bilgileri (yalnızca kötüye kullanımı önleme amacıyla
                sunucu tarafından geçici olarak tutulur)
              </li>
            </ul>

            <h2>3. Kişisel Verilerin İşlenme Amaçları</h2>
            <p>
              Yukarıda belirtilen kişisel verileriniz aşağıdaki amaçlarla
              işlenmektedir:
            </p>
            <ul>
              <li>Tarafınızdan iletilen talep, soru veya tekliflerin yanıtlanması</li>
              <li>Proje teklifi hazırlanması ve süreçlerin yürütülmesi</li>
              <li>İletişim faaliyetlerinin yürütülmesi</li>
              <li>Sözleşme öncesi görüşmelerin yapılması</li>
              <li>Hukuki yükümlülüklerin yerine getirilmesi ve olası uyuşmazlıklarda delil olarak kullanılması</li>
            </ul>

            <h2>4. Kişisel Verilerin İşlenmesinin Hukuki Sebepleri</h2>
            <p>
              Kişisel verileriniz, KVKK m.5/2 kapsamında aşağıdaki hukuki
              sebeplere dayanılarak işlenmektedir:
            </p>
            <ul>
              <li>
                <strong>Bir sözleşmenin kurulması veya ifasıyla doğrudan
                doğruya ilgili olması</strong> (KVKK m.5/2-c)
              </li>
              <li>
                <strong>Veri sorumlusunun meşru menfaati</strong> (KVKK m.5/2-f)
                — talep sahiplerine dönüş yapılması, iletişim faaliyetlerinin
                sürdürülmesi
              </li>
              <li>
                <strong>Hukuki yükümlülüğün yerine getirilmesi</strong> (KVKK
                m.5/2-ç)
              </li>
              <li>
                Formda yer alan KVKK onay kutusu işaretlendiğinde,{" "}
                <strong>açık rızanız</strong> (KVKK m.5/1) esas alınır.
              </li>
            </ul>

            <h2>5. Kişisel Verilerin Aktarımı</h2>
            <p>
              Kişisel verileriniz, aşağıdaki hâllerde ve amaçlarla üçüncü
              kişilere aktarılabilir:
            </p>
            <ul>
              <li>
                <strong>E-posta iletim hizmet sağlayıcısı (Resend):</strong>{" "}
                İletişim formundan gönderdiğiniz mesaj, tarafımıza iletilmek
                üzere Resend Inc. altyapısı üzerinden e-posta olarak gönderilir.
                Bu kapsamda ad, e-posta, telefon (varsa), kurum ve mesaj
                içeriğiniz Resend'in yurt dışında bulunan sunucularında geçici
                olarak işlenebilir.
              </li>
              <li>
                <strong>Barındırma (hosting) hizmet sağlayıcısı (Vercel):</strong>{" "}
                Web sitesi Vercel Inc. altyapısında barındırılmaktadır. Yalnızca
                sunucu logları kapsamında IP adresi ve tarayıcı bilgisi geçici
                olarak işlenir.
              </li>
              <li>
                Yasal olarak yetkili kamu kurum ve kuruluşları ile adli
                merciler (talep hâlinde ve mevzuatın öngördüğü ölçüde).
              </li>
            </ul>
            <p>
              Yurt dışına aktarım, KVKK m.9 çerçevesinde ve açık rızanız
              alınarak veya kanunda öngörülen istisnalar dâhilinde yapılır.
            </p>

            <h2>6. Kişisel Verilerin Toplanma Yöntemi</h2>
            <p>
              Kişisel verileriniz; web sitesi üzerindeki iletişim formu,
              e-posta, telefon veya birebir görüşme gibi kanallardan, otomatik
              veya kısmen otomatik yollarla toplanmaktadır.
            </p>

            <h2>7. Saklama Süresi</h2>
            <p>
              Kişisel verileriniz, işlendikleri amaç için gerekli olan süre
              kadar ve her hâlde ilgili mevzuatta öngörülen zamanaşımı süreleri
              boyunca saklanır. Bu sürenin sonunda verileriniz silinir, yok
              edilir veya anonim hâle getirilir.
            </p>

            <h2>8. Veri Güvenliği</h2>
            <p>
              SFKC İnşaat Harita, kişisel verilerinizin güvenliğini sağlamak
              amacıyla KVKK m.12 uyarınca uygun idari ve teknik tedbirleri
              (şifreli iletişim, erişim kontrolleri, sunucu güvenliği vb.)
              almaktadır.
            </p>

            <h2>9. İlgili Kişinin (Veri Sahibinin) Hakları</h2>
            <p>KVKK m.11 uyarınca, kişisel verilerinize ilişkin olarak:</p>
            <ul>
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
              <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
              <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
              <li>KVKK'da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
              <li>Yapılan işlemlerin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
              <li>Otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
              <li>Kanuna aykırı işlenme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.</li>
            </ul>

            <h2>10. Başvuru Yöntemi</h2>
            <p>
              Yukarıdaki haklarınıza ilişkin taleplerinizi,{" "}
              <a href="mailto:info@sfkcinsaat.com">info@sfkcinsaat.com</a>{" "}
              adresine e-posta yoluyla veya yukarıda belirtilen posta adresine
              ıslak imzalı dilekçe ile iletebilirsiniz. Başvurunuz, Veri
              Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun
              olarak en geç 30 (otuz) gün içinde yanıtlanacaktır.
            </p>

            <h2>11. Değişiklikler</h2>
            <p>
              SFKC İnşaat Harita, işbu Aydınlatma Metni&apos;nde zaman zaman
              güncelleme yapma hakkını saklı tutar. Güncel metin her zaman bu
              sayfa üzerinden erişilebilir olacaktır.
            </p>
          </article>
        </div>
      </section>

      <Footer />
      <ScrollReveal />
    </div>
  );
}
