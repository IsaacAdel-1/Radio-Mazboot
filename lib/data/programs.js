import { cache } from "react";
import { createPublicClient } from "./supabase.js";

/* ثوابت العرض (ألوان وأيقونة الكارت) — تُشتق من ترتيب البرنامج للحفاظ على نفس الشكل القديم */
const palette = [
  ["#FF8A3D", "#FF5277"],
  ["#7B2FF7", "#F73DA1"],
  ["#1F1147", "#7B2FF7"],
  ["#E1306C", "#FFD24C"],
  ["#1DB954", "#1F8A4C"],
  ["#FF5500", "#FF8A3D"],
  ["#2E86FF", "#7B2FF7"],
];
const badges = [
  "fa-play",
  "fa-microphone-lines",
  "fa-headphones",
  "fa-podcast",
  "fa-music",
  "fa-comment-dots",
  "fa-heart",
];

/* تحويل صف قاعدة البيانات للشكل اللي الواجهة بتستخدمه */
function mapProgram(row, index = 0) {
  const [c1, c2] = palette[index % palette.length];
  const episodes = (row.episodes ?? [])
    .slice()
    .sort((a, b) => (a.episode_number ?? 0) - (b.episode_number ?? 0))
    .map((e) => ({
      id: e.id,
      title: e.title,
      youtubeId: e.youtube_id,
      duration: e.duration,
    }));
  return {
    slug: row.slug,
    title: row.title,
    desc: row.description,
    featured: row.featured,
    cover: row.thumbnail,
    c1,
    c2,
    badge: badges[index % badges.length],
    episodes,
    count: episodes.length,
  };
}

async function fetchPrograms() {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("programs")
    .select("*, episodes(*)")
    .order("created_at", { ascending: true });
  if (error) throw new Error(`getPrograms: ${error.message}`);
  return (data ?? []).map((row, i) => mapProgram(row, i));
}

/* كل البرامج (مع حلقاتها) — cache() بتمنع تكرار النداء في نفس الـ render.
   الصفحات static (force-static)، والتحديث الفوري بيتم بـ revalidatePath في المرحلة 4. */
export const getPrograms = cache(fetchPrograms);

export async function getFeaturedPrograms() {
  return (await getPrograms()).filter((p) => p.featured);
}

export async function getProgramSlugs() {
  return (await getPrograms()).map((p) => p.slug);
}

/* بنعيد استخدام كاش getPrograms عشان نفس الألوان/الفهرس ونداء واحد للقاعدة */
export async function getProgramBySlug(slug) {
  return (await getPrograms()).find((p) => p.slug === slug) ?? null;
}

/* ============================================================
   الكتابة (للداشبورد) — بتستقبل عميل مربوط بجلسة المستخدم (RLS)
   ============================================================ */

/* slug آمن من العنوان (بيحافظ على الحروف العربية والأرقام) */
function slugify(text) {
  return (
    String(text)
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/g, "-")
      .replace(/[^\p{L}\p{N}-]+/gu, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "program"
  );
}

async function uniqueSlug(supabase, base) {
  let slug = base;
  let n = 1;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { data } = await supabase
      .from("programs")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!data) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

/* قايمة مختصرة للاختيار في الداشبورد */
export async function getProgramOptions() {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("programs")
    .select("id, title, slug")
    .order("created_at", { ascending: true });
  if (error) throw new Error(`getProgramOptions: ${error.message}`);
  return data ?? [];
}

/* إنشاء برنامج جديد — يرجّع { id, slug } */
export async function createProgram(supabase, { title, description, thumbnail }) {
  const slug = await uniqueSlug(supabase, slugify(title));
  const { data, error } = await supabase
    .from("programs")
    .insert({
      title,
      description: description || null,
      thumbnail: thumbnail || null,
      slug,
      featured: false,
    })
    .select("id, slug")
    .single();
  if (error) throw new Error(`createProgram: ${error.message}`);
  return data;
}

/* إضافة حلقات لبرنامج موجود — بيمنع تكرار نفس youtube_id ويرتّب الأرقام */
export async function addEpisodes(supabase, programId, youtubeIds) {
  const { data: existing, error: readErr } = await supabase
    .from("episodes")
    .select("youtube_id, episode_number")
    .eq("program_id", programId);
  if (readErr) throw new Error(`addEpisodes/read: ${readErr.message}`);

  const have = new Set((existing ?? []).map((e) => e.youtube_id));
  const maxNum = (existing ?? []).reduce(
    (m, e) => Math.max(m, e.episode_number ?? 0),
    0
  );

  const fresh = youtubeIds.filter((id) => !have.has(id));
  const rows = fresh.map((id, i) => ({
    program_id: programId,
    youtube_id: id,
    title: `الحلقة ${maxNum + i + 1}`,
    episode_number: maxNum + i + 1,
  }));

  if (rows.length) {
    const { error } = await supabase.from("episodes").insert(rows);
    if (error) throw new Error(`addEpisodes/insert: ${error.message}`);
  }
  return { added: rows.length, skipped: youtubeIds.length - rows.length };
}
