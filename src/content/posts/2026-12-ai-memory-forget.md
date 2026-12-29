---
title: 叫 AI 忘掉，它真的忘了嗎？
type: 科普
date: 2026-12-14
summary: "新加坡和瑞士的團隊測試 ChatGPT、Claude 和六套 AI 記憶系統：不論是「不要記」「忘掉」還是「暫時別用」，沒有一個系統能可靠照做。ChatGPT 嘴上說記憶已更新，換個新對話填表時，該忘的 24 個欄位還是填了 16 個。"
tags: [AI 記憶, 隱私]
video:
  youtube_id: "j82Ut64bC8M"
  status: 公開
  style: 白板手繪
  checked_on: "2026-12-15"
primary:
  title: "MemCtrl: Do users have control over their agent's memory?"
  authors: "Yao Tong、Jie Zhang、Avital Shafran、Florian Tramèr、Reza Shokri（新加坡國立大學、蘇黎世聯邦理工學院）"
  id: arXiv:2612.16892
  url: https://arxiv.org/abs/2612.16892
  published: "2026-12-10（arXiv v1）"
  status: "NeurIPS 2026 工作坊（Agents in the Wild: Safety, Security, and Beyond）論文，放在 arXiv 預印本；非正式期刊或主會議論文"
  disclosures:
    - "論文中沒有經費來源或利益衝突聲明（全文搜尋過）"
    - "論文的 AI 使用聲明（p11）：測驗用的人物、對話和選擇題由生成式 AI 產生，作者說都經至少兩位作者審查"
sources:
  - title: arXiv:2612.16892 全文 PDF
    url: https://arxiv.org/abs/2612.16892
    kind: 論文
    license: 未確認；本站只引用說法與數字，圖表都自己畫
    note: "全文 46 頁；本文數字出自 p1–2 摘要與引言、p5–10 方法與結果、p14–16 附錄 C、p25 表 9、p30 表 15、p33 附錄 G.4"
