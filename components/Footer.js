import Image from "next/image";
import Link from "next/link";
import { socials } from "@/lib/content";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link href="/" className="nav-brand">
          <Image
            src="/radio-Mazboot-logo.png"
            alt="راديو مظبوط"
            className="nav-logo"
            width={42}
            height={42}
          />
          <span>راديو مظبوط</span>
        </Link>
        <p className="footer-tag">عيش الحياة مظبوط ✨</p>
        <div className="footer-socials">
          {socials.map((s) => (
            <a
              key={s.cls}
              href={s.href}
              aria-label={s.label}
              className={`social ${s.cls}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={s.icon} />
            </a>
          ))}
        </div>
        <p className="copy">© <Year /> راديو مظبوط — كل الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
