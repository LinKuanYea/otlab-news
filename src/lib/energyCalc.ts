// 耗電試算：數字、算法、文字和畫面都在這一個檔，中英文共用同一套算法。
// 建置時先用預設值算好畫面（沒有 JavaScript 也看得到結果和假設），瀏覽器再接手讓讀者改數字。
// 每個預設值和可調範圍都要能指到來源；沒有來源的，在「假設和來源」表裡直接寫「這是假設」。
export type Lang = 'zh' | 'en';

export const D = {
  median: 0.33, // Wh／題，OpenAI 報告 p11 表 1 中位數
  mean: 2.9, // Wh／題，同表平均
  long: [2.7, 3.91, 16], // Wh／題：同表第 90 百分位；報告 p4 引 Microsoft 長推理；本站推算（見 longFloor）
  tv: 81, // W，報告 p11 註 8：美國家中電視平均功率
  home: (345 * 12) / 365, // 度／天：台電 2025 年住宅每戶平均每月約 345 度
  days: [1, 30, 365],
  maxQ: 100,
  maxPeople: 40,
  start: { q: 4, long: 0, whLong: 2.7, people: 1, days: 1 },
};

// 最耗電的一成，平均一題至少用多少：
// 一半的題不超過中位數、另外四成不超過第 90 百分位，總平均要湊到 mean，剩下的一成就至少要這麼多。
export const longFloor = (median: number, p90: number, mean: number) => (mean - 0.5 * median - 0.4 * p90) / 0.1;

export interface Input { q: number; long: number; whLong: number; people: number; days: number }

export function compute(i: Input) {
  const n = i.people * i.days;
  const longWh = i.long * i.whLong * n;
  const wh = (i.q - i.long) * D.median * n + longWh;
  return {
    wh, // 照設定：一般問題用中位數，長工作用選的數字
    meanWh: i.q * D.mean * n, // 同樣題數，每題都用平均
    longShare: wh ? longWh / wh : 0,
    tvSeconds: (wh / D.tv) * 3600,
    homeShare: wh / 1000 / (D.home * i.days), // 和「一戶」同一段時間比，不乘人數
  };
}