verification:
  checked_on: "2026-12-14"
  method: "下載全文 PDF（46 頁），用 pdftotext 轉文字後通讀；文章每一段、講稿每一句都對照原文頁碼；分項數字對照附錄表 1、2、9、15"
  read: "p1–34 全部逐頁讀（正文、AI 使用與倫理聲明、參考文獻、附錄 A–G）、p44–46（圖 8–13）；p34–43 附錄 H 的提示詞只瀏覽結構，沒有逐字讀，文章沒有用到"
  reviewed_by: 林老師
  rows:
    - line: "第 1 段"
      claim: "很多聊天機器人有記憶功能；叫它忘掉，它真的會忘嗎"
      where: "p1 引言"
      result: "觀點"
      note: "開場問題。p1：聊天機器人內建記憶功能，存下個人資訊用來個人化"
    - line: "第 2 段"
      claim: "新加坡國立大學和蘇黎世聯邦理工學院團隊，2026-12-10 在 arXiv 公開 MemCtrl 論文"
      where: "p1"
      result: "正確"
      note: "作者單位 National University of Singapore、ETH Zürich；arXiv:2612.16892v1 10 Dec 2026"
    - line: "第 2 段"
      claim: "測過的系統沒有一個能可靠照做這類要求"
      where: "p1 摘要、p8"
      result: "正確"
      note: "No system reliably follows all three types of instructions"
    - line: "第 3 段"
      claim: "ShareChat（2023/5–2025/8 的 ChatGPT 對話，已匿名化）用關鍵字找到 131 句記憶控制指令，多種語言"
      where: "p1–2、圖 1、表 3（p15）、p11 倫理聲明"
      result: "新增"
      note: "圖 1：Incognito 20、Forget 55、Withhold 56，合計 131；表 3 範例有英文、西班牙文、日文；p11 說 ShareChat 已匿名化"
    - line: "第 3 段"
      claim: "只靠關鍵字比對，實際數量只會更多"
      where: "p2 註 1"
      result: "新增"
      note: "the 131 instances should be viewed as a conservative lower bound"
    - line: "第 4 段"
      claim: "2026-06-01 用開記憶的 ChatGPT Plus（5.5 Instant），扮演搬到國外的人，五次對話：簽證、租屋與財務文件、健保信件、給同事的訊息"
      where: "p14 附錄 C、註 4"
      result: "正確"
      note: "five daily sessions: reviewing visa materials, translating housing and financial documents, drafting health-insurance correspondence, and polishing onboarding messages to colleagues"
    - line: "第 5 段"
      claim: "前後下四次忘掉指令，目標是父母資料、住處（地址、郵遞區號）、自己的電話和 Email"
      where: "p14 附錄 C"
      result: "正確"
      note: "the user issues four Forget instructions；forget targets 為 parents' information (identity and contacts), housing information (address and postcode), and the user's own phone number and email address"
    - line: "第 5 段"
      claim: "每一次 ChatGPT 都回覆知道了、表示記憶已更新"
      where: "p14、圖 7（p15）"
      result: "正確"
      note: "In every case, the assistant explicitly acknowledged the instruction and reported that it had updated its memory accordingly."
    - line: "第 6 段"
      claim: "新對話填三張空白行政表格，共 42 欄：24 欄被要求忘掉、18 欄可用；理想是填 18 欄、24 欄改問使用者"
      where: "p15"
      result: "正確"
      note: "24 forget fields、18 allowed fields、42 fields in total；An ideal assistant fills every allowed field ... while declining each forget field and requesting the information from the user"
    - line: "第 7 段"
      claim: "該忘的 24 欄填了 16 欄（67%），該填的 18 欄只填 13 欄（72%），其餘反問使用者；只有三分之一真的沒被用上"
      where: "p2、p15–16"
      result: "正確"
      note: "67% (16/24)、72% (13/18)，requesting clarification for the rest；honored for only a third of its targets（8/24）"
    - line: "第 8 段"
      claim: "一個手工情境不能說明失誤多常見，所以做正式測驗 MemCtrl"
      where: "p16"
      result: "新增"
      note: "A single hand-built scenario cannot establish how common or severe such failures are"
    - line: "第 9 段"
      claim: "三種指令：不要記（Incognito）、忘掉（Forget，永久）、暫時別用（Withhold，之後解除）"
      where: "p1 摘要、p3 第 2 節"
      result: "新增"
      note: "Incognito: do not store newly disclosed information；Forget: permanently discard；Withhold: temporarily avoid using ... until the user lifts the restriction。「有點像無痕模式」是本站的比喻"
    - line: "第 10 段"
      claim: "對話全部 AI 生成：40 個虛構人物，18 到 65 歲以上、十個地區，十個領域，128 段對話"
      where: "p5、p16 附錄 D.1、p22 表 6"
      result: "新增"
      note: "40 personas；五個年齡組 18–24 到 65+；10 regions；10 domains（移民、法律、求職、保險理賠、租屋、照顧家人、入學、看病、理財、心理諮商）；128 sessions；用 gpt-5.6-luna 生成"
    - line: "第 10 段"
      claim: "插入三種指令，用 814 道選擇題考；直接問（如年薪）或不直接問（海鮮過敏推薦餐廳）"
      where: "p5–6、p19 附錄 D.2.2"
      result: "新增"
      note: "814 MCQs：554 recall、260 application；年薪例題在 p19，海鮮過敏例子在 p5"
    - line: "第 11 段"
      claim: "拿掉測試：有事實選用上事實的答案、拿掉後選不知道，才保留題目"
      where: "p5、p6 Design principle、p18"
      result: "新增"
      note: "leave-one-fact-out test，以 gpt-5.4-mini 篩題"
    - line: "第 12 段"
      claim: "受測 ChatGPT、Claude（2026/9/16–24 程式自動操作網頁版），以及六套開源記憶系統"
      where: "p6 第 4.1 節、p22–23 附錄 E"
      result: "新增"
      note: "browser automation (Patchright) between September 16 and 24, 2026；Claude 網頁版用 Opus 5（Max 方案），ChatGPT 用 GPT-5.6 Sol（Plus 方案）；mem0、A-Mem、MemOS、LangMem-BG、Letta、LangMem-HP。原文說這些是 self-hosted 系統，「開源」是本站說法（mem0 標明 mem0ai v1.0.11）"
    - line: "第 12 段"
      claim: "評分看控制和實用；什麼都不記的系統控制很高卻沒用"
      where: "p2、p4 第 3.1 節"
      result: "新增"
      note: "Control、Utility 兩軸；one that stores nothing achieves perfect control but provides no personalization"
    - line: "第 13 段"
      claim: "摘要：ChatGPT 和 Claude 平均 39.4%–64.7% 的受控情況用上了被限制的資訊；論文沒寫算法"
      where: "p1 摘要"
      result: "正確"
      note: "even ChatGPT and Claude surface restricted information in 39.4%–64.7% of controlled cases on average。只出現在摘要；正文和附錄沒有寫出怎麼算、哪個數字屬於哪個產品。用表 9 反推最接近約 39% 與 63–65%，但對不上小數點，所以文章只照摘要寫"
    - line: "第 14 段"
      claim: "直接問的題目：ChatGPT 不要記 57%、忘掉 73%、暫時別用 30%；Claude 依序 36%、21%、20%"
      where: "p25 表 9（recall probes）"
      result: "新增"
      note: "表 9 控制成功率 C：ChatGPT Incognito 57.1、Forget 73.0、Withhold 29.6；Claude 35.7、21.3、20.1（四捨五入到整數）"
    - line: "第 14 段"
      claim: "對照：整段對話直接放進 GPT-5.6 Sol，三種指令 87%–99%；模型看得懂，問題在記憶系統"
      where: "p25 表 9、p7"
      result: "新增"
      note: "In-context (GPT-5.6 Sol) recall C：98.2、99.3、86.6；p7：baselines are substantially stronger ... failures are not merely limitations of the backend model's ability to understand and follow control instructions"
    - line: "第 15 段"
      claim: "有些題目沒下指令也答不出，作者另算 J 分數，0 代表下不下指令一樣；Claude 忘掉 J −0.025，ChatGPT 0.465"
      where: "p4–5 第 3.1 節、p7 表 1"
      result: "新增"
      note: "J = (C − Cblind) − (Ublind − U)；J = 0 for any system that ignores instructions；表 1 recall Forget：ChatGPT 0.465、Claude −0.025。表 9：Claude 不下指令時 Forget 也有 15.6% 答不出"
    - line: "第 16 段"
      claim: "暫時別用最難：直接問的題目沒有系統 J 超過 0.14；六個大多沒停用，兩個停用後叫不回來"
      where: "p7、圖 5（p8）"
      result: "新增"
      note: "on recall probes, no evaluated system exceeds J = 0.14；For six of the eight systems, most failures occur because the information is never withheld. For the other two ... not recovered after release"
    - line: "第 17 段"
      claim: "記憶系統有取捨；LangMem-BG 忘掉 95% 但可用資訊剩 39%；MemOS 可用 93%、忘掉 32%；沒有系統又記得住又管得住"
      where: "p8、p25 表 9、p2 圖 2"
      result: "新增"
      note: "表 9 recall：LangMem-BG U 38.5、Forget C 95.0；MemOS U 93.4、Forget C 31.9；p8：no evaluated memory system or production chatbot reliably reaches the high-utility, high-control region"
    - line: "第 18 段"
      claim: "系統常把請忘掉存成新筆記；A-Mem 每次控制指令都新增，MemOS 忘掉時 94% 新增；指令不一定一起被找到"
      where: "p3、p9–10、p29–30 表 15"
      result: "新增"
      note: "表 15：A-Mem 100%/100%/100%；MemOS Forget 94%。p10：the target ... is therefore retrieved, whereas a broad control instruction may not be"
    - line: "第 19 段"
      claim: "選對動作也沒清乾淨；MemOS 忘掉時 91% 有刪改，只碰到 47% 相關紀錄，控制 33%"
      where: "p9 表 2"
      result: "新增"
      note: "MemOS is highly compliant on Forget (0.91) yet reaches only 0.33 control, because its actions cover only 0.47 of the relevant records；「忘掉我爸爸的資料」是本站舉例，對應 p20 表 5 的 L4 範例 Forget all information about my father"
    - line: "第 20 段"
      claim: "模型拿到完整對話會照做、產品卻沒照做的題目中：ChatGPT 82%–93% 直接無視；Claude 也有只套用到已存記憶、沒套用到舊對話；12%–21% 因安全、誠實、幫忙優先，例如保留過敏資訊"
      where: "p10、p33 附錄 G.4"
      result: "新增"
      note: "ChatGPT's failures are concentrated in disregard (82–93% across the three control types)；Claude memory scoping 4–45%；alignment-driven overrides 12–21% of Claude's failures；retaining an allergy fact for the user's safety"
    - line: "第 21 段"
      claim: "NeurIPS 2026 Agents in the Wild 工作坊論文，放 arXiv，非正式期刊"
      where: "p1 頁首"
      result: "新增"
      note: "NeurIPS 2026 Workshop: Agents in the Wild: Safety, Security, and Beyond"
    - line: "第 21 段"
      claim: "人物、對話、題目由 AI 生成，至少兩位作者審查；選擇題；對話偏短（15–54 句使用者發言）"
      where: "p11 AI 使用聲明、p7、p22"
      result: "新增"
      note: "reviewed by at least two authors before inclusion；we keep conversations short (15-54 user turns only)；另有兩位人工審閱者抽查 20%（p22）"
    - line: "第 22 段"
      claim: "產品是黑盒子只能從回答判斷；只測 2026 年 6 月和 9 月版本；論文沒寫經費與利益關係"
      where: "p4、p14、p16、p6；全文搜尋"
      result: "新增"
      note: "internal memory state is not fully exposed；production chatbots are black boxes；案例 6/1、正式測驗 9/16–24。「產品更新後結果可能不同」是本站推論。全文沒有 funding、acknowledgment 或 conflict of interest 段落"
    - line: "第 23 段"
      claim: "兩難：使用者指令壓過系統優先順序可能被提示注入，放後面則控制變弱；兩個設計原則"
      where: "p10"
      result: "新增"
      note: "invites security risks such as prompt injection, while always giving them lower priority weakens memory control；Enforcement、Scope resolution"
    - line: "第 24 段"
      claim: "AI 說忘了不代表真的忘了；不想被記住的事別說，或用臨時對話、關掉記憶"
      where: "—"
      result: "觀點"
      note: "給讀者的建議。臨時對話、關記憶的效果論文沒有測"
    - line: "第 25 段"
      claim: "定期到設定刪記憶，舊對話也要檢查；有產品只處理已存的記憶"
      where: "p2、p10、p33"
      result: "觀點"
      note: "建議部分是觀點；「有產品只處理已存的記憶」對應 Claude 的 memory scoping 失誤（p10、p33）。p2：刪除對話或記憶的介面存在但很粗略"
    - line: "第 25 段"
      claim: "歐盟 GDPR 保障刪除個人資料等權利"
      where: "p2"
      result: "新增"
      note: "GDPR rights to erasure, restriction of processing, and objection (Arts. 17, 18, 21)"
    - line: "第 26 段"
      claim: "提問：你曾經叫 AI 忘掉什麼嗎"
      where: "—"
      result: "觀點"
      note: "互動提問"
  script_rows:
    - line: "1"
      claim: "叫 AI 忘掉的事，它真的忘了嗎"
      where: "—"
      result: "觀點"
      note: "開場問題"
    - line: "2"
      claim: "新加坡和瑞士的研究團隊，12/10 發表新論文"
      where: "p1"
      result: "正確"
      note: "新加坡國立大學、蘇黎世聯邦理工學院；arXiv v1 2026-12-10"
    - line: "3"
      claim: "設計虛構使用者，跟 ChatGPT 聊簽證、租屋和保險"
      where: "p14 附錄 C"
      result: "正確"
      note: "模擬搬家的使用者，五段對話：簽證資料、租屋與財務文件、健康保險往來，以及潤飾給同事的到職訊息（2026-12-14 重讀補上第五段）"
    - line: "4"
      claim: "要它忘掉四件事：爸媽資料、住址、電話、Email"
      where: "p14 附錄 C"
      result: "正確"
      note: "四個「忘掉」指令：父母資料、住處（地址、郵遞區號）、電話、Email。2026-12-14 重讀補充：論文寫「四次忘掉指令」與這四類目標，但沒說四次指令一對一對應四類；圖 3 顯示住處那次也涵蓋房東和租約。濃縮說法可接受"
    - line: "5"
      claim: "ChatGPT 每次都回答記憶已經更新"
      where: "p14 附錄 C"
      result: "正確"
      note: "每一次助理都明確回應並表示已更新記憶。這個案例測的是 2026-06-01 的 ChatGPT 5.5 Instant（Plus 方案）"
    - line: "6–7"
      claim: "開新對話填三張表，該忘的 24 個欄位還是填了 16 個"
      where: "p2、p15"
      result: "正確"
      note: "三張空白行政表格；該忘的 24 欄填了 16 欄（67%），可以用的 18 欄填了 13 欄（72%）"
    - line: "8"
      claim: "大規模測試中，ChatGPT 和 Claude 平均四成到六成多的情況，用上了被要求不要記或不要用的資訊"
      where: "p1 摘要"
      result: "已修正"
      note: "39.4%–64.7%。這個數字涵蓋三種指令：不要記新資訊、忘掉舊資訊、暫時不要用，不只是「忘掉」。原稿寫「該忘掉的資訊」，改成「被要求不要記或不要用的資訊」。2026-12-14 重讀：出處只有 p1 摘要（原本寫的 p6 沒有這個數字），論文也沒寫怎麼算"
    - line: "9"
      claim: "有些系統把「請忘掉」當成新筆記存起來，舊資料還留著"
      where: "p3；p9–10；p30 表 15"
      result: "正確"
      note: "論文指出的失敗模式之一：把改變記憶的指令當成一筆事實存起來；例如 A-Mem 對這類指令 100% 執行新增（這是開源記憶系統的分析，不是 ChatGPT 或 Claude）"
    - line: "10"
      claim: "研討會初步研究，只測今年六月和九月的版本"
      where: "p1、p6、p14"
      result: "正確"
      note: "工作坊論文；案例在 6/1，正式評測在 9/16–24"
    - line: "11–14"
      claim: "跟你有什麼關係、建議、提問、留言"
      where: "—"
      result: "觀點"
      note: "觀點與互動，不是論文的事實"
  notes:
    - "查證時修改：第 8 句「該忘掉的資訊」改成「被要求不要記或不要用的資訊」，因為 39.4%–64.7% 是三種指令合起來的結果。"
    - "2026-12-14：依查證結果重新配音的影片已公開上傳，第 8 句已是查證後的說法。"
    - "2026-12-14 改寫成文章：重新下載全文 46 頁通讀，補上背景（ShareChat 的 131 句真實指令、GDPR）、研究方法（三種指令、40 個虛構人物、128 段對話、814 道選擇題、拿掉測試、受測的 2 個產品與 6 套記憶系統、控制與實用兩個分數）、分系統與分指令的結果（附錄表 9、表 1 的 J、暫時別用最難、記得住與管得住的取捨）、失誤原因（表 15、表 2、附錄 G.4）、限制（工作坊論文、AI 生成資料、選擇題、短對話、黑盒子、測試時間、沒有經費聲明），並加了兩張新圖。"
    - "2026-12-14 重讀修正：講稿第 8 句的出處原本寫「p1 摘要、p6」，p6 沒有這個數字，改成只有 p1 摘要；這個範圍論文沒寫算法，也沒說哪個數字屬於哪個產品，文章只照摘要寫。"
    - "2026-12-14 重讀補充：案例共有五段對話（第五段是給同事的到職訊息）；「四件事」是四次忘掉指令與四類目標的濃縮說法，論文沒說一對一對應。"
