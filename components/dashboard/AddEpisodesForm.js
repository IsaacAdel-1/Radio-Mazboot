"use client";

import { useActionState } from "react";
import { addEpisodesAction } from "@/app/dashboard/actions";

const initial = { ok: null, message: "" };

export default function AddEpisodesForm({ programs }) {
  const [state, action, pending] = useActionState(addEpisodesAction, initial);

  return (
    <form action={action} className="dash-form">
      <label className="dash-label">
        البرنامج
        <select name="programId" required defaultValue="" className="dash-input">
          <option value="" disabled>
            — اختار البرنامج —
          </option>
          {programs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </label>

      <label className="dash-label">
        لينكات اليوتيوب (لينك في كل سطر)
        <textarea
          name="links"
          rows={5}
          required
          className="dash-input"
          placeholder="https://www.youtube.com/watch?v=...&#10;https://youtu.be/..."
        />
      </label>

      <button type="submit" className="btn btn-primary full" disabled={pending}>
        {pending ? "جارٍ الإضافة..." : "إضافة الحلقات"}
      </button>

      {state.message ? (
        <p className={`dash-note ${state.ok ? "ok" : "err"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
