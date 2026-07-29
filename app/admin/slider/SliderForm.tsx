"use client";

import { useState, useTransition } from "react";
import type { SliderConfig } from "@/lib/slider";
import { updateSliderAction } from "./actions";

export default function SliderForm({ initial }: { initial: SliderConfig }) {
  const [beforePreview, setBeforePreview] = useState<string>(initial.beforeUrl);
  const [afterPreview, setAfterPreview] = useState<string>(initial.afterUrl);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, start] = useTransition();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        const fd = new FormData(e.currentTarget);
        start(async () => {
          try {
            await updateSliderAction(fd);
            setSuccess(true);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Kayıt başarısız.");
          }
        });
      }}
    >
      {error && <div className="admin-error">{error}</div>}
      {success && (
        <div className="admin-success">Slider güncellendi.</div>
      )}

      <div className="project-form-grid">
        <div className="admin-form-field">
          <label>Eski Hâl (Before) Görseli</label>
          <div className="thumb-preview" style={{ marginBottom: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={beforePreview} alt="Before" />
          </div>
          <input
            type="file"
            name="beforeImage"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setBeforePreview(URL.createObjectURL(f));
            }}
          />
          <div className="hint">
            Boş bırakırsan mevcut görsel korunur. Aynı bölgenin daha eski hâli.
          </div>
        </div>

        <div className="admin-form-field">
          <label>Yeni Hâl (After) Görseli</label>
          <div className="thumb-preview" style={{ marginBottom: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={afterPreview} alt="After" />
          </div>
          <input
            type="file"
            name="afterImage"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setAfterPreview(URL.createObjectURL(f));
            }}
          />
          <div className="hint">
            Boş bırakırsan mevcut görsel korunur. Aynı bölgenin bitmiş hâli.
          </div>
        </div>

        <div className="admin-form-field">
          <label>Eski Hâl Alt Metni</label>
          <input
            type="text"
            name="beforeAlt"
            defaultValue={initial.beforeAlt}
          />
        </div>
        <div className="admin-form-field">
          <label>Yeni Hâl Alt Metni</label>
          <input type="text" name="afterAlt" defaultValue={initial.afterAlt} />
        </div>

        <div className="admin-form-field full">
          <label>Konum Yazısı (görselin sağ altında görünür)</label>
          <input
            type="text"
            name="locationLabel"
            defaultValue={initial.locationLabel}
            placeholder="ör. Erzincan / Otlukbeli"
          />
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Kaydediliyor…" : "Slider'ı Kaydet"}
        </button>
      </div>
    </form>
  );
}