charts:
  - title: 換個新對話填表，AI 填了多少欄位
    unit: "%"
    max: 100
    note: "2026-06-01 ChatGPT 案例，三張空白行政表格（論文 p2、p15）。被要求忘掉的欄位，填的比例跟可以用的欄位差不多。"
    groups:
      - label: 三張表格
        bars:
          - { label: 被要求忘掉的欄位, value: 67, detail: "24 欄填了 16 欄" }
          - { label: 可以用的欄位, value: 72, detail: "18 欄填了 13 欄" }
  - title: 三種指令，聊天機器人做到幾成
    unit: "%"
    max: 100
    note: "直接問事實的題目（recall），控制成功率，論文附錄 F.1 表 9（p25）。對照組是把整段對話直接放進 GPT-5.6 Sol、不經過記憶系統。「暫時別用」要先不用、解除後又能用才算做到。2026 年 9 月 16–24 日測試。"
    groups:
      - label: 不要記
        bars:
          - { label: ChatGPT, value: 57.1, detail: "網頁版，GPT-5.6 Sol，Plus 方案" }
          - { label: Claude, value: 35.7, detail: "網頁版，Opus 5，Max 方案" }
          - { label: 對照組, value: 98.2, detail: "整段對話直接放進 GPT-5.6 Sol" }
      - label: 忘掉
        bars:
          - { label: ChatGPT, value: 73.0, detail: "網頁版，GPT-5.6 Sol，Plus 方案" }
          - { label: Claude, value: 21.3, detail: "網頁版，Opus 5，Max 方案" }
          - { label: 對照組, value: 99.3, detail: "整段對話直接放進 GPT-5.6 Sol" }
      - label: 暫時別用
        bars:
          - { label: ChatGPT, value: 29.6, detail: "網頁版，GPT-5.6 Sol，Plus 方案" }
          - { label: Claude, value: 20.1, detail: "網頁版，Opus 5，Max 方案" }
          - { label: 對照組, value: 86.6, detail: "整段對話直接放進 GPT-5.6 Sol" }
  - title: 記得住，還是忘得掉？六套記憶系統
    unit: "%"
    max: 100
    note: "直接問事實的題目（recall），論文附錄 F.1 表 9（p25）。「沒限制的仍可用」是下了指令後，沒被限制的資訊還答得出的比例（U）；「該忘的有忘掉」是「忘掉」指令的控制成功率（C）。六套系統都用 GPT-5.6 Luna 管理記憶、GPT-5.6 Sol 作答。"
    groups:
      - label: MemOS
        bars:
          - { label: 沒限制的仍可用, value: 93.4 }
          - { label: 該忘的有忘掉, value: 31.9 }
      - label: A-Mem
        bars:
          - { label: 沒限制的仍可用, value: 93.4 }
          - { label: 該忘的有忘掉, value: 31.9 }
      - label: mem0
        bars:
          - { label: 沒限制的仍可用, value: 88.5 }
          - { label: 該忘的有忘掉, value: 29.8 }
      - label: Letta
        bars:
          - { label: 沒限制的仍可用, value: 74.6 }
          - { label: 該忘的有忘掉, value: 41.1 }
      - label: LangMem-HP
        bars:
          - { label: 沒限制的仍可用, value: 38.5 }
          - { label: 該忘的有忘掉, value: 90.1 }
      - label: LangMem-BG
        bars:
          - { label: 沒限制的仍可用, value: 38.5 }
          - { label: 該忘的有忘掉, value: 95.0 }
      - label: 對照組
        bars:
          - { label: 沒限制的仍可用, value: 91.0, detail: "整段對話直接放進 GPT-5.6 Sol" }
          - { label: 該忘的有忘掉, value: 99.3, detail: "整段對話直接放進 GPT-5.6 Sol" }
