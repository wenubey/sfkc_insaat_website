"use client";

import { useRef, useState, useTransition } from "react";
import type { HeroSlide } from "@/lib/hero";
import {
  addHeroSlideAction,
  deleteHeroSlideAction,
  moveHeroSlideAction,
  replaceHeroSlideAction,
  resetHeroToDefaultsAction,
  updateHeroAltAction,
} from "./actions";

function ResetDefaultsButton() {
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  return (
    <div>
      {err && <div className="admin-error" style={{ marginBottom: 6 }}>{err}</div>}
      <button
        type="button"
        className="admin-btn ghost small"
        disabled={pending}
        onClick={() => {
          if (
            !confirm(
              "Tüm mevcut hero slaytları silinecek ve varsayılan slaytlar geri yüklenecek. Devam?"
            )
          )
            return;
          setErr(null);
          start(async () => {
            try {
              await resetHeroToDefaultsAction();
            } catch (e) {
              setErr(e instanceof Error ? e.message : "Sıfırlama başarısız.");
            }
          });
        }}
      >
        {pending ? "Sıfırlanıyor…" : "Varsayılanlara Sıfırla"}
      </button>
    </div>
  );
}

function AddSlideForm() {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        const fd = new FormData(e.currentTarget);
        start(async () => {
          try {
            await addHeroSlideAction(fd);
            formRef.current?.reset();
            setPreview(null);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Ekleme başarısız.");
          }
        });
      }}
    >
      {error && <div className="admin-error">{error}</div>}
      <div className="project-form-grid">
        <div className="admin-form-field full">
          <label>Yeni Hero Görseli</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            required
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
          {preview && (
            <div
              className="thumb-preview"
              style={{ marginTop: 10, maxWidth: 400, aspectRatio: "16 / 9" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Önizleme" />
            </div>
          )}
          <div className="hint">
            Hero için önerilen boyut: en az 1920×1080 piksel, yatay.
          </div>
        </div>
        <div className="admin-form-field full">
          <label>Alt Metin (opsiyonel)</label>
          <input type="text" name="alt" placeholder="ör. Ordu Mesudiye yolu" />
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Yükleniyor…" : "Slayt Ekle"}
        </button>
      </div>
    </form>
  );
}

function SlideRow({
  slide,
  isFirst,
  isLast,
}: {
  slide: HeroSlide;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [alt, setAlt] = useState(slide.alt);
  const [replacePreview, setReplacePreview] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const replaceInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="admin-card" style={{ marginTop: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 }}>
        <div
          className="thumb-preview"
          style={{ maxWidth: 220, aspectRatio: "16 / 9" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={replacePreview ?? slide.url} alt={slide.alt} />
        </div>

        <div>
          {err && <div className="admin-error">{err}</div>}
          {msg && <div className="admin-success">{msg}</div>}

          <div className="admin-form-field">
            <label>Alt Metin</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                type="button"
                className="admin-btn ghost small"
                disabled={pending || alt === slide.alt}
                onClick={() => {
                  setErr(null);
                  setMsg(null);
                  start(async () => {
                    try {
                      await updateHeroAltAction(slide.id, alt);
                      setMsg("Alt metin güncellendi.");
                    } catch (e) {
                      setErr(e instanceof Error ? e.message : "Hata.");
                    }
                  });
                }}
              >
                Kaydet
              </button>
            </div>
          </div>

          <div className="admin-form-field">
            <label>Görseli Değiştir</label>
            <input
              ref={replaceInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                setReplacePreview(URL.createObjectURL(f));
                setErr(null);
                setMsg(null);
                const fd = new FormData();
                fd.append("image", f);
                start(async () => {
                  try {
                    await replaceHeroSlideAction(slide.id, fd);
                    setMsg("Görsel değiştirildi.");
                    if (replaceInputRef.current) replaceInputRef.current.value = "";
                  } catch (e) {
                    setErr(e instanceof Error ? e.message : "Hata.");
                    setReplacePreview(null);
                  }
                });
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
            <button
              type="button"
              className="admin-btn ghost small"
              disabled={isFirst || pending}
              onClick={() =>
                start(() => moveHeroSlideAction(slide.id, "up"))
              }
            >
              ↑ Yukarı
            </button>
            <button
              type="button"
              className="admin-btn ghost small"
              disabled={isLast || pending}
              onClick={() =>
                start(() => moveHeroSlideAction(slide.id, "down"))
              }
            >
              ↓ Aşağı
            </button>
            <button
              type="button"
              className="admin-btn danger small"
              disabled={pending}
              onClick={() => {
                if (!confirm("Bu slaytı silmek istediğine emin misin?")) return;
                setErr(null);
                start(async () => {
                  try {
                    await deleteHeroSlideAction(slide.id);
                  } catch (e) {
                    setErr(e instanceof Error ? e.message : "Silme başarısız.");
                  }
                });
              }}
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroAdminClient({ slides }: { slides: HeroSlide[] }) {
  return (
    <>
      <div className="admin-card">
        <div className="admin-card-row">
          <h2 style={{ margin: 0 }}>Yeni Slayt Ekle</h2>
          <ResetDefaultsButton />
        </div>
        <AddSlideForm />
      </div>

      <div className="admin-card" style={{ marginTop: 20, padding: 0, background: "transparent", border: "none", boxShadow: "none" }}>
        <h2 style={{ padding: "0 4px 6px" }}>
          Mevcut Slaytlar ({slides.length})
        </h2>
        {slides.length === 0 ? (
          <p style={{ color: "#6b6f8a" }}>Henüz slayt yok.</p>
        ) : (
          slides.map((s, i) => (
            <SlideRow
              key={s.id}
              slide={s}
              isFirst={i === 0}
              isLast={i === slides.length - 1}
            />
          ))
        )}
      </div>
    </>
  );
}
