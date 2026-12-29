import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 每篇一個 Markdown 檔：src/content/posts/<id>.md
// 欄位說明見 docs/format.md

const source = z.object({
  title: z.string(),
  url: z.string().url().optional(),
  kind: z.enum(['論文', '官方', '新聞', '其他']).default('其他'),
  // 授權：只有 CC BY 或 CC0 的圖才可以直接放，其餘一律自己畫
  license: z.string().default('未確認'),
  note: z.string().optional(),
});

const check = z.object({
  line: z.string(), // 稿子第幾句，例如 "3" 或 "12–15"
  claim: z.string(), // 稿子的說法
  where: z.string(), // 原文位置：頁碼或段落
  result: z.enum(['正確', '已修正', '新增', '觀點', '未確認', '錯誤']),
  note: z.string().optional(),
});

const chart = z.object({
  title: z.string(),
  unit: z.string().default('%'),
  max: z.number().optional(),
  note: z.string().optional(), // 圖下的說明，含出處頁碼
  groups: z.array(
    z.object({
      label: z.string(), // 例如 "商用偵測器"
      bars: z.array(z.object({ label: z.string(), value: z.number(), detail: z.string().optional() })),
    }),
  ),
});

// 文章最後的三題真假題。row 要和 verification.rows 某一列的 claim 完全一樣，原文位置就取自那一列。
const quizItem = z.object({
  statement: z.string(), // 給讀者猜的一句話
  answer: z.boolean(), // true＝真的，false＝假的
  row: z.string(), // 對應的查證表說法（claim）
  explain: z.string(), // 點了之後的一兩句說明
  quote: z.string().optional(), // 原文原句，查證表說明欄裡有的才放
  url: z.string().url().optional(), // 不寫就用 primary.url；依據是別的來源時寫那個來源的網址
});

// 發布後的更正。真的寫錯的（更正）一定要寫出原本的句子和改成什麼，少了就建置失敗。
const correction = z
  .object({
    date: z.string(), // 改正的日期（台北）
    kind: z.enum(['更正', '補充', '改寫']).default('更正'),
    where: z.string().optional(), // 在文章的哪裡
    before: z.string().optional(), // 原本怎麼寫：從 git 抄，不要憑印象重寫
    after: z.string().optional(), // 改成什麼
    what: z.string(), // 更正寫「哪裡錯」；補充和改寫寫「改了什麼」
    found: z.string().optional(), // 怎麼發現的
    logged: z.string().optional(), // 當時漏記、之後才補的，寫補記的日期
  })
  .refine((c) => c.kind !== '更正' || (!!c.before && !!c.after), {
    message: '更正要寫 before（原本的句子）和 after（改成什麼）；只是補充說明或改寫，請寫 kind: 補充 或 kind: 改寫',
  });

const fields = z.object({
  title: z.string(),
  type: z.enum(['時事', '科普']),
  date: z.coerce.date(), // 網站發布日（台北）
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  // 影片：status 照 YouTube 上的實際狀態寫。scripts/sync-videos.mjs 會定時到 YouTube 核對並回填。
  video: z
    .object({
      youtube_id: z.string().optional(), // 上傳後填；公開、不公開、私人都要填
      status: z.enum(['公開', '不公開', '私人', '未上傳', '製作中', '無影片']).default('未上傳'),
      style: z.string().optional(), // 例如 白板手繪、迷因大字
      checked_on: z.string().optional(), // 最後一次到 YouTube 核對狀態的日期（台北）
      // 影片和文字版不一樣的地方（例如影片是查證前做的）。有寫就會顯示在影片上方。
      differs: z.array(z.string()).default([]),
    })
    .refine((v) => !['公開', '不公開', '私人'].includes(v.status) || !!v.youtube_id, {
      message: '影片狀態是公開、不公開或私人時，一定要填 youtube_id',
    })
    .refine((v) => !v.youtube_id || ['公開', '不公開', '私人'].includes(v.status), {
      message: '填了 youtube_id，狀態就要是公開、不公開或私人',
    })
    .default({ status: '未上傳', differs: [] }),
  // 主要依據（論文或官方報告）
  primary: z.object({
    title: z.string(),
    authors: z.string().optional(),
    id: z.string().optional(), // 例如 arXiv:2612.08402
    url: z.string().url().optional(),
    published: z.string().optional(),
    status: z.string(), // 預印本、作者註明某會議接受、官方自行公布……
    disclosures: z.array(z.string()).default([]), // 利益關係、經費來源
  }),
  sources: z.array(source).default([]),
  verification: z.object({
    checked_on: z.string(), // 查證日期（台北）
    method: z.string(), // 例如 下載全文逐句對照
    read: z.string(), // 讀過哪些頁
    rows: z.array(check), // 文章的查證表：每段的說法對到原文
    script_rows: z.array(check).default([]), // 影片講稿的逐句查證（有影片的稿子才有）
    notes: z.array(z.string()).default([]),
    reviewed_by: z.string().optional(), // 誰最後把關
  }),
  ai_roles: z.array(z.object({ task: z.string(), by: z.string() })),
  charts: z.array(chart).default([]),
  calc: z.enum(['energy']).optional(), // 內文裡的試算；目前只有耗電試算（src/lib/energyCalc.ts）
  quiz: z.array(quizItem).length(3).optional(),
  corrections: z.array(correction).default([]),
});

// 真假題的 row 對不到查證表就建置失敗，避免查證表更正了、題目還是舊的
const quizMatchesRows = (d: { quiz?: { row: string }[]; verification: { rows: { claim: string }[] } }, ctx: z.RefinementCtx) => {
  d.quiz?.forEach((q, i) => {
    if (!d.verification.rows.some((r) => r.claim === q.row)) {
      ctx.addIssue({ code: 'custom', path: ['quiz', i, 'row'], message: `真假題第 ${i + 1} 題的 row 在查證表找不到一樣的說法` });
    }
  });
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: fields.superRefine(quizMatchesRows),
});

// 英文版：src/content/posts-en/<和中文版同一個檔名>.md。
// 影片的 youtube_id 和狀態只寫在中文版（同一支中文影片），英文版只寫影片和英文文字版不同的地方。
// 列舉值（type、result、kind）照中文寫，顯示時換成英文。
const postsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts-en' }),
  schema: fields.omit({ video: true }).extend({
    translated_on: z.string(), // 翻譯完成日期（台北）
    video_differs: z.array(z.string()).default([]),
  }).superRefine(quizMatchesRows),
});

export const collections = { posts, posts_en: postsEn };
