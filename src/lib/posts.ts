import { getCollection, type CollectionEntry } from 'astro:content';
import { type Lang, fmtShort as fmtShortL, path, label } from './i18n';
import { siteCorrections } from './site-corrections';

type Zh = CollectionEntry<'posts'>;
type En = CollectionEntry<'posts_en'>;

// 兩種語言共用的文章形狀。英文版的影片欄位取自同名的中文版（同一支中文影片），
// 只有 differs 用英文版自己寫的。
export type Post = {
  id: string;
  lang: Lang;
  entry: Zh | En;
  body: string;
  data: Zh['data'] & { translated_on?: string };
  hasOther: boolean; // 另一種語言有沒有同一篇
  zhScriptCount: number; // 中文版影片講稿查證的列數（英文版連過去用）
};

const byDate = (a: Post, b: Post) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title);

async function zhAll() {
  return getCollection('posts', ({ data }) => !data.draft);
}
async function enAll() {
  return getCollection('posts_en', ({ data }) => !data.draft);
}

// 已發布的文章，新的在前
export async function publishedPosts(lang: Lang = 'zh'): Promise<Post[]> {
  const zh = await zhAll();
  const en = await enAll();
  const enIds = new Set(en.map((p) => p.id));
  if (lang === 'zh') {
    return zh
      .map((p) => ({ id: p.id, lang, entry: p, body: p.body ?? '', data: p.data, hasOther: enIds.has(p.id), zhScriptCount: p.data.verification.script_rows.length }))
      .sort(byDate);
  }
  const zhById = new Map(zh.map((p) => [p.id, p]));
  // 英文版一定要有對應、已發布的中文版，影片狀態才有來源
  return en
    .filter((p) => zhById.has(p.id))
    .map((p) => {
      const z = zhById.get(p.id)!;
      const { video_differs, ...rest } = p.data;
      return {
        id: p.id,
        lang,
        entry: p,
        body: p.body ?? '',
        data: { ...rest, video: { ...z.data.video, differs: video_differs } },
        hasOther: true,
        zhScriptCount: z.data.verification.script_rows.length,
      };
    })
    .sort(byDate);
}

// 標籤網址：空白換成連字號，例如「AI 搜尋」→ /tags/AI-搜尋/
export const tagSlug = (t: string) => t.trim().replace(/\s+/g, '-');
export const tagHref = (t: string, lang: Lang = 'zh') => path(lang, `/tags/${tagSlug(t)}/`);
export const postHref = (id: string, lang: Lang = 'zh') => path(lang, `/posts/${id}/`);

export const fmtShort = (d: Date, lang: Lang = 'zh') => fmtShortL(lang, d);

// 一筆更正。id 是文章；全站的更正沒有 id。
export type Correction = Zh['data']['corrections'][number] & { id?: string; title: string };

// 某語言所有的更正（給全站更正紀錄頁），新的在前
export async function allCorrections(lang: Lang): Promise<Correction[]> {
  const posts = await publishedPosts(lang);
  return [
    ...siteCorrections.filter((c) => c.lang === lang),
    ...posts.flatMap((p) => p.data.corrections.map((c) => ({ ...c, id: p.id, title: p.data.title }))),
  ].sort((a, b) => b.date.localeCompare(a.date));
}

// 某語言的搜尋索引
export async function searchIndex(lang: Lang) {
  const posts = await publishedPosts(lang);
  return posts.map((p) => ({
    url: postHref(p.id, lang),
    title: p.data.title,
    type: label(lang, p.data.type),
    date: fmtShort(p.data.date, lang),
    summary: p.data.summary,
    tags: p.data.tags,
    text: p.body.replace(/[#*_>`\[\]()]/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
}
