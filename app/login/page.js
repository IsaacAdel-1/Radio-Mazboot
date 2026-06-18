"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createBrowserSupabase } from "@/lib/data/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createBrowserSupabase();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError("الإيميل أو الباسوورد غلط");
      return;
    }
    router.refresh();
    router.push("/dashboard");
  };

  return (
    <main className="page auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <Image
          src="/radio-Mazboot-logo.png"
          alt="راديو مظبوط"
          width={64}
          height={64}
          className="auth-logo"
        />
        <h1>لوحة تحكم مظبوط</h1>
        <p className="auth-sub">سجّل دخولك عشان تدير المحتوى</p>

        <label className="dash-label">
          الإيميل
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className="dash-input"
          />
        </label>

        <label className="dash-label">
          الباسوورد
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="dash-input"
          />
        </label>

        <button type="submit" className="btn btn-primary full" disabled={loading}>
          {loading ? "جارٍ الدخول..." : "دخول"}
        </button>

        {error ? <p className="dash-note err">{error}</p> : null}
      </form>
    </main>
  );
}
