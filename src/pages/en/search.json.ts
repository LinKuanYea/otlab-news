import type { APIRoute } from 'astro';
import { searchIndex } from '../../lib/posts';

// 搜尋用的索引：標題、摘要、標籤、內文（去掉 Markdown 符號）
export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await searchIndex('en')), { headers: { 'content-type': 'application/json; charset=utf-8' } });
