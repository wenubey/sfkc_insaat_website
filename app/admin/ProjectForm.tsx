"use client";

import { useState, useTransition } from "react";
import type { Project } from "@/lib/projects";
import { createProjectAction, updateProjectAction } from "./actions";

type Mode = { mode: "create" } | { mode: "edit"; project: Project };

export default function ProjectForm(props: Mode & { onDone?: () => void }) {
  const isEdit = props.mode === "edit";
  const initial = isEdit ? props.project : undefined;
  const [preview, setPreview] = useState<string | null>(initial?.imgUrl ?? null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        const fd = new FormData(e.currentTarget);
        start(async () => {
          try {
            const result = isEdit
              ? await updateProjectAction(initial!.id, fd)
              : await createProjectAction(fd);
            if (result?.error) {
              setError(result.error);
              return;
            }
            (e.target as HTMLFormElement).reset();
            setPreview(null);
            props.onDone?.();
          } catch (err) {
            setError(err instanceof Error ? err.message : "Kayıt başarısız.");
          }
        });
      }}
    >
      {error && <div className="admin-error">{error}</div>}

      <div className="project-form-grid">
        <div className="admin-form-field full">
          <label>Görsel</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            required={!isEdit}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
          {preview && (
            <div className="thumb-preview" style={{ marginTop: 10 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Önizleme" />
            </div>
          )}
          {isEdit && (
            <div className="hint">
              Yeni görsel seçmezseniz mevcut görsel korunur.
            </div>
          )}
        </div>

        <div className="admin-form-field">
          <label>Proje Adı</label>
          <input type="text" name="name" defaultValue={initial?.name} required />
        </div>
        <div className="admin-form-field">
          <label>Konum</label>
          <input type="text" name="location" defaultValue={initial?.location} required />
        </div>

        <div className="admin-form-field">
          <label>Kategori (rozet metni)</label>
          <input
            type="text"
            name="category"
            defaultValue={initial?.category}
            placeholder="ör. Yol & Altyapı"
            required
          />
        </div>
        <div className="admin-form-field">
          <label>Filtre Etiketi</label>
          <select name="tag" defaultValue={initial?.tag ?? "yol"} required>
            <option value="yol">Yol & Altyapı</option>
            <option value="harita">Harita & İmar</option>
            <option value="drone">Drone Ölçüm</option>
          </select>
          <div className="hint">Filtre butonlarında hangi grupta görünecek.</div>
        </div>

        <div className="admin-form-field full">
          <label>Görsel Alt Metni (SEO/erişilebilirlik)</label>
          <input
            type="text"
            name="alt"
            defaultValue={initial?.alt}
            placeholder="Boş bırakılırsa proje adı kullanılır"
          />
        </div>

        <div className="admin-form-field full">
          <label className="checkbox-row">
            <input
              type="checkbox"
              name="ongoing"
              defaultChecked={initial?.ongoing ?? false}
            />
            Bu proje devam ediyor (turuncu rozet)
          </label>
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Kaydediliyor…" : isEdit ? "Değişiklikleri Kaydet" : "Proje Ekle"}
        </button>
      </div>
    </form>
  );
}
