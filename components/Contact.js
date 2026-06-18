"use client";

import { useState } from "react";
import { socials, messengerUrl } from "@/lib/content";

export default function Contact() {
  const [note, setNote] = useState({ text: "", type: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.msg.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !msg || !emailOk) {
      setNote({ text: "اكتب بياناتك صح علشان توصلنا 🙏", type: "err" });
      return;
    }

    const text = `السلام عليكم، أنا ${name} 👋\n\n${msg}\n\nالإيميل بتاعي: ${email}`;

    // نفتح الماسنجر فورًا (جوة ضغطة المستخدم) عشان المتصفح ما يمنعهوش كـ popup
    window.open(messengerUrl, "_blank", "noopener,noreferrer");

    const finish = (copied) => {
      setNote({
        text: copied
          ? "فتحنا الماسنجر! رسالتك اتنسخت — الزقها (Ctrl+V) وابعتها ❤️"
          : "فتحنا الماسنجر! اكتب رسالتك هناك وابعتها ❤️",
        type: "ok",
      });
      form.reset();
      setTimeout(() => setNote({ text: "", type: "" }), 7000);
    };

    // ننسخ الرسالة بعدها (لو المتصفح سمح)
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => finish(true))
        .catch(() => finish(false));
    } else {
      finish(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-text">
            <span className="eyebrow">محتاج تفضفض؟</span>
            <h2 className="section-title">
              عندك سؤال؟ <span className="grad-text">احنا سامعينك</span>
            </h2>
            <p className="section-desc">
              اكتبلنا اللي جواك، اقترح برنامج، أو بس قول صباح الخير. كله بيوصلنا فعلاً.
            </p>
            <div className="contact-socials">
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
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <input type="text" id="name" name="name" required placeholder=" " />
              <label htmlFor="name">اسمك</label>
            </div>
            <div className="field">
              <input type="email" id="email" name="email" required placeholder=" " />
              <label htmlFor="email">إيميلك</label>
            </div>
            <div className="field">
              <textarea id="msg" name="msg" rows="4" required placeholder=" " />
              <label htmlFor="msg">قول اللي جواك..</label>
            </div>
            <button type="submit" className="btn btn-primary full">
              <i className="fa-brands fa-facebook-messenger" /> ابعت على ماسنجر
            </button>
            <p className={`form-note ${note.type}`}>{note.text}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
