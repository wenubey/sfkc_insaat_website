import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "SFKC İnşaat Harita | Yol Yapımı, Altyapı Taahhüt & Harita Mühendisliği",
  description:
    "SFKC İnşaat Harita San. ve Tic. Ltd. Şti. yol yapımı, altyapı taahhüt hizmetleri ve ileri teknoloji harita imar uygulamaları sunan köklü bir mühendislik firmasıdır.",
  keywords: [
    "sfkc inşaat",
    "sfkc harita",
    "imar uygulaması",
    "harita mühendisliği",
    "altyapı taahhüt",
    "yol yapımı",
    "plankote",
    "yol projesi",
    "gps ölçümü",
  ],
  openGraph: {
    title:
      "SFKC İnşaat Harita | Yol Yapımı, Altyapı Taahhüt & Harita Mühendisliği",
    description:
      "İleri teknoloji harita ölçümleri, yol yapımı ve altyapı taahhüt projeleri.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${inter.variable} ${outfit.variable}`}>
      <body className="light-theme">{children}</body>
    </html>
  );
}