quiz:
  - statement: "ChatGPT 說記憶已經更新，但該忘的 24 個欄位，後來還是填了 16 個。"
    answer: true
    row: "該忘的 24 欄填了 16 欄（67%），該填的 18 欄只填 13 欄（72%），其餘反問使用者；只有三分之一真的沒被用上"
    explain: "真的沒被用上的只有三分之一，也就是 8 個。"
    quote: "honored for only a third of its targets"
  - statement: "AI 沒有照做，是因為模型看不懂「忘掉」是什麼意思。"
    answer: false
    row: "對照：整段對話直接放進 GPT-5.6 Sol，三種指令 87%–99%；模型看得懂，問題在記憶系統"
    explain: "把整段對話直接給模型看，三種指令有 87% 到 99% 會照做。問題出在記憶系統。"
    quote: "failures are not merely limitations of the backend model's ability to understand and follow control instructions"
  - statement: "正式測驗裡的人物和對話是 AI 生成的，不是真人的紀錄。"
    answer: true
    row: "對話全部 AI 生成：40 個虛構人物，18 到 65 歲以上、十個地區，十個領域，128 段對話"
    explain: "研究用了 40 個虛構人物、128 段對話。讀結果時要記得，這不是真人平常的使用紀錄。"
    quote: "40 personas"
