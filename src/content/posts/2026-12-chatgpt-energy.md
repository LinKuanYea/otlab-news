---
title: 問 ChatGPT 一題，要用多少電？
type: 時事
date: 2026-12-14
summary: "OpenAI 公布推論耗電與用水報告：一般問題的耗電中位數約 0.33 瓦小時，平均卻是 2.9 瓦小時，差將近九倍，原因是少數又長又難的工作。發電用掉的水遠多於機房現場用水；訓練、做硬體和蓋機房都沒算進去，結果也沒有經過獨立驗證。"
tags: [AI 能源, 環境]
video:
  youtube_id: "a6uvJ-lobYs"
  status: 公開
  style: 迷因大字
  checked_on: "2026-12-15"
  differs:
    - "影片第 9 句說「像寫程式」。報告說平均被少數又長又難的工作拉高，但沒有直接說是寫程式；說明頁舉的例子是請 Codex 挑出最有希望的候選藥物。"
primary:
  title: "Inference Water and Energy Use（推論耗電與用水報告）"
  authors: OpenAI
  url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
  published: "2026-12-09"
  status: "公司自行計算與公布。有一位外部學者看過研究方法草稿，但沒有拿到資料和程式，結果沒有經過獨立驗證（報告 p10）。"
  disclosures:
    - "報告由 OpenAI 自己撰寫，數字也是 OpenAI 自己算的。"
    - "看過方法草稿的外部審閱者 John Bistline 博士是 Watershed 公司的科學負責人；他沒有拿到底層資料和程式（報告 p10）。"
sources:
  - title: "OpenAI：How much water and electricity does AI use?（說明頁）"
    url: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
    kind: 官方
    license: "未確認；只引用說法與數字，圖表都自己畫"
  - title: "OpenAI 報告 PDF：Inference Water and Energy Use"
    url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
    kind: 官方
    license: "未確認；只引用說法與數字，圖表都自己畫"
  - title: "How People Use ChatGPT（OpenAI 與學者的 ChatGPT 使用研究，NBER 工作論文 34255）"
    url: https://www.nber.org/papers/w34255
    kind: 論文
    license: "未確認；只引用數字"
    note: "只用在試算的「一天幾題」預設值"
  - title: "自由財經（中央社）：夏月電價 6/1 實施，住宅月均電費增至 1084 元"
    url: https://ec.ltn.com.tw/article/breakingnews/5432329
    kind: 新聞
    license: "未確認；只引用數字"
    note: "引用台電 2025 年住宅每戶平均用電，只用在試算"
