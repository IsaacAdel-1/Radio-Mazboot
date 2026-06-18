"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import YouTubeEmbed from "./YouTubeEmbed";

export default function SongsPlayer({ songs }) {
  const playerRef = useRef(null);
  const [active, setActive] = useState(null); // مفيش أغنية مختارة في البداية
  const [touched, setTouched] = useState(false);

  // تطبيق ?play=<id> بعد الـ mount (من غير useSearchParams عشان الصفحة تفضل تشتغل وقت التنقّل)
  useEffect(() => {
    if (!songs || songs.length === 0) return;
    const playId = new URLSearchParams(window.location.search).get("play");
    if (!playId) return;
    const found = songs.find((s) => s.id === playId);
    if (found) {
      setActive(found);
      setTouched(true);
    }
  }, [songs]);

  // لما تتحدّد أغنية، ننزل للمشغّل
  useEffect(() => {
    if (active) {
      playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [active]);

  if (!songs || songs.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <p className="section-desc" style={{ textAlign: "center" }}>
            مفيش أغاني متاحة دلوقتي 🎵
          </p>
        </div>
      </section>
    );
  }

  const play = (song) => {
    setActive(song);
    setTouched(true);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">الأغاني</span>
          <h1 className="section-title">
            أغاني <span className="grad-text">مظبوط</span>
          </h1>
          <p className="section-desc">دوس على أي أغنية واسمعها على طول من يوتيوب.</p>
        </div>

        {/* المشغّل يظهر بس لما تختار أغنية */}
        {active ? (
          <div className="song-player reveal" ref={playerRef}>
            <YouTubeEmbed id={active.youtubeId} title={active.title} autoplay={touched} />
            <div className="player-now">
              <h2>{active.title}</h2>
              {active.artist ? (
                <span>
                  <i className="fa-solid fa-music" /> {active.artist}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="songs-grid">
          {songs.map((s) => (
            <button
              key={s.id}
              className={`song-card${active && s.id === active.id ? " active" : ""}`}
              onClick={() => play(s)}
            >
              <span className="song-cover">
                <Image src={s.cover} alt={s.title} width={300} height={300} />
                <span className="song-play">
                  <i className="fa-solid fa-play" />
                </span>
              </span>
              <span className="song-meta">
                <span className="song-title">{s.title}</span>
                {s.artist ? <span className="song-artist">{s.artist}</span> : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
