---
title: "網路加密的「換鎖期限」提前了，但這不代表鎖已經被破解"
type: "時事"
date: "2026-12-29"
summary: "美國新聞網站 Axios 12 月 23 日引述匿名消息說，有些重要的資安主管私下準備面對「不到 6 個月就要換掉現代加密」的可能。報導舉的例子，是北京清華大學博士後研究員張凱羿用 OpenAI 模型寫出的論文：它聲稱找到攻擊「橢圓曲線密碼」的新方法，但對現在用的金鑰比舊方法還慢，也還沒人審過。這篇文章分清楚兩件事：換鎖的期限提前了，和鎖已經被破解，並不一樣。"
tags: ["資訊安全", "密碼學", "AI 研究", "研究判讀"]
draft: false
video: {"status": "未上傳", "style": "白板手繪"}
primary:
  title: "Kaiyi Zhang：Elliptic Curve Discrete Logarithms in L[1/2] Time（研究預印本第 1 版，2026/12/16，37 頁）"
  authors: "張凱羿（Kaiyi Zhang），北京清華大學"
  url: "https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026"
  published: "2026-12-16"
  status: "預印本，沒有同儕審查；作者在論文中寫明「主要由 AI 產生」、「還沒有任何部分同時被人類檢查並理解」。"
  disclosures:
    - "本站文章由 Anthropic 的 Claude 協助撰寫，而 Anthropic 是這則新聞的當事人：它說自己找到加密弱點、提前自家的換鎖時程，並限制 Claude 做密碼研究。OpenAI 也做了這三件事，文中用同樣的標準寫兩家公司。"
    - "論文 PDF 是從作者的 GitHub 直接下載全文。Axios 是林老師提供的全文，2026/12/28 逐句重對。其他聲明和報導是用網頁擷取工具讀存檔，取得摘述與原句，不是逐字全文。《紐約時報》和金融時報只讀到其他媒體的轉述。"
