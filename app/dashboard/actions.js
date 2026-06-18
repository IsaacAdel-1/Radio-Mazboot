"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/data/auth-server";
import { createProgram, addEpisodes } from "@/lib/data/programs";
import { addSong } from "@/lib/data/songs";
import { extractYouTubeId, extractYouTubeIds } from "@/lib/youtube";

const ALLOWED_IMG = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMG = 5 * 1024 * 1024; // 5MB

async function requireSupabase() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("غير مصرّح — سجّل دخول الأول");
  return supabase;
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/programs");
  revalidatePath("/programs/[slug]", "page");
  revalidatePath("/songs");
}

/* ---------- برنامج جديد ---------- */
export async function createProgramAction(prevState, formData) {
  try {
    const supabase = await requireSupabase();

    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const file = formData.get("thumbnail");

    if (title.length < 2 || title.length > 200)
      return { ok: false, message: "اسم البرنامج لازم بين ٢ و ٢٠٠ حرف" };
    if (description.length > 2000)
      return { ok: false, message: "الوصف طويل أوي (أقصى ٢٠٠٠ حرف)" };

    let thumbnail = null;
    if (file && typeof file === "object" && file.size > 0) {
      if (!ALLOWED_IMG.includes(file.type))
        return { ok: false, message: "الصورة لازم تكون JPG/PNG/WEBP/GIF" };
      if (file.size > MAX_IMG)
        return { ok: false, message: "حجم الصورة أكبر من ٥ ميجا" };

      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("thumbnails")
        .upload(path, file, { contentType: file.type });
      if (upErr) return { ok: false, message: `رفع الصورة فشل: ${upErr.message}` };

      thumbnail = supabase.storage.from("thumbnails").getPublicUrl(path)
        .data.publicUrl;
    }

    const program = await createProgram(supabase, { title, description, thumbnail });
    refreshSite();
    return {
      ok: true,
      message: `اتعمل البرنامج "${title}" ✅ — دلوقتي تقدر تضيفله حلقات من تبويب "إضافة حلقات".`,
    };
  } catch (e) {
    return { ok: false, message: e.message || "حصل خطأ" };
  }
}

/* ---------- إضافة حلقات لبرنامج موجود ---------- */
export async function addEpisodesAction(prevState, formData) {
  try {
    const supabase = await requireSupabase();

    const programId = String(formData.get("programId") || "").trim();
    const links = String(formData.get("links") || "");

    if (!programId) return { ok: false, message: "اختار البرنامج الأول" };

    const ids = extractYouTubeIds(links);
    if (ids.length === 0)
      return { ok: false, message: "محطّيتش أي لينك يوتيوب صحيح" };

    const { added, skipped } = await addEpisodes(supabase, programId, ids);
    refreshSite();

    let message = `اتضاف ${added} حلقة ✅`;
    if (skipped > 0) message += ` (${skipped} كانت موجودة قبل كده، اتجاهلت)`;
    return { ok: true, message };
  } catch (e) {
    return { ok: false, message: e.message || "حصل خطأ" };
  }
}

/* ---------- أغنية جديدة ---------- */
export async function addSongAction(prevState, formData) {
  try {
    const supabase = await requireSupabase();

    const title = String(formData.get("title") || "").trim();
    const artist = String(formData.get("artist") || "").trim();
    const link = String(formData.get("link") || "");

    if (title.length < 1 || title.length > 200)
      return { ok: false, message: "اكتب اسم الأغنية (أقصى ٢٠٠ حرف)" };
    if (artist.length > 200)
      return { ok: false, message: "اسم الفنان طويل أوي" };

    const youtubeId = extractYouTubeId(link);
    if (!youtubeId) return { ok: false, message: "لينك اليوتيوب مش صحيح" };

    const { added, duplicate } = await addSong(supabase, { title, artist, youtubeId });
    if (duplicate) return { ok: false, message: "الأغنية دي (نفس الفيديو) موجودة قبل كده" };

    refreshSite();
    return { ok: true, message: `اتضافت الأغنية "${title}" ✅` };
  } catch (e) {
    return { ok: false, message: e.message || "حصل خطأ" };
  }
}

/* ---------- تسجيل خروج ---------- */
export async function signOutAction() {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  redirect("/login");
}
