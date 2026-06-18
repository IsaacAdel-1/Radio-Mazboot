import { siteConfig } from "@/lib/site";

export default function manifest() {
  return {
    name: "راديو مظبوط | Radio Mazboot",
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: siteConfig.themeColor,
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/radio-Mazboot-logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
