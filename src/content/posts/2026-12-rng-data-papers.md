---
title: "論文裡的「實驗數據」，其實是電腦亂數？AI 掃描數百萬篇論文抓出數百篇"
type: "時事"
date: "2026-12-21"
summary: "12 月 10 日起，新創公司 Blacklight 和研究者 Dan Elton 的「後設科學觀測站」先後公布：用 AI 工具掃描數百萬篇論文，找到數百篇論文裡被當成「量測資料」的數字，和常見程式語言的亂數產生器、常見種子產生的數字一模一樣。Nature 12 月 18 日報導兩邊合計 740 篇。這不等於這些論文都造假，但被標出的論文作者、期刊都已開始調查。"
tags: ["研究判讀", "亂數", "AI 工具", "研究誠信"]
draft: false
video:
  youtube_id: "I669UKgwnoE"
  status: 公開
  checked_on: "2026-12-21"
  style: "迷因大字"
primary:
  title: "Blacklight Science：papers-report-rng-data（2026/12/10，12/16–12/18 更新）"
  authors: "Blacklight Science（創辦人 Derik Kauffman）"
  url: "https://blacklight.science/posts/papers-report-rng-data/"
  published: "2026-12-10"
  status: "公司部落格公布的分析結果，沒有經過同儕審查；作者說會持續更新條目。"
  disclosures:
    - "Blacklight 創辦人在搜尋時用了 Anthropic 的 Claude（Gizmodo 轉述紐約時報）；Elton 的篩選步驟也用 Claude 模型。本站文章由 Claude 協助撰寫，這是利益關係，特此說明。"
    - "本站工作環境的網路設定擋住 blacklight.science、metascienceobservatory.org、nature.com 的直接下載；原文是用網頁擷取工具讀存檔取得摘述與數字，不是逐字全文。Nature 的報導頁讀取失敗，只讀到轉述。"
sources:
  - title: "Blacklight Science：500 篇論文的亂數資料報告（2026/12/10）"
    url: "https://blacklight.science/posts/papers-report-rng-data/"
    kind: "其他"
    license: "未確認；只引用說法與數字"
    note: "掃描範圍、排除哪些情況、兩個例子、期刊分布、不判斷意圖、限制。"
  - title: "Dan Elton：Detecting unreported random number generator usage in scientific papers and datasets（2026/12/10）"
    url: "https://moreisdifferent.blog/p/detecting-random-number-generator"
    kind: "其他"
    license: "未確認；只引用說法與數字"
    note: "比對流程、約 800 萬篇 PMC 論文、423 筆發現的來源、人工抽查 34 筆、期刊排名的解讀。"
  - title: "Metascience Observatory：Screening Europe PMC articles for RNG-generated data"
    url: "https://metascienceobservatory.org/scaling-forensic-metascience/findings/projects/europepmc-rng"
    kind: "其他"
    license: "未確認"
    note: "目前清單篇數、各篇審查狀態。"
  - title: "華盛頓大學蛋白質設計研究所：Statement on this week's Blacklight findings（12/12、12/14、12/17）"
    url: "https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/"
    kind: "官方"
    license: "未確認；只引用說法"
    note: "被標出論文的作者回應。"
  - title: "The Scientist：A Startup's Claim That 500 Papers Contain Random Data Divides Scientists"
    url: "https://www.the-scientist.com/a-startup-s-claim-that-500-papers-contain-random-data-divides-scientists-75411"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "研究誠信學者的批評與支持。"
  - title: "Gizmodo：AI Startup Claims Hundreds of Scientific Papers Used 'Random' Number Generators…（2026/12/15）"
    url: "https://gizmodo.com/ai-startup-claims-hundreds-of-scientific-papers-used-random-number-generators-to-produce-data-including-one-from-a-nobel-prize-winner-2000853018"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "事情怎麼開始、偽亂數的解釋。"
  - title: "Nature：AI flags hundreds of papers with data seemingly created by random number generators（2026/12/18）"
    url: "https://www.nature.com/articles/d41586-026-04116-6"
    kind: "新聞"
    license: "未確認"
    note: "740 篇合計與出版社回應；本站讀不到原頁，只讀到 ai.info 的轉述。"
