import { cache } from "react";
import { createPublicClient } from "./supabase.js";

/* صورة الأغنية تتجاب تلقائيًا من thumbnail اليوتيوب (نفس فكرة الحلقات) */
export function youtubeThumb(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

function mapSong(row) {
  return {
    id: row.id,
    title: row.title,
    artist: row.artist ?? null,
    youtubeId: row.youtube_id,
    duration: row.duration ?? null,
    cover: youtubeThumb(row.youtube_id),
  };
}

async function fetchSongs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("songs")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(`getSongs: ${error.message}`);
  return (data ?? []).map(mapSong);
}

export const getSongs = cache(fetchSongs);

/* ============================================================
   الكتابة (للداشبورد) — بتستقبل عميل مربوط بجلسة المستخدم (RLS)
   ============================================================ */

/* إضافة أغنية — بتمنع تكرار نفس youtube_id */
export async function addSong(supabase, { title, artist, youtubeId }) {
  const { data: existing, error: readErr } = await supabase
    .from("songs")
    .select("id")
    .eq("youtube_id", youtubeId)
    .maybeSingle();
  if (readErr) throw new Error(`addSong/read: ${readErr.message}`);
  if (existing) return { added: 0, duplicate: true };

  const { error } = await supabase.from("songs").insert({
    title,
    artist: artist || null,
    youtube_id: youtubeId,
  });
  if (error) throw new Error(`addSong/insert: ${error.message}`);
  return { added: 1, duplicate: false };
}
