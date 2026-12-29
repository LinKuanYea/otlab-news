# 每篇文章的格式

每篇一個 Markdown 檔，放在 `src/content/posts/<日期>-<英文短名>.md`。檔案開頭 `---` 之間是結構化欄位，下面是文字版內文。欄位的正式定義在 `src/content.config.ts`，格式錯了網站會建置失敗，不會悄悄上線。

## 發布規則

- **只放查證完成、林老師同意的稿子。** 查證表的每一句都要對到原文位置。
- **還沒查證完的稿子**加 `draft: true`，網站不會顯示。
- **發布後要改內容**，一定在 `corrections` 加一筆，中英文版都要看要不要加。真的寫錯的，寫出原本的句子、改成什麼、哪裡錯、怎麼發現的。全站的更正紀錄頁會自動彙整，寫法見下面「更正紀錄」。
- **圖片**：只有 CC BY 或 CC0 授權的圖可以直接放（`sources[].license` 寫清楚），其餘一律自己畫。
- **AI 分工**：每篇的 `ai_roles` 都要寫，哪些是 AI 做的、哪些是林老師做的。

## 欄位

| 欄位 | 必填 | 說明 |
|---|---|---|
| `title` | 是 | 標題 |
| `type` | 是 | `時事` 或 `科普` |
| `date` | 是 | 網站發布日（台北），例如 `2026-12-14` |
| `summary` | 是 | 一兩句重點，列表和分享預覽會用 |
| `tags` | | 主題標籤 |
| `draft` | | `true` 就不發布 |
| `video.youtube_id` | | YouTube 影片 ID。狀態是公開、不公開或私人時一定要填 |
| `video.status` | | 照 YouTube 上的實際狀態寫：`公開`、`不公開`（有連結才看得到）、`私人`、`未上傳`、`製作中`、`無影片`（專題頁這類不做影片的，頁面不顯示影片區）。公開和不公開會嵌入影片 |
| `video.style` | | 例如 `白板手繪`、`迷因大字` |
| `video.checked_on` | | 最後一次到 YouTube 核對的日期 |
| `video.differs[]` | | 影片和文字版不一致的地方。影片已公開但內容有舊說法時寫這裡，頁面會在影片上方註明「以文字版為準」，不要為了這個把狀態改成未上傳 |
| `primary` | 是 | 主要依據：`title`、`authors`、`id`、`url`、`published`、`status`（預印本、官方自行公布……）、`disclosures`（利益關係、經費來源） |
| `sources[]` | | 所有來源：`title`、`url`、`kind`（論文／官方／新聞／其他）、`license`、`note` |
| `verification.checked_on` | 是 | 查證日期，要加引號，例如 `"2026-12-14"` |
| `verification.method` | 是 | 例如「下載全文 PDF，稿子逐句對照原文」 |
| `verification.read` | 是 | 讀過哪些頁、哪些沒讀 |
| `verification.reviewed_by` | | 最後把關的人 |
| `verification.rows[]` | 是 | 查證表，一句一列：`line`（稿子第幾句）、`claim`（稿子的說法）、`where`（原文頁碼或段落）、`result`（`正確`／`已修正`／`新增`／`觀點`／`未確認`／`錯誤`）、`note` |
| `verification.notes[]` | | 查證時改了什麼等補充 |
| `ai_roles[]` | 是 | `task`、`by` |
| `charts[]` | | 互動長條圖：`title`、`unit`、`max`、`note`（含出處頁碼）、`groups[].label`、`groups[].bars[]`（`label`、`value`、`detail`） |
| `calc` | | 內文裡的試算，目前只有 `energy`（耗電）。內文寫 `<div data-calc-slot></div>` 決定位置。數字、算法和來源表在 `src/lib/energyCalc.ts`，改數字時查證表也要一起改 |
| `quiz[]` | | 文章最後的真假題，剛好三題：`statement`（給讀者猜的話）、`answer`（`true`／`false`）、`row`（要和 `verification.rows` 某一列的 `claim` 一字不差）、`explain`、`quote`（原文原句，查證表說明欄有的才放）、`url`（依據不是 `primary` 時才寫） |
| `corrections[]` | | 發布後的更正：`date`、`kind`（`更正`／`補充`／`改寫`，不寫就是 `更正`）、`where`（在文章的哪裡）、`before`（原本的句子）、`after`（改成什麼）、`what`、`found`（怎麼發現的）、`logged`（漏記後補上的日期）。`更正` 一定要有 `before` 和 `after`，不然建置失敗 |

