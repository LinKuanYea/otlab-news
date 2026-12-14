// 到 YouTube 核對每篇文章的影片狀態，有出入就改 src/content/posts/*.md 的 video 欄位。
//
// 用法：
//   node scripts/sync-videos.mjs          只列出結果，不改檔案
//   node scripts/sync-videos.mjs --write  有出入就直接改檔案
//
// 怎麼判斷：
//   - 頻道 RSS（最新 15 支公開影片）：標題和文章標題一樣（去掉 #Shorts、空白、標點）就算同一支。
//   - YouTube oEmbed：200＝公開或不公開都看得到；401/403＝私人；404＝不存在。
//   - 已經填了 youtube_id 的，只核對那一支；沒填的，才用標題去 RSS 找。
// 不需要任何金鑰，只讀公開資料。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const POSTS = path.join(ROOT, 'src/content/posts');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/videos.config.json'), 'utf8'));
const WRITE = process.argv.includes('--write');
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Taipei' }).format(new Date());
const UA = { 'user-agent': 'otlab-news-video-sync (+https://news.otlab.org)', 'accept-language': 'zh-TW,en;q=0.8' };

const norm = (t) => t.replace(/#\S+/g, '').replace(/[\s\p{P}\p{S}]/gu, '').toLowerCase();

async function channelId() {
  if (cfg.channel_id) return cfg.channel_id;
  const r = await fetch(`https://www.youtube.com/${cfg.channel_handle}`, { headers: UA });
  const html = await r.text();
  const m = html.match(/"(?:externalId|channelId)":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/);
  if (!m) throw new Error(`找不到頻道 ID（HTTP ${r.status}）`);
  return m[1];
}

async function feed(id) {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { headers: UA });
  if (!r.ok) throw new Error(`頻道 RSS 讀取失敗（HTTP ${r.status}）`);
  const xml = await r.text();
  const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([^<]+)/)?.[1],
    title: unesc(e.match(/<title>([^<]*)/)?.[1] ?? ''),
    published: e.match(/<published>([^<]+)/)?.[1],
  }));
}

async function oembed(id) {
  const u = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`;
  const r = await fetch(u, { headers: UA });
  if (r.ok) return { visible: true, title: (await r.json()).title };
  if (r.status === 401 || r.status === 403) return { visible: false, private: true };
  if (r.status === 404 || r.status === 400) return { visible: false, missing: true };
  throw new Error(`oEmbed ${id} 回應 HTTP ${r.status}`);
}

// 讀 frontmatter 裡的 title 和 video 區塊（格式固定，見 docs/format.md）
function readPost(file) {
  const text = fs.readFileSync(file, 'utf8');
  const title = text.match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '');
  const block = text.match(/^video:\n((?:  .*\n)+)/m);
  const get = (k) => block?.[1].match(new RegExp(`^  ${k}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1].trim();
  return { file, text, title, block, video: { youtube_id: get('youtube_id'), status: get('status') ?? '未上傳' } };
}

function writeVideo(post, id, status) {
  const lines = post.block ? post.block[1].split('\n').filter(Boolean) : [];
  const keep = lines.filter((l) => !/^  (youtube_id|status|checked_on):/.test(l));
  const head = [`  youtube_id: "${id}"`, `  status: ${status}`].filter((l) => id || !l.includes('youtube_id'));
  const style = keep.filter((l) => /^  style:/.test(l));
  const rest = keep.filter((l) => !/^  style:/.test(l));
  const nb = ['video:', ...head, ...style, `  checked_on: "${today}"`, ...rest].join('\n') + '\n';
  const text = post.block ? post.text.replace(/^video:\n(?:  .*\n)+/m, nb) : post.text.replace(/^(primary:)/m, nb + '$1');
  fs.writeFileSync(post.file, text);
}

const cid = await channelId();
const entries = await feed(cid);
const inFeed = new Map(entries.map((e) => [e.id, e]));
const report = [];
let changed = 0;

for (const f of fs.readdirSync(POSTS).filter((f) => f.endsWith('.md')).sort()) {
  const post = readPost(path.join(POSTS, f));
  const cur = post.video;
  let id = cur.youtube_id;
  let status = cur.status;
  let note = '';

  if (!id) {
    const hit = entries.find((e) => norm(e.title) === norm(post.title));
    if (hit) { id = hit.id; note = `在頻道找到同標題的公開影片「${hit.title}」`; }
  }
  if (id) {
    const o = await oembed(id);
    if (o.visible) status = inFeed.has(id) ? '公開' : ['公開', '不公開'].includes(cur.status) ? cur.status : '不公開';
    else if (o.private) status = '私人';
    else { report.push(`⚠️ ${f}：影片 ${id} 在 YouTube 找不到（可能被刪除），請人工確認`); continue; }
  }
  if (id !== cur.youtube_id || status !== cur.status) {
    changed++;
    report.push(`✏️ ${f}：${cur.youtube_id ?? '（無 ID）'} ${cur.status} → ${id} ${status}${note ? `（${note}）` : ''}`);
    if (WRITE) writeVideo(post, id, status);
  } else {
    report.push(`✓ ${f}：${id ?? '（無 ID）'} ${status}`);
  }
}

const out = [`頻道 ${cfg.channel_handle}（${cid}），RSS ${entries.length} 支`, ...report, changed ? `共 ${changed} 篇要更新${WRITE ? '，已寫入' : '（加 --write 才會改檔）'}` : '全部一致'].join('\n');
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out.replace(/\n/g, '\n\n') + '\n');
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
