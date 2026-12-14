// 中英兩種語言的介面文字。中文網址不變（/posts/…），英文版放在 /en/ 底下（/en/posts/…）。
// 文章裡的列舉值（時事、正確、公開……）在兩種語言的檔案裡都寫中文，顯示時才換成英文。

export type Lang = 'zh' | 'en';

export const prefix = (lang: Lang) => (lang === 'en' ? '/en' : '');
// 把中文版的路徑換成某語言的路徑，例如 path('en', '/posts/x/') → /en/posts/x/
export const path = (lang: Lang, p: string) => `${prefix(lang)}${p}`;

const locale = { zh: 'zh-TW', en: 'en-US' } as const;
export const numLocale = (lang: Lang) => locale[lang];

export const fmtShort = (lang: Lang, d: Date) =>
  d.toLocaleDateString(locale[lang], { timeZone: 'Asia/Taipei', month: lang === 'en' ? 'short' : 'numeric', day: 'numeric' });
export const fmtLong = (lang: Lang, d: Date) =>
  d.toLocaleDateString(locale[lang], { timeZone: 'Asia/Taipei', year: 'numeric', month: 'long', day: 'numeric' });

// 列舉值的英文
const labels: Record<string, string> = {
  時事: 'News',
  科普: 'Science',
  正確: 'Correct',
  已修正: 'Fixed',
  新增: 'Added',
  觀點: 'Opinion',
  未確認: 'Unconfirmed',
  錯誤: 'Wrong',
  公開: 'Public',
  不公開: 'Unlisted',
  私人: 'Private',
  未上傳: 'Not uploaded',
  製作中: 'In production',
  論文: 'Paper',
  官方: 'Official',
  新聞: 'News report',
  其他: 'Other',
};
export const label = (lang: Lang, v: string) => (lang === 'en' ? labels[v] ?? v : v);

