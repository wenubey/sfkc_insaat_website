import { put, list, del } from "@vercel/blob";
import { optimizeImage, sanitizeBasename } from "./image";

export type HeroSlide = {
  id: string;
  url: string;
  path?: string;
  alt: string;
  order: number;
};

const DATA_PATH = "data/hero.json";

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "default-1",
    url: "/card1_road_ordu.jpg",
    alt: "Ordu Mesudiye Yol İnşaatı",
    order: 0,
  },
  {
    id: "default-2",
    url: "/card5_mountain_road.jpg",
    alt: "Erzincan Otlukbeli – Bayburt Bağlantı Yolu",
    order: 1,
  },
  {
    id: "default-3",
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85",
    alt: "Otoyol",
    order: 2,
  },
];

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  if (!isBlobConfigured()) return DEFAULT_SLIDES;
  try {
    const { blobs } = await list({ prefix: DATA_PATH, limit: 1 });
    const entry = blobs.find((b) => b.pathname === DATA_PATH);
    if (!entry) return DEFAULT_SLIDES;
    const res = await fetch(entry.url, { cache: "no-store" });
    if (!res.ok) return DEFAULT_SLIDES;
    const parsed = (await res.json()) as HeroSlide[];
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_SLIDES;
    return [...parsed].sort((a, b) => a.order - b.order);
  } catch {
    return DEFAULT_SLIDES;
  }
}

export async function saveHeroSlides(slides: HeroSlide[]): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  await put(DATA_PATH, JSON.stringify(slides, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

export async function uploadHeroImage(
  file: File
): Promise<{ url: string; pathname: string }> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  const { buffer, contentType, extension } = await optimizeImage(file, {
    maxWidth: 2400,
  });
  const stamp = Date.now().toString(36);
  const path = `hero/${stamp}_${sanitizeBasename(file.name)}.${extension}`;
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
    // best-effort
  }
}

export function makeHeroId(): string {
  return `h_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
