"use client";

import { useState } from "react";
import { signOutAction } from "@/app/dashboard/actions";
import AddEpisodesForm from "./AddEpisodesForm";
import NewProgramForm from "./NewProgramForm";
import NewSongForm from "./NewSongForm";

const TABS = [
  { key: "episodes", label: "إضافة حلقات" },
  { key: "program", label: "برنامج جديد" },
  { key: "song", label: "أغنية جديدة" },
];

export default function DashboardClient({ programs, userEmail }) {
  const [tab, setTab] = useState("episodes");

  return (
    <section className="section">
      <div className="container">
        <div className="dash-head reveal">
          <div>
            <h1 className="section-title">لوحة التحكم</h1>
            <p className="dash-user">{userEmail}</p>
          </div>
          <form action={signOutAction}>
            <button type="submit" className="btn btn-ghost">
              <i className="fa-solid fa-right-from-bracket" /> خروج
            </button>
          </form>
        </div>

        <div className="dash-tabs reveal">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`dash-tab${tab === t.key ? " active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="dash-card reveal">
          {tab === "episodes" && <AddEpisodesForm programs={programs} />}
          {tab === "program" && <NewProgramForm />}
          {tab === "song" && <NewSongForm />}
        </div>
      </div>
    </section>
  );
}
