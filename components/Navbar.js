"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/programs", label: "البرامج" },
  { href: "/songs", label: "الأغاني" },
  { href: "/#listen", label: "اسمعنا" },
  { href: "/#about", label: "عننا" },
  { href: "/#contact", label: "فضفض" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="container nav-inner">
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

        <nav className={`nav-links${open ? " open" : ""}`} id="navLinks">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={closeMenu}>
              {l.label}
            </Link>
          ))}
          <Link href="/programs" className="btn-mini" onClick={closeMenu}>
            شغّل دلوقتي
          </Link>
        </nav>

        <button
          className={`nav-toggle${open ? " open" : ""}`}
          aria-label="القائمة"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