## 名詞短片頁

`/terms/` 和 `/en/terms/` 一頁放所有名詞，資料在 `src/data/terms.json`，每個名詞一筆，網址是 `/terms/#<id>`（YouTube 說明第一行放這個）。

- `zh` 和 `en` 各寫一份，`rows` 列數和順序要一樣。`result` 多三種：`例子`、`提問`、`推論`。`line` 寫 `補充`（英文 `Extra`）的是影片沒講、只寫在這頁的說法。
- `video.youtube_id` 和 `video.status` 上傳後手動改，`sync-videos.mjs` 不會核對這一頁。
- 發布後的更正寫在 `corrections[]`（`date`、`zh`、`en`），顯示在那個名詞最下面。

## 注意

- 查證表的值一律加雙引號（例如 `note: "3,143 個郡"`），因為數字裡的逗號會讓 YAML 讀錯。
- 圖表只放原文寫得清楚的數字，`note` 寫頁碼。

## 文章最後的真假題

- 三題都從這篇自己的查證表挑，結果是 `觀點` 或 `未確認` 的列不要拿來出題。中英文各寫一份，題目順序一樣。
- 真的和假的混著放。假的要寫成讀者很可能會誤會的說法，不要靠改一個數字來騙人。
- 原文位置會自動從查證表帶出來。查證表那一列更正了，題目的 `row` 和說明也要一起改，不然網站會建置失敗。
- 題目是新的發布文字，林老師同意後才加進文章。

## 更正紀錄

- `更正`：發布後才發現寫錯、或說得不夠準。`before` 從 git 抄原本的句子，不要重寫；`what` 寫哪裡錯。一筆只寫一個錯。
- `補充`：原本沒有錯，加一句說明。`改寫`：整篇重寫，`what` 寫補了什麼；改寫時順便改正的錯，另外各寫一筆 `更正`。
- 不記的：嵌入影片、搬圖表、改版面、修錯字，還有發布前查證時改的（那些寫在 `verification.notes`）。
- 不屬於單一文章的錯（例如全站的圖表程式），寫在 `src/lib/site-corrections.ts`。
- 更正也要林老師同意才推上去。

## 影片狀態怎麼保持正確

`video` 欄位不靠人記得回來改。`scripts/sync-videos.mjs` 會到 YouTube 核對：

- 已經有 `youtube_id` 的，核對是公開、不公開、私人還是被刪除。
- 還沒有 ID 的，到頻道 RSS 找標題一樣的公開影片，找到就填上 ID、改成公開。
- 被刪除的影片只會警告，不會自動改。

`node scripts/sync-videos.mjs` 只列結果，加 `--write` 才會改檔。影片上傳或改成公開後跑一次，改完推上 `main`。

## 從 Shorts 素材寫成文章

Shorts 的稿子（`script.json`）和驗證紀錄（`verification.md`）是起點，不是文章本身。不要把講稿照抄成內文：

- 回到完整原始資料（論文全文、官方公告、報導原文），補上 Shorts 放不下的東西：背景、研究方法、樣本和數字、限制、不同說法。
- 原文有清楚的數字可以比較時，就放圖表（`charts`），`note` 寫頁碼。
- 驗證表變成 `verification.rows`，文章新增的每個說法也要有一列，`result` 寫 `新增`；「這版改了什麼」寫進 `verification.notes`。
