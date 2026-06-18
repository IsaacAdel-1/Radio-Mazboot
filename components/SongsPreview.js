import Link from "next/link";
import ContentCard from "./ContentCard";
import { getSongs } from "@/lib/data/songs";

export default async function SongsPreview() {
  const featured = (await getSongs()).slice(0, 3);
  return (
    <section className="section" id="songs-preview">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">الموسيقى</span>
          <h2 className="section-title">
            أغاني <span className="grad-text">على مزاجك</span>
          </h2>
          <p className="section-desc">دوس على أي أغنية واسمعها على طول من جوة الموقع.</p>
        </div>

        <div className="shows-grid">
          {featured.map((s) => (
            <ContentCard
              key={s.id}
              href={`/songs?play=${s.id}`}
              cover={s.cover}
              title={s.title}
              subtitle={s.artist}
              buttonText="استمع الآن"
              ariaLabel={`استمع لأغنية ${s.title}`}
              badgeIcon="fa-music"
              c1="#7B2FF7"
              c2="#F73DA1"
            />
          ))}
        </div>

        <div className="more-row reveal">
          <Link href="/songs" className="btn btn-primary">
            المزيد من الأغاني <i className="fa-solid fa-arrow-left" />
          </Link>
        </div>
      </div>
    </section>
  );
}
