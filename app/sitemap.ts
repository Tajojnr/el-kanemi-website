import type { MetadataRoute } from "next";

const BASE_URL = "https://www.elka.com.ng";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/our-story",
    "/leadership-legacy",
    "/academics",
    "/campus-life",
    "/alumni",
    "/admissions",
    "/news-events",
    "/contact",
    "/diploma",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
