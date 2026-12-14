---
title: 話太短，就被當成 AI 假聲音？
type: 科普
date: 2026-12-14
summary: 很多假聲音資料集裡，真假聲音的長度、空白、音量本來就不同，偵測器只看長短就能分對八成多。真人說話剪成 1 秒，商用偵測器誤判跳到 20%。
tags: [深偽, AI 偵測]
video:
  youtube_id: "1_WwQxmp-KM"
  status: 公開
  style: 白板手繪
  checked_on: "2026-12-14"
primary:
  title: "Right for the Wrong Reasons: Trivial Shortcuts in Audio Deepfake Datasets"
  authors: Müller、Kawa 等人
  id: arXiv:2612.07089
  url: https://arxiv.org/abs/2612.07089
  published: 2026-12-04（v1）；本站讀的是 v2（2026-12-07）
  status: 作者在 arXiv 頁註明 AAAI 2027 接受；PDF 本身沒有寫
  disclosures:
    - 作者之一的單位是 Resemble AI，一家語音 AI 公司。
sources:
  - title: arXiv:2612.07089 論文頁與全文 PDF
    url: https://arxiv.org/abs/2612.07089
    kind: 論文
    license: 未確認；本站只引用說法與數字，圖表都自己畫
verification:
  checked_on: "2026-12-14"
  method: 下載全文 PDF，稿子逐句對照原文
  read: 第 1–9 頁（正文與參考文獻）。第 10–18 頁（補充資料）沒有逐頁讀，稿子也沒有用到。
  reviewed_by: 林老師
  rows:
    - line: "1"
      claim: "太短就被當成假聲音？"
      where: "p1、p5"
      result: "正確"
      note: "開場問題"
    - line: "2"
      claim: "語音 AI 公司和歐洲研究機構、大學，12/4 公布，通過國際會議審查"
      where: "p1 作者單位；arXiv 頁"
      result: "已修正"
      note: "Fraunhofer AISEC、Resemble AI、Wrocław、NUST Politehnica Bucharest、TU Cluj-Napoca。原稿寫「歐洲大學」，Fraunhofer 是研究機構，改成「研究機構、大學」並補上語音 AI 公司"
    - line: "3"
      claim: "偵測器用真假資料訓練"
      where: "p1–2"
      result: "正確"
      note: "背景說明"
    - line: "4"
      claim: "20 個資料集，290 萬個音檔"
      where: "p1、p3"
      result: "正確"
      note: "2.9M files"
    - line: "5"
      claim: "長度、空白、音量、說話內容本來就不同"
      where: "p1、p6"
      result: "新增"
      note: "內容捷徑在 FakeOrReal 上 EER 9.6%（p6）。從正文補"
    - line: "6"
      claim: "假聲音平均 2.3 秒、真聲音 5.2 秒"
      where: "p1、p4"
      result: "正確"
      note: "FakeOrReal：2.3±0.8 vs 5.2±2.2 秒"
    - line: "7"
      claim: "只看長短就分對八成多"
      where: "p4"
      result: "正確"
      note: "只用長度的 EER 16.1%，約 84% 正確"
    - line: "8"
      claim: "商用偵測器：剪成 4 秒誤判約 2%"
      where: "p1、p5"
      result: "正確"
      note: "CommonVoice 真人語音，2.1%"
    - line: "9"
      claim: "剪成 1 秒，誤判跳到 20%"
      where: "p1、p5"
      result: "正確"
      note: "20.1%"
    - line: "10"
      claim: "自己訓練的偵測器，換一批沒看過的資料，1 秒真聲音八成五以上被當假"
      where: "p5–6 表 3"
      result: "新增"
      note: "在 FakeOrReal 訓練、ASVspoof19-LA 測試，真聲音剪成 1 秒：誤判率從 21–24% 升到 85.5–100%。從正文補"
    - line: "11"
      claim: "有經過審查、只測一個商用偵測器、不是定論"
      where: "p3、arXiv 頁"
      result: "正確"
      note: "一個未公開名稱的商用偵測器"
    - line: "12–15"
      claim: "跟你有什麼關係、建議、提問、留言"
      where: "—"
      result: "觀點"
      note: "觀點與互動，不是論文的事實"
  notes:
    - 查證時修改：第 2 句補上語音 AI 公司、「歐洲大學」改成「研究機構、大學」；第 5 句補「說話的內容」；從正文新增第 10 句。
charts:
  - title: 真人說話剪短後，被商用偵測器誤判成假的比例
    unit: "%"
    max: 25
    note: 一個未公開名稱的商用偵測器，CommonVoice 真人語音（論文 p1、p5）。
    groups:
      - label: 商用偵測器
        bars:
          - { label: 剪成 4 秒, value: 2.1 }
          - { label: 剪成 1 秒, value: 20.1 }
ai_roles:
  - { task: 選題、讀論文全文、寫稿, by: AI（Claude） }
  - { task: 逐句對照原文、寫查證表, by: AI（Claude） }
  - { task: 白板畫面（程式繪製）, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections: []
---

一句話太短，就會被當成 AI 做的假聲音？

一家語音 AI 公司和歐洲的研究機構、大學，12 月 4 號公布論文，已經通過國際會議審查。

假聲音偵測器，是拿一大堆真聲音和假聲音的資料訓練出來的。他們檢查了 20 個常用的資料集，總共 290 萬個音檔。發現很多資料集裡，真假聲音的長度、空白、音量，甚至說話的內容，本來就不一樣。像有一個資料集，假聲音平均 2.3 秒，真聲音平均 5.2 秒。這樣偵測器不用學會分辨聲音，只看長短，就能分對八成多。

他們測了一個商用偵測器：真人說話剪成 4 秒，被誤判成假的大約 2%。剪成 1 秒，誤判一下跳到 20%。他們自己訓練的偵測器更誇張：換一批沒看過的資料，1 秒的真聲音，八成五以上被當成假的。

這篇有經過審查，但只測了一個商用偵測器，還要更多研究確認，不是定論。

## 跟你有什麼關係？

偵測器說是假的，不一定真的是假的；很短的語音訊息，更別急著下結論。

你會相信 AI 偵測器的判斷嗎？
