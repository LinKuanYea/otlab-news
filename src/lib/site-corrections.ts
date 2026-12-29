import type { Correction } from './posts';
import type { Lang } from './i18n';

// 不屬於單一文章的更正（例如全站圖表的錯誤）。文章的更正寫在各篇的 corrections 欄。
export const siteCorrections: (Omit<Correction, 'id'> & { lang: Lang })[] = [
  {
    lang: "zh",
    title: "全站的長條圖",
    date: "2026-12-25",
    kind: "更正",
    before: "同一張圖裡，右邊數字比較長的那幾列，長條的全長會比較短",
    after: "每一列的長條用同一個全長來畫",
    what: "長條的長短沒有完全照比例，手機上最多大約差一成多（依字寬估算）。圖上標的數字不受影響。",
    found: "檢查全站圖表時。",
    logged: "2026-12-29",
  },
  {
    lang: "en",
    title: "All bar charts",
    date: "2026-12-25",
    kind: "更正",
    before: "Within one chart, rows with a longer number on the right were drawn on a shorter track",
    after: "Every row in a chart is now drawn on a track of the same length",
    what: "Bar lengths were not exactly to scale. On a phone the largest gap was a little over 10% (our estimate, based on text width). The numbers printed on the charts were not affected.",
    found: "While checking every chart on the site.",
    logged: "2026-12-29",
  },
];
