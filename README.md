# otlab-news

[news.otlab.org](https://news.otlab.org)：給高中生的科技時事與科普，每篇有文字版、影片和公開的查證紀錄。

## 怎麼運作

- **內容**：每篇一個 Markdown 檔，在 `src/content/posts/`。格式見 [docs/format.md](docs/format.md)。
- **網站**：[Astro](https://astro.build) 產生靜態網頁，輸出到 `dist/`。
- **部署**：Cloudflare Workers（靜態資源），設定在 `wrangler.jsonc`。Workers Builds 接這個 repo：
  - 合併到 `main` → 自動上線。
  - 其他分支和 PR → 產生預覽網址，留言在 PR 上。
- **發布關卡**：新文章都用 PR 送進來，林老師合併才上線。

## 本機

```sh
npm install
npm run dev      # 本機預覽
npm run build    # 產生 dist/
```

## Cloudflare 設定（只要做一次）

- Build command：`npm run build`
- Deploy command：`npx wrangler deploy`
- Production branch：`main`
- 自訂網域：`news.otlab.org`
