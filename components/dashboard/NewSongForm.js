"use client";

import { useActionState } from "react";
import { addSongAction } from "@/app/dashboard/actions";

const initial = { ok: null, message: "" };

export default function NewSongForm() {
  const [state, action, pending] = useActionState(addSongAction, initial);

  return (
    <form action={action} className="dash-form">
      <label className="dash-label">
        اسم الأغنية
        <input name="title" type="text" required maxLength={200} className="dash-input" />
      </label>

      <label className="dash-label">
        اسم الفنان (اختياري)
        <input name="artist" type="text" maxLength={200} className="dash-input" />
      </label>

      <label className="dash-label">
        لينك اليوتيوب
        <input
          name="link"
          type="text"
          required
          className="dash-input"
          placeholder="https://www.youtube.com/watch?v=..."
        />
      </label>

      <button type="submit" className="btn btn-primary full" disabled={pending}>
        {pending ? "جارٍ الإضافة..." : "إضافة الأغنية"}
      </button>

      {state.message ? (
        <p className={`dash-note ${state.ok ? "ok" : "err"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
