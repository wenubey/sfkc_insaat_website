import { put, list, del } from "@vercel/blob";
import { optimizeImage, sanitizeBasename } from "./image";

export type ProjectTag = "yol" | "harita" | "drone";

export type Project = {
  id: string;
  imgUrl: string;
  imgPath?: string;
  alt: string;
  category: string;
  name: string;
  location: string;
  tag: ProjectTag;
  ongoing?: boolean;
  order: number;
  featured?: boolean;
};

export const FEATURED_LIMIT = 6;

const DATA_PATH = "data/projects.json";

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "ordu-mesudiye",
    imgUrl: "/card1_road_ordu.jpg",
    alt: "Ordu Mesudiye Yol İnşaatı",
    category: "Yol & Altyapı",
    name: "Ordu Mesudiye Yol Yapım İşi",
    location: "Mesudiye / Ordu",
    tag: "yol",
    order: 0,
    featured: true,
  },
  {
    id: "turhal-pazar",
    imgUrl: "/card2_market_building.jpg",
    alt: "Turhal Pazar Yeri Bina Yapım İşi",
    category: "Yapı & İnşaat",
    name: "Turhal Pazar Yeri Bina Yapım İşi",
    location: "Turhal / Tokat",
    tag: "yol",
    order: 1,
    featured: true,
  },
  {
    id: "otoyol-iha-olcum",
    imgUrl: "/card3_drone_highway.jpg",
    alt: "Otoyol Ağında Drone ile Ölçüm",
    category: "Drone Ölçüm",
    name: "Otoyol Ağında İHA ile Ölçüm İşi",
    location: "Türkiye",
    tag: "drone",
    order: 2,
    featured: true,
  },
  {
    id: "niksar-harita",
    imgUrl: "/card4_gps_survey.jpg",
    alt: "Niksar Şube Şefliği Harita İşi",
    category: "Harita & İmar",
    name: "Niksar Şube Şefliği Harita & Ölçüm İşi",
    location: "Niksar / Tokat",
    tag: "harita",
    order: 3,
    featured: true,
  },
  {
    id: "erzincan-otlukbeli",
    imgUrl: "/card5_mountain_road.jpg",
    alt: "Erzincan Otlukbeli Bayburt Bağlantı Yolu",
    category: "Devam Ediyor",
    name: "Erzincan Otlukbeli – Bayburt Bağlantı Yolu",
    location: "Erzincan – Bayburt",
    tag: "yol",
    ongoing: true,
    order: 4,
    featured: true,
  },
  {
    id: "fotogrametrik-3d",
    imgUrl: "/card6_photogrammetry.jpg",
    alt: "Drone Fotogrametrik Ölçüm",
    category: "Drone Ölçüm",
    name: "Fotogrametrik Arazi Tarama & 3D Modelleme",
    location: "Türkiye",
    tag: "drone",
    order: 5,
    featured: true,
  },
  {
    id: "sivas-tokat-erzincan-telekom",
    imgUrl: "",
    alt: "Sivas, Tokat ve Erzincan Bölgesel Telekomünikasyon Altyapı İnşaatı",
    category: "Harita & İmar",
    name: "Sivas, Tokat ve Erzincan Bölgesel Telekomünikasyon Altyapı İnşaatı",
    location: "Sivas – Tokat – Erzincan / Türk Telekom",
    tag: "harita",
    order: 6,
  },
  {
    id: "serik-tasagil-karayolu",
    imgUrl: "",
    alt: "Serik Ayrımı – Taşağıl Karayolu İnşaatı",
    category: "Yol & Altyapı",
    name: "Serik Ayrımı – Taşağıl Karayolu İnşaatı",
    location: "Serik / Antalya — KGM 13. Bölge",
    tag: "yol",
    order: 7,
  },
  {
    id: "antalya-alanya-hadim-karayolu",
    imgUrl: "",
    alt: "Antalya – Alanya – Hadim Karayolu Yapım Projesi",
    category: "Yol & Altyapı",
    name: "Antalya – Alanya – Hadim Karayolu Yapım Projesi",
    location: "Alanya / Antalya — KGM 13. Bölge",
    tag: "yol",
    order: 8,
  },
  {
    id: "kastamonu-dogu-cevre-yolu",
    imgUrl: "",
    alt: "Kastamonu Doğu Çevre Yolu İnşaatı",
    category: "Yol & Altyapı",
    name: "Kastamonu Doğu Çevre Yolu İnşaatı",
    location: "Kastamonu — KGM 15. Bölge",
    tag: "yol",
    order: 9,
  },
  {
    id: "kastamonu-arac-karayolu",
    imgUrl: "",
    alt: "Kastamonu – Araç Karayolu Genişletme ve Üstyapı İnşaatı",
    category: "Yol & Altyapı",
    name: "Kastamonu – Araç Karayolu Genişletme ve Üstyapı İnşaatı",
    location: "Araç / Kastamonu — KGM 15. Bölge",
    tag: "yol",
    order: 10,
  },
  {
    id: "erzincan-otlukbeli-karayolu",
    imgUrl: "",
    alt: "Erzincan – Otlukbeli Karayolu İnşaatı",
    category: "Yol & Altyapı",
    name: "Erzincan – Otlukbeli Karayolu İnşaatı",
    location: "Otlukbeli / Erzincan — KGM 16. Bölge",
    tag: "yol",
    order: 11,
  },
  {
    id: "erzincan-otlukbeli-ikmal",
    imgUrl: "",
    alt: "Erzincan – Otlukbeli Karayolu İkmal İnşaatı",
    category: "Yol & Altyapı",
    name: "Erzincan – Otlukbeli Karayolu İkmal İnşaatı",
    location: "Otlukbeli / Erzincan — KGM 16. Bölge",
    tag: "yol",
    order: 12,
  },
  {
    id: "erzincan-havalimani-baglanti",
    imgUrl: "",
    alt: "Erzincan Havalimanı Bağlantı Yolları İnşaatı",
    category: "Yol & Altyapı",
    name: "Erzincan Havalimanı Bağlantı Yolları İnşaatı",
    location: "Erzincan — KGM 16. Bölge",
    tag: "yol",
    order: 13,
  },
  {
    id: "kgm-76-sube-samsun-bakim",
    imgUrl: "",
    alt: "Karayolları 76. Şube Devlet Yolları Periyodik Bakım ve Onarım Projesi",
    category: "Yol & Altyapı",
    name: "Karayolları 76. Şube Devlet Yolları Periyodik Bakım ve Onarım Projesi",
    location: "Samsun — KGM 7. Bölge",
    tag: "yol",
    order: 14,
  },
  {
    id: "kgm-68-sube-kayseri-bakim",
    imgUrl: "",
    alt: "Karayolları 68. Şube Devlet Yolları Periyodik Bakım ve Onarım Projesi",
    category: "Yol & Altyapı",
    name: "Karayolları 68. Şube Devlet Yolları Periyodik Bakım ve Onarım Projesi",
    location: "Kayseri — KGM 6. Bölge",
    tag: "yol",
    order: 15,
  },
  {
    id: "turhal-kapali-pazar-yeri",
    imgUrl: "",
    alt: "Turhal Kapalı Pazar Yeri & Ticaret Kompleksi Yapımı",
    category: "Yapı & İnşaat",
    name: "Turhal Kapalı Pazar Yeri & Ticaret Kompleksi Yapımı",
    location: "Turhal / Tokat — Turhal Belediyesi",
    tag: "yol",
    order: 16,
  },
  {
    id: "ordu-kirsal-grup-yol",
    imgUrl: "",
    alt: "Ordu İl Geneli Kırsal Grup Yol Ağı Yapım İnşaatı",
    category: "Yol & Altyapı",
    name: "Ordu İl Geneli Kırsal Grup Yol Ağı Yapım İnşaatı",
    location: "Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 17,
  },
  {
    id: "mesudiye-etap2-kirsal-grup",
    imgUrl: "",
    alt: "Mesudiye 2. Etap Kırsal Grup Yolları Yapım Projesi",
    category: "Yol & Altyapı",
    name: "Mesudiye 2. Etap Kırsal Grup Yolları Yapım Projesi",
    location: "Mesudiye / Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 18,
  },
  {
    id: "dogu-karadeniz-yesil-yol",
    imgUrl: "",
    alt: "Doğu Karadeniz Yeşil Yol Turizm Koridoru Asfalt İnşaatı",
    category: "Yol & Altyapı",
    name: "Doğu Karadeniz “Yeşil Yol” Turizm Koridoru Asfalt İnşaatı",
    location: "Yayla Yolu Hatları / Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 19,
  },
  {
    id: "keyfalan-yaylasi-turizm-yolu",
    imgUrl: "",
    alt: "Keyfalan Yaylası Turizm ve Ulaşım Yolu İnşaatı",
    category: "Yol & Altyapı",
    name: "Keyfalan Yaylası Turizm ve Ulaşım Yolu İnşaatı",
    location: "Mesudiye / Ordu — Mesudiye Belediyesi",
    tag: "yol",
    order: 20,
  },
  {
    id: "unye-ikizce-il-yolu",
    imgUrl: "",
    alt: "Ünye – İkizce İl Yolu Altyapı ve Üstyapı İnşaatı",
    category: "Yol & Altyapı",
    name: "Ünye – İkizce İl Yolu Altyapı ve Üstyapı İnşaatı",
    location: "Ünye – İkizce / Ordu — KGM 7. Bölge",
    tag: "yol",
    order: 21,
  },
  {
    id: "almus-il-yolu-2017-2020",
    imgUrl: "",
    alt: "Almus İl Yolu Yol Yapım ve Sanat Yapıları Projesi (2017-2020)",
    category: "Yol & Altyapı",
    name: "Almus İl Yolu Yol Yapım ve Sanat Yapıları Projesi (2017-2020)",
    location: "Almus / Tokat — KGM 7. Bölge",
    tag: "yol",
    order: 22,
  },
  {
    id: "ordu-bsk-sicak-asfalt",
    imgUrl: "",
    alt: "Ordu Büyükşehir Belediyesi Sıcak Asfalt (BSK) Serim Projesi",
    category: "Yol & Altyapı",
    name: "Ordu Büyükşehir Belediyesi Sıcak Asfalt (BSK) Serim Projesi",
    location: "Ordu Geneli — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 23,
  },
  {
    id: "ordu-bitumlu-binder",
    imgUrl: "",
    alt: "Bitümlü Asfalt Binder Tabakası İmalatı ve Tedariki",
    category: "Yol & Altyapı",
    name: "Bitümlü Asfalt Binder Tabakası İmalatı ve Tedariki",
    location: "Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 24,
  },
  {
    id: "mesudiye-beton-yol",
    imgUrl: "",
    alt: "Mesudiye Yüksek Dayanımlı Beton Yol İmalatları",
    category: "Yol & Altyapı",
    name: "Mesudiye Yüksek Dayanımlı Beton Yol İmalatları",
    location: "Mesudiye / Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 25,
  },
  {
    id: "ordu-bsk-uretim",
    imgUrl: "",
    alt: "Bitümlü Sıcak Karışım (BSK) Asfalt Üretim Operasyonu",
    category: "Yol & Altyapı",
    name: "Bitümlü Sıcak Karışım (BSK) Asfalt Üretim Operasyonu",
    location: "Ordu — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 26,
  },
  {
    id: "ordu-mesudiye-devlet-yolu-ikmal",
    imgUrl: "",
    alt: "Ordu – Mesudiye Devlet Yolu Altyapı, Sanat Yapıları ve BSK İkmal İnşaatı",
    category: "Yol & Altyapı",
    name: "Ordu – Mesudiye Devlet Yolu Altyapı, Sanat Yapıları ve BSK İkmal İnşaatı",
    location: "Mesudiye / Ordu — Taşeronluk İş Ortaklığı",
    tag: "yol",
    order: 27,
  },
  {
    id: "ordu-kent-ici-asfaltlama",
    imgUrl: "",
    alt: "Ordu İl Geneli Kent İçi Asfaltlama ve Üstyapı Yenileme Projesi",
    category: "Yol & Altyapı",
    name: "Ordu İl Geneli Kent İçi Asfaltlama ve Üstyapı Yenileme Projesi",
    location: "Ordu Geneli — Ordu Büyükşehir Belediyesi",
    tag: "yol",
    order: 28,
  },
  {
    id: "otoyol-sanat-yapilari-cbs",
    imgUrl: "",
    alt: "Otoyol Sanat Yapıları CBS Altyapısı, Saha Ölçüm ve Öznitelik Veri Entegrasyonu",
    category: "Harita & Drone Ölçüm",
    name: "Otoyol Sanat Yapıları CBS Altyapısı, Saha Ölçüm ve Öznitelik Veri Entegrasyonu",
    location: "Türkiye Geneli — Karayolları Genel Müdürlüğü",
    tag: "drone",
    order: 29,
  },
  {
    id: "guzelce-yolu-genisletme",
    imgUrl: "",
    alt: "Güzelce Yolu Yol Genişletme, Altyapı ve Üstyapı İnşaatı",
    category: "Yol & Altyapı",
    name: "Güzelce Yolu Yol Genişletme, Altyapı ve Üstyapı İnşaatı",
    location: "Mesudiye / Ordu — Mesudiye Belediyesi",
    tag: "yol",
    order: 30,
  },
  {
    id: "aso-temelli-makine-parki",
    imgUrl: "",
    alt: "ASO Temelli Sanayi Bölgesi Ağır İş Makinesi Parkı Tedariki",
    category: "Makine Kiralama",
    name: "ASO Temelli Sanayi Bölgesi Ağır İş Makinesi Parkı Tedariki",
    location: "Temelli / Ankara — Irmakçılar A.Ş.",
    tag: "yol",
    order: 31,
  },
  {
    id: "adapazari-karasu-devlet-yolu",
    imgUrl: "",
    alt: "Adapazarı – Karasu Devlet Yolu Şehir Geçişi Rehabilitasyonu ve Üstyapı İnşaatı",
    category: "Yol & Altyapı",
    name: "Adapazarı – Karasu Devlet Yolu Şehir Geçişi Rehabilitasyonu ve Üstyapı İnşaatı",
    location: "Karasu / Sakarya — KGM 1. Bölge (İstanbul)",
    tag: "yol",
    order: 32,
  },
  {
    id: "demirozu-otlukbeli-karayolu",
    imgUrl: "",
    alt: "Demirözü – Otlukbeli Karayolu Altyapı, Sanat Yapıları ve Yol Yapım İnşaatı",
    category: "Yol & Altyapı",
    name: "Demirözü – Otlukbeli Karayolu Altyapı, Sanat Yapıları ve Yol Yapım İnşaatı",
    location: "Otlukbeli / Erzincan — KGM 16. Bölge (Sivas)",
    tag: "yol",
    order: 33,
  },
  {
    id: "ordu-koyulhisar-devlet-yolu",
    imgUrl: "",
    alt: "Ordu – Koyulhisar Devlet Yolu Toprak Tesviye, Sanat Yapıları ve BSK Üstyapı İnşaatı",
    category: "Yol & Altyapı",
    name: "Ordu – Koyulhisar Devlet Yolu Toprak Tesviye, Sanat Yapıları ve BSK Üstyapı İnşaatı",
    location: "Mesudiye / Ordu — KGM 7. Bölge (Samsun)",
    tag: "yol",
    order: 34,
  },
];

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function readBlobJson(): Promise<Project[] | null> {
  if (!isBlobConfigured()) return null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { blobs } = await list({ prefix: DATA_PATH, limit: 1 });
      const entry = blobs.find((b) => b.pathname === DATA_PATH);
      if (!entry) {
        if (attempt < 2) await sleep(300);
        continue;
      }
      const res = await fetch(entry.url, { cache: "no-store" });
      if (!res.ok) {
        if (attempt < 2) await sleep(300);
        continue;
      }
      const parsed = (await res.json()) as Project[];
      return Array.isArray(parsed) ? parsed : null;
    } catch {
      if (attempt < 2) await sleep(300);
    }
  }
  return null;
}