const T = {
  zh: {
    h: '自己試算：問 AI 一天要用多少電？',
    intro: '改下面的數字，看結果怎麼變。每題的耗電來自研究報告，題數和人數是你的假設。',
    noJs: '要開啟 JavaScript 才能改數字。下面是用預設值算好的結果。',
    q: '每個人一天問幾題',
    qHelp: '先放 4 題。ChatGPT 在 2025 年 7 月每天約 25 億則訊息、每週約 7 億人用，除起來是每人每天約 3.6 則。',
    long: '其中幾題是又長又難的工作',
    longHelp: (n: string) => `先放 0 題，這是假設。其他題都算一般問題，每題 ${n} 瓦小時（中位數）。`,
    wh: '長工作一題算多少電',
    whOpt: [
      ['2.7 瓦小時', 'OpenAI 報告：九成的問題低於這個數字'],
      ['3.91 瓦小時', 'Microsoft 研究估的長推理問題'],
      ['16 瓦小時', '本站推算：最耗電的一成，平均至少這麼多'],
    ],
    people: '幾個人這樣用',
    peopleHelp: '先放 1 個人，這是假設。可以填你們班的人數，最多 40 人。',
    days: '算多久',
    dayOpt: ['一天', '30 天', '一年'],
    out: (e: string) => `大約用 ${e}`,
    tv: (s: string) => `相當於看電視${s}`,
    home: (s: string) => `和一戶台灣家庭比，約是它同一段時間用電的 ${s}。`,
    bars: '同樣的題數，兩種算法',
    mine: '照你的設定',
    allMean: '每題都用平均（2.9 瓦小時）',
    share0: '現在全部是一般問題。把一題改成長工作，看看數字跳多少。',
    share: (l: string, q: string, p: string) => `${q} 題裡有 ${l} 題是長工作，用掉大約 ${p} 的電。`,
    shareAll: '現在全部是長工作。',
    whichH: '該用中位數還是平均？',
    which: '中位數（0.33）是排在正中間的那一題，最接近大多數人隨手問的問題。平均（2.9）是全部的電除以全部的題數，被少數大工作拉高。想知道自己隨手一題，看中位數；想估很多人加起來的總量，用平均。',
    notH: '這個試算沒算到',
    not: [
      '訓練模型。報告另外列出某個旗艦模型的預訓練，攤到每題約 2.43 瓦小時，但建議不要直接加上去。',
      '蓋機房、製造伺服器和晶片。',
      '你自己的手機和電腦。',
      '資料從機房傳到你手上的網路用電，報告沒有提到。',
      '用水和碳排放，請看文章其他段落。',
    ],
    limit: '每題的數字是 OpenAI 自己算的，沒有經過獨立驗證；換成別家的 AI，或換一個月份，數字都可能不同。',
    raw: '假設和來源',
    cols: ['項目', '用的數字', '從哪裡來'],
    open: '打開來源',
    units: { wh: '瓦小時', kwh: '度', s: '秒', m: '分鐘', h: '小時', d: '天', y: '年', x: '倍', about: '約 ' },
  },
  en: {
    h: 'Try it yourself: how much electricity does a day of AI questions use?',
    intro: 'Change the numbers and watch the result. The electricity per question comes from research reports. The number of questions and people are your own guesses.',
    noJs: 'Turn on JavaScript to change the numbers. The result below uses the starting values.',
    q: 'Questions per person per day',
    qHelp: 'We start with 4. In July 2025, ChatGPT got about 2.5 billion messages a day and had about 700 million weekly users. That works out to about 3.6 messages per person per day.',
    long: 'How many of these are long, hard jobs',
    longHelp: (n: string) => `We start with 0, which is our guess. All the other questions count as typical questions, at ${n} Wh each (the median).`,
    wh: 'Electricity for one long job',
    whOpt: [
      ['2.7 Wh', 'OpenAI report: 90% of questions are below this'],
      ['3.91 Wh', 'Microsoft study: a long reasoning question'],
      ['16 Wh', 'Our own estimate: the heaviest 10% use at least this much on average'],
    ],
    people: 'How many people do this',
    peopleHelp: 'We start with 1 person, which is our guess. You can enter the size of your class, up to 40.',
    days: 'For how long',
    dayOpt: ['1 day', '30 days', '1 year'],
    out: (e: string) => `This uses about ${e}`,
    tv: (s: string) => `Like watching TV for ${s}`,
    home: (s: string) => `That is about ${s} the electricity one average home in Taiwan uses in the same time.`,
    bars: 'Same number of questions, two ways to count',
    mine: 'Your settings',
    allMean: 'Every question at the average (2.9 Wh)',
    share0: 'Right now, every question is a typical one. Change one to a long job and see how far the number jumps.',
    share: (l: string, q: string, p: string) => `Long jobs: ${l} of ${q} questions, but about ${p} of the electricity.`,
    shareAll: 'Right now, every question is a long job.',
    whichH: 'Median or average?',
    which: 'The median (0.33) is the question in the very middle. It is closest to what most people ask. The average (2.9) is all the electricity divided by all the questions, and a few big jobs pull it up. To think about one quick question of your own, use the median. To estimate the total for a lot of people, use the average.',
    notH: 'What this does not count',
    not: [
      'Training the model. The report gives a separate number for pre-training one flagship model, about 2.43 Wh per question, but advises against simply adding it.',
      'Building data centers and making servers and chips.',
      'Your own phone and computer.',
      'Sending the data from the data center to you. The report does not mention this.',
      'Water and carbon emissions. See the other parts of this article.',
    ],
    limit: 'OpenAI worked out the numbers per question itself, and nobody has checked them independently. They may be different for another company’s AI or in another month.',
    raw: 'Our assumptions and sources',
    cols: ['Item', 'Number used', 'Where it comes from'],
    open: 'Open the source',
    units: { wh: 'Wh', kwh: 'kWh', s: 'seconds', m: 'minutes', h: 'hours', d: 'days', y: 'years', x: 'times', about: 'about ' },
  },
};

const PDF = 'https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf';
const USE = 'https://www.nber.org/papers/w34255';
const HOME = 'https://ec.ltn.com.tw/article/breakingnews/5432329';

