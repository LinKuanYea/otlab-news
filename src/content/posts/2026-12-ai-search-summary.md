---
title: 搜尋跳出 AI 摘要，你還會點進去嗎？
type: 科普
date: 2026-12-14
summary: "美國九成的地方公共事務搜尋都跳出 AI 摘要，資料少的小地方也一樣。實驗中，有摘要的結果被評得更相關、更可信，覺得需要點進來源的比例卻從六成多掉到三成多。"
tags: [AI 搜尋, 資訊素養]
video:
  youtube_id: "UqqrSxob4Gc"
  status: 公開
  style: 白板手繪
  checked_on: "2026-12-14"
primary:
  title: "Generative AI search boosts perceived result quality regardless of the underlying information availability"
  authors: "Marianne Aubin Le Quéré、Isabel Corpus、Stephen Dong、Mor Naaman"
  id: arXiv:2612.08402
  url: https://arxiv.org/abs/2612.08402
  published: "2026-12-04（v1）"
  status: "預印本，尚未經同行審查"
  disclosures:
    - "研究經費來自奈特基金會（Knight Foundation）（論文 p15 致謝）"
sources:
  - title: arXiv:2612.08402 論文頁與全文 PDF
    url: https://arxiv.org/abs/2612.08402
    kind: 論文
    license: 未確認；本站只引用說法與數字，圖表都自己畫
