# 每篇文章的格式

每篇一個 Markdown 檔，放在 `src/content/posts/<日期>-<英文短名>.md`。檔案開頭 `---` 之間是結構化欄位，下面是文字版內文。欄位的正式定義在 `src/content.config.ts`，格式錯了網站會建置失敗，不會悄悄上線。

## 發布規則

- **只放查證完成、林老師同意的稿子。** 查證表的每一句都要對到原文位置。
- **還沒查證完的稿子**加 `draft: true`，網站不會顯示。
- **發布後要改內容**，一定在 `corrections` 加一筆，寫日期、改了什麼、為什麼。全站的更正紀錄頁會自動彙整。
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
| `video.youtube_id` | | YouTube 影片 ID，上傳後才填 |
| `video.status` | | `已上傳`、`未上傳`、`製作中` |
| `video.style` | | 例如 `白板手繪`、`迷因大字` |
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
| `corrections[]` | | 發布後的更正：`date`、`what`、`why` |

## 注意

- 查證表的值一律加雙引號（例如 `note: "3,143 個郡"`），因為數字裡的逗號會讓 YAML 讀錯。
- 圖表只放原文寫得清楚的數字，`note` 寫頁碼。

## 從 Shorts 素材產生

Shorts 的稿子（`script.json`）和驗證紀錄（`verification.md`）可以直接轉成一篇：稿子的句子變成內文段落，驗證表變成 `verification.rows`，「這版改了什麼」寫進 `verification.notes`。
