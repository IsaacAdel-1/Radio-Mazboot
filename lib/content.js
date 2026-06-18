/* ============================================================
   Radio Mazboot — Content data
   عدّل من هنا: ضيف برامج / حلقات / أغاني وحط الـ YouTube ID بتاعك
   الـ youtubeId = اللي بييجي بعد ?v= في لينك اليوتيوب
   ============================================================ */

/* مجموعة فيديوهات placeholder — بدّلها بفيديوهاتك الحقيقية */
const ytPool = [
  "kJQP7kiw5Fk",
  "OPf0YbXqDm0",
  "RgKAFK5djSk",
  "9bZkp7q19f0",
  "JGwWNGJdvx8",
  "CevxZvSJLk8",
  "hT_nvWreIhg",
  "3JZ_D3ELwOQ",
  "fLexgOxsZu0",
  "dQw4w9WgXcQ",
  "2Vv-BfVoq4g",
  "60ItHLz5WEA",
];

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

/* أسماء البرامج + عدد الحلقات (مأخوذة من القناة)
   العنصر الثالث featured:true معناه إن البرنامج يظهر في الصفحة الرئيسية */
const rawPrograms = [
  ["اغاني بصمة في الحياة", 1],
  ["برنامج درر مظبوط 2", 1],
  ["بصمة في الحياة", 1],
  ["مع دكتور جون", 11, true],
  ["محبة و حدود (الاتنين سوا)", 6],
  ["الموسم الثاني من Margo Morning", 7],
  ["تدريب المشاعر", 5],
  ["النجاح رحلة", 1],
  ["برنامج مشاعر", 21, true],
  ["اغاني جديدة", 6],
  ["برنامج رحلة نجاح", 24],
  ["برنامج الألم", 8],
  ["مع نهى الدسوقي", 19],
  ["دقيقة ونص مع د/ جون جمال", 24],
  ["إدمان الإباحية", 7],
  ["برنامج من الآخر", 34],
  ["الخوف وعلاجه", 6],
  ["مخاوف (البعبع)", 9],
  ["بصمة في الحياة - مدبر لذوذ", 4],
  ["اغاني 2020", 35],
  ["برنامج قهوة الأمل", 22, true],
  ["برنامج مع نهله", 11],
  ["برنامج رمي نضيف", 7],
  ["برنامج مش معيوب", 13],
  ["المبسطاتي", 4],
  ["فرح", 7],
  ["برنامج كده مظبوط", 19],
  ["حبة محبة - أوسم وصفي", 31],
  ["برنامج تستاهل", 22],
  ["السعادة", 6],
];

export const programs = rawPrograms.map(([title, count, featured = false], i) => {
  const slug = `program-${i + 1}`;
  const [c1, c2] = palette[i % palette.length];
  const episodes = Array.from({ length: count }, (_, j) => ({
    id: `e${j + 1}`,
    title: count === 1 ? title : `الحلقة ${j + 1}`,
    youtubeId: ytPool[(i + j) % ytPool.length],
    duration: `${22 + ((i * 3 + j * 7) % 45)} دقيقة`,
  }));
  return {
    slug,
    title,
    desc: `حلقات ${title} كاملة على راديو مظبوط.`,
    count,
    featured,
    cover: `https://picsum.photos/seed/${slug}/800/500`,
    c1,
    c2,
    badge: badges[i % badges.length],
    episodes,
  };
});

/* الأغاني — بدّلها بأغانيك (كل أغنية لها youtubeId) */
const rawSongs = [
  ["ليلة مظبوطة", "فريق مظبوط"],
  ["صبح جديد", "فريق مظبوط"],
  ["على مهلك", "ضيوف مظبوط"],
  ["طاقة إيجابية", "فريق مظبوط"],
  ["حكاية", "ضيوف مظبوط"],
  ["سهر", "فريق مظبوط"],
  ["نسمة", "فريق مظبوط"],
  ["ضحكة", "ضيوف مظبوط"],
  ["جري في جري", "راديو مظبوط"],
  ["بحبك عشانك", "أوسم وصفي"],
  ["يا صباح الفل", "فريق مظبوط"],
  ["قهوة الأمل", "فريق مظبوط"],
  ["مجنون السوشيال ميديا", "بصمة في الحياة"],
  ["خلطة بيتا باند", "KhaltaBeta Band"],
  ["رحلة", "ضيوف مظبوط"],
  ["مظبوط", "فريق مظبوط"],
];

export const songs = rawSongs.map(([title, artist], i) => ({
  id: `s${i + 1}`,
  title,
  artist,
  cover: `https://picsum.photos/seed/song-${i + 1}/500/500`,
  youtubeId: ytPool[(i + 3) % ytPool.length],
}));

/* منصات الاستماع (تظهر كقائمة عمودية في الهيرو) */
export const platforms = [
  { name: "أنغامي مظبوط", sub: "Anghami", brand: "#8A2BE2", icon: "fa-solid fa-music", href: "https://play.anghami.com/artist/6217353" },
  { name: "سبوتيفاي مظبوط", sub: "Spotify", brand: "#1DB954", icon: "fa-brands fa-spotify", href: "https://open.spotify.com/artist/65P8rpNBElfbGTUP5TWLg7" },
  { name: "ديزر مظبوط", sub: "Deezer", brand: "#111111", icon: "fa-brands fa-deezer", href: "https://www.deezer.com/en/artist/85144122" },
  { name: "يوتيوب ميوزك مظبوط", sub: "YouTube Music", brand: "#FF0000", icon: "fa-brands fa-youtube", href: "https://music.youtube.com/channel/UCPw4ZNAsqlpS_hNFHXBaRgw" },
  { name: "ساوندكلاود مظبوط", sub: "SoundCloud", brand: "#FF7700", icon: "fa-brands fa-soundcloud", href: "https://soundcloud.com/rMazboot" },
];

/* لينك الماسنجر (يستخدمه فورم التواصل) */
export const messengerUrl =
  "https://www.messenger.com/t/1525343817779555/?messaging_source=source%3Apages%3Amessage_shortlink&source_id=1441792&recurring_notification=0";

/* روابط السوشيال (تظهر في الفوتر والكونتاكت) */
export const socials = [
  { label: "Facebook", cls: "fb", icon: "fa-brands fa-facebook-f", href: "https://www.facebook.com/RMazboot" },
  { label: "Messenger", cls: "ms", icon: "fa-brands fa-facebook-messenger", href: messengerUrl },
  { label: "Instagram", cls: "ig", icon: "fa-brands fa-instagram", href: "https://www.instagram.com/rMazboot/" },
  { label: "YouTube", cls: "yt", icon: "fa-brands fa-youtube", href: "https://www.youtube.com/c/rmazboot" },
];

export const getProgram = (slug) => programs.find((p) => p.slug === slug);
