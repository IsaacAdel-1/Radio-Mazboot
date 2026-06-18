import { notFound } from "next/navigation";
import { getProgramBySlug, getProgramSlugs } from "@/lib/data/programs";
import { siteConfig, absoluteUrl } from "@/lib/site";
import ProgramPlayer from "@/components/ProgramPlayer";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const slugs = await getProgramSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) return { title: "البرنامج" };

  const url = `/programs/${program.slug}`;
  return {
    title: program.title,
    description: program.desc,
    alternates: { canonical: url },
    openGraph: {
      title: `${program.title} | راديو مظبوط`,
      description: program.desc,
      url,
      type: "website",
      images: [siteConfig.ogImage],
    },
  };
}

/* رابط مطلق للصورة سواء كانت absolute (placeholder) أو نسبية (محتوى حقيقي) */
const imageUrl = (src) => (src?.startsWith("http") ? src : absoluteUrl(src || ""));
/* رابط مشاهدة الحلقة على يوتيوب من الـ id */
const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;

export default async function ProgramPage({ params }) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) notFound();

  const programUrl = absoluteUrl(`/programs/${program.slug}`);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "البرامج", item: absoluteUrl("/programs") },
      { "@type": "ListItem", position: 3, name: program.title, item: programUrl },
    ],
  };

  const podcastSeries = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: program.title,
    description: program.desc,
    url: programUrl,
    image: imageUrl(program.cover),
    inLanguage: "ar",
    numberOfEpisodes: program.episodes.length,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: absoluteUrl(siteConfig.logo),
    },
    episode: program.episodes.map((e, i) => ({
      "@type": "PodcastEpisode",
      name: e.title,
      episodeNumber: i + 1,
      url: watchUrl(e.youtubeId),
      ...(e.duration ? { timeRequired: e.duration } : {}),
      associatedMedia: {
        "@type": "MediaObject",
        contentUrl: watchUrl(e.youtubeId),
      },
      partOfSeries: { "@type": "PodcastSeries", name: program.title, url: programUrl },
    })),
  };

  return (
    <main className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumb, podcastSeries]),
        }}
      />
      <ProgramPlayer program={program} />
    </main>
  );
}