verification:
  checked_on: "2026-12-21"
  method: "用網頁擷取工具讀 Blacklight、Elton、觀測站、研究所聲明四個第一手頁面的存檔，逐項取數字；再對照 The Scientist、Gizmodo 與 Nature 報導的轉述。亂數示範與兩段程式碼是本站自己用 Python（NumPy 2.5.3）跑的。"
  read: "四個第一手頁面（存檔摘述與數字，不是逐字全文）、The Scientist 與 Gizmodo（存檔摘述）、ai.info 對 Nature 報導的轉述。Nature 原頁讀取失敗。被標出的個別論文本站沒有逐篇讀。"
  reviewed_by: 林老師
  rows:
    - { line: "發生什麼事", claim: "12 月 10 日 Blacklight 公布 500 篇；掃描超過 100 萬篇有公開原始資料的論文", where: "Blacklight 報告開頭", result: "正確" }
    - { line: "發生什麼事", claim: "Nature 12 月 18 日報導兩邊合計 740 篇", where: "ai.info 轉述 Nature", result: "未確認", note: "Nature 原頁讀不到" }
    - { line: "電腦的亂數，其實不亂", claim: "電腦亂數是偽亂數：同一個種子、同一個演算法，每次產生同一串數字", where: "Blacklight 方法一節；Gizmodo", result: "正確" }
    - { line: "電腦的亂數，其實不亂", claim: "NumPy 種子 42 的前五個常態亂數（0.4967 等），同種子兩次相同、種子 7 不同", where: "本站自己執行 Python（NumPy 2.5.3）", result: "新增" }
    - { line: "電腦的亂數，其實不亂", claim: "3.58 + 0.25 × 種子 42 的 15 個亂數，前幾個是 3.70、3.55、3.74", where: "本站自己執行 Python；算式取自 Blacklight 例子一", result: "新增" }
    - { line: "兩個例子", claim: "PLOS One 2026 論文 15 位運動員攝氧量 = 3.58 + 0.25 × 種子 42 的亂數，到小數點後 14 位", where: "Blacklight 例子一", result: "新增" }
    - { line: "兩個例子", claim: "Nature 2021 一篇論文的 78 個角度和 MATLAB 預設亂數的一段相同", where: "Blacklight 例子二", result: "新增" }
    - { line: "怎麼找出來的", claim: "事情起於 10 月 PubPeer 上一則匿名留言，指出一篇論文的圖是 NumPy 種子 42 產生的", where: "Elton 背景一節；Gizmodo", result: "新增" }
    - { line: "怎麼找出來的", claim: "Elton 流程：先產生各種產生器與種子的輸出，從表格、補充檔、PDF 向量圖抽數字，在 GPU 比對，再用 AI 篩掉無辜情況；約 800 萬篇 PMC 論文，跑 8–9 天", where: "Elton 方法一節", result: "新增" }
    - { line: "結果與可信度", claim: "Elton 423 筆：表格 77、補充檔 237、向量圖 105；約每 10 萬篇 5 篇", where: "Elton 結果一節", result: "新增" }
    - { line: "結果與可信度", claim: "人工細查 34 筆，AI 判斷 33 筆對（97%）", where: "Elton 註腳", result: "新增" }
    - { line: "結果與可信度", claim: "觀測站目前清單 415 篇，各篇標示是否經人工看過", where: "觀測站專案頁（存檔 12/20）", result: "新增" }
    - { line: "不等於造假", claim: "排除有說明的模擬、繪圖抖動、補值；不判斷作者意圖，可能是忘了換掉的佔位數字或沒說明的模擬", where: "Blacklight 方法與結尾", result: "正確" }
    - { line: "不等於造假", claim: "2024 年諾貝爾化學獎得主 David Baker 的研究所承認一篇論文資料異常、道歉、重新量測並公開照片；之後用 AI 檢查自家 200 多篇，又標出 4 篇", where: "研究所聲明 12/12、12/14、12/17", result: "新增" }
    - { line: "期刊排名要小心看", claim: "Nature Communications 168 篇最多；這和它要求公開原始資料有關，不代表期刊比較差", where: "Blacklight 期刊圖；Elton 期刊一節", result: "正確" }
    - { line: "爭議", claim: "批評：一次丟出大量未驗證結果、方法不透明、可能讓人不敢公開資料、至少一筆讀錯", where: "The Scientist", result: "正確" }
    - { line: "爭議", claim: "多家出版社開始調查或研究資料檢查工具", where: "The Scientist（Springer Nature）；ai.info 轉述 Nature", result: "正確" }
    - { line: "讀這則新聞要注意的地方", claim: "Blacklight 估計超過 1%、一年加倍，沒說依據；只查得到常見種子", where: "Blacklight 限制一節", result: "正確" }
    - { line: "讀這則新聞要注意的地方", claim: "種子 42 從 2022 年左右變多，可能和 AI 代理產生假資料有關，作者自己說是推測", where: "Elton 結尾", result: "正確" }
    - { line: "跟我們有什麼關係", claim: "本站觀點：寫程式時用亂數產生示範資料要標清楚；科展資料也一樣", where: "—", result: "觀點" }
  notes:
    - "500、415、409、380 這些數字來自不同日期、不同清單，會持續變動；文中都寫明是誰、哪一天的數字。"
    - "「和亂數一樣」不等於「造假」：兩個團隊都明說不判斷作者意圖。文中不使用「造假論文」這種說法。"
