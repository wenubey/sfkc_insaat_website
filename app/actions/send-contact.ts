"use server";

import { Resend } from "resend";

const SUBJECT_LABELS: Record<string, string> = {
  harita: "Harita Mühendisliği / İmar Ölçümü",
  insaat: "Yol Yapımı / Altyapı Taahhüt",
  other: "Diğer Sorular",
};

export type ContactInput = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  kvkk: boolean;
};

export type ContactResult = { ok: boolean; error?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendContact(data: ContactInput): Promise<ContactResult> {
  // Sunucu tarafı doğrulama (istemciye güvenilmez)
  const name = data.name?.trim();
  const email = data.email?.trim();
  const message = data.message?.trim();

  if (!name || !email || !EMAIL_RE.test(email) || !data.subject) {
    return { ok: false, error: "Lütfen gerekli alanları doğru doldurun." };
  }
  if (!message || message.length < 10) {
    return { ok: false, error: "Mesaj en az 10 karakter olmalıdır." };
  }
  if (!data.kvkk) {
    return { ok: false, error: "KVKK onayı gereklidir." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY tanımlı değil.");
    return { ok: false, error: "Sunucu yapılandırması eksik. Lütfen bizi telefonla arayın." };
  }

  const resend = new Resend(apiKey);
  const subjectLabel = SUBJECT_LABELS[data.subject] ?? data.subject;

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#0f172a;line-height:1.6">
      <h2 style="color:#28206b;margin:0 0 16px">Yeni İletişim Talebi</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr><td style="font-weight:700">Ad Soyad</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="font-weight:700">Kurum / Şirket</td><td>${escapeHtml(data.company?.trim() || "-")}</td></tr>
        <tr><td style="font-weight:700">E-posta</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="font-weight:700">Telefon</td><td>${escapeHtml(data.phone?.trim() || "-")}</td></tr>
        <tr><td style="font-weight:700">Talep Alanı</td><td>${escapeHtml(subjectLabel)}</td></tr>
      </table>
      <h3 style="color:#28206b;margin:20px 0 8px">Mesaj</h3>
      <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:8px">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      // Not: Resend'de sfkcinsaat.com domaini "Verified" olduktan sonra çalışır.
      from: "SFKC İletişim Formu <noreply@sfkcinsaat.com>",
      to: ["info@sfkcinsaat.com"],
      replyTo: email,
      subject: `İletişim Formu — ${subjectLabel} — ${name}`,
      html,
    });

    if (error) {
      console.error("Resend hatası:", error);
      return { ok: false, error: "Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin." };
    }

    return { ok: true };
  } catch (e) {
    console.error("sendContact istisnası:", e);
    return { ok: false, error: "Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin." };
  }
}