sources:
  - { title: "張凱羿論文 PDF、README 與 GitHub 專案 kzoacn/math", url: "https://github.com/kzoacn/math", kind: "論文", license: "論文 CC BY 4.0；程式 MIT", note: "演算法的主張、哪些有機器檢查、AI 參與說明（第 1、2、31 頁）。" }
  - { title: "Axios：Scoop: New AI breakthroughs cut encryption's survival clock（2026/12/23）", url: "https://www.axios.com/2026/12/23/ai-encryption-survival-clock", kind: "新聞", license: "未確認；只引用說法", note: "讀全文（林老師提供）：不到 6 個月的說法、Green、Schneier、Rubin 的評語、三家 AI 公司的限制與換鎖時程。" }
  - { title: "Scott Aaronson 部落格 Shtetl-Optimized（2026/12/16）", url: "https://scottaaronson.blog/?p=10496", kind: "其他", license: "未確認；只引用說法", note: "張凱羿估計 256 位元約 2^151 步，對比舊方法約 2^128 步。" }
  - { title: "NSA 新聞稿：NSA Advises Immediate Transition to Post-Quantum Cryptography（2026/12/2）", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/", kind: "官方", license: "美國政府作品", note: "建議國安系統的負責單位立即加速改用後量子密碼。" }
  - { title: "ONCD、NSA、CISA 聯合聲明（2026/12/2）", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/", kind: "官方", license: "美國政府作品", note: "「沒有立即且大範圍的威脅」。" }
  - { title: "OpenAI 與 Anthropic 聯合聲明（2026/12/5）", url: "https://openai.com/index/joint-statement-recent-advances-cryptography/", kind: "官方", license: "未確認；只引用說法", note: "測試模型時找到弱點、已通報美國政府、不公開方法、自家系統提前到 2027 上半年換完。" }
  - { title: "NIST 聲明（2026/12/3）", url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security", kind: "官方", license: "美國政府作品", note: "仍有信心後量子標準是安全的；會公布更積極的淘汰時程。" }
  - { title: "Google：Keeping HTTPS connections safe in Chrome（2026/12/3，12/11 更新）", url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/", kind: "官方", license: "未確認；只引用說法", note: "2027/3/15 起不再信任使用 P-256 金鑰的憑證機構。" }
  - { title: "德國聯邦資訊安全局 BSI：KI-Modelle und Kryptografie（2026/12/15，12/18 更新）", url: "https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/KI-Modelle_Kryptografie_261215.html", kind: "官方", license: "未確認；只引用說法", note: "一般消費者暫時不用做什麼；256 位元曲線建議換成至少 384 位元作為過渡。" }
  - { title: "英國 NCSC：NCSC advises urgent action on migration to post-quantum cryptography（2026/12/2）", url: "https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography", kind: "官方", license: "未確認；只引用說法", note: "大多數使用者和系統用穩健的步調換新加密。" }
  - { title: "中央社：資安署拚年底發布政府後量子密碼遷移策略（2026/12/4）", url: "https://www.cna.com.tw/news/afe/202612040272.aspx", kind: "新聞", license: "未確認；只引用說法", note: "台灣政府機關目標 2035 年完成遷移。" }
  - { title: "ctlogs.dev：Chrome P-256 CA distrust（第三方統計）", url: "https://ctlogs.dev/blog/post-quantum-tls-certificates", kind: "其他", license: "未確認；只引用數字", note: "2026 年 11 月新發出憑證的金鑰種類比例。" }
  - { title: "自由時報：AI 威脅加密安全 資安因應窗口恐減至不到 6 個月（2026/12/24）", url: "https://news.ltn.com.tw/news/world/breakingnews/5683120", kind: "新聞", license: "未確認", note: "中文轉述 Axios，用來對照。" }
  - { title: "Google DeepMind：Dedicated cryptanalysis safeguards for Gemini（2026/12/27）", url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/", kind: "官方", license: "未確認；只引用說法", note: "Gemini 防止用來破解加密的限制。" }
  - { title: "Anthropic：Cyber safeguards for cryptanalysis（2026/12/8）", url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis", kind: "官方", license: "未確認；只引用說法", note: "使用規定的更新。" }
  - { title: "OpenAI 使用規定（2026/12/17 更新）", url: "https://openai.com/policies/usage-policies/", kind: "官方", license: "未確認；只引用說法", note: "禁止和不受限的項目、更新紀錄。" }
  - { title: "IACR 理事會聲明（2026/12/21）", url: "https://iacr.org/policy/ai_statement.html", kind: "官方", license: "未確認；只引用說法", note: "密碼學會對 AI 限制的立場。" }
  - { title: "The Next Web：張凱羿的論文與停權（2026/12/18）", url: "https://thenextweb.com/news/gpt-6-3-astra-elliptic-curve-attack-kaiyi-zhang", kind: "新聞", license: "未確認；只引用說法", note: "停權經過；轉述金融時報訪問 Peikert。" }
  - { title: "PostQuantum.com：後續論文整理（2026/12/22 更新）", url: "https://postquantum.com/security-pqc/ai-ecdlp-paper-pipeline/", kind: "其他", license: "未確認；只引用說法", note: "18 篇後續論文、各家估算、有沒有獨立檢查。" }
  - { title: "Let's Data Science：張凱羿論文的估算（2026/12/17）", url: "https://letsdatascience.com/news/tsinghua-researcher-says-gpt-63-astra-built-slower-elliptic-fe35b6bf", kind: "新聞", license: "未確認；只引用說法", note: "轉述 Ruffing 超過 2^2000 的估計。" }
  - { title: "The Block：轉述《紐約時報》12/7 報導（2026/12/8）", url: "https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185", kind: "新聞", license: "未確認；只引用說法", note: "匿名消息說弱點和橢圓曲線有關。" }
  - { title: "Cointelegraph：轉述《紐約時報》的成本估計（2026/12/10）", url: "https://cointelegraph.com/news/anthropics-elliptic-curve-attack-could-cost-hundreds-of-millions-to-billions", kind: "新聞", license: "未確認；只引用說法", note: "攻擊要花數億到數十億美元。" }
  - { title: "TechCrunch：OpenAI 試辦密碼研究者計畫（2026/12/21）", url: "https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/", kind: "新聞", license: "未確認；只引用說法", note: "Daybreak for Cryptography。" }
verification:
  checked_on: "2026-12-28"
  method: "論文從作者 GitHub 下載 PDF 全文，轉成文字逐句對照。Axios 用林老師提供的全文，中英文每一句、圖表和查證表逐句重對。其他聲明與報導用網頁擷取工具讀存檔，逐項取原句與數字，再互相對照。小曲線示範與年數換算是本站自己用 Python 算的。"
  read: "逐字讀：Axios 12/23 全文；論文全文 37 頁（重點讀第 1–4、7–9、31 頁，第 5–30 頁的數學證明本站沒有能力判斷對錯）、專案首頁、README 和 Lean 說明。讀存檔摘述與原句：Aaronson 部落格、NSA 新聞稿、美國三單位聯合聲明、OpenAI 與 Anthropic 聯合聲明、兩家的使用規定、Google DeepMind 公告、IACR 聲明、NIST、Chrome、BSI、NCSC、中央社、工商時報、The Next Web、PostQuantum.com、Let's Data Science、TechCrunch。沒讀到原文：《紐約時報》12/7、12/9（讀 The Block、Cointelegraph 轉述）、金融時報（讀 The Next Web 轉述）、張凱羿已下架的文章、Kiltz 的論文 PDF（讀 PostQuantum.com 引述）、Ruffing 在 X 的貼文、NSA 技術建議 PDF、CISA 頁面。"
  reviewed_by: "林老師"
  rows:
    - { line: "發生什麼事", claim: "Axios 12 月 23 日報導：有些重要的資安主管私下準備面對「不到 6 個月」就要換掉現代加密的可能", where: "Axios 全文開頭第 1 段", result: "已修正", note: "原文「Major security leaders are quietly preparing for the possibility that they have less than six months」，來源匿名。初稿寫成「大型資安公司的主管」、「最壞打算」" }
    - { line: "發生什麼事", claim: "Axios 沒有說 6 個月怎麼算出來，也沒有說 6 個月後加密會被破解", where: "Axios 全文，通篇讀過", result: "新增", note: "「Threat level」段只說有些主管懷疑 6 個月夠不夠升級最重要的系統" }
    - { line: "發生什麼事", claim: "張凱羿是北京清華大學博士後研究員，用 OpenAI 的 GPT-6.3 Astra 找新方法", where: "Axios「Driving the news」段；論文第 31 頁寫 OpenAI Codex；專案 transcripts/README 寫研究階段用 GPT-6.3 Astra", result: "正確" }
    - { line: "發生什麼事", claim: "Axios 寫明：要攻擊普遍使用的橢圓曲線，這個方法仍比現有技術慢", where: "Axios「Driving the news」段", result: "新增", note: "原文「still slower than existing techniques for attacking widely used versions of elliptic curve cryptography」" }
    - { line: "「換鎖的期限」不是「鎖被打開的日子」", claim: "美國政府：目前沒有「立即且大範圍的威脅」；OpenAI 和 Anthropic：「不是對大眾的立即威脅」；BSI：目前沒有急迫威脅", where: "美國三單位聯合聲明 12/2；OpenAI 與 Anthropic 聯合聲明 12/5；BSI 12/18 更新", result: "正確", note: "三份都談整體情況。美國的聲明也提醒，AI 發展快，情況可能改變" }
    - { line: "「換鎖的期限」不是「鎖被打開的日子」", claim: "美國很多公司能不能換，要看供應商支不支援新的演算法", where: "Axios「The big picture」段", result: "新增" }
    - { line: "「換鎖的期限」不是「鎖被打開的日子」", claim: "Rubin（Illumio 執行長）：大家在跟一個不是真正時鐘的時鐘賽跑，明天可能快得多", where: "Axios「Threat level」段", result: "新增", note: "原文「I think we're racing a clock that is not a real clock」" }
    - { line: "加密靠的是「一道很難倒著算的題目」", claim: "256 位元曲線的可能數量大約是 10 的 77 次方", where: "本站計算（2^256 約 1.16 × 10^77）", result: "新增" }
    - { line: "自己動手試試看", claim: "曲線 y² = x³ + x + 1（模 13）上，點 (4, 2) 加 9 次回到無窮遠點；5 倍是 (11, 11)", where: "本站自己執行 Python；論文例 3.3 也用這條曲線和這個點（第 7 頁）", result: "新增" }
    - { line: "自己動手試試看", claim: "每秒試一兆次，做 2^128 步大約要 10^19 年", where: "本站計算", result: "新增" }
    - { line: "論文說了什麼", claim: "論文 12 月 16 日第 1 版、37 頁，聲稱一個解橢圓曲線離散對數的經典演算法，時間是 L[1/2, √12]", where: "論文第 1 頁摘要；README", result: "正確" }
    - { line: "論文說了什麼", claim: "作者說這是第一個公開描述、達到 L[1/2] 等級的經典方法（「據我們所知」）", where: "論文第 1 頁摘要", result: "正確" }
    - { line: "論文說了什麼", claim: "論文自己寫：主要由 AI 產生、等待人類審查，兩個時間界都沒有預測實際的交叉點", where: "論文第 1 頁：「This primarily AI-generated work awaits human review. Neither time bound predicts a practical crossover.」", result: "正確" }
    - { line: "論文說了什麼", claim: "到這一版為止，沒有任何部分同時被人類檢查並理解", where: "論文第 31 頁 Provenance", result: "正確" }
    - { line: "論文說了什麼", claim: "論文附的 Lean 機器證明只涵蓋「存在某個常數 c」的版本，不包括摘要寫的 √12", where: "論文第 1 頁摘要、定理 1.1、1.2；第 31 頁", result: "已修正", note: "初稿寫成 √12 在「標題」" }
    - { line: "論文說了什麼", claim: "12 月 18 日有貢獻者加入檔案，說已完整證明 √12；專案首頁仍寫還在等完整的形式驗證", where: "GitHub kzoacn/math，合併 #7（commit 35a9c81）、THEOREM12_README、首頁 README", result: "新增", note: "雲端安全聯盟 12/18 的筆記也說這份檔案沒有獨立審查" }
    - { line: "現在的金鑰還安全嗎", claim: "以 256 位元來說，張凱羿估計約 2^151 步，常用的舊方法（Pollard rho）約 2^128 步", where: "Aaronson 部落格 12/16 轉述張凱羿的估計；The Next Web 12/18 同樣數字", result: "未確認", note: "論文本身沒有寫這個數字，張凱羿的原文已下架" }
    - { line: "現在的金鑰還安全嗎", claim: "2^151 比 2^128 多 2^23 倍，大約 840 萬倍", where: "本站計算", result: "新增" }
    - { line: "現在的金鑰還安全嗎", claim: "Ruffing（Blockstream）用論文證明裡的上限估算，256 位元要超過 2^2000 步", where: "Let's Data Science 12/17；Trending Topics 12/17；雲端安全聯盟 12/18", result: "未確認", note: "只讀到轉述；Ruffing 說是初步估計，用了 AI 模型" }
    - { line: "現在的金鑰還安全嗎", claim: "12 月 16 到 20 日有 18 篇後續論文，都說有用到 AI；Kiltz 的版本只看主要項約 2^87，低於舊方法，但作者寫明「不代表有實際可用的攻擊」；沒有查到完整的獨立檢查", where: "PostQuantum.com，12/22 更新", result: "新增", note: "單一來源；原文引 Kiltz「the hidden constants are large, so our bound does not imply a practical attack」，Kiltz 論文 PDF 這次打不開" }
    - { line: "現在的金鑰還安全嗎", claim: "Green（約翰霍普金斯大學）說「That is amazing」；Axios 轉述 Green 說這開了一條可以繼續研究的新路", where: "Axios「Driving the news」段", result: "已修正", note: "初稿把 Axios 的轉述寫成 Green 的原話" }
    - { line: "現在的金鑰還安全嗎", claim: "Peikert（密西根大學）：還不是實際可用的攻擊，但理論上非常強", where: "The Next Web 轉述金融時報", result: "正確" }
    - { line: "現在的金鑰還安全嗎", claim: "圖一的 120 是德國 BSI 技術指引的安全目標；BSI 也提醒，如果新的研究結果得到證實並繼續改良，256 和 384 位元曲線都可能低於這個目標", where: "BSI 12/18 更新", result: "已修正", note: "原文「angestrebte Sicherheitsniveau von 120 Bit」。初稿寫成 BSI「要求至少」" }
    - { line: "現在的金鑰還安全嗎", claim: "Schneier：就算有重大突破，駭客離讀到私人郵件可能還差幾十億年；也提醒不要盲目相信 AI 公司的警告", where: "Axios「Reality check」段", result: "正確", note: "原文「There's random fears, but no one knows what the hell they're scared about」。初稿漏了後半" }
    - { line: "文章下架、帳號被停", claim: "張凱羿的部落格文章已下架，頁面寫「為了避免大眾恐慌，這篇文章已下架」；論文和程式仍在 GitHub", where: "Axios「Between the lines」段；kaiyizhang.com 存檔（12/26 讀）；本站 12/28 再次從 GitHub 下載到論文", result: "正確" }
    - { line: "文章下架、帳號被停", claim: "張凱羿說 OpenAI 在 12 月 15 日停了他的帳號；到 12 月 18 日，OpenAI 沒有公開說明原因", where: "The Next Web 12/18；Aaronson 部落格", result: "正確", note: "停權時間是張凱羿自己說的" }
    - { line: "文章下架、帳號被停", claim: "Anthropic 12 月 8 日修改使用規定；Opus 5.6（12/21）擋下大部分密碼學研究和一大片高等數學；Anthropic 說是刻意先擋得寬", where: "Anthropic 公告 12/8；Axios「Between the lines」段", result: "正確", note: "原文「blocks most cryptographic research and large swaths of advanced mathematical work」" }
    - { line: "文章下架、帳號被停", claim: "OpenAI 12 月 17 日修改使用規定，禁止開發或改良對廣泛使用加密的攻擊；解釋已公開研究、設計新加密不受限；另打算試辦研究者計畫", where: "OpenAI 使用規定與更新紀錄；Axios「Between the lines」段（將近一週後）；TechCrunch 12/21", result: "正確" }
    - { line: "文章下架、帳號被停", claim: "Google 12 月 27 日宣布，最新的 Gemini 模型加上防止破解加密的限制", where: "Google DeepMind 部落格 12/27", result: "新增" }
    - { line: "文章下架、帳號被停", claim: "IACR 12 月 21 日：能不能使用 AI 工具，不該看安全許可、國籍或機構名氣", where: "IACR 聲明第 6 點；Axios「The other side」段", result: "新增", note: "原文「Access must not depend on security clearances, citizenship, or institutional prestige」。聲明本身沒有點名公司" }
    - { line: "這個月還發生了什麼", claim: "12 月 2 日 NSA 建議國家安全系統的負責單位「立即加速」改用後量子密碼，並說 AI 公司通報了影響部分現用密碼系統的發現", where: "NSA 新聞稿", result: "已修正", note: "原文是「advises」。初稿寫成「要求」的語氣" }
    - { line: "這個月還發生了什麼", claim: "同日 ONCD、NSA、CISA 聯合聲明：目前沒有立即且大範圍的威脅", where: "聯合聲明第 10 句", result: "正確" }
    - { line: "這個月還發生了什麼", claim: "12 月 5 日 OpenAI 與 Anthropic：測試未發布模型時各自找到弱點、已通報、不公開方法；自家系統從好幾年後提前到 2027 上半年換完", where: "OpenAI 與 Anthropic 聯合聲明；Axios「The big picture」段", result: "正確" }
    - { line: "這個月還發生了什麼", claim: "《紐約時報》12/7：匿名消息說弱點和橢圓曲線密碼有關，其中一人說只影響較弱的版本；12/9：Anthropic 研究人員估計攻擊要花數億到數十億美元", where: "The Block 12/8；Cointelegraph 12/10；TechCrunch 12/22（都是轉述）", result: "未確認", note: "沒讀到《紐約時報》原文；兩家公司沒有公開說是哪一種加密" }
    - { line: "這個月還發生了什麼", claim: "NIST 12 月 3 日：仍有信心後量子標準安全，會公布更積極的淘汰時程", where: "NIST 聲明", result: "正確" }
    - { line: "這個月還發生了什麼", claim: "Chrome：2027 年 3 月 15 日起不再信任使用 ECDSA P-256 金鑰的憑證機構，受影響網站會出現整頁警告", where: "Google 部落格第 3 段", result: "正確" }
    - { line: "這個月還發生了什麼", claim: "Amazon、思科、摩根大通、微軟、Okta、Cloudflare 也在加快採用更強的加密標準", where: "Axios「The big picture」段", result: "新增" }
    - { line: "這個月還發生了什麼", claim: "2026 年 11 月新發出的網站憑證，約 50.8% 用 P-256、39.4% 用 RSA 2048、用後量子金鑰的是 0", where: "ctlogs.dev 第三方統計（約 6.29 億張）", result: "新增", note: "第三方統計，不是官方數字" }
    - { line: "這個月還發生了什麼", claim: "Chrome 的規定看的是發憑證的機構用什麼金鑰，不是網站自己的金鑰", where: "Google 部落格（12/11 更新）", result: "已修正", note: "初稿把一半以上用 P-256 金鑰的網站說成都要換" }
    - { line: "這是 AI 找的，也是 AI 寫的", claim: "論文說張凱羿設定目標，OpenAI Codex 大量參與演算法設計、推導、形式化、測試和寫作", where: "論文第 31 頁", result: "正確" }
    - { line: "這是 AI 找的，也是 AI 寫的", claim: "張凱羿在 GitHub 公開了研究對話紀錄", where: "專案 transcripts/README.md", result: "新增" }
    - { line: "這是 AI 找的，也是 AI 寫的", claim: "密碼學家多年來一直勸企業升級加密", where: "Axios「Reality check」段", result: "新增", note: "初稿在這裡寫了一句 Schneier 沒說過的話，已拿掉" }
    - { line: "這是 AI 找的，也是 AI 寫的", claim: "本站觀點：就算這篇論文最後證明有錯，換鎖還是該做的事", where: "—", result: "觀點" }
    - { line: "跟我們有什麼關係", claim: "BSI：一般消費者暫時不用做什麼；英國 NCSC：對大多數使用者和系統，重要的還是整體資安，換新加密用穩健的步調", where: "BSI 第 9 點；NCSC 執行長聲明", result: "已修正", note: "NCSC 原文「a measured approach to PQC migration」。初稿寫成「個人不需要緊急行動」，原文沒有這句" }
    - { line: "跟我們有什麼關係", claim: "BSI 建議，不能馬上改用後量子密碼時，256 位元曲線先換成至少 384 位元作為過渡，但不能取代改用後量子密碼", where: "BSI 第 7、8 點（12/18 更新）", result: "正確" }
    - { line: "跟我們有什麼關係", claim: "台灣資安署規劃年底前發布政府機關後量子密碼遷移策略，目標 2035 年完成", where: "中央社 12/4；工商時報 12/10", result: "正確", note: "到 12/28 沒查到正式發布" }
    - { line: "跟我們有什麼關係", claim: "本站觀點：你的網路銀行、LINE 不會因為這篇論文明天就被破解", where: "依據 Axios「仍比現有技術慢」和 BSI「目前沒有急迫威脅」推論", result: "觀點" }
  notes:
    - "2026/12/28 拿到 Axios 全文後逐句重對。改掉初稿寫錯的 8 處，例如把「重要的資安主管」寫成「大型資安公司的主管」、替 Schneier 寫了他沒說過的話、把 Chrome 的規定說成一半以上的網站都要換。"
    - "本站不判斷論文的數學證明對不對；文中只轉述論文自己寫的主張和限制，以及專家的評語。"
    - "文章沒有寫任何可以拿來攻擊的細節；小曲線示範是教科書常見的例子，只有 13 個數字的世界，任何人都算得出來。"
    - "2^151 和 2^2000 這兩個數字論文本身都沒寫，只讀到轉述，所以標「未確認」。"
ai_roles:
  - { task: "選題、找來源、下載論文、讀官方聲明與報導、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐句對照來源、寫查證表、跑小曲線示範", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "解一題 256 位元的橢圓曲線，要多少步？"
    unit: "2 的幾次方"
    max: 160
    note: "數字是 2 的次方，每多 1 就是多一倍，越大越難破解。舊方法 2^128 是密碼學常用的估計。新方法 2^151 是張凱羿的粗估，只算最主要的一項（Aaronson 部落格 12/16 轉述），論文沒寫；Ruffing 用論文證明的上限算，超過 2^2000，圖上放不下。120 是德國 BSI 技術指引的安全目標（12/18 更新）。"
    groups:
      - label: "需要的步數（2 的次方）"
        bars:
          - { label: "BSI 的安全目標", value: 120, detail: "德國 BSI 希望至少有這麼難" }
          - { label: "舊方法", value: 128, detail: "Pollard rho，大約 2^128 步" }
          - { label: "新論文的方法", value: 151, detail: "作者粗估，未確認；約慢 840 萬倍" }
  - title: "2026 年 11 月新發出的網站憑證，網站自己的金鑰是哪一種"
    unit: "%"
    max: 60
    note: "第三方網站 ctlogs.dev 統計約 6.29 億張公開記錄的憑證，不是官方數字；其餘約 0.3%。這是網站自己的金鑰。Chrome 2027 年 3 月 15 日起不再信任的，是「發憑證的機構」用 P-256 金鑰，兩者不同。"
    groups:
      - label: "占比"
        bars:
          - { label: "P-256（橢圓曲線）", value: 50.8 }
          - { label: "RSA 2048", value: 39.4 }
          - { label: "P-384（橢圓曲線）", value: 6.4 }
          - { label: "RSA 4096", value: 3.1 }
          - { label: "後量子金鑰", value: 0 }
---

## 發生什麼事

美國新聞網站 Axios 12 月 23 日報導：有些重要的資安主管正在私下準備面對一種可能，就是換掉現代加密的時間「不到 6 個月」，比很多人原本以為的短很多。這是匿名消息來源說的。Axios 沒有說 6 個月怎麼算出來，也沒有說 6 個月後加密就會被破解。

報導舉的例子，是北京清華大學的博士後研究員張凱羿（Kaiyi Zhang）。他用 OpenAI 的新模型 GPT-6.3 Astra，在 12 月 16 日（北京時間）公開一篇論文，聲稱找到解「橢圓曲線密碼」底層數學難題的新方法。Axios 同一篇也寫明：要攻擊現在普遍使用的橢圓曲線，這個方法還比原有的方法慢。

## 「換鎖的期限」不是「鎖被打開的日子」

這則新聞裡有兩件事，很容易混在一起：

- **換鎖的期限：** 資安主管估計，應該在什麼時候以前換好新的加密。這是提早準備用的時間，是估計，而且一直在改。
- **鎖被破解：** 有人真的拿得出方法，在做得到的時間和成本裡，解開現在用的金鑰。

到 12 月 28 日為止，我們沒有查到第二件事已經發生的公開證據。美國政府說目前沒有「立即且大範圍的威脅」，OpenAI 和 Anthropic 說它們找到的弱點「不是對大眾的立即威脅」，德國資安主管機關 BSI 也說目前沒有急迫的威脅。

那為什麼還要急？第一，換鎖很花時間。Axios 說，美國很多公司要等軟硬體供應商也支援新的演算法，才換得成。第二，沒有人知道還有哪些沒公開的發現。資安公司 Illumio 的執行長 Andrew Rubin 對 Axios 說，大家是在「跟一個不是真正時鐘的時鐘賽跑」：不管今天走多快，明天都可能快得多。

## 加密靠的是「一道很難倒著算的題目」

你連上學校網站、用 LINE 傳訊息、刷卡，背後都有加密。其中一大類叫「公開金鑰密碼」，靠的是一種題目：往前算很簡單，倒著算非常難。

橢圓曲線密碼用的題目是這樣：曲線上有一個起點 P，規定一種「點加點」的算法。把 P 加自己 k 次，得到 Q，這一步電腦一下就算完。但如果只給你 P 和 Q，要你找出 k 是多少，這就叫「離散對數問題」。現在用的 256 位元曲線，k 的可能大約有 10 的 77 次方種。

目前最好的通用方法（叫 Pollard rho，1978 年提出）大約要 2 的 128 次方步。就算一台電腦每秒試一兆次，也要大約 10 的 19 次方年，比宇宙年齡長上億倍。

## 自己動手試試看

在很小的「玩具世界」裡，倒著算是做得到的。下面用的曲線是 y² = x³ + x + 1，所有數字都只取除以 13 的餘數，論文第 7 頁的例子也用這條曲線和同一個點。

```python
p = 13  # 只有 0~12 這 13 個數字的世界

def add(P, Q):
    # 曲線 y² = x³ + x + 1 上的「點加點」
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0:
        return None          # 加到「無窮遠點」，像是 0
    if P == Q:
        s = (3*x1*x1 + 1) * pow(2*y1, -1, p) % p
    else:
        s = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (s*s - x1 - x2) % p
    return (x3, (s*(x1 - x3) - y1) % p)

P = (4, 2)
Q = (11, 11)       # 有人把 P 加了 k 次，得到 Q

R, k = P, 1
while R != Q:      # 一個一個試
    R, k = add(R, P), k + 1
print(k)           # 5
```

這裡只有 9 種可能，試 5 次就找到了（P 加 9 次會回到「無窮遠點」，所以只有 9 種）。真正的曲線有大約 2^256 種可能，一個一個試完全不可能；聰明一點的舊方法也要 2^128 步。新論文想做的，就是找一條「隨著數字變大，增加得比較慢」的路。

## 論文說了什麼

論文 37 頁，標題是〈Elliptic Curve Discrete Logarithms in L[1/2] Time〉。它聲稱：對任何有限體上的任何橢圓曲線，都有一個不靠量子電腦的方法，時間用一個叫 L[1/2] 的式子表示。作者說，據他所知，這是第一個公開描述、在一般橢圓曲線上達到這個等級的經典方法。

L[1/2] 的意思大致是：金鑰越長，難度增加得比舊方法慢。過去最好的方法，步數大約是「可能數量的平方根」（256 位元就是 2^128），金鑰每多 2 位元，難度就翻一倍。如果這篇論文對，金鑰變長時，難度增加得沒有那麼快，用「加長金鑰」來換安全就沒那麼划算。

但論文自己第 1 頁就寫：「這份主要由 AI 產生的研究等待人類審查」、「兩個時間界都沒有預測實際的交叉點」，也就是沒有說在多長的金鑰上，新方法才會開始比舊方法快。第 31 頁又寫：到這一版為止，「沒有任何部分同時被人類檢查並理解」。

論文有附 Lean 機器證明（一種讓電腦逐步檢查數學證明的工具），但只證明了「存在某個常數」的版本，不包括摘要寫的 √12 這個數字。12 月 18 日，另一位貢獻者在專案裡加了一份檔案，說已經用 Lean 完整證明 √12；不過專案首頁仍寫著 √12「還在等完整的形式驗證」，我們也沒查到有第三方獨立檢查過。

## 現在的金鑰還安全嗎

就現在用的 256 位元來說，新方法還比舊方法慢。據 Aaronson（德州大學電腦科學家）轉述，張凱羿自己粗估新方法約要 2^151 步，舊方法約 2^128 步。差 23 個「2 的次方」，等於慢了大約 840 萬倍。這個數字論文裡沒有寫，張凱羿寫的原文又已經下架，所以本站標成未確認。

這種粗估只算了式子裡最主要的一項，省略的部分可能很大。Blockstream 公司的研究員 Tim Ruffing 改用論文證明裡的上限去算，得到超過 2^2000 步（Ruffing 說是初步估計，有用 AI 幫忙）。兩個數字差這麼多，表示真正要花多少步還沒有人說得準；相同的是，兩個都比舊方法慢。

<div data-chart-slot="0"></div>

論文公開後幾天內，又出現 18 篇後續論文，都說有用到 AI。其中德國密碼學家 Eike Kiltz 的版本，只看最主要的一項時，步數會低於舊方法；但 Kiltz 自己寫明省略的常數很大，所以「不代表有實際可用的攻擊」。到 12 月 22 日為止，沒有查到哪一篇的完整論證通過獨立檢查。

報導引述的三位專家，說法各有重點：

- **Matthew Green（約翰霍普金斯大學）：** 對 Axios 說「真了不起」（That is amazing）。Axios 轉述 Green 的意思是，這個方法開了一條可以繼續研究的新路。
- **Chris Peikert（密西根大學）：** 對金融時報說，這「還不是實際可用的攻擊」，但在理論上「非常強」；Peikert 擔心的是 AI 繼續把它改良到可以實際用。
- **Bruce Schneier（密碼學家）：** 對 Axios 說，就算有重大突破，駭客離讀到你的私人郵件可能還差幾十億年。Schneier 也提醒，AI 公司最令人擔心的發現都沒有公開，不要盲目相信它們的警告：「有各種莫名的恐懼，但沒有人知道自己到底在怕什麼。」

## 文章下架、帳號被停

張凱羿說，OpenAI 在 12 月 15 日早上停了他的帳號。到 12 月 18 日的報導為止，OpenAI 沒有公開說明原因。他後來把介紹這項研究的部落格文章撤下，頁面現在只寫「為了避免大眾恐慌，這篇文章已下架」。不過論文、Lean 證明和研究對話紀錄都還在他的 GitHub 上，本站 12 月 28 日仍下載得到。

這個月，三家 AI 公司都限制用自家模型研究怎麼破解加密：

- **Anthropic：** 12 月 8 日修改使用規定。12 月 21 日推出的 Claude Opus 5.6 又擋得更寬，Axios 說它擋下大部分密碼學研究和一大片高等數學。Anthropic 對 Axios 說這是刻意的，因為還不清楚下一個突破會出自哪個數學領域。
- **OpenAI：** 12 月 17 日修改使用規定，也就是新模型推出將近一週後；Axios 說，Green 等人曾公開嚴厲批評它對加密研究的防護措施。解釋已公開的研究、設計新的加密方法仍然可以。OpenAI 也打算試辦計畫，讓選出的研究者使用進階模型。
- **Google：** 12 月 27 日宣布，最新的 Gemini 模型也加上這類限制。

密碼學家反對的理由是：這樣會更難找出新標準的弱點，也更難做出更強的加密。國際密碼學研究學會（IACR）12 月 21 日發表聲明，要求能不能用這些 AI 工具，不該看安全許可、國籍或機構名氣。

## 這個月還發生了什麼

期限提前，不是從張凱羿的論文才開始的。在那之前兩個星期，政府和大公司就已經動起來了：

- **12 月 2 日，美國國家安全局（NSA）：** 建議管理國家安全系統的單位「立即加速」改用「後量子密碼」，並說美國的 AI 公司通報了「影響部分現用密碼系統」的發現。同一天，三個美國政府單位的聯合聲明說，目前「沒有立即且大範圍的威脅」。
- **12 月 3 日，美國 NIST：** 說仍有信心新一代的後量子標準是安全的，並會公布更積極的舊加密淘汰時程。
- **12 月 5 日，OpenAI 和 Anthropic：** 聯合聲明說，各自在測試還沒發布的模型時找到一些網路加密的弱點，已經通報美國政府，但不公開方法；兩家都把自家系統換新加密的時間，從好幾年後提前到 2027 年上半年。它們說這「不是對大眾的立即威脅」，也沒有說是哪一種加密。《紐約時報》12 月 7 日引述匿名消息說，弱點和橢圓曲線密碼有關，其中一人說只影響比較弱的版本；12 月 9 日又報導，Anthropic 的研究人員估計，真的攻擊要花數億到數十億美元。這些和張凱羿的方法有沒有關係，外界無法確認。
- **Google Chrome：** 2027 年 3 月 15 日起，不再信任使用 P-256 這種 256 位元橢圓曲線金鑰的憑證機構；到時候網站沒換憑證，瀏覽器會跳出整頁警告。
- **其他公司：** Axios 說，Amazon、思科、摩根大通、微軟、Okta 和 Cloudflare 也在加快換用更強的加密標準。

「後量子密碼」是另一套數學題目，原本是為了防將來的量子電腦而設計，現在也被當成防 AI 新方法的出路。

新加密用在網站憑證上了嗎？第三方網站 ctlogs.dev 統計 2026 年 11 月新發出的約 6.29 億張網站憑證，一半以上的金鑰是 P-256，用後量子金鑰的還是 0。這不代表這些網站明年 3 月都會跳警告：Chrome 的規定看的是發憑證的機構用什麼金鑰，不是網站自己的金鑰。

<div data-chart-slot="1"></div>

## 這是 AI 找的，也是 AI 寫的

論文第 31 頁說明分工：張凱羿設定研究目標，OpenAI 的 Codex 大量參與演算法設計、數學推導、機器證明、測試和寫作。他也在 GitHub 公開了研究對話紀錄。

這帶出一個新問題：AI 寫出一篇 37 頁、很難懂的數學論文，比人類審完它快得多。結果是，大家要在「還不知道它對不對」的時候，就決定要不要提早換鎖。Axios 提到，密碼學家勸企業升級加密已經勸了很多年。所以本站的看法是：就算這篇論文最後證明有錯，換鎖還是該做的事。

還有一件事要說清楚：本站的文章由 Claude 協助撰寫，而 Claude 是 Anthropic 做的。Anthropic 是這則新聞的當事人：它說自己找到加密的弱點、提前自家的換鎖時程，也限制 Claude 做密碼研究。OpenAI 也做了這三件事。我們用同樣的標準寫兩家公司，每一句的出處都在查證表，歡迎你自己對照。

## 跟我們有什麼關係

- **你現在不用做什麼。** 德國的資安主管機關 BSI 說一般消費者暫時不用採取行動。英國國家網路安全中心（NCSC）說，對大多數使用者和系統，重要的還是做好整體的資安，換新加密用穩健的步調進行。你的網路銀行、LINE 不會因為這篇論文明天就被破解。
- **該動的是網站和公司。** BSI 建議，還沒辦法馬上改用後量子密碼的單位，先把 256 位元曲線換成至少 384 位元；但這只是過渡，不能取代改用後量子密碼。
- **台灣也在排時程。** 數位發展部資安署 12 月 4 日說，年底前會發布政府機關的後量子密碼遷移策略，目標 2035 年完成。到 12 月 28 日，我們還沒查到這份策略已經發布。
- **會遇到的樣子：** 2027 年 3 月之後，如果某個沒更新的網站讓 Chrome 跳出整頁警告，原因可能就是這次的換鎖。

想一想：如果一份論文很重要、但連作者自己都說「沒有人完整看懂」，你會怎麼決定要不要相信它？要等多久、找誰來確認？
