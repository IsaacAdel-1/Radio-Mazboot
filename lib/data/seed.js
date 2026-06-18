import { createSecretClient } from "./supabase.js";
import { programs, songs } from "../content.js";

/* ============================================================
   ترحيل بيانات lib/content.js إلى Supabase (لمرة واحدة).
   جزء من الـ Data Access Layer — كل كلام Supabase هنا مش في السكربت.

   idempotent:
   - البرامج: upsert بالـ slug (نفس الترتيب لأن الإدخال متسلسل).
   - الحلقات: تتمسح وتتعاد لكل برنامج (مفيش تكرار).
   - الأغاني: اللي موجودة بالاسم مش بتتكرّر.
   ============================================================ */
export async function seedFromContent({ log = () => {} } = {}) {
  const supabase = createSecretClient();

  // ---------- البرامج + الحلقات ----------
  for (const p of programs) {
    const { data: prog, error } = await supabase
      .from("programs")
      .upsert(
        {
          title: p.title,
          slug: p.slug,
          description: p.desc,
          thumbnail: p.cover,
          featured: Boolean(p.featured),
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();
    if (error) throw new Error(`programs(${p.slug}): ${error.message}`);

    const { error: delErr } = await supabase
      .from("episodes")
      .delete()
      .eq("program_id", prog.id);
    if (delErr) throw new Error(`delete episodes(${p.slug}): ${delErr.message}`);

    if (p.episodes.length) {
      const rows = p.episodes.map((e, i) => ({
        program_id: prog.id,
        title: e.title,
        youtube_id: e.youtubeId,
        duration: e.duration ?? null,
        episode_number: i + 1,
      }));
      const { error: insErr } = await supabase.from("episodes").insert(rows);
      if (insErr) throw new Error(`insert episodes(${p.slug}): ${insErr.message}`);
    }

    log(`✔ ${p.slug.padEnd(12)} — ${p.episodes.length} حلقة`);
  }

  // ---------- الأغاني ----------
  const { data: existing, error: songErr } = await supabase
    .from("songs")
    .select("id, title");
  if (songErr) throw new Error(`read songs: ${songErr.message}`);

  const idByTitle = new Map((existing ?? []).map((s) => [s.title, s.id]));

  const toInsert = [];
  let updated = 0;
  for (const s of songs) {
    if (idByTitle.has(s.title)) {
      // backfill اسم الفنان للأغاني اللي اترحّلت قبل عمود artist
      const { error: upErr } = await supabase
        .from("songs")
        .update({ artist: s.artist ?? null })
        .eq("id", idByTitle.get(s.title));
      if (upErr) throw new Error(`update song(${s.title}): ${upErr.message}`);
      updated++;
    } else {
      toInsert.push({
        title: s.title,
        youtube_id: s.youtubeId,
        duration: s.duration ?? null,
        artist: s.artist ?? null,
      });
    }
  }

  if (toInsert.length) {
    const { error: insErr } = await supabase.from("songs").insert(toInsert);
    if (insErr) throw new Error(`insert songs: ${insErr.message}`);
  }
  log(`✔ أغاني: ضفت ${toInsert.length}، حدّثت ${updated}`);

  return {
    programs: programs.length,
    songs: toInsert.length + updated,
  };
}