verification:
  checked_on: "2026-12-14"
  method: "下載全文 PDF（38 頁），轉成文字後整篇讀完；文章逐段、影片講稿逐句對照原文頁碼"
  read: "全部 38 頁：正文與方法 p1–15、參考文獻 p15–19（瀏覽，只核對文章用到的引用）、附錄 A–F p20–38（預先註冊、115 個問句、來源分類、語言指標、統計模型表、問卷題目、實驗頁面、第一次稽核）。論文引用的皮尤研究中心調查原文沒有另外讀。"
  reviewed_by: 林老師
  rows:
    - line: "第 1 段"
      claim: "Google 搜尋最上面會先跳出 AI 寫的摘要（AI Overviews）"
      where: "p1"
      result: "新增"
      note: "p1：AIO 是自然語言的合成答案，位在結果頁最上方、傳統搜尋結果之前"
    - line: "第 1 段"
      claim: "這個功能 2024 年 5 月推出"
      where: "p1"
      result: "新增"
      note: "In May 2024, Google launched 'AI Overviews'"
    - line: "第 1 段"
      claim: "論文引用的皮尤研究中心調查：超過一半美國人說會讀這些摘要"
      where: "p1；參考文獻 [10]（p16）"
      result: "新增"
      note: "over half of Americans say they read these AI summaries [10]；[10] 為 Pew Research Center 2026 年 6 月。本站沒有另外讀皮尤原文，只轉述論文的引用"
    - line: "第 2 段"
      claim: "伊利諾大學香檳分校和康乃爾大學科技校區的團隊"
      where: "p1 作者單位"
      result: "正確"
      note: "第一作者在 University of Illinois Urbana-Champaign，其他三位在 Cornell Tech"
    - line: "第 2 段"
      claim: "2026 年 12 月 4 日在 arXiv 公布"
      where: "p1 側邊版本標記"
      result: "正確"
      note: "arXiv:2612.08402v1 [cs.CY] 4 Dec 2026"
    - line: "第 3 段"
      claim: "題目是地方公共事務，例如投票所幾點開、自來水乾不乾淨、怎麼申請警方事故報告"
      where: "p3、附錄 B p20"
      result: "新增"
      note: "civic queries；例句取自附錄問句清單：what time do polls open、how clean is tap water、how to get a police accident report"
    - line: "第 3 段"
      claim: "人口越多的地方，當地產生的網路內容通常越多"
      where: "p3"
      result: "新增"
      note: "the volume of locally produced online content scales with population [36, 37]"
    - line: "第 3 段"
      claim: "主要用郡人口代表資料多寡，再用教育程度和地方新聞資訊指數交叉檢查"
      where: "p3、p12"
      result: "新增"
      note: "人口為主要指標；教育程度（大學學歷比例）與布朗大學 Civic Information Index 的 News and Information 量表（100 分）為 convergent checks"
    - line: "第 4 段"
      claim: "稽核：研究者自己大量搜尋、存下結果分析"
      where: "p3、p12–13"
      result: "新增"
      note: "systematic audit；每次搜尋存下 AI 摘要文字、摘要列的來源、前十個傳統搜尋結果"
    - line: "第 4 段"
      claim: "從 Google 自動完成收集真實搜尋句，篩選、分群後留下 115 個問句"
      where: "p12"
      result: "新增"
      note: "104,302 個搜尋句 → 只留含地點的問句 1,284 個 → 分成 197 群 → 每群挑最一般的一句，共 115 個"
    - line: "第 4 段"
      claim: "涵蓋健康、交通、教育、治安、環境等社區資訊需求"
      where: "p12"
      result: "新增"
      note: "Friedland 八類：health, transportation, civics, emergencies and public safety, education, politics, economy, environment"
    - line: "第 4 段"
      claim: "每個問題套上全美 3,143 個郡的郡治地名去搜"
      where: "p3、p12"
      result: "正確"
      note: "we run the 115 searches for each of the 3,143 counties；地名用 county seat"
    - line: "第 5 段"
      claim: "2025 年 12 月收到 361,444 次搜尋，327,969 次跳出 AI 摘要，90.7%"
      where: "p4、p12–13"
      result: "正確"
      note: "Google shows an AIO in response to 90.7% of our queries (327,969 out of 361,444)；第二次稽核在 2025 年 12 月，用 SerpAPI"
    - line: "第 5 段"
      claim: "除了一個郡，每個郡都超過八成"
      where: "p4"
      result: "正確"
      note: "more than 80% of queries in nearly every county (all but one)"
    - line: "第 5 段"
      claim: "模型估計 1 萬人的郡約 96.2%、100 萬人的郡約 94.6%，小地方略高"
      where: "p4"
      result: "新增"
      note: "模型估計值；10 萬人的郡為 95.5%。人口等變數只解釋不到 1% 的變異（marginal R² = 0.003）"
    - line: "第 6 段"
      claim: "2025 年 3 到 6 月那一輪只有 67.3%"
      where: "p5、p12"
      result: "新增"
      note: "243,291 of 361,426 queries (67.3%)"
    - line: "第 6 段"
      claim: "3 月不到一半，6 月初約四分之三，Google 正在擴大推出"
      where: "p5、p36、p38 圖 10"
      result: "新增"
      note: "under 50% … in March 2025 … around 75% by the beginning of June 2025；作者說 the feature was actively being rolled out"
    - line: "第 6 段"
      claim: "搜尋都是問句，較容易觸發摘要，九成可能是上限"
      where: "p4"
      result: "新增"
      note: "These results likely represent an upper bound, since our queries were phrased as questions"
    - line: "第 7 段"
      claim: "每則 AI 摘要平均列出約 7 個來源"
      where: "p13、p27 表 3"
      result: "新增"
      note: "7.1 mean sources cited per AI Overview（表 3：7.09）"
    - line: "第 7 段"
      claim: "用 GPT-5-mini 把十五萬多個網站分成 16 類"
      where: "p3、p13"
      result: "新增"
      note: "AI 摘要來源共 154,115 個不同網域；16 類互斥，例如地方新聞、全國新聞、政府、資料庫或彙整網站、社群媒體或論壇、維基百科"
    - line: "第 7 段"
      claim: "作者親手標約一百個網站，和模型一致約九成"
      where: "p13、p25 表 2"
      result: "新增"
      note: "p13：兩位作者標 100 個網域，人與人 κ = 0.92，人與模型 0.9、0.89；附錄表 2 為 99 個網域，accuracy 0.899、0.889。論文前後數字略有出入，文章寫「約」"
    - line: "第 8 段"
      claim: "資料庫或彙整網站：房價、天氣、人口統計等，把別處資料整理成可查詢的形式，通常不是原創報導"
      where: "附錄 C 表 1 p23"
      result: "新增"
      note: "例：Zillow、Weather.com、DataUSA；organize and present information collected from elsewhere rather than creating original content"
    - line: "第 8 段"
      claim: "最常被引用：資料庫或彙整網站 26.1%，其次政府 18.6%、社群媒體或論壇 10.4%"
      where: "p5、p26"
      result: "新增"
      note: "26.1%（N = 606,194）、18.6%（N = 432,963）、10.4%（N = 241,810）"
    - line: "第 9 段"
      claim: "人口最少一成的郡約三成來源是資料庫或彙整網站，最多一成約 21%"
      where: "p4 圖 1 說明、p5"
      result: "正確"
      note: "approximately 30% in the lowest decile to 21% in the highest；正文寫 about one fifth vs over 30%"
    - line: "第 9 段"
      claim: "在地網站：只出現在少數郡搜尋結果裡的網站"
      where: "p3、p26"
      result: "新增"
      note: "出現在 500 個郡以下搜尋結果的網域算在地；這是依網站出現範圍分，不限於新聞"
    - line: "第 9 段"
      claim: "在地網站在小地方約 35%，大地方約一半以上"
      where: "p4 圖 1 說明、p5"
      result: "正確"
      note: "圖 1 說明：approximately 35% to 50%；正文：over 50% … compared with approximately 35%"
    - line: "第 9 段"
      claim: "資料多的地方，摘要較長、較少不確定字眼"
      where: "p5–6 圖 2"
      result: "新增"
      note: "longer, have fewer hedging words and are more geographically specific；不確定字眼用 21 個詞的清單計算（p13、p28）"
    - line: "第 9 段"
      claim: "文字差異很小，作者懷疑讀者能否察覺"
      where: "p5、p6"
      result: "新增"
      note: "人口多一個標準差只多 3.77 個字（p5）；p6：it is unclear if users are likely to notice a ten-word difference；字數的 marginal R² 只有 0.006。摘要平均 184.63 字（p27）"
    - line: "第 10 段"
      claim: "事先登記研究計畫（預先註冊）的線上實驗"
      where: "p3、附錄 A p20"
      result: "新增"
      note: "pre-registered at AsPredicted；只有一處偏離（統計校正方法）"
    - line: "第 10 段"
      claim: "2026 年 5 月 15 日到 22 日，在 Prolific 招募 1,971 位住美國、18 歲以上、英文流利的成人"
      where: "p13–14"
      result: "正確"
      note: "Participants were recruited via Prolific between May 15, 2026 and May 22, 2026；1,117 女、810 男、44 其他"
    - line: "第 11 段"
      claim: "搜尋頁來自 2025 年 12 月真實的 Google 結果，共 657 組問題＋郡，每個問題挑人口少、多的郡各三個"
      where: "p13–14、p33"
      result: "新增"
      note: "666 組排除 9 組資料不完整 → 657 組。p13 寫涵蓋 115 個問句，p33 寫 111 個（111×6=666），論文前後不一，文章不寫問句數"
    - line: "第 11 段"
      claim: "三種版本：AI 摘要版、同樣來源但沒摘要、一般搜尋結果"
      where: "p6、p14"
      result: "正確"
      note: "AIO／AIO as SERP／SERP。附錄圖 7 說明（p35）對一般搜尋版的描述和正文不同，文章依正文 p6"
    - line: "第 11 段"
      claim: "每人隨機分到一種版本，看五個搜尋頁"
      where: "p6、p14"
      result: "新增"
      note: "between-subject design；shown five randomly selected search result pages"
    - line: "第 12 段"
      claim: "用 1 到 7 分評相關和可信，各三題"
      where: "p14–15、p33 表 8"
      result: "新增"
      note: "相關：relevant／completely answers／useful；可信：accurate／believable／authentic；分數取三題平均"
    - line: "第 12 段"
      claim: "點擊題：能自己找出答案，還是需要點連結看更多"
      where: "p14–15"
      result: "新增"
      note: "Based on this result page, can you figure out the answer to the search query, or would you need to click on the links to get more information?（二選一）"
    - line: "第 12 段"
      claim: "總共 9,766 筆評分"
      where: "p6、p8"
      result: "新增"
      note: "producing 9,766 total ratings across three conditions"
    - line: "第 13 段"
      claim: "AI 摘要版比一般搜尋：相關高 0.768 分、可信高 0.326 分（滿分 7）"
      where: "p7、p34 表 9–10"
      result: "正確"
      note: "相關 t(1921) = 16.345，Cohen's d = 0.655；可信 t(1954) = 6.843，d = 0.359；p < 0.001"
    - line: "第 13 段"
      claim: "AI 摘要版平均：相關 5.81（人口少）、5.98（人口多）；可信 5.80、5.89"
      where: "p7"
      result: "新增"
      note: "模型估計的邊際平均數，附 95% 信賴區間"
    - line: "第 14 段"
      claim: "同樣來源、沒有摘要：AI 摘要版相關高 0.989 分、可信高 0.466 分"
      where: "p7"
      result: "正確"
      note: "∆AIO − AIO as SERP = 0.989（relevance）、0.466（credibility），p < .0001"
    - line: "第 14 段"
      claim: "作者解讀：分數變高來自摘要文字本身，不是來源比較好"
      where: "p7"
      result: "正確"
      note: "not related to a difference in the substance of sources, but instead attributable to the presence of the AIO summary text itself"
    - line: "第 15 段"
      claim: "作者：覺得相關可以理解，覺得可信較令人擔心；通順文字容易讓人信任"
      where: "p10"
      result: "新增"
      note: "作者在討論段的看法：credibility ought to be an artifact of the underlying sources；This preference can be explained by human preference for fluency"
    - line: "第 16 段"
      claim: "表示需要點連結：一般搜尋 67.65%／61.74%，AI 摘要 35.80%／32.80%"
      where: "p9、圖 4"
      result: "正確"
      note: "人口少／人口多的郡；人口和版本沒有交互作用（p = 0.411）"
    - line: "第 16 段"
      claim: "統計模型估計：比一般搜尋少約 40 個百分點，比同樣來源沒摘要少約 46 個百分點"
      where: "p9、p10"
      result: "新增"
      note: "∆AIO−SERP = −40.33 pp；∆AIO − AIO as SERP = −46.40 pp。這是廣義混合模型的估計，和上面原始比例直接相減不同"
    - line: "第 17 段"
      claim: "是自評、不是實際點擊；比例以評分次數計，每人評五頁"
      where: "p9、p14–15"
      result: "新增"
      note: "intent to click 為受試者自答的二元題；圖 4 為 percentage of participant ratings"
    - line: "第 17 段"
      claim: "作者擔心惡性循環：摘要越好越少人點，來源網站流量收入減少"
      where: "p11"
      result: "新增"
      note: "The result is a vicious cycle … Fewer clicks lead to less engagement and revenue for the source material"
    - line: "第 18 段"
      claim: "沒摘要的兩個版本，大城市分數明顯較高"
      where: "p7–8 圖 3"
      result: "新增"
      note: "AIO as SERP 與 SERP 的人口多、少 95% 信賴區間不重疊"
    - line: "第 18 段"
      claim: "一般搜尋版：大城市相關高 0.305 分、可信高 0.197 分"
      where: "p8"
      result: "新增"
      note: "z = 4.986，p < .0001；z = 4.632，p = 0.0001"
    - line: "第 18 段"
      claim: "AI 摘要版差距縮小為 0.173 分、0.100 分，統計上不算明顯"
      where: "p8"
      result: "新增"
      note: "相關 p = 0.0514（僅邊緣顯著）、可信 p = 0.174（不顯著）"
    - line: "第 19 段"
      claim: "事後探索性分析，四項比較差距縮小的檢定只有一項顯著"
      where: "p7–8"
      result: "正確"
      note: "差中差 p 值：相關 0.0902、0.0526；可信 0.1201、0.0214（只有可信度 AIO vs AIO as SERP 顯著）"
    - line: "第 19 段"
      claim: "作者說 AI 摘要「可能」抹平資料品質的差別"
      where: "p8、p10"
      result: "正確"
      note: "AIOs may flatten information quality differences；討論段稱為 exploratory evidence"
    - line: "第 20 段"
      claim: "預印本，未經同行審查"
      where: "p1 版本標記"
      result: "正確"
      note: "arXiv v1"
    - line: "第 20 段"
      claim: "經費來自奈特基金會"
      where: "p15 致謝"
      result: "新增"
      note: "This work was supported by a generous grant from the Knight Foundation."
    - line: "第 21 段"
      claim: "作者列的限制：只是 2025 年兩個時間點、換一批問句可能不同、稽核不等於一般人實際看到的畫面"
      where: "p11"
      result: "新增"
      note: "chiefly time representativeness and limitations of audit methods including query selection"
    - line: "第 21 段"
      claim: "受試者是線上平台自願報名的美國成人，不是隨機抽樣"
      where: "p13"
      result: "正確"
      note: "non-probability convenience sample from an opt-in online panel"
    - line: "第 21 段"
      claim: "看的是研究團隊依真實資料重新排版的頁面"
      where: "p14、p33"
      result: "新增"
      note: "用 Google 樣式指南排版，AI 摘要版另用 gpt-5.2 只加格式、自動檢查沒改到文字，兩位作者人工檢查"
    - line: "第 21 段"
      claim: "用人口代表資料多寡只是近似作法"
      where: "p3"
      result: "新增"
      note: "作者：there is no exact definition of a 'healthy information environment'；「近似」是本站的白話說法"
    - line: "第 22 段"
      claim: "和過去「標成 AI 寫的文字比較不被信任」的研究看似相反，作者解釋比較的東西不同"
      where: "p10"
      result: "新增"
      note: "過去研究比同一段文字貼人或 AI 標籤；本研究比摘要和連結清單兩種不同體驗"
    - line: "第 23 段"
      claim: "摘要通順不代表資料充足；重要的事點開來源，看是誰寫、何時寫"
      where: "—"
      result: "觀點"
      note: "本站給讀者的建議，依據第 13–19 段的研究結果"
    - line: "第 24 段"
      claim: "留意摘要列的來源類型"
      where: "—"
      result: "觀點"
      note: "本站建議，對應第 8–9 段的來源分類"
    - line: "第 24 段"
      claim: "作者呼籲 AI 公司回饋提供資料的網站，品質不夠時考慮不產生摘要"
      where: "p11"
      result: "新增"
      note: "AI companies must establish business models to compensate and sustain the information providers；consider refusing generating AI summaries altogether if baseline quality cannot be guaranteed"
    - line: "第 25 段"
      claim: "提問：你會先看來源嗎？"
      where: "—"
      result: "觀點"
      note: "互動提問"
  script_rows:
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
      where: "p9、p14–15"
      result: "正確"
      note: "一般搜尋 67.65% / 61.74% → AI 摘要 35.8% / 32.8%。這是受試者自評「想點」，不是實際點擊。2026-12-14 重讀補充：題目問的是「能自己看出答案，還是需要點連結看更多」，比例以評分次數計算（每人評五頁），嚴格說不是「人數」；數字與方向無誤，文章已改用較精確的說法"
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
    - "查證時修改：第 5 句「在地新聞」改成「在地的網站」；第 6 句補上比較對象；從正文新增第 8 句。"
    - "2026-12-14 改寫成文章：重讀全文 38 頁，補上背景（AI 摘要推出時間、為什麼用郡人口代表資料多寡）、稽核方法（問句怎麼來、兩次稽核的比例、來源怎麼分類）、來源類型與文字差異的數字、實驗設計（三種版本、評分題目、受試者與日期）、相關與可信分數、點擊意願的原始比例與模型估計、資料多寡差距縮小的探索性結果、作者列的限制與經費來源，並加上三張圖。"
    - "點擊意願改用較精確的說法：論文問的是「能自己看出答案，還是需要點連結看更多」，是自評不是實際點擊，比例以評分次數計算（每人評五頁），不是人數。影片講稿第 9 句的數字和方向正確，script_rows 該列已補充說明。"
    - "論文內部的小出入（文章避開或用「約」）：p13 說實驗涵蓋 115 個問句，附錄 p33 寫 111 個（111×6=666 組，和 p14 一致），文章不寫實驗問句數；分類一致度 p13 寫 0.9、0.89，附錄表 2 寫 0.899、0.889（99 個網域），文章寫「約一百個」「約九成」；附錄圖 7 說明（p35）對一般搜尋版的描述和正文 p6 不同，文章依正文。"
    - "在地來源比例：圖 1 說明寫約 35% 到 50%，正文寫「超過 50%」，圖表放 50 並在 detail 註明。"
    - "模型估計的點擊差距（−40.33、−46.40 個百分點）和原始比例直接相減（本站換算約 29–32 個百分點）不同，論文沒說明原因，文章兩組數字分開寫並標明哪個是模型估計。"
