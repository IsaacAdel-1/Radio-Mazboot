import Link from "next/link";
import ContentCard from "./ContentCard";
import { getFeaturedPrograms } from "@/lib/data/programs";

export default async function ProgramsPreview() {
  const featured = await getFeaturedPrograms();
  return (
    <section className="section shows" id="programs-preview">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">البرامج</span>
          <h2 className="section-title">
            برامج <span className="grad-text">تظبط يومك</span>
          </h2>
          <p className="section-desc">لكل وقت في يومك برنامج على مزاجك.</p>
        </div>

        <div className="shows-grid">
          {featured.map((s) => (
            <ContentCard
              key={s.slug}
              href={`/programs/${s.slug}`}
              cover={s.cover}
              title={s.title}
              subtitle={s.desc}
              buttonText="شاهد الحلقات"
              ariaLabel={`شاهد حلقات برنامج ${s.title}`}
              badgeIcon={s.badge}
              meta={`${s.episodes.length} حلقة`}
              c1={s.c1}
              c2={s.c2}
            />
          ))}
        </div>

        <div className="more-row reveal">
          <Link href="/programs" className="btn btn-primary">
            المزيد من البرامج <i className="fa-solid fa-arrow-left" />
          </Link>
        </div>
      </div>
    </section>
  );
}
