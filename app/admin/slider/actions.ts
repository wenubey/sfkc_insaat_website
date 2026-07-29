"use server";

import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import {
  deleteBlobFile,
  getSliderConfig,
  saveSliderConfig,
  uploadSliderImage,
  type SliderConfig,
} from "@/lib/slider";

async function requireAuth() {
  if (!(await isAuthenticated())) throw new Error("Yetkisiz.");
}

export async function updateSliderAction(formData: FormData): Promise<void> {
  await requireAuth();
  const current = await getSliderConfig();
  const next: SliderConfig = { ...current };

  const locationLabel = String(formData.get("locationLabel") || "").trim();
  const beforeAlt = String(formData.get("beforeAlt") || "").trim();
  const afterAlt = String(formData.get("afterAlt") || "").trim();
  if (locationLabel) next.locationLabel = locationLabel;
  if (beforeAlt) next.beforeAlt = beforeAlt;
  if (afterAlt) next.afterAlt = afterAlt;

  const beforeFile = formData.get("beforeImage");
  if (beforeFile instanceof File && beforeFile.size > 0) {
    const uploaded = await uploadSliderImage(beforeFile, "before");
    if (current.beforePath) await deleteBlobFile(current.beforePath);
    next.beforeUrl = uploaded.url;
    next.beforePath = uploaded.pathname;
  }

  const afterFile = formData.get("afterImage");
  if (afterFile instanceof File && afterFile.size > 0) {
    const uploaded = await uploadSliderImage(afterFile, "after");
    if (current.afterPath) await deleteBlobFile(current.afterPath);
    next.afterUrl = uploaded.url;
    next.afterPath = uploaded.pathname;
  }

  await saveSliderConfig(next);
  revalidatePath("/");
  revalidatePath("/admin/slider");
}