quiz:
  - statement: "只要種子和演算法一樣，電腦每次產生的「亂數」都會一模一樣。"
    answer: true
    row: "電腦亂數是偽亂數：同一個種子、同一個演算法，每次產生同一串數字"
    explain: "電腦的亂數是「偽亂數」，照固定公式一個接一個算出來，所以可以重現，也才抓得到。"
  - statement: "論文被工具標出來，就證明作者故意造假。"
    answer: false
    row: "排除有說明的模擬、繪圖抖動、補值；不判斷作者意圖，可能是忘了換掉的佔位數字或沒說明的模擬"
    explain: "掃描的人不判斷作者的意圖。那些數字也可能是忘了換掉的佔位數字，或沒說明的模擬。"
  - statement: "Nature Communications 被標出最多篇，所以它的品質比其他期刊差。"
    answer: false
    row: "Nature Communications 168 篇最多；這和它要求公開原始資料有關，不代表期刊比較差"
    explain: "這和它要求作者公開原始資料有關。資料公開了，才有東西可以檢查。"
ai_roles:
  - { task: "選題、找來源、讀第一手頁面與報導、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐段對照來源、寫查證表、自己跑亂數示範", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "Blacklight 12 月 10 日的 500 篇，出現最多的期刊"
    unit: "篇"
    note: "Blacklight 報告的期刊圖（12/10 版，之後有更正）。共 136 種期刊，這裡只列前 6 名。篇數多和「這本期刊要求公開原始資料、論文量大」有關，不代表期刊比較差。"
    groups:
      - label: "被標出的論文篇數"
        bars:
          - { label: "Nature Communications", value: 168 }
          - { label: "PLOS One", value: 47 }
          - { label: "Nature", value: 20 }
          - { label: "PeerJ", value: 19 }
          - { label: "Communications Biology", value: 14 }
          - { label: "Scientific Reports", value: 12 }
  - title: "Elton 找到的 423 筆，數字藏在哪裡"
    unit: "筆"
    note: "Dan Elton 部落格（12/10，12/12–13 更新）。補充檔就是論文附的試算表、資料檔，最少人仔細看，卻最多。三類加起來是 419 筆，比總數 423 少 4 筆，原文沒有說明差在哪裡。"
    groups:
      - label: "數字的位置"
        bars:
          - { label: "補充檔", value: 237 }
          - { label: "PDF 圖裡的點", value: 105 }
          - { label: "論文表格", value: 77 }
corrections:
  - date: "2026-12-21"
    kind: "補充"
    where: "第二張圖的說明"
    what: "補充檔 237、PDF 圖 105、表格 77，三類加起來是 419 筆，比 Elton 寫的總數 423 少 4 筆。原文沒有說明差在哪裡，我們在圖說註明。數字沒有改。"
    found: "做影片時重讀 Elton 原文。"
---

## 發生什麼事

12 月 10 日，一家叫 Blacklight Science 的新創公司在部落格公布：他們用 AI 工具掃描了超過 100 萬篇附有公開原始資料的論文，找到 500 篇論文裡，被當成「實驗量測結果」的數字，其實和電腦亂數產生器的輸出一模一樣，論文裡卻沒有說明這些數字是模擬的。同一天，研究者 Dan Elton 也公布了自己做的另一份清單。Nature 在 12 月 18 日的報導把兩邊加起來，算出 740 篇不重複的論文（本站讀不到 Nature 原頁，這個數字是讀轉述得到的）。

## 電腦的亂數，其實不亂

學過程式的同學可能用過 `random`。電腦產生的亂數叫「偽亂數」：它不是真的丟骰子，而是一個固定的公式，從一個起點（種子，seed）開始，一個接一個算下去。

可以把它想成一本很厚、印滿數字的書。書裡的數字看起來毫無規律，種子就是「從第幾頁開始讀」。從同一頁開始讀，讀到的數字永遠一樣。這是故意設計的：寫程式的人需要「每次跑都一樣」，才能重現結果、找出錯誤。

本站自己用 Python 的 NumPy 試了一次（實際輸出的位數更多，這裡只留 4 位）：

```python
import numpy as np

# 種子設成 42，取 5 個常態分布亂數
np.random.seed(42)
print(np.random.randn(5))
# [ 0.4967 -0.1383  0.6477  1.523  -0.2342]

# 同一個種子，再跑一次
np.random.seed(42)
print(np.random.randn(5))
# [ 0.4967 -0.1383  0.6477  1.523  -0.2342]
# 一模一樣

# 換成種子 7
np.random.seed(7)
print(np.random.randn(5))
# [ 1.6905 -0.4659  0.0328  0.4075 -0.7889]
# 換了一串
```

再多一行，這串亂數就能變成「看起來像量測值」的數字：

```python
np.random.seed(42)
# 以 3.58 為中心、上下差約 0.25
data = 3.58 + 0.25 * np.random.randn(15)
print(data.round(2))
# [3.7  3.55 3.74 3.96 3.52 3.52 3.97
#  3.77 3.46 3.72 3.46 3.46 3.64 3.1
#  3.15]
```

這 15 個數字，看起來就像 15 個人的量測結果。下面第一個例子，Blacklight 說論文裡的 15 個數字，就等於這一行算出來的結果。

所以，只要有人用「常見的工具＋常見的種子」產生數字，別人就能用同樣的方法重新算出來、一位一位比對。42 是程式範例裡最常見的種子之一。

## 兩個例子

Blacklight 舉了兩個例子。一篇 2026 年的 PLOS One 論文，圖 1 是 15 位運動員跑 3000 公尺時的攝氧量；這 15 個數字，剛好等於「3.58 加上 0.25 乘以種子 42 的亂數」，連小數點後 14 位都一樣。真的量出來的資料，不可能這麼巧。另一篇 2021 年的 Nature 論文，圖裡 78 個角度，和 MATLAB 預設亂數中的一段完全相同。

## 怎麼找出來的

事情起點是 10 月：有人在論文討論平台 PubPeer 匿名留言，指出一篇論文的圖是 NumPy 種子 42 產生的。之後兩組人各自做了大規模的搜尋。

Elton 公開了做法：先讓電腦產生大量「各種工具、各種種子」的亂數序列；再從論文的表格、附加的資料檔、PDF 圖裡的點把數字抽出來；用顯示卡比對有沒有一樣的；最後用 AI 模型讀上下文，把無辜的情況篩掉。他掃了大約 800 萬篇開放取用的醫學與生命科學論文，整整跑了 8 到 9 天。

## 結果與可信度

Elton 找到 423 筆，大約每 10 萬篇有 5 篇。其中藏在「補充檔」（論文附的試算表）的最多，有 237 筆，比論文表格的 77 筆還多，因為補充檔最少人細看。他人工仔細檢查了 34 筆，AI 的判斷有 33 筆正確，約 97%；沒檢查的那些，還是可能有誤判。他的網站目前列出 415 篇，每篇都標示有沒有經過人工確認。

<div data-chart-slot="1"></div>

## 不等於造假

兩邊都特別強調：不判斷作者的意圖。有些情況是正常的，例如論文有說明是模擬、畫圖軟體為了讓點不重疊加的小抖動，或某些實驗常用的補值方法，這些都已排除。剩下的，也可能是寫程式時先放的「佔位數字」忘了換掉，或模擬沒寫清楚。但不論原因，用這些數字得到的結論都要重新檢查。

被標出的論文中，有一篇的資深作者是 2024 年諾貝爾化學獎得主 David Baker。他的研究所 12 月 12 日發聲明，承認資料異常、向讀者和期刊道歉；12 月 14 日用 67 張電子顯微鏡照片人工重新量測並公開；12 月 17 日說他們用 AI 代理檢查了自家 200 多篇論文，又標出 4 篇可能有問題，Baker 以資深作者身分負全責。

## 期刊排名要小心看

Blacklight 的清單裡，Nature Communications 有 168 篇最多。但兩邊都提醒：這本期刊論文量大，又要求作者公開原始資料，所以「比較容易被檢查」。只把資料藏起來的期刊，反而查不到。排名高不代表期刊比較差。

<div data-chart-slot="0"></div>

## 爭議

也有研究者不同意這種做法。《The Scientist》報導，研究誠信學者認為一次丟出幾百筆還沒人工驗證的 AI 結果，反而讓更正變得更難；也有人要求 Blacklight 公開模型與方法，因為部落格沒寫用了哪個 AI、人工查了幾篇；有人擔心大家以後會不敢公開資料；也已經有人指出至少一筆是讀錯資料。另一方面，Springer Nature 等出版社已開始調查被標出的論文，並研究導入資料檢查工具。

## 讀這則新聞要注意的地方

- 500、415、740 這些數字來自不同團隊、不同日期，而且還在變（Blacklight 12 月 16 到 18 日已經更正部分條目）。
- Blacklight 估計「超過 1% 的實證論文」有這種情況、一年內加倍，但沒有說怎麼算的。
- 這個方法只抓得到「常見工具＋常見種子」；用罕見種子或手打的數字，抓不到。所以找到的只是一部分。
- Elton 觀察到種子 42 從 2022 年左右變多，懷疑和 AI 寫程式工具幫人產生假資料有關，但他自己說這是推測。

## 跟我們有什麼關係

寫程式時用亂數產生「示範資料」很正常，課堂上我們也常這樣做。問題是：這些數字一旦被複製進報告、科展、論文，又沒標清楚，就會被當成真的。做科展或專題時，三個好習慣：模擬的資料要寫明是模擬、用了什麼種子；原始資料和程式一起保留；交出去前，自己檢查每個圖表的數字是從哪裡來的。

想一想：如果你的報告裡有一張表，別人問「這些數字怎麼來的」，你答得出來嗎？