export const ui = {
  zh: {
    htmlLang: 'zh-Hant-TW',
    siteName: 'OTLab 新聞網',
    brand: ['OTLab', '新聞網'],
    defaultDesc: '科技時事與科普，每篇附公開查證紀錄。',
    navLabel: '主選單',
    nav: { latest: '最新', tags: '標籤', search: '搜尋', about: '關於與查證方法', corrections: '更正紀錄' },
    switchLabel: 'English',
    switchTitle: 'Read in English',
    titleSep: '｜',
    // 首頁
    homeH1: '科技新聞，附上查證紀錄',
    homeIntro: '給高中生的科技時事與科普短片。每一篇都有文字版，也公開每一句話對照的原文出處和查證結果。',
    all: '全部',
    filterType: '篩選類型',
    noPosts: '還沒有文章。',
    // 文章列表
    checkedN: (n: number) => `查證 ${n} 句`,
    hasVideo: '有影片',
    metaSep: '・',
    // 文章頁
    videoLabel: '影片',
    differsHead: '影片和文字版有出入，以文字版為準：',
    videoTitle: (t: string) => `影片：${t}`,
    watchOnYT: '在 YouTube 上看',
    videoLang: '',
    novid: (s: string) => `影片${s === '製作中' ? '製作中' : s === '私人' ? '還沒公開' : '還沒上傳'}，先放文字版和查證紀錄。`,
    basis: '這篇的依據',
    status: '狀態：',
    disclosures: '揭露：',
    license: '授權：',
    paren: (s: string) => `（${s}）`,
    semi: '；',
    verifyH: '查證紀錄',
    verifyMeta: (d: { checked_on: string; method: string; read: string; reviewed_by?: string }) =>
      `查證日期 ${d.checked_on}（台北）・方法：${d.method}・讀過：${d.read}${d.reviewed_by ? `・把關：${d.reviewed_by}` : ''}`,
    scriptSummary: (n: number) => `影片講稿的逐句查證（${n} 列）`,
    scriptOnlyZh: '',
    aiH: 'AI 參與與分工',
    aiTask: '工作',
    aiBy: '誰做的',
    corrH: '更正紀錄',
    corrNone: '發布後還沒有更正。',
    corrItem: (c: { date: string; what: string; why?: string }) => `${c.what}${c.why ? `（${c.why}）` : ''}`,
    reportPre: '發現這篇有錯？請寫信到 ',
    reportPost: '，信件主旨會自動帶入文章標題。',
    reportSubject: (t: string) => `回報錯誤：${t}`,
    translatedNote: '',
    // 查證表
    unitPara: '段',
    unitLine: '句',
    whatArticle: '文章的說法',
    whatScript: '稿子的說法',
    whatSpoken: '講稿的說法',
    where: '原文位置',
    result: '結果',
    note: '說明',
    filterResults: '篩選查證結果',
    // 圖表
    chartHint: '點一下長條看說明。',
    chartData: '資料：',
    chartRaw: '看原始數字',
    chartCols: ['組別', '項目', '數值', '說明'],
    colon: '：',
    // 標籤
    tagsH: '所有標籤',
    tagsDesc: '依主題瀏覽 OTLab 新聞網的文章。',
    tagAll: '所有標籤',
    tagH: (t: string) => `標籤：${t}`,
    tagDesc: (t: string) => `OTLab 新聞網關於「${t}」的文章。`,
    tagCount: (n: number) => `共 ${n} 篇`,
    // 搜尋
    searchH: '搜尋',
    searchDesc: '搜尋 OTLab 新聞網的文章。',
    searchLabel: '關鍵字',
    searchPh: '例如：隱私、ChatGPT、深偽',
    searchNoJs: ['搜尋需要開啟 JavaScript；也可以從', '標籤', '瀏覽。'],
    // 更正紀錄
    corrPageH: '更正紀錄',
    corrCols: ['日期', '文章', '改了什麼', '為什麼'],
    corrPageNone: '目前還沒有發布後的更正。',
  },
  en: {
    htmlLang: 'en',
    siteName: 'OTLab News',
    brand: ['OTLab', 'News'],
    defaultDesc: 'Tech news and science explainers, each with a public fact-check record.',
    navLabel: 'Main menu',
    nav: { latest: 'Latest', tags: 'Tags', search: 'Search', about: 'About & method', corrections: 'Corrections' },
    switchLabel: '中文',
    switchTitle: '閱讀中文版',
    titleSep: ' | ',
    homeH1: 'Tech news, with the fact-check record',
    homeIntro:
      'Short tech news and science videos made for high-school students in Taiwan. Every post has a full text version and shows the source behind each claim and how it was checked.',
    all: 'All',
    filterType: 'Filter by type',
    noPosts: 'No posts yet.',
    checkedN: (n: number) => `${n} claims checked`,
    hasVideo: 'Video',
    metaSep: ' · ',
    videoLabel: 'Video',
    differsHead: 'The video differs from the text in these places. The text is the version to trust:',
    videoTitle: (t: string) => `Video: ${t}`,
    watchOnYT: 'Watch on YouTube',
    videoLang: 'The video is in Mandarin Chinese.',
    novid: (s: string) =>
      `The video is ${s === '製作中' ? 'still being made' : s === '私人' ? 'not public yet' : 'not uploaded yet'}. The text and the fact-check record are below.`,
    basis: 'What this post is based on',
    status: 'Status: ',
    disclosures: 'Disclosures: ',
    license: 'Licence: ',
    paren: (s: string) => ` (${s})`,
    semi: '; ',
    verifyH: 'Fact-check record',
    verifyMeta: (d: { checked_on: string; method: string; read: string; reviewed_by?: string }) =>
      `Checked ${d.checked_on} (Taipei time) · Method: ${d.method} · Read: ${d.read}${d.reviewed_by ? ` · Reviewed by: ${d.reviewed_by}` : ''}`,
    scriptSummary: (n: number) => `Line-by-line check of the video script (${n} rows)`,
    scriptOnlyZh: 'The video script is in Chinese, so its line-by-line check is on the Chinese page:',
    aiH: 'How AI was used',
    aiTask: 'Task',
    aiBy: 'Done by',
    corrH: 'Corrections',
    corrNone: 'No corrections since this post was published.',
    corrItem: (c: { date: string; what: string; why?: string }) => `${c.what}${c.why ? ` (${c.why})` : ''}`,
    reportPre: 'Found a mistake in this post? Email ',
    reportPost: '. The subject line will include the post title.',
    reportSubject: (t: string) => `Error report: ${t}`,
    translatedNote: 'This is a translation of the Chinese original. If the two differ, the Chinese version is the one we checked.',
    unitPara: 'Para.',
    unitLine: 'Line',
    whatArticle: 'What the article says',
    whatScript: 'What the script says',
    whatSpoken: 'What the script says',
    where: 'Where in the source',
    result: 'Result',
    note: 'Notes',
    filterResults: 'Filter fact-check results',
    chartHint: 'Tap a bar to see its details.',
    chartData: 'Data: ',
    chartRaw: 'Show the numbers',
    chartCols: ['Group', 'Item', 'Value', 'Notes'],
    colon: ': ',
    tagsH: 'All tags',
    tagsDesc: 'Browse OTLab News posts by topic.',
    tagAll: 'All tags',
    tagH: (t: string) => `Tag: ${t}`,
    tagDesc: (t: string) => `OTLab News posts about “${t}”.`,
    tagCount: (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`,
    searchH: 'Search',
    searchDesc: 'Search OTLab News posts.',
    searchLabel: 'Keywords',
    searchPh: 'For example: privacy, ChatGPT, deepfake',
    searchNoJs: ['Search needs JavaScript. You can also browse by ', 'tag', '.'],
    corrPageH: 'Corrections',
    corrCols: ['Date', 'Post', 'What changed', 'Why'],
    corrPageNone: 'No corrections since publication so far.',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
