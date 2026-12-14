/**
 * Build essay HTML pages from src/articles/{zh,en,ru}/*.md into
 * public/essays/{lang}/{slug}.html, plus public/sitemap.xml
 *
 * Usage: node scripts/build_essays.mjs
 */
import { marked } from "marked";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const LANGS = ["zh", "en", "ru"];
const SRC = "src/articles";
const OUT = "public/essays";
const SITE = "https://bohanzan.github.io";

const SITE_NAME = { zh: "Insights from Huizhi", en: "Insights from Huizhi", ru: "Insights from Huizhi" };
const HOME_LABEL = { zh: "← 首页", en: "← Home", ru: "← Главная" };
const HTML_LANG = { zh: "zh-CN", en: "en", ru: "ru" };

/**
 * Machine-translation notice for translated pages, phrased in the target
 * language and mentioning the language the piece was originally written in.
 */
const ORIGIN_NAME = {
  zh: { en: "the Chinese", zh: "中文", ru: "китайского" },
  en: { en: "the English", zh: "英文", ru: "английского" },
};

function mtNotice(targetLang, sourceLang) {
  if (!sourceLang || targetLang === sourceLang) return "";
  const src = ORIGIN_NAME[sourceLang]?.[targetLang] ?? sourceLang;
  const texts = {
    en: `As the author has been too busy, this article was machine-translated from ${src} original. I will update it with a human-translated/proofread version — or publish articles originally written in this language — when I have time.`,
    zh: `由于作者本人较为繁忙未有时间，本文章由机器翻译（原文为${src}）。我会在我有空的时候更新人工翻译/校对的版本或其他以该语言为底版写作的文章。`,
    ru: `Так как автор был очень занят, эта статья переведена машиной с ${src} оригинала. Когда у меня появится время, я обновлю её человеческим переводом/вычиткой или опубликую статьи, изначально написанные на этом языке.`,
  };
  return texts[targetLang] || "";
}

