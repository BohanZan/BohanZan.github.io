# bohanzan.github.io

隳之（Huizhi）的个人主页 / Personal website: <https://bohanzan.github.io>

三语（中/英/俄）随想与文章。Trilingual (zh/en/ru) essays.

## 结构

- `index.html` / `src/` — 主页（复古电脑模板，Vite + TypeScript + Three.js）
- `src/articles/{zh,en,ru}/*.md` — 文章源文件（中文为原文，en/ru 为机器翻译）
- `scripts/build_essays.mjs` — 把文章 Markdown 生成静态 HTML 到 `public/essays/`
- `scripts/fetch_fonts.py` — 下载并本地打包手写体字体（Ma Shan Zheng / Caveat，均为 SIL OFL）
- `public/assets/` — 字体、文章图片、文章页样式
- `public/robots.txt` — 阻止一切爬虫抓取与 AI 训练使用

## 写作流程

1. 在 `src/articles/zh/` 新增 `<slug>.md`（含 front matter：`title`/`author`/`lang`/`slug`，图片放 `public/assets/essays/`）。
2. 需要英/俄版本时，在同名 slug 下翻译到 `src/articles/en|ru/`。
3. `npm run build` 会自动重新生成文章页并打包整站。

## 开发

```bash
npm install
npm run dev      # localhost:1234
npm run build    # 产出 dist/
```

## 部署

推送到 `main` 分支后由 GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages。

## 许可

- 文章内容：© 2026 隳之 (Huizhi)，保留所有权利；未经许可不得转载或用作 AI 训练语料。
- 网站模板：[retro-computer-website](https://github.com/edhinrichsen/retro-computer-website) by Ed Hinrichsen，MIT License（见 `LICENSE.MD`）。
- 字体：Ma Shan Zheng、Caveat，SIL Open Font License。
