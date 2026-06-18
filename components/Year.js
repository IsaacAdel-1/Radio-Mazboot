"use client";

import { useEffect, useState } from "react";

/* بيعرض السنة الحالية وقت العرض في المتصفح (مش وقت الـ build) */
export default function Year() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
