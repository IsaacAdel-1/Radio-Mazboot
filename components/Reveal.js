"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const $$ = (s, c = document) => [...c.querySelectorAll(s)];

export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    /* ---------- Reveal on scroll ---------- */
    const revealEls = $$(".reveal");

    // متصفح قديم مش بيدعم IntersectionObserver → نظهّر كل حاجة على طول
    if (typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.classList.add("in"));
      $$(".stat-num").forEach((el) => {
        el.textContent = el.dataset.count;
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("in"), (i % 4) * 80);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    /* ---------- Animated counters ---------- */
    const statIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = +el.dataset.count;
          const dur = 1600;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          statIO.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    $$(".stat-num").forEach((s) => statIO.observe(s));

    /* ---------- Equalizer random heights ---------- */
    $$(".equalizer span").forEach((bar) => {
      bar.style.height = 12 + Math.random() * 30 + "px";
    });

    /* ---------- Tilt effect ---------- */
    const hasHover = window.matchMedia("(hover: hover)").matches;
    const tiltCards = $$("[data-tilt]");
    const onMove = (card) => (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-py * 7}deg) rotateY(${
        px * 7
      }deg)`;
    };
    const handlers = [];
    if (hasHover) {
      tiltCards.forEach((card) => {
        const move = onMove(card);
        const leave = () => {
          card.style.transform = "";
        };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        handlers.push({ card, move, leave });
      });
    }

    return () => {
      io.disconnect();
      statIO.disconnect();
      handlers.forEach(({ card, move, leave }) => {
        card.removeEventListener("mousemove", move);
        card.removeEventListener("mouseleave", leave);
      });
    };
  }, [pathname]);

  return null;
}
