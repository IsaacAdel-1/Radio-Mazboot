import { getSongs } from "@/lib/data/songs";
import SongsPlayer from "@/components/SongsPlayer";

export const dynamic = "force-static";

export const metadata = {
  title: "الأغاني",
  description: "أغاني راديو مظبوط — دوس على أي أغنية واسمعها من يوتيوب.",
  alternates: { canonical: "/songs" },
  openGraph: {
    title: "الأغاني | راديو مظبوط",
    description: "أغاني راديو مظبوط — دوس على أي أغنية واسمعها من يوتيوب.",
    url: "/songs",
    type: "website",
  },
};

export default async function SongsPage() {
  const songs = await getSongs();
  return (
    <main className="page">
      <SongsPlayer songs={songs} />
    </main>
  );
}
