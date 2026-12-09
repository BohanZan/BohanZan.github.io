# BohanZan.github.io

Insights from Huizhi, an independent technology world criticizer. | Safe and sustainable development of AI, Anti-technofeudalism.

隳之（Huizhi）的个人主页 / Personal website: <https://bohanzan.github.io>

三语（英/中/俄，默认英文）随想与文章。Trilingual (en/zh/ru) essays.
外观基于 [retrostrap](https://github.com/retrostrap/retrostrap)（90 年代复古风 CSS 框架，MIT）。

## 结构

纯静态站点，无前端构建器：

- `public/` — 站点根目录（部署原样上线）
  - `index.html` — 三语主页（默认英文，导航栏切换中/俄，选择存入 localStorage）
  - `essays/{zh,en,ru}/<slug>.html` — 文章页（由脚本生成，勿手改）
  - `assets/vendor/retrostrap/` — retrostrap 框架（本地打包，MIT）
  - `assets/fonts/` — Noto Sans SC 黑体子集（SIL OFL，本地打包，仅中文页加载）
  - `assets/essays/` — 文章图片
  - `robots.txt` / `sitemap.xml` — 放行搜索引擎、封禁 AI 训练爬虫
- `src/articles/{zh,en,ru}/*.md` — 文章源文件（中文为原文，en/ru 为机器翻译，页面顶部有声明）
- `scripts/build_essays.mjs` — Markdown → 文章页 HTML + sitemap.xml
- `scripts/fetch_fonts.py` — 重新下载/更新字体
- `scripts/extract_docx.py` — 从 Word 文档提取文字与图片为 Markdown

## 写作流程

1. 在 `src/articles/zh/` 新增 `<slug>.md`（front matter：`title`/`subtitle`（可选）/`author`/`lang`/`slug`/`date`，图片放 `public/assets/essays/`）。
2. 需要英/俄版本时，翻译到 `src/articles/en|ru/` 同名 slug（机器翻译声明由模板自动注入）。
3. `npm run build` 重新生成文章页与 sitemap，提交并推送 `main` 分支即自动部署。

## 开发

```bash
npm install
npm run build          # 生成文章页
npm run dev            # 生成 + 本地预览 public/
```

## 部署

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`）生成文章页并发布 `public/` 到 GitHub Pages。

## 许可

- 文章内容：© 2026 隳之 (Huizhi)，保留所有权利；未经许可不得转载或用作 AI 训练语料。
- CSS/JS 框架：[retrostrap](https://github.com/retrostrap/retrostrap)，MIT License（见 `LICENSE.MD`）。
- 字体：Noto Sans SC，SIL Open Font License。