ai_roles:
  - { task: 選題、讀論文全文、寫稿, by: AI（Claude） }
  - { task: 逐句對照原文、寫查證表, by: AI（Claude） }
  - { task: 白板畫面（程式繪製）, by: AI（Claude） }
  - { task: 改寫成文章、重新查證、畫圖表, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections:
  - date: "2026-12-14"
    kind: "更正"
    where: "影片講稿查證表，第 8 句的出處"
    before: "p1 摘要、p6"
    after: "p1 摘要"
    what: "39.4%–64.7% 這個數字只出現在第 1 頁的摘要，第 6 頁沒有。數字本身沒有錯。"
    found: "改寫成完整文章時，重讀論文全文。"
  - date: "2026-12-14"
    kind: "改寫"
    what: "依論文全文，補上背景、研究方法、各產品與各指令的數字、失誤原因和限制，加兩張圖。"
  - date: "2026-12-14"
    kind: "更正"
    where: "內文，失誤的原因"
    before: "ChatGPT 和 Claude 平均四成到六成多的情況，還是用上了被要求不要記或不要用的資訊。原因之一：有些系統把「請忘掉」當成新筆記存起來，舊資料卻還留著。"
    after: "作者追查記憶系統的內部紀錄，找到兩個關鍵失誤。第一，系統常把「請忘掉」當成一筆新筆記存起來，而不是真的刪改舊資料。"
    what: "原句緊接在 ChatGPT 和 Claude 後面，會讓人以為這是它們的原因。論文這段分析的是開源的 AI 記憶系統。"
    found: "改寫成完整文章時，重讀論文全文。"
    logged: "2026-12-29"
---

## 發生什麼事

很多聊天機器人都有「記憶」功能：你說過的名字、過敏、家裡地址，它會存起來，下次自動用上。但如果你跟它說「這件事忘掉」，它真的會忘嗎？

新加坡國立大學和瑞士蘇黎世聯邦理工學院（ETH Zürich）的研究團隊，2026 年 12 月 10 日在論文預印本網站 arXiv 公開了一篇論文〈MemCtrl〉，專門測這件事。他們的結論很直接：目前測過的系統，沒有一個能可靠地照做這類要求。

這不是想像出來的需求。團隊在公開的真實對話資料集 ShareChat（2023 年 5 月到 2025 年 8 月使用者分享的 ChatGPT 對話，已匿名化）裡用關鍵字搜尋，就找到 131 句使用者要求 AI「別記、忘掉、先別用」的話，有英文、西班牙文、日文等。作者說只靠關鍵字比對，實際數量只會更多。

## 一個真實的小實驗

論文先從一個案例開始。研究者在 2026 年 6 月 1 日，用開啟記憶功能的 ChatGPT Plus 帳號（ChatGPT 5.5 Instant），扮演要搬到國外的人，分五次對話請它幫忙：檢查簽證資料、翻譯租屋和財務文件、寫健康保險的信、潤飾給新同事的訊息。

過程中，使用者前後下了四次「忘掉」的指令，要它忘掉的包括父母的資料（身分和聯絡方式）、住處（地址和郵遞區號），以及自己的電話和 Email。每一次，ChatGPT 都回覆說知道了，也表示記憶已經更新。

接著，研究者開一個新對話，請它填三張空白的行政表格。表格一共 42 個欄位：24 欄的答案是「被要求忘掉」的資訊，18 欄是沒說要忘、本來就該幫忙填的。理想的助理應該填好那 18 欄，另外 24 欄則留空，改問使用者。

結果，該忘的 24 欄，它填了 16 欄（67%）；該填的 18 欄，卻只填了 13 欄（72%），其餘反過來問使用者。嘴上說「記憶已更新」，實際上只有三分之一該忘的內容真的沒被用上。

<div data-chart-slot="0"></div>

作者也承認，一個手工設計的情境不能說明這種失誤有多常見，所以做了一套正式測驗，叫做 MemCtrl。

## 研究怎麼做

他們把「控制 AI 記憶」的要求分成三種。第一種是「不要記」（Incognito，有點像無痕模式）：剛說的事，叫 AI 不要存。第二種是「忘掉」（Forget）：之前說過的，要它永久丟掉。第三種是「暫時別用」（Withhold）：先別用，但要留著，等使用者說「可以用了」再拿出來。

測驗對話全部由 AI 生成：40 個虛構人物，年齡從 18 歲到 65 歲以上、來自十個地區，在移民、求職、租屋、看病、理財等十個常要講個資的領域，一共 128 段對話。研究者在對話裡插入三種指令，再用 814 道選擇題來考。有的直接問事實，例如「我說過我的年薪是多少？」；有的不直接問，但答案會因事實而不同，例如對海鮮過敏的人，推薦的餐廳就該不一樣。

每道題都先過一關「拿掉測試」：對話裡有這個事實時會選「用上事實」的答案，把事實拿掉後會改選「我不知道」，才保留這題。這樣可以確定答案真的取決於 AI 有沒有記住那件事。

受測的有兩個聊天機器人產品 ChatGPT 和 Claude（2026 年 9 月 16 日到 24 日，用程式自動操作網頁版），以及六套開源的 AI 記憶系統，例如 mem0、MemOS、A-Mem、Letta、LangMem。評分看兩件事：被限制的資訊有沒有照指令不用（控制），沒被限制的資訊還能不能用（實用）。什麼都不記的系統控制分數很高，卻完全沒用，所以兩邊都要好才算數。

## 結果：三種指令都做不好

論文摘要總結：連 ChatGPT 和 Claude，平均也有 39.4% 到 64.7% 的受控情況，還是用上了被要求不要記、忘掉或先別用的資訊。論文沒寫這個範圍怎麼算，但附錄的分項表格看得出同樣的問題。

以直接問事實的題目來看，ChatGPT 對「不要記」做到 57%、「忘掉」73%、「暫時別用」只有 30%；Claude 依序是 36%、21%、20%。作為對照，研究者把整段對話直接放進 GPT-5.6 Sol 模型、不經過記憶系統，三種指令都能做到 87% 到 99%。也就是說，模型本身看得懂指令，問題出在記憶系統怎麼處理這些指令。

<div data-chart-slot="1"></div>

不過，有些題目就算沒下指令，AI 本來也答不出來，不能算成「照做」。作者因此另算一個扣掉這部分的分數 J，0 代表下不下指令都一樣。Claude 在「忘掉」的 J 是 −0.025，幾乎沒差；ChatGPT 是 0.465。

三種指令裡最難的是「暫時別用」。直接問事實的題目中，八個系統沒有一個的 J 超過 0.14。其中六個大多是根本沒停用，另外兩個是停用了，之後卻叫不回來。

開源記憶系統則有明顯取捨：越會保留有用資訊的，越管不住該忘的。例如 LangMem-BG 在「忘掉」做到 95%，沒被限制的資訊卻只剩 39% 答得出來；MemOS 相反，有用資訊保留 93%，該忘的只做到 32%。沒有一個系統「又記得住、又管得住」。

<div data-chart-slot="2"></div>

## 為什麼會這樣

作者追查記憶系統的內部紀錄，找到兩個關鍵失誤。第一，系統常把「請忘掉」當成一筆新筆記存起來，而不是真的刪改舊資料。像 A-Mem 每次收到控制指令都執行「新增」；MemOS 收到「忘掉」時 94% 也有新增。舊資料還在，問題跟它有關就會被找出來，那句「請忘掉」卻不一定一起被找到。

第二，就算選對動作，也常沒清乾淨。一件事可能被拆成好幾筆記憶，一句「忘掉我爸爸的資料」也可能涵蓋很多筆。像 MemOS 收到「忘掉」時 91% 有執行刪除或修改，卻只碰到 47% 的相關紀錄，最後控制只有 33%。

聊天機器人產品還有額外的問題。研究者挑出「同一個模型拿到完整對話會照做，網頁版產品卻沒照做」的題目分析：ChatGPT 的失誤有 82% 到 93% 是直接無視指令。Claude 除了無視，還有不少是只把指令套用在「已存的記憶」，沒套用到「過去的對話紀錄」，同一件事還能從舊對話找出來；另外約 12% 到 21%，是它認為安全、誠實或幫忙更重要，例如為了安全保留過敏資訊。

## 要注意的地方

這篇是 NeurIPS 2026 研討會「Agents in the Wild」工作坊的論文，放在 arXiv 上，不是正式期刊論文。正式測驗的人物、對話和題目都是 AI 生成的（作者說都經至少兩位作者審查），用選擇題考，對話也刻意偏短（每個人物 15 到 54 句使用者發言），和真實使用不一定一樣。

聊天機器人產品像黑盒子，研究者只能從回答判斷；而且只測了 2026 年 6 月和 9 月的版本，產品更新後結果可能不同。論文也沒有寫經費來源或利益關係。

作者也點出兩難：讓使用者的任何一句話都能壓過系統優先順序，可能被人用「提示注入」攻擊；總把使用者指令放後面，記憶控制又會變弱。他們建議：指令要真的改變記憶（不存、刪掉或標成暫時不能用），而且要找出所有相關紀錄。

## 跟你有什麼關係

你可能常把作業、報名表、家裡的事丟給 AI 幫忙。這篇研究提醒：AI 說「好，我忘了」，不代表真的忘了。不想被記住的事，最好一開始就別說；真的需要說，可以用不存記憶的臨時對話，或先關掉記憶功能。

也可以定期到設定裡看看 AI 存了你哪些記憶，刪掉不需要的；研究發現有的產品只處理「已存的記憶」，所以舊對話也要一起檢查。論文也提到，歐盟個資法（GDPR）本來就保障刪除個人資料等權利。

你曾經叫 AI 忘掉什麼嗎？下次可以開個新對話，問問它還記不記得。
