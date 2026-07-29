"use client";

import { useState } from "react";
import ProjectForm from "./ProjectForm";

export default function AddProjectSection() {
  const [open, setOpen] = useState(false);
  return (
    <div className="admin-card">
      <div className="admin-card-row">
        <h2 style={{ margin: 0 }}>Yeni Proje Ekle</h2>
        <button
          type="button"
          className="admin-btn ghost small"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Kapat" : "Formu Aç"}
        </button>
      </div>
      {open && <ProjectForm mode="create" onDone={() => setOpen(false)} />}
    </div>
  );
}
