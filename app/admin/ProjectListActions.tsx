"use client";

import { useTransition } from "react";
import {
  deleteProjectAction,
  moveProjectAction,
  toggleFeaturedAction,
} from "./actions";

export function DeleteButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="admin-btn danger small"
      disabled={pending}
      onClick={() => {
        if (!confirm(`"${name}" projesini silmek istediğine emin misin?`)) return;
        start(async () => {
          await deleteProjectAction(id);
        });
      }}
    >
      {pending ? "…" : "Sil"}
    </button>
  );
}

export function FeaturedToggle({
  id,
  featured,
  disabled,
}: {
  id: string;
  featured: boolean;
  disabled?: boolean;
}) {
  const [pending, start] = useTransition();
  const isDisabled = pending || (disabled && !featured);
  const title = featured
    ? "Ana sayfada gösteriliyor — kaldırmak için tıkla"
    : disabled
    ? "Ana sayfada zaten 6 proje seçili"
    : "Ana sayfada göstermek için tıkla";
  return (
    <button
      type="button"
      className={`featured-toggle${featured ? " on" : ""}`}
      disabled={isDisabled}
      title={title}
      aria-pressed={featured}
      aria-label={featured ? "Ana sayfadan kaldır" : "Ana sayfada göster"}
      onClick={() =>
        start(async () => {
          try {
            await toggleFeaturedAction(id, !featured);
          } catch (err) {
            const msg = err instanceof Error ? err.message : "Bir hata oluştu.";
            alert(msg);
          }
        })
      }
    >
      <svg viewBox="0 0 24 24" fill={featured ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
      <span>{featured ? "Ana sayfada" : "Ana sayfaya ekle"}</span>
    </button>
  );
}

export function MoveButtons({
  id,
  isFirst,
  isLast,
}: {
  id: string;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [pending, start] = useTransition();
  return (
    <>
      <button
        type="button"
        className="admin-btn ghost small"
        disabled={isFirst || pending}
        onClick={() => start(() => moveProjectAction(id, "up"))}
        aria-label="Yukarı taşı"
      >
        ↑
      </button>
      <button
        type="button"
        className="admin-btn ghost small"
        disabled={isLast || pending}
        onClick={() => start(() => moveProjectAction(id, "down"))}
        aria-label="Aşağı taşı"
      >
        ↓
      </button>
    </>
  );
}
