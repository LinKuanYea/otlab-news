---
title: "AI 證明了百萬美元數學難題？OpenAI 公布 896 頁證明，先看清楚它說了什麼"
type: "時事"
date: "2026-12-22"
summary: "OpenAI 12 月 19 日在 GitHub 公布一篇 896 頁的論文，說內部 AI 模型證明了「BSD 猜想」的秩的部分，這是七個千禧年大獎難題之一。論文自己寫明：猜想裡預測的一個係數沒有算出來；證明大量依靠 OpenAI 自己同一批、還沒經過外部檢查的其他論文；也沒有投稿期刊。照克雷數學研究所的規則，要發表後再經過至少兩年、被數學界普遍接受，才可能談獎金。"
tags: ["AI 與數學", "研究判讀", "形式化證明"]
draft: false
video:
  youtube_id: "y721b0TeSs8"
  status: 公開
  checked_on: "2026-12-23"
  style: "白板手繪"
primary:
  title: "On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ（2026/12/19 版）"
  authors: "OpenAI（論文只署名 OpenAI，由未公開名稱的內部模型產生）"
  url: "https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf"
  published: "2026-12-19"
  status: "放在 OpenAI 自己 GitHub 的預印本，沒有投稿期刊、沒有經過同儕審查；OpenAI 自己稱這些稿件是「原始研究資料，不是完整的學術論文」。"
  disclosures:
    - "本站文章由 Anthropic 的 Claude 協助撰寫；Anthropic 和 OpenAI 是競爭對手。OpenAI 的更新紀錄也提到，有研究者用 Claude 處理過倉庫裡另外幾個問題，其中包括這篇證明間接用到的「推廣黎曼猜想」。"
    - "本站讀了論文全文 PDF（896 頁）的介紹、目錄、兩大部分的開頭與結論、最後一章應用，但沒有能力檢查證明本身是否正確；文中只轉述論文和 OpenAI 自己說了什麼，不替證明背書。"
sources:
  - title: "OpenAI 論文 PDF：On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ"
    url: "https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf"
    kind: "論文"
    license: "未確認；只引用說法"
    note: "第 1 章（p1–12：定理、沒算出的係數、過去結果、證明概要、依賴的論文、目錄）、第一部分開頭與第 2 章（p13–14、p21–22）、第二部分開頭（p506）、第 15 章結尾（p888）、第 16 章應用（p889–893）、參考文獻（p894–896）。"
  - title: "OpenAI math 倉庫：README、history.md（更新紀錄）、Lean 範圍說明 386.md、BSD.lean、BSD.json、formalization.yaml"
    url: "https://github.com/openai/math"
    kind: "官方"
    license: "未確認；只引用說法"
    note: "怎麼產生的、各次公布的篇數、10 月撤回三篇、形式化比例、Lean 要證的敘述與允許的公理。"
  - title: "Formal Conjectures（Google DeepMind 主持的公開 Lean 猜想題庫）"
    url: "https://github.com/google-deepmind/formal-conjectures"
    kind: "其他"
    license: "未確認"
    note: "OpenAI 的 BSD.lean 開頭標明著作權屬 The Formal Conjectures Authors、並經過修改。"
  - title: "克雷數學研究所：千禧年大獎規則（PDF）"
    url: "https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf"
    kind: "官方"
    license: "未確認；只引用規則"
    note: "第 4、6、7 節：期刊發表、至少兩年、數學界普遍接受。"
  - title: "The Next Web：OpenAI says its model proved the rank part of Birch and Swinnerton-Dyer（2026/12/20）"
    url: "https://thenextweb.com/news/openai-birch-swinnerton-dyer-rank-conjecture-proof"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "沒有外部數學家檢查；OpenAI 員工說沒有自己在電腦上跑 Lean 檢查。"
  - title: "The Decoder：OpenAI claims its internal AI model has cracked another major unsolved problem in mathematics（2026/12/20）"
    url: "https://the-decoder.com/openai-claims-its-internal-ai-model-has-cracked-another-major-unsolved-problem-in-mathematics/"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "克雷研究所的「人真正理解」說法；Scott Aaronson 的評論。"
  - title: "Let's Data Science：克雷研究所 12/4 對另一個 AI 輔助證明的聲明（2026/12/6）"
    url: "https://letsdatascience.com/news/clay-mathematics-institute-calls-anthropic-researchers-riema-9a97962c"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "研究所說電腦驗證進步了，但規則的原則不變：正確，加上「來自理解的普遍接受」。"
  - title: "LMFDB（L 函數與模形式資料庫）：導子 32、1728 的橢圓曲線"
    url: "https://www.lmfdb.org/EllipticCurve/Q/?conductor=32"
    kind: "其他"
    license: "未確認"
    note: "確認示範用的兩條曲線的秩：y² = x³ − x 是 0，y² = x³ − 2 是 1。"