verification:
  checked_on: "2026-12-14"
  method: "用網頁擷取工具（WebFetch）讀報告 PDF 與說明頁。工具不提供逐字全文，改取全部頁面的逐頁摘要，再針對方法、結果、排除項目、外部審閱等問題取回原文短句和頁碼；文章每個數字與說法逐一對到報告頁碼或說明頁段落。"
  read: "報告全部 18 頁的逐頁摘要；正文 p1–14 另外取回與文章有關的原文短句（附頁碼）；附錄 A（p15–17，美國各電網區間接用水係數的做法）和 p18 參考文獻只讀摘要，文章沒有用到。說明頁全文摘要與原文短句。沒有下載 PDF 檔本身，所以沒有逐字讀完全文。"
  reviewed_by: 林老師
  rows:
    - line: "第 1 段"
      claim: "各家研究的估計差很多，因為算的範圍不一樣，有的只算現場用水，有的連發電用水也算"
      where: "說明頁開頭"
      result: "新增"
      note: "說明頁：different studies measure different things；有的只算直接用水，有的也算間接用水"
    - line: "第 2 段"
      claim: "OpenAI 2026 年 12 月 9 日公布報告 Inference Water and Energy Use，估算 ChatGPT 和 Codex 回答一個問題的耗電和用水"
      where: "報告 p1；說明頁"
      result: "正確"
      note: "報告 p1 日期 December 9, 2026；說明頁同日"
    - line: "第 2 段"
      claim: "推論是模型訓練好之後拿來回答問題的階段"
      where: "名詞解釋"
      result: "新增"
      note: "一般名詞解釋；報告標題即為 inference（推論）"
    - line: "第 2 段"
      claim: "OpenAI 認為這是業界第一份同時評估直接和間接用水的 AI 推論研究，「第一份」是 OpenAI 自己的說法"
      where: "報告 p4"
      result: "新增"
      note: "what we believe is the first industry assessment of both direct and indirect water consumption for AI inference"
    - line: "第 3 段"
      claim: "從 2026 年 7 月所有 ChatGPT 和 Codex 問題抽 0.1%，含文字、圖片和語音"
      where: "報告 p1、p6"
      result: "新增"
      note: "p6：0.1% of all ChatGPT and Codex queries made during July 2026；includes traffic across multiple modes, including image and audio"
    - line: "第 3 段"
      claim: "一個問題＝使用者一次互動，加上產生回答所跑的所有運算請求"
      where: "報告 p6"
      result: "新增"
      note: "A query consists of one user interaction and all the inference requests made to serve the response"
    - line: "第 3 段"
      claim: "Codex 是 OpenAI 寫程式用的 AI 工具；比較耗電，權重調高"
      where: "報告 p10；Codex 為一般背景"
      result: "新增"
      note: "p10：we upweight Codex queries, which tend to be more energy intensive；p10 也說 Codex 在樣本中比例偏低。Codex 是什麼工具報告沒有定義，屬一般背景說明"
    - line: "第 4 段"
      claim: "資料來自 Google Cloud、Azure、CoreWeave 三家雲端業者，涵蓋超過 27% 的推論機房容量"
      where: "報告 p1、p2、p10"
      result: "新增"
      note: "p10：covers over 27% of our inference fleet capacity；p1：more than a quarter；p2 列出三家業者"
    - line: "第 4 段"
      claim: "API 流量不在內，因為沒有「一個使用者問題」的概念"
      where: "報告 p10"
      result: "新增"
      note: "We exclude API traffic，原因 lacks a conception of a user query。API 的白話解釋是一般背景"
    - line: "第 5 段"
      claim: "依每個請求處理的 token 數分配 GPU 用電，迴歸分析顯示 token 數解釋 86% 的 GPU 耗電差異"
      where: "報告 p7–8"
      result: "新增"
      note: "p8：the regression explains 86% of the variation in measured GPU energy（依 active tokens 分配）"
    - line: "第 5 段"
      claim: "待命、維修中的機器和冷卻等設施用電也按比例攤進去（PUE）"
      where: "報告 p2–3、p5、p8"
      result: "新增"
      note: "p5：site total 含 spare inference capacity, and idle machines undergoing validation or repair；PUE 用來 account for mechanical and other facility energy。PUE 的定義是一般名詞解釋"
    - line: "第 6 段"
      claim: "耗電中位數約 0.33 瓦小時，約看電視 15 秒"
      where: "報告 p11 表 1、註 8"
      result: "正確"
      note: "0.33 Wh corresponds to approximately 15 seconds of viewing（電視比喻是報告自己的）"
    - line: "第 6 段"
      claim: "平均 2.9 瓦小時，約中位數的 8.8 倍"
      where: "報告 p11 表 1"
      result: "正確"
      note: "2.9 ÷ 0.33 ≈ 8.8（簡單換算）"
    - line: "第 7 段"
      claim: "平均被重度使用者拉高：做較長、較難的工作，用掉多很多 token，耗電上升"
      where: "報告 p11"
      result: "新增"
      note: "ChatGPT and Codex per-query means are heavily skewed by power users, who use many more tokens；Power users, working on longer and harder tasks, end up using many more tokens"
    - line: "第 7 段"
      claim: "說明頁的例子：請 Codex 從實驗室資料挑出最有希望的候選藥物"
      where: "說明頁（中位數與平均段）"
      result: "新增"
      note: "a small share of long, demanding jobs, like asking Codex to select a leading drug candidate"
    - line: "第 7 段"
      claim: "平均甚至比第 90 百分位（2.7 瓦小時）還高"
      where: "報告 p11 表 1；說明頁"
      result: "新增"
      note: "P90 2.7 Wh、平均 2.9 Wh；說明頁：in some cases even above the 90th percentile"
    - line: "第 8 段"
      claim: "直接用水＝機房現場用的水；中位數 0.002 毫升（約一粒芝麻），平均 0.97 毫升"
      where: "報告 p3、p11 表 1、註 6"
      result: "新增"
      note: "We call water consumed onsite direct water use；芝麻比喻是報告註 6 自己的"
    - line: "第 8 段"
      claim: "算的是消耗掉、沒回到水源的水"
      where: "報告 p2–3"
      result: "新增"
      note: "報告把用水定義為 consumptive use（不回到水源）"
    - line: "第 9 段"
      claim: "發電也要用水（火力冷卻、水庫蒸發），叫間接用水，只算美國，因為資料"
      where: "報告 p3、p6"
      result: "新增"
      note: "p3：everything that consumes electricity also consumes water indirectly（火力、水力）；p6：limit ... indirect water analysis to the United States based on data availability"
    - line: "第 9 段"
      claim: "間接用水中位數 0.91 毫升、平均 11 毫升"
      where: "報告 p11 表 1"
      result: "正確"
      note: "表 1 Indirect Water (U.S. only)：0.91 mL／P90 11 mL／平均 11 mL"
    - line: "第 9 段"
      claim: "算進間接用水，用水量大約變成 5 到 9 倍"
      where: "報告 p14"
      result: "新增"
      note: "The water footprint is roughly five to nine times larger（報告自己的說法，沒有另外計算）"
    - line: "第 10 段"
      claim: "水力發電算的是總蒸發量而不是淨蒸發量；不算水力時間接用水中位數 0.55 毫升、平均 5.7 毫升"
      where: "報告 p10、p11 表 1"
      result: "新增"
      note: "p10：this is gross evaporation ... and not net evaporation；表 1 Excluding Hydropower：0.55／4.9／5.7 mL。「扣掉原本自然就會蒸發的量」是對淨蒸發量的白話解釋"
    - line: "第 10 段"
      claim: "碳排放（只算美國）中位數 0.15 公克二氧化碳當量，約燃油車開 0.6 公尺"
      where: "報告 p11 表 1、p12 註 9"
      result: "新增"
      note: "0.15 g CO2e corresponds to about 0.6 meters"
    - line: "第 11 段"
      claim: "沒算：後訓練與微調、蓋機房、製造伺服器（說明頁寫晶片）、使用者裝置、機房自己發電、API"
      where: "報告 p9、p10；說明頁"
      result: "新增"
      note: "p10：do not account for any post-training or finetuning；lifecycle or embodied ... from construction, server manufacturing, or end user devices；p9：onsite generation；說明頁：building data centers, or manufacturing chips"
    - line: "第 12 段"
      claim: "某旗艦模型預訓練耗電，到 2026 年 10 月 7 日攤到每個問題（含 ChatGPT、Codex、API）約 2.43 瓦小時"
      where: "報告 p7、p12"
      result: "新增"
      note: "p12：as of October 7th, 2026, the amortized per-query energy use is 2.43 Wh；p7：除以該模型服務的 ChatGPT、Codex 和 API 問題總數。報告沒有寫出模型名稱"
    - line: "第 12 段"
      claim: "報告建議不要直接加到推論數字，因為攤提還沒算完"
      where: "報告 p12"
      result: "新增"
      note: "we recommend against explicitly combining it ...；it is an unfinished amortization。「問題越多每題分到越少」是依 p7 的算法（總耗電÷問題數）做的解釋"
    - line: "第 13 段"
      claim: "OpenAI 自己算、自己公布；Watershed 的 John Bistline 博士看過方法草稿，但沒拿到資料和程式，也沒獨立驗證結果"
      where: "報告 p10"
      result: "正確"
      note: "did not include access to the underlying data or code, or independent verification of the results"
    - line: "第 14 段"
      claim: "只有一個月資料、只涵蓋四分之一多的容量；說明頁說研究的機房在檢查過的指標上與其他機房相近，但可能有其他差異"
      where: "報告 p6、p10；說明頁"
      result: "新增"
      note: "說明頁：match the rest of our fleet on the measures we checked, but there may be differences elsewhere"
    - line: "第 14 段"
      claim: "76% 的資料用雲端區域平均用水效率，作者預期會讓用水估計偏高"
      where: "報告 p6、p10"
      result: "新增"
      note: "p10：where we use regional WUE averages, we expect this to bias our estimates upward（AI 機房較新、較省水）"
    - line: "第 15 段"
      claim: "這是每一個問題的數字，不能拿來估個別機房的總需求或對當地的影響；總用量仍可能隨使用量成長"
      where: "報告 p14；說明頁"
      result: "新增"
      note: "p14：they do not estimate the total resource needs or local impacts of individual existing or planned facilities；說明頁提醒總用量仍可能成長"
    - line: "第 15 段"
      claim: "2026 年 3 月到 7 月，平均每題耗電降 27%、現場用水降 49%，主要是軟體效率提升"
      where: "報告 p12–13；說明頁"
      result: "新增"
      note: "p12：mean per-query total energy 降 27%，期間平均 token 數反而增加，主要是 efficiency gains at the software level；p13：onsite water 降 49%，Lower energy implies lower water use"
    - line: "第 16 段"
      claim: "Google 估 Gemini 文字提問中位數 0.24 瓦小時；Microsoft 研究每題 0.31 瓦小時；大致一致但量的範圍不同"
      where: "報告 p5、p13–14"
      result: "新增"
      note: "p5：0.24 Wh and 0.26 mL of onsite water for the median Gemini Apps text prompt；p13：0.31 Wh per query, with extremely long reasoning consuming 3.91 Wh；p13–14 說 broadly consistent 但量測邊界不同"
    - line: "第 17 段"
      claim: "隨手一題耗電約看電視十幾秒；跑複雜長工作可能是好幾倍；用 AI 前想想需不需要"
      where: "報告 p11（數字）"
      result: "觀點"
      note: "建議與提醒；數字依據同第 6、7 段"
    - line: "第 18 段"
      claim: "讀數字時問三件事：中位數還是平均、哪些沒算、誰算的有沒有獨立驗證"
      where: "—"
      result: "觀點"
      note: "閱讀建議"
    - line: "第 19 段"
      claim: "提問：AI 公司自己公布的數字可以相信到什麼程度"
      where: "—"
      result: "觀點"
      note: "給讀者的提問"
    - line: "試算"
      claim: "一般問題每題 0.33 瓦小時，平均 2.9，長工作預設 2.7（第 90 百分位）"
      where: "報告 p11 表 1"
      result: 正確
      note: "Energy 0.33 Wh／2.7 Wh／2.9 Wh。報告沒有單獨公布長工作或 Codex 一題的耗電"
    - line: "試算"
      claim: "長推理問題 3.91 瓦小時"
      where: "報告 p4、p13–14"
      result: 正確
      note: "報告引 Microsoft 研究（Oviedo et al.）：3.91 Wh for a long reasoning query。是在 H100 上跑 DeepSeek 和 Llama 模型的估計，不是 ChatGPT"
    - line: "試算"
      claim: "最耗電的一成，平均一題至少約 16 瓦小時"
      where: "由報告 p11 表 1 推算"
      result: 新增
      note: "本站推算，不是報告的說法。(2.9 − 0.5 × 0.33 − 0.4 × 2.7) ÷ 0.1 ≈ 16.6；用四捨五入前最保守的值算是 15.8。報告沒有寫百分位和平均的加權是否完全相同，這裡當成相同"
    - line: "試算"
      claim: "每人每天約 3.6 則訊息，預設取 4 題"
      where: "How People Use ChatGPT p36"
      result: 新增
      note: "p36：2025 年 7 月每週超過 7 億人使用、每天超過 25 億則訊息；2.5 ÷ 0.7 ≈ 3.6 是本站換算。只含個人方案；一則訊息不一定等於報告裡的一題"
    - line: "試算"
      claim: "電視以 81 瓦換算"
      where: "報告 p11 註 8"
      result: 正確
      note: "an average active power of 81 W for the U.S. installed television base in 2020。0.33 瓦小時約 15 秒、2.9 瓦小時約 2 分多鐘，和報告、說明頁一致"
    - line: "試算"
      claim: "台灣住宅每戶每月平均約 345 度"
      where: "自由財經（中央社）2026-05-10"
      result: 正確
      note: "台電 2025 年統計。公視、工商時報也引用台電：非夏月 308 度、夏月 418 度，按月份加權也是 345。沒有讀到台電自己的網頁"
    - line: "試算"
      claim: "隨手一題看中位數，很多人的總量用平均"
      where: "報告 p11"
      result: 正確
      note: "we expect the median values to be most representative of most users。總量＝平均 × 題數是平均的定義"
    - line: "試算"
      claim: "從機房傳到使用者手上的網路用電，報告沒有提到"
      where: "報告 p2、p5、p10"
      result: 新增
      note: "報告的 networking 是機房裡的網路設備；p10 排除使用者裝置，沒有談到機房外的傳輸"
    - line: "試算"
      claim: "長工作幾題、幾個人、一天最多 100 題"
      where: "—"
      result: 觀點
      note: "這些是假設，沒有來源，試算裡直接標明"
  script_rows:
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
      where: "報告 p6、p9、p11；說明頁"
      result: "已修正"
      note: "原稿寫「像寫程式、跑測試」。報告說重度使用者做較長、較難的工作會用掉更多 token；Codex 的問題通常比較耗電；沒有提到跑測試。刪掉「跑測試」。2026-12-14 重讀補註：報告 p11 沒有把平均偏高直接歸因於 Codex，Codex 較耗電是 p10 的說法；說明頁舉的例子是「請 Codex 挑出最有希望的候選藥物」，不是寫程式。講稿「像用 Codex 寫程式」可接受但不精確，文章改用說明頁的例子"
    - line: "10"
      claim: "訓練模型、做硬體、蓋資料中心的電都沒算進去"
      where: "報告 p10、p12；說明頁"
      result: "已修正"
      note: "原稿寫「做晶片」，報告寫的是伺服器製造，改成「做硬體」。預訓練另列一個攤提數字，報告建議不要跟推論數字相加；後訓練和微調沒算。2026-12-14 補註：說明頁寫的是 manufacturing chips，報告 p10 寫 server manufacturing，「做硬體」兩者都涵蓋"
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
    - "2026-12-14 改寫成文章：補上背景（各家估計為何不同、推論與訓練的差別）、方法（0.1% 抽樣、query 定義、三家雲端業者與 27% 容量、Codex 加權、依 token 分配耗電、PUE 與待命機器攤提、不含 API）、結果（耗電中位數／第 90 百分位／平均，直接與間接用水、不含水力的間接用水、碳排放）、沒算的項目與預訓練攤提 2.43 瓦小時及報告的使用提醒、外部審閱的範圍、其他限制（一個月、76% 用區域平均用水效率會偏高、不是總量或在地影響）、3 月到 7 月效率變化、與 Google 和 Microsoft 估計的比較，並加上兩張圖。"
    - "2026-12-14 重讀發現：講稿第 8–9 句「像用 Codex 寫程式」不夠精確（報告沒把平均偏高直接歸因於 Codex，說明頁的例子是挑候選藥物），文章改用說明頁的例子，講稿查證表補註。第 10 句「做硬體」維持，補註說明頁寫晶片、報告寫伺服器。"
    - "查證時修改：第 2 句刪掉「第一次」；第 9 句刪掉「跑測試」；第 10 句「做晶片」改「做硬體」；第 11 句改成「有外部學者看過方法，但結果沒經過獨立驗證」。"
    - "2026-12-15：依查證結果重新配音的影片已公開上傳，第 2、10、11 句已是查證後的說法；第 9 句的例子仍是「寫程式」，影片上方有註明。"
    - "原稿另外參考的 i10X News、Gizbot、Quartz 是轉述 OpenAI 報告的新聞，本頁的數字只以 OpenAI 原始報告為準。"
    - "報告全文是透過網頁擷取工具讀取，沒有直接下載 PDF；工具只提供逐頁摘要和原文短句，沒有逐字讀完全文。引用的句子都附報告頁碼。附錄 A（p15–17）只讀摘要，文章沒有用到。"
    - "2026-12-25 加上耗電試算：重讀報告 p4、p11、p13–14 和說明頁核對試算用的數字，另外查了 ChatGPT 使用研究和台灣住宅用電。算法用程式驗過，並和文章裡的 8.8 倍、電視 15 秒對過。"