async function writeBlobJson(projects: Project[]): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  await put(DATA_PATH, JSON.stringify(projects, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

export async function getProjects(): Promise<Project[]> {
  const stored = await readBlobJson();
  const list = stored && stored.length ? stored : DEFAULT_PROJECTS;
  return [...list].sort((a, b) => a.order - b.order);
}

export async function getFeaturedProjects(
  limit: number = FEATURED_LIMIT
): Promise<Project[]> {
  const all = await getProjects();
  const flagged = all.filter((p) => p.featured);
  if (flagged.length > 0) return flagged.slice(0, limit);
  return all.slice(0, limit);
}

export async function saveProjects(projects: Project[]): Promise<void> {
  await writeBlobJson(projects);
}

export async function uploadProjectImage(
  file: File
): Promise<{ url: string; pathname: string }> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  const { buffer, contentType, extension } = await optimizeImage(file, {
    maxWidth: 1920,
  });
  const stamp = Date.now().toString(36);
  const path = `projects/${stamp}_${sanitizeBasename(file.name)}.${extension}`;
  const blob = await put(path, buffer, {
    access: "public",
    contentType,
  });
  return { url: blob.url, pathname: blob.pathname };
}

export async function deleteBlobFile(pathname: string): Promise<void> {
  if (!isBlobConfigured()) return;
  try {
    await del(pathname);
  } catch {
    // silent; best-effort cleanup
  }
}

export function makeId(): string {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