charts:
  - title: "Google 地方公共事務搜尋，跳出 AI 摘要的比例"
    unit: "%"
    max: 100
    note: "兩次稽核都是 115 個問句 × 全美 3,143 個郡。第一次 243,291 / 361,426 次（論文 p5）；第二次 327,969 / 361,444 次（論文 p4、p12）。第一次跨了幾個月，比例從 3 月不到 50% 升到 6 月初約 75%（p5、p38 圖 10）。"
    groups:
      - label: "全美 3,143 個郡"
        bars:
          - { label: "2025 年 3–6 月", value: 67.3, detail: "第一次稽核：243,291 / 361,426 次" }
          - { label: "2025 年 12 月", value: 90.7, detail: "第二次稽核：327,969 / 361,444 次" }
  - title: "AI 摘要引用的來源：人口最少和最多的郡"
    unit: "%"
    max: 60
    note: "依郡人口分成十等分，比較最少和最多的一成；數字是每則摘要的來源中占幾成的平均。原文是約略值（論文 p4 圖 1 說明、p5 正文）。「資料庫或彙整網站」是網站類型，「在地網站」是看網站只出現在 500 個郡以下的搜尋結果，兩種分法不同，不能相加。"
    groups:
      - label: "人口最少的一成郡"
        bars:
          - { label: "資料庫或彙整網站", value: 30, detail: "約 30%（正文：超過 30%）" }
          - { label: "在地網站", value: 35, detail: "約 35%" }
      - label: "人口最多的一成郡"
        bars:
          - { label: "資料庫或彙整網站", value: 21, detail: "約 21%（正文：約五分之一）" }
          - { label: "在地網站", value: 50, detail: "約 50%（正文：超過 50%）" }
  - title: "看完搜尋頁，表示「需要點進連結」的比例"
    unit: "%"
    max: 100
    note: "以評分次數計算，共 9,766 筆評分（論文 p9 正文與圖 4）。受試者自己回答，不是實際點擊紀錄。「同樣來源、沒有摘要」那一版論文只畫在圖上、沒寫數字，所以沒有放。"
    groups:
      - label: "AI 摘要"
        bars:
          - { label: "人口少的郡", value: 35.8, detail: "35.80%" }
          - { label: "人口多的郡", value: 32.8, detail: "32.80%" }
      - label: "一般搜尋結果"
        bars:
          - { label: "人口少的郡", value: 67.65, detail: "67.65%" }
          - { label: "人口多的郡", value: 61.74, detail: "61.74%" }
