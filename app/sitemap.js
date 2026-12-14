import { siteUrl } from "./site.config";

// Карта сайта для поисковиков: /sitemap.xml
export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["/", "/kz/", "/prices/", "/doctors/", "/booking/", "/kz/booking/"];
  return pages.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
