"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import YouTubeEmbed from "./YouTubeEmbed";

export default function ProgramPlayer({ program }) {
  const playerRef = useRef(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const ep = program.episodes[active];

  const select = (i) => {
    setActive(i);
    setTouched(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="section">
      <div className="container">
        <Link href="/programs" className="back-link">
          <i className="fa-solid fa-arrow-right" /> كل البرامج
        </Link>

        <div className="program-head reveal">
          <span className="eyebrow">برنامج</span>
          <h1 className="section-title">{program.title}</h1>
          <p className="section-desc">{program.desc}</p>
        </div>

        <div className="player-layout">
          <div className="player-main reveal" ref={playerRef}>
            <YouTubeEmbed id={ep.youtubeId} title={ep.title} autoplay={touched} />
            <div className="player-now">
              <h2>{ep.title}</h2>
              <span>
                <i className="fa-solid fa-clock" /> {ep.duration}
              </span>
            </div>
          </div>

          <div className="episode-list reveal">
            <h3 className="episode-list-title">
              الحلقات <span>({program.episodes.length})</span>
            </h3>
            {program.episodes.map((e, i) => (
              <button
                key={e.id}
                className={`episode-item${i === active ? " active" : ""}`}
                onClick={() => select(i)}
              >
                <span className="episode-thumb">
                  <Image
                    src={`https://i.ytimg.com/vi/${e.youtubeId}/hqdefault.jpg`}
                    alt={e.title}
                    width={120}
                    height={68}
                  />
                  <span className="episode-play">
                    <i className="fa-solid fa-play" />
                  </span>
                </span>
                <span className="episode-meta">
                  <span className="episode-name">{e.title}</span>
                  <span className="episode-dur">{e.duration}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
