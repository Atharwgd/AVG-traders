import type { MetadataRoute } from "next";

// Required under output: "export" — Next treats metadata routes as Route
// Handlers, which must be explicitly marked static to be prerendered to a file.
export const dynamic = "force-static";

const BASE = "https://avgtraders.com";

// Static export: lastModified is stamped once, at build time. Every Hostinger
// deploy rebuilds the site, so the dates stay honest without manual upkeep.
const lastModified = new Date();

// URLs carry a trailing slash to match what Apache actually serves
// (next.config.ts sets trailingSlash: true).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE}/certificates/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${BASE}/privacy/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
