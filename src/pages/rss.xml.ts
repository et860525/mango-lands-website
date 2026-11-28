import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async (context) => {
  const site = context.site ?? new URL("https://mangolands.com");
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const feedUrl = new URL("/rss.xml", site).href;
  const lastBuildDate = (posts[0]?.data.date ?? new Date()).toUTCString();

  const items = posts
    .map((post) => {
      const postUrl = new URL(`/posts/${post.slug}/`, site).href;
      const categories = [
        ...new Set([post.data.category, ...(post.data.tags ?? [])]),
      ]
        .map((c) => `      <category>${escapeXml(c)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${postUrl}</link>`,
        `      <guid isPermaLink="true">${postUrl}</guid>`,
        `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.data.description || post.data.title)}</description>`,
        categories,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mango Lands</title>
    <link>${site.href}</link>
    <description>芒果大天地 — 程式設計與攝影紀錄</description>
    <language>zh-Hant</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
