import { put, list, del } from "@vercel/blob";
import { optimizeImage, sanitizeBasename } from "./image";

export type SliderConfig = {
  beforeUrl: string;
  beforePath?: string;
  beforeAlt: string;
  afterUrl: string;
  afterPath?: string;
  afterAlt: string;
  locationLabel: string;
};

const DATA_PATH = "data/slider.json";

const DEFAULT_CONFIG: SliderConfig = {
  beforeUrl: "/ba_before.jpeg",
  beforeAlt: "Proje Öncesi — Arazi Ölçüm Safhası",
  afterUrl: "/ba_after.jpeg",
  afterAlt: "Proje Sonrası — Tamamlanan Yol",
  locationLabel: "Erzincan / Otlukbeli",
};

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function getSliderConfig(): Promise<SliderConfig> {
  if (!isBlobConfigured()) return DEFAULT_CONFIG;
  try {
    const { blobs } = await list({ prefix: DATA_PATH, limit: 1 });
    const entry = blobs.find((b) => b.pathname === DATA_PATH);
    if (!entry) return DEFAULT_CONFIG;
    const res = await fetch(entry.url, { cache: "no-store" });
    if (!res.ok) return DEFAULT_CONFIG;
    const parsed = (await res.json()) as Partial<SliderConfig>;
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export async function saveSliderConfig(cfg: SliderConfig): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  await put(DATA_PATH, JSON.stringify(cfg, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

export async function uploadSliderImage(
  file: File,
  slot: "before" | "after"
): Promise<{ url: string; pathname: string }> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob yapılandırılmamış (BLOB_READ_WRITE_TOKEN eksik).");
  }
  const { buffer, contentType, extension } = await optimizeImage(file, {
    maxWidth: 2400,
  });
  const stamp = Date.now().toString(36);
  const path = `slider/${slot}_${stamp}_${sanitizeBasename(file.name)}.${extension}`;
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
