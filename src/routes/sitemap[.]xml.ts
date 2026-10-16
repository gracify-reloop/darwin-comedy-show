import { createFileRoute } from "@tanstack/react-router";

// Pages to include in the sitemap. The root "/" is a permanent redirect to
// the event page, so only the canonical event route is listed.
const PAGES = [
  {
    path: "/2026-speak-life-comedy-fundraiser",
    lastmod: "2026-10-16",
    changefreq: "weekly",
    priority: "1.0",
  },
] as const;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Resolve the origin from the request so the sitemap reflects the
        // domain the crawler hit (production custom domain or preview).
        const url = new URL(request.url);
        const origin = url.origin;

        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${origin}${p.path}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
).join("\n")}
</urlset>`;

        return new Response(body, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