function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const meta = {};
  let body = text;
  if (m) {
    body = text.slice(m[0].length);
    for (const line of m[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return { meta, body };
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function firstImage(body) {
  const m = body.match(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)/);
  return m ? m[1] : undefined;
}

function page({ lang, meta, html, slugs, body }) {
  const title = escapeHtml(meta.title || meta.slug);
  const description = escapeHtml(meta.description || meta.subtitle || meta.title || meta.slug);
  const canonical = `${SITE}/essays/${lang}/${meta.slug}.html`;
  const langBtns = LANGS.filter((l) => slugs[l])
    .map(
      (l) =>
        `<a class="rs-btn rs-btn--small${l === lang ? '" aria-pressed="true' : ""}" href="/essays/${l}/${slugs[l]}.html">${
          l === "zh" ? "中文" : l === "en" ? "EN" : "RU"
        }</a>`
    )
    .join("\n      ");
  const alternates = LANGS.filter((l) => slugs[l])
    .map(
      (l) =>
        `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE}/essays/${l}/${slugs[l]}.html" />`
    )
    .concat([
      `<link rel="alternate" hreflang="x-default" href="${SITE}/essays/zh/${meta.slug}.html" />`,
    ])
    .join("\n    ");
  const noticeText = mtNotice(lang, meta.original || "zh");
  const notice = noticeText ? `<p class="rs-note">${noticeText}</p>` : "";
  const img = firstImage(body);
  const ogImage = img ? `<meta property="og:image" content="${SITE}${img}" />` : "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title || meta.slug,
    ...(meta.subtitle ? { alternativeHeadline: meta.subtitle } : {}),
    inLanguage: HTML_LANG[lang],
    author: { "@type": "Person", name: meta.author || "Huizhi", url: SITE },
    ...(meta.date ? { datePublished: meta.date, dateModified: meta.updated || meta.date } : {}),
    ...(img ? { image: `${SITE}${img}` } : {}),
    mainEntityOfPage: canonical,
    isPartOf: { "@type": "WebSite", name: "Huizhi's Oval", url: SITE + "/" },
  };

  return `<!DOCTYPE html>
<html lang="${HTML_LANG[lang]}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<!-- Search engines welcome; AI/ML training use is NOT permitted. -->
<meta name="robots" content="index, follow, noai, noimageai" />
<title>${title} | ${SITE_NAME[lang]}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${canonical}" />
${alternates}
<meta property="og:type" content="article" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:locale" content="${HTML_LANG[lang].replace("-", "_")}" />
${ogImage}
<link rel="icon" type="image/png" href="/icon/32x32.png" />
<link rel="stylesheet" href="/assets/vendor/retrostrap/retrostrap.min.css" />
<link rel="stylesheet" href="/assets/fonts/fonts.css" />
<link rel="stylesheet" href="/assets/site.css" />
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<div class="rs-page rs-container rs-container--wide">
  <nav class="rs-navbar" aria-label="Site">
    <a href="/">${HOME_LABEL[lang]}</a>
    <span class="navbar-spacer"></span>
    ${langBtns}
  </nav>
  ${notice}
  <main class="essay-article">
${html}
    <p class="essay-byline">— ${escapeHtml(meta.author || "Huizhi")}</p>
  </main>
  <hr class="rs-hr rs-hr--stars" />
  <footer class="rs-footer">
    <p>COPYRIGHT © 2026 隳之 (Huizhi). All rights reserved.<br />
    No part of this article may be reproduced or used as AI training data without permission.</p>
  </footer>
</div>
</body>
</html>
`;
}

// collect articles per slug so language switchers can cross-link
const bySlug = {};
for (const lang of LANGS) {
  const dir = join(SRC, lang);
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".md"));
  } catch {
    continue;
  }
  for (const f of files) {
    const { meta, body } = parseFrontMatter(readFileSync(join(dir, f), "utf8"));
    const slug = meta.slug || basename(f, ".md");
    meta.slug = slug;
    bySlug[slug] ??= {};
    bySlug[slug][lang] = { meta, body };
  }
}

let count = 0;
const sitemapUrls = [];
for (const [slug, langs] of Object.entries(bySlug)) {
  const slugs = Object.fromEntries(Object.entries(langs).map(([l]) => [l, slug]));
  for (const [lang, { meta, body }] of Object.entries(langs)) {
    const html = marked
      .parse(body)
      .replace(
        /<p>(<img\b[^>]*?title="([^"]*)"[^>]*?>)<\/p>/g,
        (m, img, caption) =>
          `<figure class="essay-figure">${img}<figcaption>${caption}</figcaption></figure>`
      );
    const dir = join(OUT, lang);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${slug}.html`);
    writeFileSync(file, page({ lang, meta, html, slugs, body }), "utf8");
    console.log("wrote", file);
    count++;
  }
  for (const lang of Object.keys(langs)) {
    const lastmod = langs[lang].meta.updated || langs[lang].meta.date;
    const links = Object.keys(langs)
      .map(
        (l) =>
          `      <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE}/essays/${l}/${slug}.html" />`
      )
      .join("\n");
    sitemapUrls.push(`  <url>
    <loc>${SITE}/essays/${lang}/${slug}.html</loc>
${lastmod ? `    <lastmod>${lastmod}</lastmod>` : ""}
${links}
  </url>`);
  }
}

const allDates = Object.values(bySlug)
  .flatMap((langs) => Object.values(langs).map((a) => a.meta.updated || a.meta.date))
  .filter(Boolean)
  .sort();
const homeLastmod = allDates[allDates.length - 1];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE}/</loc>
${homeLastmod ? `    <lastmod>${homeLastmod}</lastmod>` : ""}
  </url>
${sitemapUrls.join("\n")}
</urlset>
`;
writeFileSync("public/sitemap.xml", sitemap, "utf8");
console.log("wrote public/sitemap.xml");
console.log(`done: ${count} pages`);