// 假設和來源表：項目、數字、說明、連結
export const SOURCES: Record<Lang, { item: string; value: string; from: string; url?: string; guess?: boolean }[]> = {
  zh: [
    { item: '一般問題', value: '每題 0.33 瓦小時，不能調', from: 'OpenAI 報告 p11 表 1 的中位數（2026 年 7 月）', url: PDF },
    { item: '平均', value: '每題 2.9 瓦小時，不能調', from: 'OpenAI 報告 p11 表 1 的平均', url: PDF },
    { item: '長工作：2.7', value: '每題 2.7 瓦小時（預設）', from: 'OpenAI 報告 p11 表 1 的第 90 百分位。報告沒有單獨公布長工作的數字，這是最耗電那一成的起點', url: PDF },
    { item: '長工作：3.91', value: '每題 3.91 瓦小時', from: 'Microsoft 研究用公開模型估的長推理問題，數字引自 OpenAI 報告 p4。不是 ChatGPT 的數字', url: PDF },
    { item: '長工作：16', value: '每題 16 瓦小時', from: '本站用表 1 的三個數字推算，不是報告的說法。一半的題不超過 0.33，另外四成不超過 2.7，平均要到 2.9，剩下的一成平均至少要 (2.9 − 0.5 × 0.33 − 0.4 × 2.7) ÷ 0.1，約 16.6。考慮原始數字四捨五入，最低約 15.8，所以取 16' },
    { item: '一天幾題', value: '預設 4 題，可調 1 到 100', from: '預設由 OpenAI 和學者的 ChatGPT 使用研究（p36）換算：25 億則 ÷ 7 億人，約 3.6，取整數。只含個人方案，而且一則訊息不一定等於報告裡的一題。上限 100 是假設', url: USE },
    { item: '長工作幾題', value: '預設 0，可調到全部', from: '這是假設。報告沒有說一般人有幾題是長工作', guess: true },
    { item: '幾個人', value: '預設 1，可調 1 到 40', from: '這是假設。上限大約是一個班', guess: true },
    { item: '電視', value: '81 瓦', from: 'OpenAI 報告 p11 註 8：美國家中電視 2020 年的平均功率。你家的電視可能不同', url: PDF },
    { item: '台灣家庭', value: '每戶每月約 345 度', from: '台電 2025 年統計，引自中央社報導（自由財經 2026-05-10）。345 × 12 ÷ 365，一天約 11.3 度', url: HOME },
  ],
  en: [
    { item: 'Typical question', value: '0.33 Wh each, fixed', from: 'The median in Table 1, p11 of the OpenAI report (July 2026)', url: PDF },
    { item: 'Average', value: '2.9 Wh each, fixed', from: 'The average (mean) in Table 1, p11 of the OpenAI report', url: PDF },
    { item: 'Long job: 2.7', value: '2.7 Wh each (starting value)', from: 'The 90th percentile in Table 1, p11 of the OpenAI report. The report gives no separate number for long jobs. This is where the heaviest 10% begins', url: PDF },
    { item: 'Long job: 3.91', value: '3.91 Wh each', from: 'A Microsoft study’s estimate for a long reasoning question on openly available models, as quoted on p4 of the OpenAI report. It is not a ChatGPT number', url: PDF },
    { item: 'Long job: 16', value: '16 Wh each', from: 'We worked this out from three numbers in Table 1. The report does not say it. Half of the questions use 0.33 or less, and the next 40% use 2.7 or less, but the average is 2.9. So the last 10% must average at least (2.9 − 0.5 × 0.33 − 0.4 × 2.7) ÷ 0.1, about 16.6. Because the original numbers are rounded, it could be as low as 15.8, so we use 16' },
    { item: 'Questions per day', value: 'Starts at 4, from 1 to 100', from: 'The starting value comes from a study of ChatGPT use by OpenAI and university researchers (p36): 2.5 billion messages ÷ 700 million users is about 3.6, rounded to 4. It covers personal plans only, and one message is not always one “question” in the report. The limit of 100 is our guess', url: USE },
    { item: 'Number of long jobs', value: 'Starts at 0, up to all of them', from: 'This is our guess. The report does not say how many long jobs a typical person runs', guess: true },
    { item: 'People', value: 'Starts at 1, from 1 to 40', from: 'This is our guess. The limit is about one class', guess: true },
    { item: 'TV', value: '81 watts', from: 'Footnote 8, p11 of the OpenAI report: the average power of TVs in US homes in 2020. Your TV may be different', url: PDF },
    { item: 'Home in Taiwan', value: 'About 345 kWh a month', from: 'Taipower’s 2025 figure, from a CNA news report (Liberty Times, May 10, 2026, in Chinese). 345 × 12 ÷ 365 is about 11.3 kWh a day', url: HOME },
  ],
};