charts:
  - title: "一個 ChatGPT 問題的耗電：平均比中位數高將近九倍"
    unit: 瓦小時
    max: 3
    note: "2026 年 7 月抽樣（OpenAI 報告 p11 表 1）。平均（2.9）甚至高於第 90 百分位（2.7），代表少數很耗電的長工作把平均拉高。電視比喻見報告 p11 註 8。"
    groups:
      - label: "每個問題的耗電"
        bars:
          - { label: "中位數", value: 0.33, detail: "約看電視 15 秒" }
          - { label: "第 90 百分位", value: 2.7, detail: "九成的問題低於這個數字" }
          - { label: "平均", value: 2.9, detail: "約中位數的 8.8 倍" }
  - title: "一個問題的用水：發電用水遠多於機房現場用水"
    unit: 毫升
    max: 12
    note: "OpenAI 報告 p11 表 1。直接用水是機房現場消耗的水；間接用水是發電消耗的水，只算美國機房。直接用水中位數 0.002 毫升太小，長條幾乎看不見。"
    groups:
      - label: "中位數"
        bars:
          - { label: "直接用水", value: 0.002, detail: "機房現場，約一粒芝麻" }
          - { label: "間接用水", value: 0.91, detail: "發電用水，只算美國" }
      - label: "平均"
        bars:
          - { label: "直接用水", value: 0.97, detail: "機房現場" }
          - { label: "間接用水", value: 11, detail: "發電用水，只算美國" }