verification:
  checked_on: "2026-12-22"
  method: "從 GitHub 直接下載論文 PDF（sha256 3f159abc…）、README、更新紀錄、Lean 範圍說明、BSD.lean、BSD.json 與形式化清單；把 PDF 轉成文字，文中每個關於論文的說法都找到論文裡的頁碼對照（不只第 1 章）。克雷規則、新聞報導用網頁擷取工具讀存檔。點數示範、同餘數檢驗是本站自己用 Python 3.13 跑的，曲線的秩對照 LMFDB。"
  read: "論文 896 頁中讀了：第 1 章與目錄（p1–12）、第一部分開頭與第 2 章開頭（p13–14）、定理 1.2 的證明與第 3 章開頭（p21–22）、第 6 章一頁（p354）、第二部分開頭（p506）、第 15 章結尾與定理 1.3 的證明（p887–888）、第 16 章全部（p889–893）、參考文獻（p894–896）；其餘幾百頁的技術證明只用搜尋找特定用詞，沒有逐頁讀。三篇配套論文沒讀；Lean 程式沒有自己執行。The Verge（被擋）、Scientific American（禁止擷取）讀不到；claymath.org 直接下載被擋，規則從存檔讀。"
  reviewed_by: 林老師
  rows:
    - { line: "發生什麼事", claim: "12 月 19 日 OpenAI 在 GitHub 數學倉庫加了 4 篇新稿件", where: "history.md 12/19 條目", result: "正確" }
    - { line: "發生什麼事", claim: "主論文 896 頁，標題與摘要兩句（每條有理數上橢圓曲線的秩＝L 函數在 1 消失的次數；建立 BSD 的秩相等）", where: "論文 PDF（pdfinfo 頁數）、摘要 p1", result: "正確" }
    - { line: "發生什麼事", claim: "BSD 是千禧年大獎難題之一，每題 100 萬美元", where: "The Decoder；The Next Web；論文 p1、參考文獻 [58]（Wiles 為克雷寫的官方題目說明）", result: "正確" }
    - { line: "BSD 猜想在問什麼", claim: "秩：有理點由有限個獨立點生成（Mordell–Weil 定理），獨立點的個數", where: "論文第 1 章 p1", result: "正確" }
    - { line: "BSD 猜想在問什麼", claim: "y² = x³ − 2 有點 (3, 5)、秩 1；y² = x³ − x 秩 0", where: "LMFDB 1728.o3、32.a3", result: "新增" }
    - { line: "BSD 猜想在問什麼", claim: "1960 年代 Birch 和 Swinnerton-Dyer 用電腦實驗，從各質數點數的連乘預測秩", where: "論文 p1（numerical experiments，引 [3] 1963、[4] 1965）", result: "正確" }
    - { line: "BSD 猜想在問什麼", claim: "當年的預測：連乘大約像 C ×（log x）的「秩」次方", where: "論文 1.1 節 p2（∏ #E(F_p)/p ∼ C(log x)^r_alg）", result: "新增", note: "補讀後加入" }
    - { line: "自己跑跑看", claim: "y² = x³ − x 在 p = 3, 5, 7, 11, 13 的點數 4, 8, 8, 12, 8", where: "本站自己執行 Python 3.13", result: "新增" }
    - { line: "自己跑跑看／連乘圖", claim: "兩條曲線「點數 ÷ p」連乘到 p ≤ 100…20000 的數值", where: "本站自己執行 Python 3.13（壞質數依判別式跳過）", result: "新增" }
    - { line: "OpenAI 說它證明了什麼", claim: "對每一條有理數上的橢圓曲線證明秩相等；論文說這是 Wiles 寫的千禧年題目說法", where: "論文 p1（Theorem 1.1；This is Wiles's formulation [58]）", result: "正確" }
    - { line: "OpenAI 說它證明了什麼", claim: "分成兩個不等式各自證明：第一部分第 2–7 章（p13–505）「有幾個獨立點，L 函數至少零幾次」；第二部分第 8–15 章（p506–888）反方向，且說和第一部分互相獨立", where: "論文 p2（Theorem 1.2、1.3）、目錄 p12、p13、p506；定理 1.2 證明 p21、定理 1.3 證明 p888", result: "新增", note: "補讀後加入" }
    - { line: "OpenAI 說它證明了什麼", claim: "沒有在一般情況下算出首項係數", where: "論文 p1（We do not determine c_ralg in general）；論文 README；第 16 章只用秩相等，沒有回頭算係數（p889–893）", result: "正確" }
    - { line: "OpenAI 說它證明了什麼", claim: "完整公式只在兩種較簡單情況（Selmer corank 0、1）由 OpenAI 10 月 7 日的另一篇預印本給出", where: "history.md 12/19；論文 README；論文 p3 引 [33]（OpenAI 10/7 預印本）", result: "已修正", note: "原稿只寫「10 月另一篇論文處理了較簡單的情況」，補上那篇也是 OpenAI 自己的預印本" }
    - { line: "OpenAI 說它證明了什麼", claim: "過去：L 函數零 0 次或 1 次的情況（Gross–Zagier 1986、Kolyvagin 1990）；按高度排列時超過一半的橢圓曲線（Bhargava–Skinner–Zhang）", where: "論文 1.2 節 p2–3；參考文獻 [2]、[21]、[27]", result: "已修正", note: "原稿寫「秩是 0 或 1」「大多數」；論文講的是解析秩 ≤ 1、majority（過半）" }
    - { line: "這個證明靠什麼", claim: "68 筆參考文獻中 8 筆是 OpenAI 自己的預印本", where: "參考文獻 p894–896（[33]–[37]、[66]–[68]）", result: "新增", note: "補讀後加入" }
    - { line: "這個證明靠什麼", claim: "用到同日兩篇配套論文的結果：橢圓曲線的黎曼猜想 [36]（第二部分以「I.」開頭引用）、Ш 有限 [34]", where: "論文 README（using results from the papers on…）、p11（Organization of the proof）；本站計數（正文，不含參考文獻）：[36] 216 處、第二部分以「I.」開頭的引用 230 處以上、[34] 260 處", result: "新增", note: "補讀後加入" }
    - { line: "這個證明靠什麼", claim: "12/12 公布（論文日期 12/11）的〈Dedekind zeta 函數的推廣黎曼猜想〉經由 [36] 進入證明；OpenAI 說它的特例就是黎曼猜想", where: "論文 p11（The Dedekind zeta theorem [35, Theorem 1.1] enters through [36]）；history.md 12/12 條目", result: "新增", note: "補讀後加入" }
    - { line: "這個證明靠什麼", claim: "也用到已發表的重大定理，例如模性定理、Sato–Tate", where: "論文 p1（Wiles、Breuil–Conrad–Diamond–Taylor）、p354（Theorem 6.2 Sato–Tate，引 [1]、[50]）", result: "新增", note: "補讀後加入" }
    - { line: "誰檢查過", claim: "Lean 形式化範圍：秩、Ш 有限、橢圓曲線的黎曼猜想；高次對稱冪不在內", where: "lean/docs/386.md", result: "正確" }
    - { line: "誰檢查過", claim: "Lean 要證的敘述檔開頭標明著作權屬 The Formal Conjectures Authors、經過修改；設定只允許 Lean 三個標準公理", where: "lean/ComparatorChallenges/BSD.lean 檔頭；BSD.json（permitted_axioms: propext、Classical.choice、Quot.sound）", result: "新增", note: "補讀後加入" }
    - { line: "誰檢查過", claim: "OpenAI 員工比對 6 個定理敘述都一致，並寫「沒有自己跑 Lean」；沒有外部數學家檢查的報導", where: "The Next Web 12/20（12/22 再讀一次存檔確認）", result: "正確" }
    - { line: "誰檢查過", claim: "README：原始研究資料、未形式化結果可能有問題、功勞交給數學界判斷；整個倉庫約 42% 主要結果有形式化", where: "倉庫 README", result: "正確" }
    - { line: "論文最後一章：同餘數", claim: "同餘數定義；Tunnell 檢驗；必要性 Tunnell 已證，充分性原本要假設 BSD，論文說用定理 1.3 推出", where: "論文 16.4 節 p891（Definition 16.6、Corollary 16.7）；參考文獻 [55] Tunnell 1983", result: "新增", note: "補讀後加入" }
    - { line: "論文最後一章：同餘數", claim: "34 是同餘數：直角邊 24、17/6，斜邊 145/6；R8 = 8、R32 = 4", where: "論文 Example 16.8 p891；本站用 Python 分數驗算", result: "新增", note: "補讀後加入" }
    - { line: "論文最後一章：同餘數", claim: "50 以內通過檢驗的無平方因子數：5, 6, 7, 13, 14, 15, 21, 22, 23, 29, 30, 31, 34, 37, 38, 39, 41, 46, 47；5 的三角形 3/2、20/3、41/6", where: "本站自己執行 Python 3.13", result: "新增", note: "補讀後加入" }
    - { line: "論文最後一章：同餘數", claim: "第 16 章另給出一個一定會停的算法：同時找獨立點、算 L 函數的導數，兩邊夾到相等就知道秩", where: "論文 16.5 節 p892–893（Corollary 16.9）", result: "新增", note: "補讀後加入" }
    - { line: "這不是第一次", claim: "更新紀錄裡各次新結果篇數 10/26 2、11/23 1、11/24 9、12/4 6、12/12 12、12/14 4、12/19 4（合計 38）；README 說共 756 篇，所以大部分是 10 月 6 日第一次公開時就放了", where: "history.md（10/26 條目提到「our October 6 release」）；README", result: "已修正", note: "原稿寫「從 10 月起陸續公布，每次幾篇到十幾篇」，會讓人以為 756 篇是一點一點加的" }
    - { line: "這不是第一次", claim: "同一內部模型；約 4,000 個問題；每個結果平均約 3 小時 ChatGPT Pro 思考運算", where: "README（How the results were produced）", result: "新增" }
    - { line: "這不是第一次", claim: "10/7 撤回 3 篇（正負號錯誤），修正 14 篇", where: "history.md 10/7", result: "新增" }
    - { line: "離 100 萬美元還很遠", claim: "需在有審查的期刊發表、至少兩年、全球數學界普遍接受，再由研究所組委員會決定", where: "克雷規則 §4、§6、§7（存檔）", result: "正確" }
    - { line: "離 100 萬美元還很遠", claim: "克雷 12/4 對另一個 AI 輔助證明：原則不變，正確加上來自理解的普遍接受", where: "Let's Data Science 轉述克雷聲明；The Decoder", result: "正確" }
    - { line: "離 100 萬美元還很遠", claim: "Scott Aaronson：短期影響可能不大，過程中的新想法與 AI 能做到本身較重要", where: "The Decoder 轉述", result: "正確" }
    - { line: "跟我們有什麼關係", claim: "Lean 與編譯器的比喻；看誰檢查過", where: "—", result: "觀點" }
  notes:
    - "標題常寫「AI 解出百萬美元難題」；論文自己說的是證明秩的部分、沒算出係數，而且還沒同儕審查。文中不寫「解決了千禧年難題」。"
    - "12/22 補讀：排程第一次只細讀第 1 章，林老師要求補讀正文。補讀後新增「這個證明靠什麼」「論文最後一章：同餘數」兩節，修正 4 處說法（見查證表「已修正」）。"
    - "The Next Web 說 Lean 檔案有 23,600 個，本站沒自己數，文中沒用。"
    - "The Verge（擋）、Scientific American（禁止擷取）讀不到，只用 The Next Web 和 The Decoder 對照。"
