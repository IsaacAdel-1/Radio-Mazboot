/* استخراج YouTube video ID من أي شكل لينك (أو من id مباشر) */
const ID_RE = /^[A-Za-z0-9_-]{11}$/;

export function extractYouTubeId(input) {
  if (!input) return null;
  const s = String(input).trim();

  // id مباشر (11 حرف)
  if (ID_RE.test(s)) return s;

  let url;
  try {
    url = new URL(s);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "");

  // youtu.be/<id>
  if (host === "youtu.be") {
    const id = url.pathname.slice(1, 12);
    return ID_RE.test(id) ? id : null;
  }

  // youtube.com / youtube-nocookie.com
  if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
    const v = url.searchParams.get("v");
    if (v && ID_RE.test(v)) return v;

    // /embed/<id> · /shorts/<id> · /v/<id>
    const m = url.pathname.match(/\/(?:embed|shorts|v)\/([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
  }

  return null;
}

/* يحوّل نص فيه لينك أو أكتر (أسطر/مسافات) لقايمة IDs فريدة وصحيحة */
export function extractYouTubeIds(text) {
  if (!text) return [];
  const parts = String(text).split(/[\s,]+/).filter(Boolean);
  const ids = [];
  for (const part of parts) {
    const id = extractYouTubeId(part);
    if (id && !ids.includes(id)) ids.push(id);
  }
  return ids;
}