quiz:
  - statement: "問 ChatGPT 一題的耗電，平均值是中位數的將近九倍。"
    answer: true
    row: "平均 2.9 瓦小時，約中位數的 8.8 倍"
    explain: "中位數 0.33 瓦小時，平均 2.9 瓦小時。少數又長又難的工作，把平均拉高了。"
  - statement: "ChatGPT 回答一題用掉的水，大部分是用在資料中心現場冷卻。"
    answer: false
    row: "間接用水中位數 0.91 毫升、平均 11 毫升"
    explain: "發電用掉的水更多。中位數是 0.91 毫升，現場用水只有 0.002 毫升。間接用水只算了美國。"
  - statement: "這份報告的數字，已經有外部學者拿到資料重新驗證過。"
    answer: false
    row: "OpenAI 自己算、自己公布；Watershed 的 John Bistline 博士看過方法草稿，但沒拿到資料和程式，也沒獨立驗證結果"
    explain: "有一位外部學者看過研究方法的草稿，但沒有拿到資料和程式，也沒有獨立驗證結果。"
    quote: "did not include access to the underlying data or code, or independent verification of the results"
calc: energy
ai_roles:
  - { task: "選題、讀報告、寫稿", by: "AI（Claude）" }
  - { task: "逐句對照報告、寫查證表", by: "AI（Claude）" }
  - { task: "迷因大字畫面（程式繪製）", by: "AI（Claude）" }
  - { task: "改寫成文章、重新查證", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
  - { task: "耗電試算（找假設和來源、寫程式、驗算）", by: "AI（Claude）" }
corrections:
  - date: "2026-12-14"
    kind: "更正"
    where: "內文，用水那一節"
    before: "因為只有美國有足夠的電網資料，這部分只算美國的機房"
    after: "報告說因為資料取得的限制，這部分只算美國的機房"
    what: "報告第 6 頁只寫 based on data availability（看資料能不能取得），沒有說其他國家沒有資料。"
    found: "翻譯英文版時對照報告。"
  - date: "2026-12-14"
    kind: "更正"
    where: "內文，為什麼平均比較高"
    before: "因為少數人叫 AI 做又長又難的工作，像用 Codex 寫程式，一次就用掉很多電。"
    after: "說明頁舉的例子是請 Codex 從實驗室資料裡挑出最有希望的候選藥物。"
    what: "「寫程式」是我們自己舉的例子。報告沒有說平均是被寫程式拉高的。"
    found: "改寫成完整文章時，重讀報告和說明頁。"
  - date: "2026-12-14"
    kind: "改寫"
    what: "依 OpenAI 報告與說明頁，補上背景、量測方法、耗電與用水數字、沒算的項目和限制，加兩張圖。"
  - date: "2026-12-14"
    kind: "更正"
    where: "耗電圖，中位數"
    before: "0.3 瓦小時"
    after: "0.33 瓦小時"
    what: "當時的圖表程式只留一位小數。內文寫的 0.33 沒有錯。"
    found: "重做圖表程式時。"
    logged: "2026-12-29"
  - date: "2026-12-25"
    kind: "更正"
    where: "用水圖，機房直接用水的中位數"
    before: "0 毫升"
    after: "0.002 毫升"
    what: "網站的圖表程式只留兩位小數，把很小的數字變成 0。內文和查證表的數字本來就對。"
    found: "檢查全站圖表時。"
  - date: "2026-12-29"
    kind: 補充
    what: "在耗電那一節加上可以自己改數字的試算，附假設和來源。內文和原本的數字沒有改。這是新增的內容，讓讀者自己試不同的假設。"
---

## 發生什麼事

你問 ChatGPT 一個問題，背後的資料中心要用掉多少電、多少水？過去各家研究的估計差很多，一個重要原因是大家算的範圍不一樣：有的只算資料中心現場用的水，有的連發電用掉的水也算進去。

OpenAI 在 2026 年 12 月 9 日公布一份報告《Inference Water and Energy Use》（推論耗電與用水），用自家真實的使用紀錄，估算 ChatGPT 和 Codex 回答一個問題要用多少電和水。「推論」是指模型已經訓練好、拿來回答問題的階段，跟「訓練」模型是兩回事。OpenAI 說，這是他們認為業界第一份同時評估直接和間接用水的 AI 推論研究，不過「第一份」是 OpenAI 自己的說法。

## 他們怎麼算

研究團隊從 2026 年 7 月所有 ChatGPT 和 Codex 的問題裡，抽出 0.1% 來分析，包含文字、圖片和語音。報告裡的「一個問題」，指使用者的一次互動，加上為了產生回答所跑的所有運算請求。Codex 是 OpenAI 寫程式用的 AI 工具，它在樣本裡比例偏低、又通常比較耗電，所以團隊把它的權重調高。

資料來自 Google Cloud、Azure、CoreWeave 三家雲端業者的機房紀錄，涵蓋 OpenAI 超過 27% 的推論機房容量，也就是四分之一多一點。API 流量不在內：API 是其他公司寫程式呼叫 OpenAI 模型的管道，報告說它沒有「一個使用者問題」的概念，所以排除。

電要怎麼分到每個問題上？團隊依每個請求實際處理的 token（模型處理文字時切成的小單位）數量來分配顯示卡（GPU）的用電；他們的迴歸分析顯示，token 數可以解釋 86% 的 GPU 耗電差異。接著，再把待命或維修中的機器，以及冷卻等機房設施的用電，按比例攤進去。後者用的是 PUE 這個指標，也就是機房總用電和電腦本身用電的比值。

## 耗電：平均比中位數高將近九倍

把所有問題的耗電從少排到多，正中間那一個（中位數）大約 0.33 瓦小時，報告說差不多是看電視 15 秒的電。但如果算平均，每個問題是 2.9 瓦小時，大約是中位數的 8.8 倍。

<div data-chart-slot="0"></div>

為什麼差這麼多？報告說，平均值被「重度使用者」大幅拉高：這些人讓 AI 做比較長、比較難的工作，模型要處理多很多 token，耗電也跟著上升。說明頁舉的例子是請 Codex 從實驗室資料裡挑出最有希望的候選藥物。少數這種大工作，把平均拉到比第 90 百分位（2.7 瓦小時）還高。換句話說，大部分問題都很省電，但少數非常耗電的工作決定了平均。

<div data-calc-slot></div>

## 用水：機房現場很少，發電用水多很多

資料中心現場用的水叫「直接用水」，主要是冷卻時蒸發掉的水。中位數只有 0.002 毫升，報告比喻成一粒芝麻大小；平均是 0.97 毫升。報告算的是「消耗」掉、沒有回到水源的水，不是流過去又流回來的水。

但發電本身也要用水，例如火力電廠的冷卻、水庫的蒸發，這叫「間接用水」。報告說因為資料取得的限制，這部分只算美國的機房：中位數 0.91 毫升，平均 11 毫升。報告說，把間接用水算進去，用水量大約變成原來的 5 到 9 倍。

<div data-chart-slot="1"></div>

間接用水裡，水力發電的影響很大，因為報告用的是水庫的總蒸發量，而不是扣掉原本自然就會蒸發的「淨蒸發量」。如果不算水力發電，間接用水中位數是 0.55 毫升、平均 5.7 毫升。報告也估了碳排放（同樣只算美國）：中位數 0.15 公克二氧化碳當量，大約是燃油車開 0.6 公尺。

## 沒算進去的東西

這些數字只算「回答問題」這一步。報告明白列出沒算的部分：訓練之後的後訓練與微調、蓋機房、製造伺服器（說明頁寫的是製造晶片）、使用者自己的手機和電腦，以及機房自己發電的耗能。前面提過的 API 流量也不在內。

預訓練（模型從大量資料學習的第一階段）另外列了一個數字：某一個旗艦模型的預訓練耗電，到 2026 年 10 月 7 日為止，攤到這個模型服務過的每個問題（包含 ChatGPT、Codex 和 API）約 2.43 瓦小時。報告特別提醒，不要把它直接加到推論的數字上，因為這個模型還在繼續服務，攤提還沒算完。它的算法是總耗電除以問題數，所以之後服務的問題越多，每題分到的數字就越小。

## 要注意的地方

第一，這是 OpenAI 自己算、自己公布的。報告說，Watershed 公司的科學負責人 John Bistline 博士看過研究方法的草稿，但他沒有拿到底層資料和程式碼，也沒有獨立驗證結果。

第二，範圍有限：只有一個月的資料，也只涵蓋四分之一多的推論容量。說明頁說，研究的機房在檢查過的指標上和其他機房相近，但其他方面可能有差異。報告也承認，76% 的資料用的是雲端區域平均的用水效率，而不是個別機房的數字，作者預期這會讓用水估計偏高，因為 AI 專用的機房通常比較新、比較省水。

第三，這是「每一個問題」的數字，不是總量。報告說，它不能拿來估計個別機房的總資源需求或對當地的影響。報告另外提到，2026 年 3 月到 7 月，平均每題耗電降了 27%，現場用水降了 49%，主要歸功於軟體效率提升；但說明頁也提醒，每題變省，總用量仍可能隨著使用量增加而上升。

報告也拿其他公司的研究來比：Google 估計 Gemini 文字提問的中位數是 0.24 瓦小時，Microsoft 的研究是每題 0.31 瓦小時。報告說結果大致一致，但各家量的範圍不同，不能直接比高低。

## 跟你有什麼關係

隨手問一個問題，耗電大約和看電視十幾秒差不多；但叫 AI 幫你跑一長串、很複雜的工作，耗電可能是一般問題的好幾倍甚至更多。下次用 AI 時可以想想：這件事真的需要讓 AI 跑一大串工作嗎？

讀這類數字時，也可以練習問三件事：算的是中位數還是平均？哪些東西沒算進去？是誰算的、有沒有人獨立驗證過？

你覺得，AI 公司自己公布的數字，可以相信到什麼程度？如果要讓你更相信，還需要什麼？
