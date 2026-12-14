import { siteUrl } from "./site.config";

// Правила для поисковых роботов: /robots.txt
export const dynamic = "force-static";

export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${siteUrl}/sitemap.xml` };
}
