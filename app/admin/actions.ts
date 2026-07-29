"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkCredentials,
  createSession,
  destroySession,
  isAuthenticated,
} from "@/lib/auth";
import {
  deleteBlobFile,
  FEATURED_LIMIT,
  getProjects,
  makeId,
  Project,
  ProjectTag,
  saveProjects,
  uploadProjectImage,
} from "@/lib/projects";

async function requireAuth() {
  if (!(await isAuthenticated())) {
    throw new Error("Yetkisiz.");
  }
}

function revalidateFrontend() {
  revalidatePath("/");
  revalidatePath("/projelerimiz");
}

export async function loginAction(
  _prev: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const user = String(formData.get("user") || "").trim();
  const pass = String(formData.get("pass") || "");
  if (!checkCredentials(user, pass)) {
    return { error: "Kullanıcı adı veya şifre hatalı." };
  }
  await createSession();
  const next = String(formData.get("next") || "/admin");
  redirect(next && next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

const VALID_TAGS: ProjectTag[] = ["yol", "harita", "drone"];

async function extractProjectFromFormData(
  formData: FormData,
  existing?: Project
): Promise<Omit<Project, "id" | "order">> {
  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const alt = String(formData.get("alt") || "").trim() || name;
  const tagRaw = String(formData.get("tag") || "");
  const tag: ProjectTag = (VALID_TAGS as string[]).includes(tagRaw)
    ? (tagRaw as ProjectTag)
    : "yol";
  const ongoing = formData.get("ongoing") === "on";

  if (!name || !category || !location) {
    throw new Error("Başlık, kategori ve konum zorunlu.");
  }

  const image = formData.get("image");
  let imgUrl = existing?.imgUrl || "";
  let imgPath = existing?.imgPath;

  if (image && image instanceof File && image.size > 0) {
    const uploaded = await uploadProjectImage(image);
    if (existing?.imgPath) await deleteBlobFile(existing.imgPath);
    imgUrl = uploaded.url;
    imgPath = uploaded.pathname;
  }

  if (!imgUrl) {
    throw new Error("Görsel gerekli.");
  }

  return { name, category, location, alt, tag, ongoing, imgUrl, imgPath };
}

export type ProjectActionResult = { error?: string };

export async function createProjectAction(
  formData: FormData
): Promise<ProjectActionResult> {
  try {
    await requireAuth();
    const projects = await getProjects();
    const data = await extractProjectFromFormData(formData);
    const order = projects.length
      ? Math.max(...projects.map((p) => p.order)) + 1
      : 0;
    const next: Project = { id: makeId(), order, ...data };
    await saveProjects([...projects, next]);
    revalidateFrontend();
    revalidatePath("/admin");
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Proje eklenemedi.",
    };
  }
  redirect("/admin");
}

export async function updateProjectAction(
  id: string,
  formData: FormData
): Promise<ProjectActionResult> {
  try {
    await requireAuth();
    const projects = await getProjects();
    const existing = projects.find((p) => p.id === id);
    if (!existing) throw new Error("Proje bulunamadı.");
    const data = await extractProjectFromFormData(formData, existing);
    const updated: Project = { ...existing, ...data };
    await saveProjects(projects.map((p) => (p.id === id ? updated : p)));
    revalidateFrontend();
    revalidatePath("/admin");
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Proje güncellenemedi.",
    };
  }
  redirect("/admin");
}

export async function deleteProjectAction(id: string): Promise<void> {
  await requireAuth();
  const projects = await getProjects();
  const existing = projects.find((p) => p.id === id);
  if (existing?.imgPath) await deleteBlobFile(existing.imgPath);
  await saveProjects(projects.filter((p) => p.id !== id));
  revalidateFrontend();
  revalidatePath("/admin");
}

export async function toggleFeaturedAction(
  id: string,
  next: boolean
): Promise<void> {
  await requireAuth();
  const projects = await getProjects();
  if (next) {
    const otherFeatured = projects.filter((p) => p.featured && p.id !== id).length;
    if (otherFeatured >= FEATURED_LIMIT) {
      throw new Error(
        `Ana sayfada en fazla ${FEATURED_LIMIT} proje seçebilirsin. Önce başka bir seçimi kaldır.`
      );
    }
  }
  const updated = projects.map((p) =>
    p.id === id ? { ...p, featured: next } : p
  );
  await saveProjects(updated);
  revalidateFrontend();
  revalidatePath("/admin");
}

export async function moveProjectAction(
  id: string,
  direction: "up" | "down"
): Promise<void> {
  await requireAuth();
  const projects = await getProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx < 0) return;
  const swapWith = direction === "up" ? idx - 1 : idx + 1;
  if (swapWith < 0 || swapWith >= projects.length) return;
  const a = projects[idx];
  const b = projects[swapWith];
  const swapped = projects.map((p) => {
    if (p.id === a.id) return { ...p, order: b.order };
    if (p.id === b.id) return { ...p, order: a.order };
    return p;
  });
  await saveProjects(swapped);
  revalidateFrontend();
  revalidatePath("/admin");
}
