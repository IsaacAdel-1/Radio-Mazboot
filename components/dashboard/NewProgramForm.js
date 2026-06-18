"use client";

import { useActionState } from "react";
import { createProgramAction } from "@/app/dashboard/actions";

const initial = { ok: null, message: "" };

export default function NewProgramForm() {
  const [state, action, pending] = useActionState(createProgramAction, initial);

  return (
    <form action={action} className="dash-form">
      <label className="dash-label">
        اسم البرنامج
        <input name="title" type="text" required maxLength={200} className="dash-input" />
      </label>

      <label className="dash-label">
        الوصف (اختياري)
        <textarea name="description" rows={3} maxLength={2000} className="dash-input" />
      </label>

      <label className="dash-label">
        صورة البرنامج (thumbnail)
        <input
          name="thumbnail"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="dash-input dash-file"
        />
      </label>

      <button type="submit" className="btn btn-primary full" disabled={pending}>
        {pending ? "جارٍ الإنشاء..." : "إنشاء البرنامج"}
      </button>

      {state.message ? (
        <p className={`dash-note ${state.ok ? "ok" : "err"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