const loc = { zh: 'zh-TW', en: 'en-US' };
// 三位有效數字；大數照整數寫，太小的數不會變成 0
export const num = (v: number, lang: Lang, sig = 3) =>
  v.toLocaleString(loc[lang], v >= 10 ** sig ? { maximumFractionDigits: 0 } : { maximumSignificantDigits: sig });
export const energy = (wh: number, lang: Lang) => {
  const u = T[lang].units;
  return Number(wh.toPrecision(3)) >= 1000 ? `${num(wh / 1000, lang)} ${u.kwh}` : `${num(wh, lang)} ${u.wh}`;
};
export const duration = (s: number, lang: Lang) => {
  const u = T[lang].units;
  const one = (v: number, unit: string) => {
    const t = num(v, lang, 2);
    return `${u.about}${t} ${lang === 'en' && t === '1' ? unit.slice(0, -1) : unit}`;
  };
  if (Math.round(s) < 60) return one(s, u.s);
  if (Math.round(s / 60) < 60) return one(s / 60, u.m);
  if (Math.round(s / 3600) < 48) return one(s / 3600, u.h);
  if (s / 86400 < 730) return one(s / 86400, u.d);
  return one(s / 86400 / 365, u.y);
};
export const share = (r: number, lang: Lang) => {
  const u = T[lang].units;
  if (Number(r.toPrecision(2)) >= 1) return `${num(r, lang, 2)} ${u.x}`;
  return `${num(r * 100, lang, 2)}%${lang === 'en' ? ' of' : ''}`;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 結果區會變動的文字，建置時和瀏覽器裡都用這一份
export function outputs(i: Input, lang: Lang) {
  const t = T[lang];
  const r = compute(i);
  const top = Math.max(r.wh, r.meanWh);
  return {
    main: t.out(energy(r.wh, lang)),
    tv: t.tv(duration(r.tvSeconds, lang)),
    home: t.home(share(r.homeShare, lang)),
    mine: energy(r.wh, lang),
    mean: energy(r.meanWh, lang),
    wMine: `${Math.max(0.5, (r.wh / top) * 100)}%`,
    wMean: `${Math.max(0.5, (r.meanWh / top) * 100)}%`,
    share: !i.long ? t.share0 : i.long === i.q ? t.shareAll : t.share(num(i.long, lang), num(i.q, lang), `${Math.round(r.longShare * 100)}%`),
  };
}

export function render(lang: Lang): string {
  const t = T[lang];
  const s = D.start;
  const o = outputs(s, lang);
  const id = (x: string) => `ec-${lang}-${x}`;
  const slider = (k: string, label: string, help: string, min: number, max: number, v: number) => `
<div class="ec-f"><label for="${id(k)}">${esc(label)}</label>
<div class="ec-row"><input type="range" data-r="${k}" min="${min}" max="${max}" value="${v}" tabindex="-1" aria-hidden="true">
<input type="number" id="${id(k)}" data-n="${k}" min="${min}" max="${max}" step="1" value="${v}" inputmode="numeric" aria-describedby="${id(k)}-h"></div>
<p class="ec-help" id="${id(k)}-h">${esc(help)}</p></div>`;
  const radios = (k: string, legend: string, opts: { v: number; a: string; b?: string }[], v: number) => `
<fieldset class="ec-f ec-${k}"><legend>${esc(legend)}</legend><div class="ec-opts">
${opts.map((x) => `<label class="ec-o"><input type="radio" name="${id(k)}" data-c="${k}" value="${x.v}"${x.v === v ? ' checked' : ''}><span><b>${esc(x.a)}</b>${x.b ? `<span class="ec-help">${esc(x.b)}</span>` : ''}</span></label>`).join('\n')}
</div></fieldset>`;
  const bar = (k: string, label: string, v: string, w: string) =>
    `<div class="ec-b ec-${k}"><div><span>${esc(label)}</span><b data-o="${k}">${v}</b></div><div class="ec-track" aria-hidden="true"><div class="ec-fill" data-w="${k}" style="width:${w}"></div></div></div>`;
  return `<section class="ec" data-lang="${lang}" aria-labelledby="${id('t')}">
<h3 id="${id('t')}">${esc(t.h)}</h3>
<p>${esc(t.intro)}</p>
<noscript><p><strong>${esc(t.noJs)}</strong></p></noscript>
<div class="ec-live">
<div class="ec-now" role="status"><p class="ec-main" data-o="main">${o.main}</p><p data-o="tv">${o.tv}</p></div>
<div class="ec-ctl">
${slider('q', t.q, t.qHelp, 1, D.maxQ, s.q)}
${slider('long', t.long, t.longHelp(String(D.median)), 0, s.q, s.long)}
${radios('whLong', t.wh, D.long.map((v, i) => ({ v, a: t.whOpt[i][0], b: t.whOpt[i][1] })), s.whLong)}
${slider('people', t.people, t.peopleHelp, 1, D.maxPeople, s.people)}
${radios('days', t.days, D.days.map((v, i) => ({ v, a: t.dayOpt[i] })), s.days)}
</div>
<div class="ec-out">
<p data-o="home">${o.home}</p>
<p class="ec-bh">${esc(t.bars)}</p>
${bar('mine', t.mine, o.mine, o.wMine)}
${bar('mean', t.allMean, o.mean, o.wMean)}
<p class="ec-share" data-o="share">${o.share}</p>
</div>
</div>
<h4>${esc(t.whichH)}</h4><p>${esc(t.which)}</p>
<h4>${esc(t.notH)}</h4><ul>${t.not.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<p class="ec-help">${esc(t.limit)}</p>
<details><summary>${esc(t.raw)}</summary>
<table class="ec-t"><thead><tr>${t.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>
${SOURCES[lang].map((r) => `<tr><td><b>${esc(r.item)}</b></td><td>${esc(r.value)}</td><td>${esc(r.from)}${lang === 'zh' ? '。' : '.'}${r.url ? ` <a href="${r.url}" rel="noopener">${t.open}</a>` : ''}</td></tr>`).join('\n')}
</tbody></table></details>
</section>`;
}

export function mount(root: HTMLElement) {
  const lang: Lang = root.dataset.lang === 'en' ? 'en' : 'zh';
  const state: Input = { ...D.start };
  const lim: Record<string, () => [number, number]> = {
    q: () => [1, D.maxQ],
    long: () => [0, state.q],
    people: () => [1, D.maxPeople],
  };
  const el = <E extends HTMLElement>(s: string) => root.querySelector<E>(s)!;
  const draw = (typing?: string) => {
    state.long = Math.min(state.long, state.q);
    for (const k of ['q', 'long', 'people'] as const) {
      const [a, b] = lim[k]();
      const r = el<HTMLInputElement>(`[data-r="${k}"]`);
      const n = el<HTMLInputElement>(`[data-n="${k}"]`);
      r.min = n.min = String(a);
      r.max = n.max = String(b);
      r.value = String(state[k]);
      if (typing !== k) n.value = String(state[k]); // 正在打字的那一格先不動，離開時才補正
    }
    const o = outputs(state, lang);
    for (const k of ['main', 'tv', 'home', 'mine', 'mean', 'share'] as const) {
      const x = el(`[data-o="${k}"]`);
      if (x.textContent !== o[k]) x.textContent = o[k];
    }
    el('[data-w="mine"]').style.width = o.wMine;
    el('[data-w="mean"]').style.width = o.wMean;
  };
  const set = (k: 'q' | 'long' | 'people', raw: string, typing: boolean) => {
    const v = Math.round(Number(raw));
    if (raw.trim() && Number.isFinite(v)) {
      const [a, b] = lim[k]();
      state[k] = Math.min(b, Math.max(a, v));
    }
    draw(typing ? k : undefined);
  };
  root.addEventListener('input', (e) => {
    const x = e.target as HTMLInputElement;
    if (x.dataset.r) set(x.dataset.r as 'q', x.value, false);
    else if (x.dataset.n) set(x.dataset.n as 'q', x.value, true);
    else if (x.dataset.c) {
      state[x.dataset.c as 'days'] = Number(x.value);
      draw();
    }
  });
  root.addEventListener('focusout', (e) => {
    if ((e.target as HTMLElement).dataset?.n) draw();
  });
  // 重新整理時瀏覽器可能留著上次的選項，先改回預設值，畫面和結果才一致
  for (const c of root.querySelectorAll<HTMLInputElement>('[data-c]')) c.checked = Number(c.value) === state[c.dataset.c as 'days'];
  root.classList.add('on');
  draw();
}

export const CSS = `
.ec{background:var(--panel);padding:18px 16px 14px;margin:28px 0;font-size:17px;overflow-wrap:anywhere}
.ec h3{font-size:22px;margin:0 0 6px}
.ec h4{font-size:18px;margin:22px 0 4px}
.ec p{margin:0 0 10px}
.ec ul{margin:0 0 10px;padding-left:1.2em}
.ec .ec-help{display:block;margin:2px 0 0;font-size:14.5px;line-height:1.6;color:var(--mute);font-weight:400}
.ec .ec-ctl{display:none}
.ec.on .ec-ctl{display:block}
.ec .ec-f{margin:0;padding:14px 0;border:0;border-top:1px solid var(--rule);min-width:0}
.ec .ec-f>label,.ec legend{font-weight:700;padding:0}
.ec legend{float:left;width:100%;margin-bottom:6px}
.ec legend+*{clear:both}
.ec .ec-row{display:grid;grid-template-columns:minmax(0,1fr) 5.2em;gap:14px;align-items:center}
.ec input[type=range]{width:100%;height:44px;margin:0;accent-color:var(--bar);cursor:pointer}
.ec input[type=number]{width:100%;min-height:44px;font:inherit;font-weight:700;padding:4px 8px;border:1px solid var(--ink);background:var(--bg);color:var(--ink)}
.ec .ec-opts{display:grid;gap:6px}
.ec .ec-days .ec-opts{grid-template-columns:repeat(auto-fit,minmax(7.2em,1fr))}
.ec .ec-o{display:flex;gap:10px;align-items:flex-start;min-height:44px;padding:8px 10px;border:1px solid var(--rule);background:var(--bg);line-height:1.5;cursor:pointer}
.ec .ec-o span{min-width:0}
.ec .ec-o:has(input:checked){border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.ec .ec-o input{flex:none;width:18px;height:18px;margin:4px 0 0;accent-color:var(--bar)}
.ec .ec-now{position:sticky;top:var(--ec-top,0px);z-index:1;background:var(--panel);border-bottom:3px solid var(--ink);padding:8px 0}
.ec .ec-now p{margin:0;font-size:16px;line-height:1.5}
.ec .ec-now .ec-main{font-size:clamp(23px,6vw,31px);font-weight:800;line-height:1.3}
.ec .ec-out{border-top:1px solid var(--rule);padding-top:14px}
.ec .ec-bh{font-weight:700;margin:0 0 4px}
.ec .ec-b{padding:5px 0;font-size:15.5px;line-height:1.5}
.ec .ec-b>div:first-child{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.ec .ec-track{height:20px;margin-top:2px;background:color-mix(in srgb,var(--rule) 60%,transparent)}
.ec .ec-fill{height:100%;background:var(--bar)}
.ec .ec-mean .ec-fill{background:var(--mute)}
.ec .ec-b b{white-space:nowrap}
.ec .ec-share{margin-top:8px}
.ec summary{cursor:pointer;font-weight:700;min-height:44px;padding:8px 0}
.ec .ec-t{font-size:14.5px;line-height:1.6}
.ec .ec-t th:first-child{width:23%}
.ec .ec-t th:nth-child(2){width:27%}
@media (max-width:600px){
.ec .ec-t,.ec .ec-t tbody,.ec .ec-t tr,.ec .ec-t td{display:block;width:auto}
.ec .ec-t thead{display:none}
.ec .ec-t tr{border-bottom:1px solid var(--rule);padding:10px 0}
.ec .ec-t td{border:0;padding:1px 0}
}
@media (prefers-reduced-motion:no-preference){.ec .ec-fill{transition:width .25s ease-out}}
`;
