"use server";

import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import { list, del } from "@vercel/blob";
import {
  deleteBlobFile,
  getHeroSlides,
  makeHeroId,
  saveHeroSlides,
  uploadHeroImage,
  type HeroSlide,
} from "@/lib/hero";

async function requireAuth() {
  if (!(await isAuthenticated())) throw new Error("Yetkisiz.");
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin/hero");
}

export async function addHeroSlideAction(formData: FormData): Promise<void> {
  await requireAuth();
  const file = formData.get("image");
  const alt = String(formData.get("alt") || "").trim();
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Görsel gerekli.");
  }
  const uploaded = await uploadHeroImage(file);
  const slides = await getHeroSlides();
  const order = slides.length ? Math.max(...slides.map((s) => s.order)) + 1 : 0;
  const next: HeroSlide = {
    id: makeHeroId(),
    url: uploaded.url,
    path: uploaded.pathname,
    alt: alt || "Hero görseli",
    order,
  };
  await saveHeroSlides([...slides, next]);
  revalidateAll();
}

export async function updateHeroAltAction(
  id: string,
  alt: string
): Promise<void> {
  await requireAuth();
  const slides = await getHeroSlides();
  await saveHeroSlides(
    slides.map((s) => (s.id === id ? { ...s, alt: alt.trim() || s.alt } : s))
  );
  revalidateAll();
}

export async function replaceHeroSlideAction(
  id: string,
  formData: FormData
): Promise<void> {
  await requireAuth();
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Görsel gerekli.");
  }
  const slides = await getHeroSlides();
  const existing = slides.find((s) => s.id === id);
  if (!existing) throw new Error("Slayt bulunamadı.");
  const uploaded = await uploadHeroImage(file);
  if (existing.path) await deleteBlobFile(existing.path);
  await saveHeroSlides(
    slides.map((s) =>
      s.id === id ? { ...s, url: uploaded.url, path: uploaded.pathname } : s
    )
  );
  revalidateAll();
}

export async function deleteHeroSlideAction(id: string): Promise<void> {
  await requireAuth();
  const slides = await getHeroSlides();
  if (slides.length <= 1) {
    throw new Error("En az bir hero görseli kalmalı.");
  }
  const existing = slides.find((s) => s.id === id);
  if (existing?.path) await deleteBlobFile(existing.path);
  await saveHeroSlides(slides.filter((s) => s.id !== id));
  revalidateAll();
}

export async function resetHeroToDefaultsAction(): Promise<void> {
  await requireAuth();
  const current = await getHeroSlides();
  for (const s of current) {
    if (s.path) await deleteBlobFile(s.path);
  }
  const { blobs } = await list({ prefix: "data/hero.json", limit: 5 });
  for (const b of blobs) {
    if (b.pathname === "data/hero.json") {
      try {
        await del(b.url);
      } catch {
        // ignore
      }
    }
  }
  revalidateAll();
}

export async function moveHeroSlideAction(
  id: string,
  direction: "up" | "down"
): Promise<void> {
  await requireAuth();
  const slides = await getHeroSlides();
  const idx = slides.findIndex((s) => s.id === id);
  if (idx < 0) return;
  const swapWith = direction === "up" ? idx - 1 : idx + 1;
  if (swapWith < 0 || swapWith >= slides.length) return;
  const a = slides[idx];
  const b = slides[swapWith];
  const swapped = slides.map((s) => {
    if (s.id === a.id) return { ...s, order: b.order };
    if (s.id === b.id) return { ...s, order: a.order };
    return s;
  });
  await saveHeroSlides(swapped);
  revalidateAll();
}