quiz:
  - statement: "這篇論文把 BSD 猜想的每一個部分都證明了。"
    answer: false
    row: "沒有在一般情況下算出首項係數"
    explain: "它說證明的是「秩」的部分。猜想裡預測的首項係數，論文寫明在一般情況下沒有算出來。"
    quote: "We do not determine c_ralg in general"
  - statement: "就算證明是對的，也不能馬上領到一百萬美元獎金。"
    answer: true
    row: "需在有審查的期刊發表、至少兩年、全球數學界普遍接受，再由研究所組委員會決定"
    explain: "規則要求先在有審查的期刊發表，再經過至少兩年、被數學界普遍接受，才由克雷數學研究所決定。"
    url: "https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf"
  - statement: "這個證明只用到早就發表過的定理，沒有靠 OpenAI 自己的其他新論文。"
    answer: false
    row: "用到同日兩篇配套論文的結果：橢圓曲線的黎曼猜想 [36]（第二部分以「I.」開頭引用）、Ш 有限 [34]"
    explain: "它大量用到 OpenAI 同一天放上的兩篇配套論文。要確認這個證明，等於也要確認那兩篇。"
ai_roles:
  - { task: "選題、找來源、下載論文與倉庫文件、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐段對照來源、寫查證表、自己跑點數示範與同餘數檢驗", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "10 月 6 日首次公開之後，OpenAI 數學倉庫每次再加的新稿件數"
    unit: "篇"
    note: "OpenAI math 倉庫 history.md。更新紀錄從 10 月 7 日開始，沒有列 10 月 6 日第一次公開的篇數；這裡只算之後標成「新結果」的稿件，合計 38 篇。倉庫 README 說目前共有 756 篇，所以大部分在第一次公開時就放了。10 月 7 日那次是撤回 3 篇、修正 14 篇，不是新結果，沒列。"
    groups:
      - label: "2026 年公布日期"
        bars:
          - { label: "10/26", value: 2 }
          - { label: "11/23", value: 1 }
          - { label: "11/24", value: 9 }
          - { label: "12/4", value: 6 }
          - { label: "12/12", value: 12, detail: "含推廣黎曼猜想" }
          - { label: "12/14", value: 4 }
          - { label: "12/19", value: 4, detail: "含 BSD" }
  - title: "把每個質數的「點數 ÷ p」連乘起來"
    unit: ""
    note: "本站自己用 Python 計算（程式見內文）。乘到 p ≤ 某個數為止，跳過壞質數（y² = x³ − x 跳過 2；y² = x³ − 2 跳過 2、3）。曲線的秩查自 LMFDB。秩 1 的曲線乘積一直變大，秩 0 的停在 2 左右；論文 1.1 節（p2）寫的預測是乘積大約像 C ×（log x）的秩次方。這只是一個例子，不是證明。"
    groups:
      - label: "y² = x³ − x（秩 0）"
        bars:
          - { label: "p ≤ 100", value: 1.65 }
          - { label: "p ≤ 1000", value: 2.24 }
          - { label: "p ≤ 5000", value: 2.12 }
          - { label: "p ≤ 20000", value: 2.25 }
      - label: "y² = x³ − 2（秩 1）"
        bars:
          - { label: "p ≤ 100", value: 5.41 }
          - { label: "p ≤ 1000", value: 5.9 }
          - { label: "p ≤ 5000", value: 7.67 }
          - { label: "p ≤ 20000", value: 8.41 }
---

## 發生什麼事

12 月 19 日，OpenAI 在自己的 GitHub 數學倉庫加了 4 篇新稿件。主角是一篇 896 頁的論文，標題是〈論有理數上橢圓曲線的 Birch 與 Swinnerton-Dyer 猜想〉。摘要只有兩句：對每一條有理數上的橢圓曲線，它的「秩」等於它的 L 函數在 1 這一點「消失的次數」；這建立了 BSD 猜想裡的「秩相等」。

BSD 猜想是克雷數學研究所列出的七個「千禧年大獎難題」之一，每題懸賞 100 萬美元。所以新聞標題很快變成「AI 解出百萬美元數學難題」。但標題和論文之間，有幾個差別值得先看清楚。

## BSD 猜想在問什麼

先看一條橢圓曲線，例如 y² = x³ − 2。它不是橢圓，是一種三次方程式的圖形。問題是：上面有多少個 x、y 都是分數（有理數）的點？

有時候只有幾個，有時候有無限多個。數學家早就證明，這些點可以從有限個「基本點」用固定規則加出來；需要幾個「彼此獨立」的基本點，就叫這條曲線的「秩」。y² = x³ − 2 上有 (3, 5) 這個點，它的秩是 1；y² = x³ − x 的秩是 0（兩個都查自 LMFDB 資料庫）。

秩很難直接算。1960 年代，Birch 和 Swinnerton-Dyer 用電腦做了一個實驗：不在分數的世界找點，而是在「除以質數 p 的餘數」世界裡數點，數完每個 p，就把「點數 ÷ p」乘起來。他們發現：秩越大，這個乘積長得越快。論文第 1.1 節把當年的預測寫成式子：乘到 x 為止，乘積大約像一個常數乘上（log x）的「秩」次方。秩 0 時乘積停在一個常數附近，秩 1 時像 log x 一樣慢慢長。把這個觀察寫成精確的數學，就要用到 L 函數；猜想說，L 函數在 1 這點「零了幾次」，剛好等於秩。

## 自己跑跑看

在餘數世界數點，高中生也做得到。下面是本站自己寫的程式：

```python
# 數一數 y^2 = x^3 - x 在「除以 p 的餘數世界」裡有幾個點
def count_points(p):
    n = 1  # 無窮遠點也算一個
    for x in range(p):
        for y in range(p):
            if (y*y - (x**3 - x)) % p == 0:
                n += 1
    return n

for p in [3, 5, 7, 11, 13]:
    print(p, count_points(p))
# 3 4
# 5 8
# 7 8
# 11 12
# 13 8
```

把兩條曲線每個質數的「點數 ÷ p」一路乘到兩萬，結果在下圖：秩 0 的 y² = x³ − x 停在 2 左右；秩 1 的 y² = x³ − 2 從 5.4 慢慢漲到 8.4，和「像 log x 慢慢長」的預測一致。這就是 60 年前那個實驗的縮小版。這只是例子，不是證明。

<div data-chart-slot="1"></div>

## OpenAI 說它證明了什麼

論文第 1 章把範圍寫得很清楚：

- 證明的是「秩等於 L 函數在 1 消失的次數」，對有理數上「每一條」橢圓曲線都成立。論文說，這是千禧年大獎官方題目說明裡的寫法（由 Andrew Wiles 撰寫）。
- 證明分成兩半，各自獨立。第一部分（第 2 到 7 章，第 13 到 505 頁）證明「有幾個獨立的點，L 函數在 1 就至少零幾次」；第二部分（第 8 到 15 章，第 506 到 888 頁）反過來，證明「零幾次，就找得到幾個獨立的點」。兩個不等式合起來就是相等。
- 完整的 BSD 猜想還預測：L 函數在那一點「第一個不是零的係數」等於一串幾何量算出來的值。論文寫明：「我們沒有在一般情況下算出這個係數。」完整公式只在兩種比較簡單的情況下有，出自 OpenAI 自己 10 月 7 日的另一篇預印本。
- 在此之前，數學家已經證明 L 函數在 1 零 0 次或 1 次的情況（Gross、Zagier、Kolyvagin 等人，1986 到 1990 年），也證明了把曲線按大小排好時，超過一半的橢圓曲線成立（Bhargava、Skinner、Zhang）。這次說的是全部。

## 這個證明靠什麼

一篇證明不只是它自己的 896 頁，還包括它引用、拿來當工具的其他結果。補讀全文後，本站發現幾件標題沒提到的事：

- 論文 68 筆參考文獻中，有 8 筆是 OpenAI 自己今年放在同一個倉庫的預印本。
- 論文的說明頁和第 11 頁寫明，它用到同一天公布的兩篇配套論文的結果：〈有理數上橢圓曲線與其對稱冪的黎曼猜想〉和〈數域上阿貝爾簇的 Tate–Shafarevich 群有限〉。本站用搜尋數了一下，前者在全文被引用超過 400 處，後者約 260 處。
- 第 11 頁也寫，OpenAI 12 月 12 日公布的〈Dedekind zeta 函數的推廣黎曼猜想〉經由第一篇配套論文進入這個證明。OpenAI 的更新紀錄說，那篇的特例就是黎曼猜想，也就是另一個千禧年大獎難題。
- 當然，證明也用到很多早已發表、被廣泛接受的定理，例如 Wiles 等人證明的「模性定理」。

所以要確認這個 BSD 證明，等於也要確認那幾篇同樣還沒經過外部檢查的論文。

## 誰檢查過？

- **Lean 形式化**：倉庫附了用 Lean 寫的證明。Lean 是一種程式語言，電腦會逐步檢查每一步推理有沒有錯。範圍說明寫明：秩的結果、相關的有限性和「橢圓曲線版的黎曼猜想」都在裡面；第三篇論文延伸到更高次的部分不在裡面。
- **要證的那一句**：Lean 裡要證明的定理敘述，檔案開頭標明著作權屬於「The Formal Conjectures Authors」（Google DeepMind 主持的公開猜想題庫），並註明經過修改。檢查設定只允許 Lean 最基本的三個公理，也就是說，如果檢查通過，前面那些配套結果也必須在 Lean 裡證完，不能偷偷當成假設。
- **但**：The Next Web 報導，一位 OpenAI 員工比對了 6 個主要定理的敘述，都和參考版本一致，同時寫「我沒有自己在電腦上跑 Lean」。到 12 月 20 日，沒有任何公司外的數學家公開說檢查過。
- **OpenAI 自己的提醒**：倉庫 README 說，這些稿件是「原始研究資料，不是完整的學術論文」，還沒形式化的結果「可能有問題」，功勞歸屬「完全交給數學界判斷」。整個倉庫約 42% 的主要結果有附形式化證明。

## 論文最後一章：同餘數

論文第 16 章講「如果秩相等成立，可以拿來做什麼」，其中一個例子高中生也看得懂：同餘數。

一個正整數，如果剛好是某個「三邊都是分數的直角三角形」的面積，就叫同餘數。6 是：3、4、5 的直角三角形面積是 6。5 也是，三邊是 3/2、20/3、41/6。論文舉的例子是 34：兩股 24 和 17/6，斜邊 145/6。

那要怎麼判斷一個數是不是同餘數？1983 年 Tunnell 找到一個只要數整數解的檢驗，但他只證明了一半：「是同餘數，就一定通過檢驗」。反過來「通過檢驗，就一定是同餘數」，原本要先假設 BSD 猜想成立。論文說，它的第二部分（零幾次就找得到幾個點）可以補上這一半。下面是本站照論文的式子寫的程式：

```python
# Tunnell 的同餘數檢驗（論文第 16.4 節）
def count(m, t, u):
    """數 x^2 + t*y^2 + u*z^2 = m 有幾組整數解"""
    n = 0
    r = int(m ** 0.5) + 1
    for x in range(-r, r + 1):
        for y in range(-r, r + 1):
            for z in range(-r, r + 1):
                if x*x + t*y*y + u*z*z == m:
                    n += 1
    return n

def squarefree(n):
    return all(n % (k*k) for k in range(2, int(n**0.5) + 1))

def tunnell(n):
    m, t = (n, 2) if n % 2 else (n // 2, 4)
    return count(m, t, 8) == 2 * count(m, t, 32)

print([n for n in range(1, 51) if squarefree(n) and tunnell(n)])
# [5, 6, 7, 13, 14, 15, 21, 22, 23, 29, 30, 31, 34, 37, 38, 39, 41, 46, 47]
```

（只看「沒有平方因數」的數就夠了：三邊都除以 d，面積就除以 d²。）沒通過的數，Tunnell 早就證明一定不是同餘數；通過的數一定是，現在要看這個 896 頁的證明對不對。

第 16 章還給了另一個應用：一個一定會停下來的找秩方法。一邊找彼此獨立的點（找到 j 個，秩至少 j），一邊算 L 函數在 1 的各階導數（第 j 階不是零，秩至多 j），兩邊夾到一樣就停。

## 這不是第一次，也撤回過

這個倉庫 10 月 6 日第一次公開時就放了大量稿件，之後又陸續加了幾批，每次幾篇到十幾篇（見下圖，合計 38 篇）；README 說目前共有 756 篇。它們由同一個沒公開名稱的內部模型產生：OpenAI 說模型總共被問了約 4,000 個問題，每個結果平均用了 ChatGPT Pro 約 3 小時的思考運算，再挑出夠重要的整理成稿。

<div data-chart-slot="0"></div>

10 月 7 日，OpenAI 撤回了 3 篇：其中一篇有一個正負號錯誤，讓兩篇依賴它的論文也站不住；另外還修了 14 篇。這其實是正常的科學過程：公開、被找到錯、更正。但也提醒我們，「AI 說它證明了」和「證明是對的」之間，還有一段路；而且一篇錯了，依賴它的論文也會跟著倒。

## 離 100 萬美元還很遠

克雷研究所的規則寫得很明確：要在有審查的國際數學期刊發表，發表後至少等兩年，而且要在全球數學界達到「普遍接受」，研究所才會組委員會審查、決定要不要頒獎。這篇目前只在 GitHub 上。

12 月 4 日，克雷研究所評論另一個用 AI 輔助、也附了形式化驗證的證明時說，規則寫成時電腦驗證還不發達，但原則不變：要正確，也要有「來自理解的普遍接受」。The Decoder 也轉述研究所的看法：達到「人真正理解」會很辛苦。理論電腦科學家 Scott Aaronson 則被報導說，這類證明短期內影響可能不大，真正重要的是過程中冒出的新想法，以及 AI 能做到這件事本身。

## 讀這則新聞要注意的地方

- 「解出百萬美元難題」是標題的說法。論文自己說的是：證明了秩的部分，沒算出係數；還沒同儕審查，獎金要很多年後才可能討論。
- 這個證明靠 OpenAI 自己同一批、也還沒外部檢查的其他論文，其中一篇說證明了黎曼猜想的推廣。
- Lean 檢查的是「程式裡寫的定理」。那個定理的寫法是不是忠實代表數學家要的問題，仍要人來比對，這次比對是 OpenAI 自己的員工做的。
- 本站讀了論文的介紹、目錄、兩大部分的開頭與結論和最後一章，但沒有能力檢查幾百頁的技術證明對不對，只轉述它說了什麼。
- 本站由 Claude 協助撰寫，Claude 的公司和 OpenAI 是競爭對手。

## 跟我們有什麼關係

學程式的同學可以注意兩件事。第一，「證明」可以變成程式：Lean 讓電腦檢查推理，就像編譯器檢查語法；但寫錯題目，電腦也會照樣說「通過」。第二，判斷一個說法，要看「誰檢查過、檢查了什麼、它又靠哪些別的結果」，不是看標題多大聲。

想一想：如果有人說「AI 幫我把作業全部驗算過了」，你會想問他哪三個問題？
