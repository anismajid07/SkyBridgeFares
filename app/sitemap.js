import { siteConfig } from "@/lib/siteConfig";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/contact",
    "/cancellation-refund-policy",
    "/privacy",
    "/terms",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
