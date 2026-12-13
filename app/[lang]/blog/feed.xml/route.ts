import { BLOG_TEXT } from "@/components/blog/ArticlePage";
import { ARTICLES } from "@/data/blog";
import { getDict } from "@/data/i18n";
import { LANGS, withLang } from "@/lib/i18n";
import { langOf } from "@/lib/route";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (isoDate: string) => new Date(`${isoDate}T00:00:00Z`).toUTCString();

/** /<lang>/blog/feed.xml: RSS 2.0 feed of every blog article in that language, newest first. */
export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }): Promise<Response> {
  const lang = langOf((await params).lang);
  const o = siteUrl() ?? "";
  const home = `${o}${withLang(lang, "/blog")}`;
  const self = `${home}/feed.xml`;
  const posts = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
  const built = posts.reduce((m, a) => (a.updated > m ? a.updated : m), posts[0]?.published ?? "2026-01-01");
  const items = posts
    .map((a) => {
      const url = `${o}${withLang(lang, `/blog/${a.slug}`)}`;
      return [
        "    <item>",
        `      <title>${esc(a.h1[lang])}</title>`,
        `      <link>${esc(url)}</link>`,
        `      <guid isPermaLink="true">${esc(url)}</guid>`,
        `      <description>${esc(a.description[lang])}</description>`,
        `      <pubDate>${rfc822(a.published)}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${esc(`${BLOG_TEXT.name[lang]} · ${getDict(lang).site.name}`)}</title>`,
    `    <link>${esc(home)}</link>`,
    `    <atom:link href="${esc(self)}" rel="self" type="application/rss+xml" />`,
    `    <description>${esc(BLOG_TEXT.feedDescription[lang])}</description>`,
    `    <language>${lang === "bn" ? "bn" : "en"}</language>`,
    `    <lastBuildDate>${rfc822(built)}</lastBuildDate>`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
