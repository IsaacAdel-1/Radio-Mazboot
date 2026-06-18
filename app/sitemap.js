import { siteConfig } from "@/lib/site";
import { getProgramSlugs } from "@/lib/data/programs";

export default async function sitemap() {
  const routes = ["", "/programs", "/songs"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const slugs = await getProgramSlugs();
  const programRoutes = slugs.map((slug) => ({
    url: `${siteConfig.url}/programs/${slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...routes, ...programRoutes];
}
