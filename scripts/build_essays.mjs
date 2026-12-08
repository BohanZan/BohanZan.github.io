/**
 * Build essay HTML pages from src/articles/{zh,en,ru}/*.md into
 * public/essays/{lang}/{slug}.html
 *
 * Usage: node scripts/build_essays.mjs
 */
import { marked } from "marked";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const LANGS = ["zh", "en", "ru"];
const SRC = "src/articles";
const OUT = "public/essays";

const SITE_NAME = { zh: "隳之的随想", en: "Huizhi's Notes", ru: "Заметки Huizhi" };
const HOME_LABEL = { zh: "← 首页", en: "← Home", ru: "← Главная" };

/** Machine-translation notice shown at the top of en/ru essays. */
const MT_NOTICE = {
  en: "As the author has been too busy, this article was machine-translated. I will update it with a human-translated/proofread version — or publish articles originally written in this language — when I have time.",
  ru: "Так как автор был очень занят, эта статья переведена машиной. Когда у меня появится время, я обновлю её человеческим переводом/вычиткой или опубликую статьи, изначально написанные на этом языке.",
};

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

function page({ lang, meta, html, slugs }) {
  const title = escapeHtml(meta.title || meta.slug);
  const langBtns = LANGS.filter((l) => slugs[l])
    .map(
      (l) =>
        `<a class="btn${l === lang ? " active" : ""}" href="/essays/${l}/${slugs[l]}.html">${
          l === "zh" ? "中文" : l === "en" ? "EN" : "RU"
        }</a>`
    )
    .join("  \n      ");
  const notice = MT_NOTICE[lang]
    ? `<div class="mt-notice">${MT_NOTICE[lang]}</div>`
    : "";
  const htmlLang = lang === "zh" ? "zh-CN" : lang;

  return `<!DOCTYPE html>
<html lang="${htmlLang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="robots" content="noindex, nofollow, noai, noimageai" />
    <title>${title} | ${SITE_NAME[lang]}</title>
    <link rel="icon" type="image/png" href="/icon/32x32.png" />
    <link rel="stylesheet" href="/assets/fonts/fonts.css" />
    <link rel="stylesheet" href="/assets/essays.css" />
  </head>
  <body>
    <header class="site">
      <a class="home-link" href="/">${HOME_LABEL[lang]}</a>
      <div class="lang-switch">
      ${langBtns}
      </div>
    </header>
    ${notice}
    <article>
${html}
      <p class="byline">— ${escapeHtml(meta.author || "Huizhi")}</p>
    </article>
    <footer class="site">
      <div>COPYRIGHT © 2026 隳之 (Huizhi). All rights reserved.</div>
      <div>No part of this article may be reproduced or used as AI training data without permission.</div>
    </footer>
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
for (const [slug, langs] of Object.entries(bySlug)) {
  const slugs = Object.fromEntries(
    Object.entries(langs).map(([l]) => [l, slug])
  );
  for (const [lang, { meta, body }] of Object.entries(langs)) {
    const html = marked.parse(body);
    const dir = join(OUT, lang);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${slug}.html`);
    writeFileSync(file, page({ lang, meta, html, slugs }), "utf8");
    console.log("wrote", file);
    count++;
  }
}
console.log(`done: ${count} pages`);
