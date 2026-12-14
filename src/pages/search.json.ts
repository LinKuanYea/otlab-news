import type { APIRoute } from 'astro';
import { publishedPosts, fmtShort } from '../lib/posts';

// 搜尋用的索引：標題、摘要、標籤、內文（去掉 Markdown 符號）
export const GET: APIRoute = async () => {
  const posts = await publishedPosts();
  const items = posts.map((p) => ({
    url: `/posts/${p.id}/`,
    title: p.data.title,
    type: p.data.type,
    date: fmtShort(p.data.date),
    summary: p.data.summary,
    tags: p.data.tags,
    text: (p.body ?? '').replace(/[#*_>`\[\]()]/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
  return new Response(JSON.stringify(items), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
