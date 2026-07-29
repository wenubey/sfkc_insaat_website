"use client";

import { useState, type FormEvent } from "react";
import { sendContact } from "@/app/actions/send-contact";

type Status = { type: "success" | "error"; message: string } | null;

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get("name") as string)?.trim();
    const company = (data.get("company") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const phone = (data.get("phone") as string)?.trim();
    const subject = data.get("subject") as string;
    const message = (data.get("message") as string)?.trim();
    const kvkk = data.get("kvkk") === "on";

    const nextErrors: Record<string, boolean> = {};
    if (!name) nextErrors.name = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = true;
    if (!subject) nextErrors.subject = true;
    if (!message || message.length < 10) nextErrors.message = true;
    if (!kvkk) nextErrors.kvkk = true;

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Lütfen gerekli (*) tüm alanları doldurun.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const result = await sendContact({
      name,
      company,
      email,
      phone,
      subject,
      message,
      kvkk,
    });

    if (result.ok) {
      setStatus({
        type: "success",
        message:
          "Talebiniz başarıyla alındı. En kısa sürede iletişime geçeceğiz.",
      });
      form.reset();
    } else {
      setStatus({
        type: "error",
        message: result.error ?? "Mesaj gönderilemedi. Lütfen tekrar deneyin.",
      });
    }
    setSubmitting(false);
  };

  const clearError = (field: string) =>
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info-col scroll-anim animate-slide-up">
            <div className="section-header">
              <span className="section-subtitle">MÜŞTERİ HİZMETLERİ</span>
              <h2 className="section-title">
                Bizimle İletişime <span className="gradient-text">Geçin</span>
              </h2>
            </div>
            <p className="contact-lead">
              Kamu ve devlet ihaleleri, belediye altyapı projeleri, yol/altyapı
              taahhütleri ve harita/imar işleriniz için bizimle iletişime
              geçebilirsiniz.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-detail-text">
                  <span>İrtibat Telefonu</span>
                  <a href="tel:+903124916604">0312 491 66 04</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-detail-text">
                  <span>E-posta Adresimiz</span>
                  <a href="mailto:info@sfkcinsaat.com">info@sfkcinsaat.com</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-detail-text">
                  <span>Merkez Ofis Adresi</span>
                  <address>
                    İlkbahar Mah. 590 Sok. 3 Oran, Çankaya, Ankara
                  </address>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col scroll-anim animate-fade-in">
            <div className="contact-form-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group${errors.name ? " has-error" : ""}`}>
                    <input id="form-name" type="text" name="name" placeholder=" " autoComplete="name" onInput={() => clearError("name")} />
                    <label htmlFor="form-name">Adınız Soyadınız *</label>
                    <span className="error-msg">Lütfen adınızı yazın.</span>
                  </div>
                  <div className="form-group">
                    <input id="form-company" type="text" name="company" placeholder=" " autoComplete="organization" />
                    <label htmlFor="form-company">Kurum / Şirket Adı</label>
                  </div>
                </div>

                <div className="form-row">
                  <div className={`form-group${errors.email ? " has-error" : ""}`}>
                    <input id="form-email" type="email" name="email" placeholder=" " autoComplete="email" onInput={() => clearError("email")} />
                    <label htmlFor="form-email">E-posta Adresiniz *</label>
                    <span className="error-msg">Lütfen geçerli bir e-posta girin.</span>
                  </div>
                  <div className="form-group">
                    <input id="form-phone" type="tel" name="phone" placeholder=" " autoComplete="tel" />
                    <label htmlFor="form-phone">İletişim Numarası</label>
                  </div>
                </div>

                <div className={`form-group${errors.subject ? " has-error" : ""}`}>
                  <select id="form-subject" name="subject" required defaultValue="" onChange={() => clearError("subject")}>
                    <option value="" disabled hidden />
                    <option value="harita">Harita Mühendisliği / İmar Ölçümü</option>
                    <option value="insaat">Yol Yapımı / Altyapı Taahhüt</option>
                    <option value="other">Diğer Sorular</option>
                  </select>
                  <label htmlFor="form-subject" className="select-label">Talep Alanı *</label>
                  <span className="error-msg">Lütfen bir alan seçin.</span>
                </div>

                <div className={`form-group${errors.message ? " has-error" : ""}`}>
                  <textarea id="form-message" name="message" rows={4} placeholder=" " onInput={() => clearError("message")} />
                  <label htmlFor="form-message">Proje Talebiniz / Sorunuz *</label>
                  <span className="error-msg">Lütfen mesajınızı girin (en az 10 karakter).</span>
                </div>

                <div className={`checkbox-group${errors.kvkk ? " has-error" : ""}`}>
                  <input type="checkbox" id="form-kvkk" name="kvkk" onChange={() => clearError("kvkk")} />
                  <label htmlFor="form-kvkk">
                    <a href="/kvkk" target="_blank" rel="noopener noreferrer">KVKK Aydınlatma Metni</a>&apos;ni okudum ve
                    onaylıyorum. *
                  </label>
                  <span className="error-msg">Devam etmek için onay vermelisiniz.</span>
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                  <span>{submitting ? "Gönderiliyor..." : "Mesajı Gönder"}</span>
                  {!submitting && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} style={{ width: 14, height: 14, marginLeft: 8 }}>
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  )}
                </button>

                {status && (
                  <div className={`form-response ${status.type}`}>{status.message}</div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
