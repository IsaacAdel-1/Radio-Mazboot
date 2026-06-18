import Image from "next/image";
import Link from "next/link";

/* كارت موحّد للأغاني والبرامج — نص الزرار بييجي كـ prop */
export default function ContentCard({
  href,
  cover,
  title,
  subtitle,
  buttonText,
  ariaLabel,
  badgeIcon = "fa-play",
  meta,
  c1 = "#7B2FF7",
  c2 = "#F73DA1",
}) {
  return (
    <Link
      href={href}
      className="content-card reveal"
      style={{ "--c1": c1, "--c2": c2 }}
      data-tilt
      aria-label={ariaLabel}
    >
      <div className="cc-cover">
        <Image src={cover} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" />
        <span className="cc-badge">
          <i className={`fa-solid ${badgeIcon}`} />
        </span>
        {meta ? <span className="cc-meta">{meta}</span> : null}

        <span className="cc-overlay" aria-hidden="true" />
        <span className="cc-btn">
          <i className="fa-solid fa-play" /> {buttonText}
        </span>
      </div>

      <div className="cc-body">
        <div className="cc-text">
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </div>
    </Link>
  );
}
