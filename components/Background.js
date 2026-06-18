"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const notesRef = useRef(null);

  useEffect(() => {
    const notesWrap = notesRef.current;
    if (!notesWrap) return;
    const icons = ["fa-music", "fa-headphones", "fa-compact-disc", "fa-microphone"];
    const count = window.innerWidth < 600 ? 8 : 16;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("i");
      el.className = "fa-solid " + icons[i % icons.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.fontSize = 14 + Math.random() * 26 + "px";
      el.style.animationDuration = 14 + Math.random() * 16 + "s";
      el.style.animationDelay = -Math.random() * 20 + "s";
      notesWrap.appendChild(el);
    }
    return () => {
      notesWrap.innerHTML = "";
    };
  }, []);

  return (
    <div className="bg-mesh" aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <div className="bg-notes" ref={notesRef} />
    </div>
  );
}
