// Prerenders each route to static HTML after `vite build` + `vite build --ssr`,
// so crawlers get real content and per-route metadata without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve("dist");
const SSR_DIST = resolve("dist-ssr");
const SITE_URL = "https://gbohouili.github.io/my-portfolio";

const ROUTES = [
  {
    path: "/",
    file: "index.html",
    url: `${SITE_URL}/`,
    priority: "1.0",
  },
  {
    path: "/cv",
    file: "cv/index.html",
    url: `${SITE_URL}/cv/`,
    priority: "0.8",
    title: "CV — Merveil Eldo-Moréo GBOHOUILI | Backend & AI Engineer · NestJS · SaaS",
    description:
      "Curriculum vitae de Merveil Eldo-Moréo GBOHOUILI, développeur backend & IA au Bénin : NestJS, Node.js, Python, PostgreSQL, agents LLM, automatisation n8n. Expériences, projets, formations et certifications.",
  },
];

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender: ${label} not found in index.html`);
  return html.replace(pattern, replacement);
}

function applyMeta(template, route) {
  let html = template;
  for (const attr of ["canonical", "og:url", "twitter:url"]) {
    const re =
      attr === "canonical"
        ? /(<link\s+rel="canonical"\s+href=")[^"]*(")/
        : new RegExp(`(<meta\\s+(?:property|name)="${attr}"\\s+content=")[^"]*(")`);
    html = replaceOnce(html, re, `$1${route.url}$2`, attr);
  }
  if (route.title) {
    const t = escapeAttr(route.title);
    html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, "title");
    html = replaceOnce(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${t}$2`, "og:title");
    html = replaceOnce(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${t}$2`, "twitter:title");
  }
  if (route.description) {
    const d = escapeAttr(route.description);
    html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${d}$2`, "description");
    html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${d}$2`, "og:description");
    html = replaceOnce(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${d}$2`, "twitter:description");
  }
  return html;
}

async function main() {
  const template = await readFile(join(DIST, "index.html"), "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("prerender: empty #root not found");

  // GitHub Pages serves 404.html for unknown paths: keep it client-only so the router shows NotFound.
  await writeFile(join(DIST, "404.html"), template);

  const { render } = await import(pathToFileURL(join(SSR_DIST, "entry-server.js")).href);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    if (appHtml.length < 1000) throw new Error(`prerender: suspiciously small output for ${route.path}`);
    const html = applyMeta(template, route).replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    const out = join(DIST, route.file);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log(`prerendered ${route.path} -> dist/${route.file} (${(html.length / 1024).toFixed(0)} KiB)`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>
    <loc>${r.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
  await writeFile(join(DIST, "sitemap.xml"), sitemap);
  await rm(SSR_DIST, { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
