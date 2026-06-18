import Link from "next/link";
import Image from "next/image";
import { getPrograms } from "@/lib/data/programs";

export const dynamic = "force-static";

export const metadata = {
  title: "كل البرامج",
  description: "كل برامج راديو مظبوط — اختار البرنامج وادخل اسمع الحلقات من يوتيوب.",
  alternates: { canonical: "/programs" },
  openGraph: {
    title: "كل البرامج | راديو مظبوط",
    description: "كل برامج راديو مظبوط — اختار البرنامج وادخل اسمع الحلقات من يوتيوب.",
    url: "/programs",
    type: "website",
  },
};

export default async function ProgramsPage() {
  const programs = await getPrograms();
  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">البرامج</span>
            <h1 className="section-title">
              كل <span className="grad-text">برامج مظبوط</span>
            </h1>
            <p className="section-desc">اختار البرنامج وادخل اسمع الحلقات على طول.</p>
          </div>

          <div className="shows-grid">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/programs/${p.slug}`}
                className="show-card reveal"
                data-tilt
              >
                <div className="show-cover" style={{ "--c1": p.c1, "--c2": p.c2 }}>
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="show-badge">
                    <i className={`fa-solid ${p.badge}`} />
                  </span>
                  <span className="show-time">{p.episodes.length} حلقة</span>
                </div>
                <div className="show-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <span className="show-play">
                    <i className="fa-solid fa-list-ul" /> {p.episodes.length} حلقة
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
