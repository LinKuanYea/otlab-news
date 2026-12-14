---
title: 搜尋跳出 AI 摘要，你還會點進去嗎？
type: 科普
date: 2026-12-14
summary: 美國九成的地方公共事務搜尋都跳出 AI 摘要。實驗中，有摘要的結果被評得更相關、更可信，想點進來源的人卻從六成多掉到三成多。
tags: [AI 搜尋, 資訊素養]
video:
  status: 製作中
  style: 白板手繪
  checked_on: "2026-12-14"
primary:
  title: Generative AI search boosts perceived result quality regardless of the underlying information availability
  authors: Aubin Le Quéré、Corpus、Dong、Naaman
  id: arXiv:2612.08402
  url: https://arxiv.org/abs/2612.08402
  published: 2026-12-04（v1）
  status: 預印本，尚未經同行審查
sources:
  - title: arXiv:2612.08402 論文頁與全文 PDF
    url: https://arxiv.org/abs/2612.08402
    kind: 論文
    license: 未確認；本站只引用說法與數字，圖表都自己畫
verification:
  checked_on: "2026-12-14"
  method: 下載全文 PDF，稿子逐句對照原文
  read: 第 1–17 頁（正文、方法）。第 18–38 頁（參考文獻、附錄）沒有逐頁讀，稿子也沒有用到。
  reviewed_by: 林老師
  rows:
    - line: "1"
      claim: "搜尋跳出 AI 摘要，會不會點來源"
      where: "p1 摘要、p9"
      result: "正確"
      note: "開場問題，對應論文的點擊意願量測"
    - line: "2"
      claim: "康乃爾和伊利諾大學團隊，12/4 公布"
      where: "p1 作者單位；arXiv 頁 v1 2026-12-04"
      result: "正確"
      note: "Cornell Tech、UIUC"
    - line: "3"
      claim: "全美三千多個郡，115 個地方公共事務問題"
      where: "p1、p3、p12"
      result: "正確"
      note: "3,143 個郡，115 個 civic queries"
    - line: "4"
      claim: "去年底九成跳出 AI 摘要，資料少的小地方也一樣"
      where: "p4、p12"
      result: "正確"
      note: "2025 年 12 月稽核：327,969 / 361,444＝90.7%；除一個郡外都超過 80%"
    - line: "5"
      claim: "資料少的地方，摘要更常引資料庫和彙整網站，比較少用在地網站"
      where: "p4–5"
      result: "已修正"
      note: "人口最少一成約 30% vs 最多一成約 21%；在地來源約 35% vs 超過 50%。原稿寫「在地新聞」，論文量的是在地來源，改成「在地的網站」"
    - line: "6"
      claim: "將近兩千人做實驗，比較 AI 摘要和一般搜尋"
      where: "p6、p14"
      result: "正確"
      note: "N=1,971，線上招募，2026-05-15～22，三種條件"
    - line: "7"
      claim: "看到 AI 摘要覺得更相關、更可信"
      where: "p7"
      result: "正確"
      note: "相關性 +0.768（d=0.655）；可信度 +0.326（d=0.359）"
    - line: "8"
      claim: "同樣來源、少了摘要，分數比較低"
      where: "p7"
      result: "新增"
      note: "「AIO as SERP」條件：同樣來源、沒有摘要；AI 摘要組相關性 +0.989、可信度 +0.466。論文摘要沒寫，從正文補"
    - line: "9"
      claim: "想點進來源的人，六成多掉到三成多"
      where: "p9"
      result: "正確"
      note: "一般搜尋 67.65% / 61.74% → AI 摘要 35.8% / 32.8%。這是受試者自評「想點」，不是實際點擊"
    - line: "10"
      claim: "初步發現：看摘要的人比較分不出資料多寡"
      where: "p7–8"
      result: "正確"
      note: "探索性分析，差中差多數不顯著，所以稿子寫「初步發現」"
    - line: "11"
      claim: "未經同行審查、線上招募美國成人、不是定論"
      where: "p6、arXiv 頁"
      result: "正確"
      note: "預印本、便利樣本"
    - line: "12–15"
      claim: "跟你有什麼關係、建議、提問、留言"
      where: "—"
      result: "觀點"
      note: "觀點與互動，不是論文的事實"
  notes:
    - 查證時修改：第 5 句「在地新聞」改成「在地的網站」；第 6 句補上比較對象；從正文新增第 8 句。
charts:
  - title: 2025 年 12 月，地方公共事務搜尋有沒有跳出 AI 摘要
    unit: "%"
    max: 100
    note: 327,969 / 361,444 次搜尋（論文 p4、p12）。
    groups:
      - label: 全美 3,143 個郡
        bars:
          - { label: 跳出 AI 摘要, value: 90.7, detail: "327,969 次" }
          - { label: 沒有 AI 摘要, value: 9.3, detail: "33,475 次" }
ai_roles:
  - { task: 選題、讀論文全文、寫稿, by: AI（Claude） }
  - { task: 逐句對照原文、寫查證表, by: AI（Claude） }
  - { task: 白板畫面（程式繪製）, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections: []
---

你上網查資料，最上面跳出一段 AI 摘要，你還會點進去看來源嗎？

美國康乃爾和伊利諾大學的團隊，12 月 4 號公布了一篇新論文。他們先在全美三千多個郡，搜尋 115 個跟地方公共事務有關的問題。去年底，九成的搜尋都跳出 AI 摘要，連資料很少的小地方也一樣。資料少的地方，摘要更常引用資料庫和彙整網站，比較少用在地的網站。

接著找了將近兩千人做實驗，比較 AI 摘要和一般的搜尋結果。看到 AI 摘要的人，覺得結果更相關，也更可信。就算列出一模一樣的來源，只要少了那段摘要，分數就比較低。但想點進來源看看的人，從六成多掉到三成多。

還有一個初步發現：看摘要的人，比較分不出資料多跟資料少的差別。

先提醒，這是還沒經過同行審查的新研究，受試者是線上招募的美國成人，還不是定論。

## 跟你有什麼關係？

摘要讀起來很順，不代表資料很夠；重要的事，至少點開一個來源看看。

你看到 AI 摘要，還會往下滑嗎？
