import Image from "next/image";
import { platforms, socials } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <div className="hero-badge reveal">
          <span className="pulse-dot" />
          بنبثّ دلوقتي على الهوا
        </div>

        <div className="vinyl-wrap reveal">
          <div className="vinyl-glow" />
          <Image
            src="/radio-Mazboot-logo.png"
            alt="لوجو راديو مظبوط"
            className="vinyl"
            id="vinyl"
            width={200}
            height={200}
            priority
          />
        </div>

        <h1 className="hero-title reveal">
          راديو <span className="grad-text">مظبوط</span>
        </h1>

        <p className="hero-sub reveal">
          معمول مخصوص علشان يساعدك تعيش الحياة مظبوط بكل اللي فيها.
          <br />
          <strong>اسمع، شوف، فضفض.</strong>
        </p>

        {/* ---------- أيقونات السوشيال ---------- */}
        <div className="top-socials reveal">
          {socials.map((s) => (
            <a
              key={s.cls}
              href={s.href}
              aria-label={s.label}
              className={s.cls}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={s.icon} />
            </a>
          ))}
        </div>

        {/* ---------- قائمة المنصات (Linktree style) ---------- */}
        <div className="link-list reveal" id="listen">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className="link-btn"
              style={{ "--brand": p.brand }}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-ico">
                <i className={p.icon} />
              </span>
              <span className="link-name">
                {p.name} <span className="link-sub">{p.sub}</span>
              </span>
            </a>
          ))}

          <a href="#contact" className="link-btn link-btn-plain">
            <span className="link-name">عندي سؤال؟ محتاج أفضفض</span>
          </a>
        </div>
      </div>

      <a href="#programs-preview" className="scroll-cue" aria-label="انزل تحت">
        <span />
      </a>
    </section>
  );
}
