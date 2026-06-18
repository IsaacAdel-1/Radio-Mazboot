import { describe, it, expect } from "vitest";
import { createPublicClient } from "./data/supabase.js";

/* اختبارات سلامة البيانات الجاية من Supabase (قراءة فقط).
   بتتخطّى لو متغيرات البيئة مش موجودة (مثلاً في CI من غير أسرار). */
const hasEnv =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const isYouTubeId = (id) => typeof id === "string" && id.length === 11;

describe.skipIf(!hasEnv)("سلامة بيانات Supabase", () => {
  const supabase = createPublicClient();

  it("الـ slugs مفيهاش تكرار وفيه برامج", async () => {
    const { data, error } = await supabase.from("programs").select("slug");
    expect(error).toBeNull();
    expect(data.length).toBeGreaterThan(0);
    const slugs = data.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("فيه برنامج featured واحد على الأقل", async () => {
    const { data, error } = await supabase
      .from("programs")
      .select("slug")
      .eq("featured", true);
    expect(error).toBeNull();
    expect(data.length).toBeGreaterThanOrEqual(1);
  });

  it("كل youtube_id في الحلقات طوله 11 حرف", async () => {
    const { data, error } = await supabase.from("episodes").select("youtube_id");
    expect(error).toBeNull();
    for (const e of data) {
      expect(isYouTubeId(e.youtube_id), e.youtube_id).toBe(true);
    }
  });

  it("كل youtube_id في الأغاني طوله 11 حرف", async () => {
    const { data, error } = await supabase.from("songs").select("youtube_id");
    expect(error).toBeNull();
    for (const s of data) {
      expect(isYouTubeId(s.youtube_id), s.youtube_id).toBe(true);
    }
  });
});
