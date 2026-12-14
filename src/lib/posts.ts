import { getCollection } from 'astro:content';

// 已發布的文章，新的在前
export async function publishedPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title),
  );
}

// 標籤網址：空白換成連字號，例如「AI 搜尋」→ /tags/AI-搜尋/
export const tagSlug = (t: string) => t.trim().replace(/\s+/g, '-');
export const tagHref = (t: string) => `/tags/${tagSlug(t)}/`;

export const fmtShort = (d: Date) =>
  d.toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei', month: 'numeric', day: 'numeric' });
