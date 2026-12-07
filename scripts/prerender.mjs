import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { services } from "../src/content/services.js";
import { articles } from "../src/content/articles.js";
import { caseStudies } from "../src/content/projects.js";
import { getRoute, getStructuredData } from "../src/content/routes.js";
import { siteUrl } from "../src/content/site.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const paths = ["/", "/services/", "/pricing/", "/work/", ...caseStudies.map((project) => project.path), "/about/", "/contact/", ...services.map((service) => service.path), "/insights/", ...articles.map((article) => `/insights/${article.slug}/`)];
const sitemapPaths = paths;

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function setMeta(html, selector, tag) {
  const pattern = new RegExp(`<meta(?=[^>]*${selector})[^>]*>`, "i");
  return html.replace(pattern, tag);
}

function pageHtml(template, page, body) {
  const canonical = `${siteUrl}${page.canonical}`;
  let html = template
    .replace("<div id=\"app\"></div>", `<div id="app">${body}</div>`)
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(page.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<script id="route-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script id="route-structured-data" type="application/ld+json">${JSON.stringify(getStructuredData(page))}</script>`);

  html = setMeta(html, 'name="description"', `<meta name="description" content="${escapeAttribute(page.description)}" />`);
  html = setMeta(html, 'name="robots"', `<meta name="robots" content="${page.noIndex ? "noindex, follow" : "index, follow"}" />`);
  html = setMeta(html, 'property="og:title"', `<meta property="og:title" content="${escapeAttribute(page.title)}" />`);
  html = setMeta(html, 'property="og:type"', `<meta property="og:type" content="${page.ogType || "website"}" />`);
  html = setMeta(html, 'property="og:description"', `<meta property="og:description" content="${escapeAttribute(page.description)}" />`);
  html = setMeta(html, 'property="og:url"', `<meta property="og:url" content="${canonical}" />`);
  html = setMeta(html, 'name="twitter:title"', `<meta name="twitter:title" content="${escapeAttribute(page.title)}" />`);
  html = setMeta(html, 'name="twitter:description"', `<meta name="twitter:description" content="${escapeAttribute(page.description)}" />`);
  const shareImage = page.image || `${siteUrl}/share-default.png`;
  html = setMeta(html, 'property="og:image"', `<meta property="og:image" content="${escapeAttribute(shareImage)}" />`);
  html = setMeta(html, 'name="twitter:image"', `<meta name="twitter:image" content="${escapeAttribute(shareImage)}" />`);
  return html;
}

const vite = await createServer({
  configFile: path.join(root, "vite.config.js"),
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.vue");
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  for (const routePath of paths) {
    globalThis.__PRERENDER_PATH = routePath;
    const body = await renderToString(createSSRApp(App));
    const page = getRoute(routePath);
    const html = pageHtml(template, page, body);
    const output = routePath === "/" ? path.join(dist, "index.html") : path.join(dist, routePath.slice(1), "index.html");
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html);
    console.log(`Prerendered ${routePath}`);
  }
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapPaths.map((routePath) => `  <url><loc>${siteUrl}${routePath}</loc></url>`),
    '</urlset>',
  ].join("\n");
  await writeFile(path.join(dist, "sitemap.xml"), sitemap);
} finally {
  delete globalThis.__PRERENDER_PATH;
  await vite.close();
}