quiz:
  - statement: "看到 AI 摘要之後，更多人覺得需要點進來源看看。"
    answer: false
    row: "表示需要點連結：一般搜尋 67.65%／61.74%，AI 摘要 35.80%／32.80%"
    explain: "剛好相反。覺得需要點連結的比例，從六成多掉到三成多。"
  - statement: "有 AI 摘要時大家評分比較高，是因為它找到的來源比較好。"
    answer: false
    row: "作者解讀：分數變高來自摘要文字本身，不是來源比較好"
    explain: "換成同樣的來源、但拿掉摘要，分數就沒那麼高。作者認為，分數變高來自摘要文字本身。"
    quote: "not related to a difference in the substance of sources, but instead attributable to the presence of the AIO summary text itself"
  - statement: "2025 年 12 月的測試裡，大約九成的搜尋都跳出 AI 摘要。"
    answer: true
    row: "2025 年 12 月收到 361,444 次搜尋，327,969 次跳出 AI 摘要，90.7%"
    explain: "361,444 次搜尋裡有 327,969 次，也就是 90.7%。搜尋的都是美國地方公共事務的問句。"
    quote: "Google shows an AIO in response to 90.7% of our queries (327,969 out of 361,444)"
ai_roles:
  - { task: 選題、讀論文全文、寫稿, by: AI（Claude） }
  - { task: 逐句對照原文、寫查證表, by: AI（Claude） }
  - { task: 白板畫面（程式繪製）, by: AI（Claude） }
  - { task: 改寫成文章、重新查證, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections:
  - date: "2026-12-14"
    kind: "更正"
    where: "內文與摘要，點擊意願"
    before: "但想點進來源看看的人，從六成多掉到三成多。"
    after: "覺得需要點進來源的比例，從六成多掉到三成多"
    what: "論文問的是「能自己看出答案，還是需要點連結看更多」，比例算的是評分次數，不是人數。數字本身沒有錯。"
    found: "改寫成完整文章時，重讀論文全文。"
  - date: "2026-12-14"
    kind: "改寫"
    what: "重讀論文全文，補上背景、兩個研究的方法、具體數字和限制，加三張圖。"
---

## 發生什麼事

現在用 Google 搜尋，常常最上面先跳出一段 AI 寫好的回答，也就是 Google 的「AI Overviews」功能（以下稱 AI 摘要）。這個功能在 2024 年 5 月推出。論文引用皮尤研究中心（Pew Research Center）的調查指出，超過一半的美國人說自己會讀這些摘要。

可是，如果網路上關於某件事的資料本來就很少，AI 還是會寫出一段看起來很完整的摘要嗎？大家看了又會怎麼想？美國伊利諾大學香檳分校和康乃爾大學科技校區（Cornell Tech）的團隊，2026 年 12 月 4 日在論文預印本網站 arXiv 公布研究，用兩個研究回答這些問題。

他們選「地方公共事務」當題目，例如投票所幾點開、自來水乾不乾淨、怎麼申請警方的事故報告。美國各郡大小差很多，人口越多的地方，當地產生的網路內容通常越多。所以團隊主要用「郡的人口」代表當地網路資料的多寡，再用居民教育程度和一個衡量地方新聞資訊的指數交叉檢查。

## 研究一：把全美三千多個郡都搜一遍

第一個研究是「稽核」，意思是研究者自己大量搜尋、把結果存下來分析。團隊先從 Google 的自動完成建議收集真實的搜尋句子，篩選、分群後留下 115 個問句，涵蓋健康、交通、教育、治安、環境等社區需要的資訊。接著把每個問句套上全美 3,143 個郡的郡治（郡政府所在的城鎮）名稱，一個一個去搜。

2025 年 12 月那一輪，他們收到 361,444 次搜尋結果，其中 327,969 次跳出 AI 摘要，比例是 90.7%。除了一個郡，每個郡都有超過八成的搜尋出現摘要。資料少的小地方也沒有比較少：依模型估計，1 萬人的郡約 96.2%，100 萬人的郡約 94.6%，小地方甚至略高一點。

團隊在 2025 年 3 到 6 月也做過一輪，當時只有 67.3% 跳出摘要，而且比例一路上升，從 3 月不到一半，到 6 月初約四分之三，顯示 Google 當時正在擴大推出。作者也提醒，他們的搜尋全是問句，而問句本來就比較容易觸發 AI 摘要，所以九成可能是偏高的上限。

<div data-chart-slot="0"></div>

## AI 摘要的資料從哪裡來？

每則 AI 摘要平均列出約 7 個來源。團隊用 AI 模型 GPT-5-mini 把十五萬多個被引用的網站分成 16 類，例如地方新聞、政府、資料庫或彙整網站；作者另外親手標了約一百個網站，和模型的判斷約九成一致。

整體來看，AI 摘要最常引用的是「資料庫或彙整網站」，像房價、天氣、人口統計網站。這類網站把別處的資料整理成方便查詢的形式，但通常不是自己採訪寫成的內容。它們占所有被引用網站的 26.1%，其次是政府網站（18.6%）和社群媒體或論壇（10.4%）。

地方大小會影響摘要用什麼來源。人口最少的一成郡，摘要的來源約三成是資料庫或彙整網站；人口最多的一成郡，約 21%。反過來，「在地網站」（只出現在少數郡搜尋結果裡的網站）在小地方約占 35%，在大地方約一半以上。資料多的地方，摘要也寫得比較長、比較少用「可能」這類不確定的字眼，但差異很小，作者也懷疑讀者察覺得到。

<div data-chart-slot="1"></div>

## 研究二：近兩千人替搜尋結果打分數

第二個研究是事先登記研究計畫（預先註冊）的線上實驗。2026 年 5 月 15 日到 22 日，團隊在線上受試者平台 Prolific 招募 1,971 位住在美國、18 歲以上、英文流利的成人。

實驗用的搜尋頁，都來自 2025 年 12 月真實收集到的 Google 結果，共 657 組「問題＋郡」，每個問題挑人口少和人口多的郡各三個。每組做成三種版本：第一種是 AI 摘要版，有摘要文字和它列的來源；第二種只把 AI 摘要的來源排成一般的連結清單，沒有摘要文字；第三種是 Google 一般的搜尋結果。每個人隨機分到其中一種版本，看五個搜尋頁。

每看一頁，受試者用 1 到 7 分評「相關」（有沒有回答問題、有沒有幫助）和「可信」（正確、可信、真實），各三題。最後再回答：「看了這頁，你能自己找出答案，還是需要點進連結看更多資訊？」總共收到 9,766 筆評分。

## 結果：有摘要，分數就變高

看 AI 摘要版的人，給的相關分數比一般搜尋結果平均高 0.768 分，可信分數高 0.326 分（滿分 7 分）。以 AI 摘要版來說，人口少的郡平均相關分數是 5.81，人口多的郡是 5.98；可信分數分別是 5.80 和 5.89。

最關鍵的是第二種版本。它列的來源和 AI 摘要版一模一樣，只是少了那段摘要，結果 AI 摘要版的相關分數還比它高 0.989 分，可信分數高 0.466 分。作者的解讀是：分數變高不是因為來源比較好，而是因為那段摘要文字本身。

作者認為，覺得摘要「比較相關」可以理解，因為它直接回答問題；但覺得「比較可信」就令人擔心，因為可不可信應該看來源，而不是看用什麼文字整理它。他們推測，讀起來通順的文字，本來就容易讓人信任。

## 覺得需要點進來源的比例，從六成多掉到三成多

在一般搜尋結果版，有 67.65%（人口少的郡）和 61.74%（人口多的郡）的評分表示「需要點進連結」；換成 AI 摘要版，只剩 35.80% 和 32.80%。用統計模型估算，AI 摘要版說要點連結的機率，比一般搜尋少約 40 個百分點，比「同樣來源、沒有摘要」那一版少約 46 個百分點。

要注意，這是受試者自己回答需不需要點，不是真的記錄有沒有點；比例也是用評分次數算的，每個人評了五頁。作者擔心這會形成惡性循環：資料越豐富、摘要寫得越好，就越少人點進提供資料的網站，這些網站的流量和收入減少，以後就更難繼續產出好資料。

<div data-chart-slot="2"></div>

## 初步發現：有了摘要，比較分不出資料多寡

在兩種沒有摘要的版本，大家都明顯給大城市的搜尋頁比較高的分數。以一般搜尋結果版為例，大城市的相關分數高 0.305 分、可信分數高 0.197 分，表示讀者多少看得出資料多寡。但在 AI 摘要版，這個差距縮小成 0.173 分和 0.100 分，統計上已經不算明顯。

不過，這是事後追加的探索性分析，直接檢驗「差距是不是真的縮小」的四項比較只有一項達到統計顯著。所以作者只說 AI 摘要「可能」抹平資料品質的差別，還需要更多研究確認。

## 要注意的地方

這篇論文是預印本，還沒經過同行審查。研究經費來自奈特基金會（Knight Foundation）。

作者自己列出的限制包括：稽核只是 2025 年的兩個時間點，Google 的系統一直在變；換一批問句，結果可能不同；稽核也不一定等於一般人實際看到的畫面。另外，實驗受試者是線上平台自願報名的美國成人，不是隨機抽樣，看的是依真實資料重新排版的搜尋頁，不是真的在 Google 上搜尋。用人口代表資料多寡，也只是近似的作法。

這個結果和過去「標成 AI 寫的文字比較不被信任」的研究看似相反。作者解釋，過去比的是同一段文字貼不同標籤，這次比的是「一段摘要」和「一串連結」兩種不同的體驗。

## 跟你有什麼關係

摘要讀起來流暢、肯定，不代表背後的資料很充足。查冷門題目、地方消息，或是跟健康、考試、報名有關的重要事情時，至少點開一兩個來源，看看是誰寫的、什麼時候寫的。

也可以留意摘要列的來源是哪一類：政府機關、在地媒體，還是彙整網站？研究作者則呼籲 AI 公司回饋提供資料的網站，資料品質不夠時甚至考慮不要產生摘要。

下次看到 AI 摘要，你會先往下滑，看看它的來源嗎？
