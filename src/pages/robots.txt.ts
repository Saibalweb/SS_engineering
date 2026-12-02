import type { APIRoute } from "astro";
import { site } from "../data/site";

export const prerender = true;

export const GET: APIRoute = ({ site: astroSite }) => {
  const siteUrl = astroSite ?? new URL(site.url);
  const sitemapUrl = new URL("sitemap-index.xml", siteUrl).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
