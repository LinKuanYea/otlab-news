---
title: 問 ChatGPT 一題，要用多少電？
type: 時事
date: 2026-12-14
summary: OpenAI 公布推論耗電與用水報告：一般問題中位數約 0.33 瓦小時，平均卻是 2.9 瓦小時，差將近九倍。差距來自少數又長又難的工作；訓練、做硬體和蓋機房的電都沒算進去。
tags: [AI 能源, 環境]
video:
  status: 製作中
  style: 迷因大字
  checked_on: "2026-12-14"
primary:
  title: Inference Water and Energy Use（推論耗電與用水報告）
  authors: OpenAI
  url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
  published: "2026-12-09"
  status: 公司自行計算與公布。有一位外部學者看過研究方法，但沒有拿到資料和程式，結果沒有經過獨立驗證（報告 p10）。
  disclosures:
    - 報告由 OpenAI 自己撰寫，數字也是 OpenAI 自己算的。
sources:
  - title: OpenAI：How much water and electricity does AI use?（說明頁）
    url: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
    kind: 官方
    license: 未確認；只引用說法與數字，圖表都自己畫
  - title: OpenAI 報告 PDF：Inference Water and Energy Use
    url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
    kind: 官方
    license: 未確認；只引用說法與數字，圖表都自己畫
verification:
  checked_on: "2026-12-14"
  method: 稿子逐句對照 OpenAI 說明頁與報告全文
  read: OpenAI 說明頁；報告 p4、p6、p9–14（透過網頁擷取工具讀取，引用句附頁碼）。報告其餘頁沒有逐頁讀，稿子也沒有用到。
  reviewed_by: 林老師
  rows:
    - line: "1"
      claim: "問 ChatGPT 一個問題要用掉多少電"
      where: "—"
      result: "觀點"
      note: "開場問題"
    - line: "2"
      claim: "OpenAI 12/9 公布一份耗電和用水報告"
      where: "說明頁；報告 p4"
      result: "已修正"
      note: "原稿寫「第一次公布詳細的耗電報告」。報告說的是「我們認為是業界第一份同時評估直接與間接用水的研究」，第一次指的是用水，而且是 OpenAI 自己的說法。刪掉「第一次」"
    - line: "3"
      claim: "抽樣今年 7 月真實的使用紀錄"
      where: "報告 p6、p9"
      result: "正確"
      note: "抽 2026 年 7 月所有 ChatGPT 和 Codex 問題的 0.1%；資料涵蓋超過 27% 的推論機房容量；不含 API 流量（p10）"
    - line: "4–5"
      claim: "中位數約 0.33 瓦小時，差不多開電視 15 秒"
      where: "報告 p11"
      result: "正確"
      note: "電視 15 秒的比喻是報告自己寫的"
    - line: "6"
      claim: "資料中心現場用水 0.002 毫升，大概一粒芝麻"
      where: "報告 p11"
      result: "正確"
      note: "中位數；平均是 0.97 毫升。芝麻的比喻是報告自己寫的。發電用的水（間接用水）另算：中位數 0.91 毫升、平均 11 毫升"
    - line: "7"
      claim: "平均一個問題 2.9 瓦小時，將近九倍"
      where: "報告 p11"
      result: "正確"
      note: "2.9 ÷ 0.33 ≈ 8.8"
    - line: "8–9"
      claim: "為什麼差這麼多：少數人叫 AI 做又長又難的工作，像用 Codex 寫程式，一次用掉很多電"
      where: "報告 p6、p9、p11"
      result: "已修正"
      note: "原稿寫「像寫程式、跑測試」。報告說重度使用者做較長、較難的工作會用掉更多 token；Codex 的問題通常比較耗電；沒有提到跑測試。刪掉「跑測試」"
    - line: "10"
      claim: "訓練模型、做硬體、蓋資料中心的電都沒算進去"
      where: "報告 p10、p12"
      result: "已修正"
      note: "原稿寫「做晶片」，報告寫的是伺服器製造，改成「做硬體」。預訓練另列一個攤提數字，報告建議不要跟推論數字相加；後訓練和微調沒算"
    - line: "11"
      claim: "OpenAI 自己算的，結果沒經過獨立驗證"
      where: "報告 p10"
      result: "已修正"
      note: "原稿寫「還沒有外部單位驗證」。報告說有一位外部學者看過方法草稿，但沒有拿到資料和程式，也不包含獨立驗證結果。改得更精確"
    - line: "12–15"
      claim: "跟你有什麼關係、提問、留言"
      where: "—"
      result: "觀點"
      note: "觀點與互動，不是報告的事實"
  notes:
    - 查證時修改：第 2 句刪掉「第一次」；第 9 句刪掉「跑測試」；第 10 句「做晶片」改「做硬體」；第 11 句改成「有外部學者看過方法，但結果沒經過獨立驗證」。
    - 這支影片是在查證前做的，影片第 2、9、10、11 句仍是舊說法；影片正依查證結果重新配音，改好後再放上來。
    - 原稿另外參考的 i10X News、Gizbot、Quartz 是轉述 OpenAI 報告的新聞，本頁的數字只以 OpenAI 原始報告為準。
    - 報告全文是透過網頁擷取工具讀取，沒有直接下載 PDF；引用的句子都附報告頁碼。
charts:
  - title: 一個 ChatGPT 問題的耗電：中位數和平均差將近九倍
    unit: 瓦小時
    max: 3
    note: 2026 年 7 月抽樣（OpenAI 報告 p11）。平均被少數又長又難的工作拉高。
    groups:
      - label: 每個問題的耗電
        bars:
          - { label: 中位數, value: 0.33, detail: "約開電視 15 秒" }
          - { label: 平均, value: 2.9, detail: "約中位數的 8.8 倍" }
ai_roles:
  - { task: 選題、讀報告、寫稿, by: AI（Claude） }
  - { task: 逐句對照報告、寫查證表, by: AI（Claude） }
  - { task: 迷因大字畫面（程式繪製）, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections: []
---

你問 ChatGPT 一個問題，要用掉多少電？

OpenAI 在 12 月 9 號公布了一份耗電和用水報告。他們抽樣了今年 7 月真實的使用紀錄。

把每個問題的耗電由少排到多，正中間那一個，大約 0.33 瓦小時，差不多是開電視 15 秒的電。資料中心現場用的水，只有 0.002 毫升，大概一粒芝麻。

可是平均起來，一個問題要 2.9 瓦小時，將近九倍。

為什麼差這麼多？因為少數人叫 AI 做又長又難的工作，像用 Codex 寫程式，一次就用掉很多電。而且，訓練模型、做硬體、蓋資料中心的電，都沒有算進去。

這份報告是 OpenAI 自己算的。有一位外部學者看過研究方法，但結果沒有經過獨立驗證。

## 跟你有什麼關係？

隨手問一題，很省電。叫 AI 幫你跑一大堆工作，耗電就差很多。

你覺得，AI 公司自己公布的數字，可以相信嗎？
