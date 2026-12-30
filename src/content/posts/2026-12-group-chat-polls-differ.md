---
title: "同一個群組投票，每個人看到的可能不一樣：研究測了 WhatsApp、Signal、iMessage、Threema"
type: "時事"
date: "2026-12-30"
summary: "奧地利的研究團隊發現，四個有加密的聊天 App 都不保證群組裡每個人看到一樣的內容。群組裡只要有一個人用改過的程式，就能讓投票的題目、選項或結果在不同手機上不一樣，而且 App 不會警告。加密沒有被破解。我們用一個園遊會投票的例子和幾行 Python，看問題出在哪、可以怎麼查。"
tags: ["通訊軟體", "加密", "群組投票"]
draft: false
video:
  status: 未上傳
  style: "白板手繪"
primary:
  title: "Send and Pretend: Exploiting Transcript Consistency Issues in End-to-End Encrypted Group Chats"
  authors: "Gabriel K. Gegenhuber, Moritz Grefner, Maximilian Günther, Matthäus Wininger, David Schmidt, Aljosha Judmayer"
  id: "arXiv:2607.27510"
  url: "https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf"
  published: "2026-08"
  status: "USENIX Security 2026 研討會論文，經過同儕審查。12 月 27 日在 40C3 演講介紹。"
  disclosures:
    - "研究經費來自奧地利政府、Christian Doppler 研究協會、SBA Research 等單位。Meta 給了研究人員 1,000 美元的漏洞獎金。"
    - "本站文章由 Anthropic 的 Claude 協助撰寫。"
sources:
  - { title: "論文：Send and Pretend（USENIX Security 2026）", url: "https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf", kind: "論文", license: "未確認；只引用說法與數字", note: "主要來源。從作者公開的 GitHub 下載 PDF 全文，逐句對照。" }
  - { title: "USENIX 論文頁", url: "https://www.usenix.org/conference/usenixsecurity26/presentation/gegenhuber", kind: "官方", license: "未確認；只引用說法與數字", note: "發表場合和頁碼。" }
  - { title: "作者的 GitHub（論文和示範影片）", url: "https://github.com/sbaresearch/transcript-consistency", kind: "官方", license: "未確認；只引用說法與數字", note: "論文 PDF 的來源；本站沒有使用裡面的程式。" }
  - { title: "40C3 演講頁（2026/12/27）", url: "https://media.ccc.de/v/40c3-2718-end-to-end-encryption-is-not-the-end-of-the-story-security-and-privacy-issues-in-signal-whatsapp-co", kind: "官方", license: "未確認；只引用說法與數字", note: "講者、日期和摘要；沒有看完整影片。" }
  - { title: "ZDFheute：群組聊天的漏洞（2026/12/27，德文）", url: "https://www.zdfheute.de/wirtschaft/unternehmen/gruppenchats-luecke-whatsapp-signal-chaos-communication-congress-100.html", kind: "新聞", license: "未確認；只引用說法與數字", note: "公司的最新回應、研究人員的建議。" }
  - { title: "Notebookcheck：投票結果可能不同（2026/12/29）", url: "https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html", kind: "新聞", license: "未確認；只引用說法與數字", note: "對照公司回應；沒有真實案例。" }
  - { title: "Tech Times：同一個群組看到不同訊息（2026/12/28）", url: "https://www.techtimes.com/articles/333055/20261228/one-member-can-show-others-different-messages-encrypted-signal-whatsapp-group-chats-study-finds.htm", kind: "新聞", license: "未確認；只引用說法與數字", note: "對照各 App 的問題和數字。" }
  - { title: "digital-magazin.de：40C3 的群組聊天研究（德文）", url: "https://digital-magazin.de/gruppenchats-40c3-verschluesselung-manipulation/", kind: "新聞", license: "未確認；只引用說法與數字", note: "對照演講內容。" }
  - { title: "LINE 加密報告 2025", url: "https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/", kind: "官方", license: "未確認；只引用說法與數字", note: "LINE 哪些內容有端對端加密。" }
  - { title: "微軟研究院：The Byzantine Generals Problem（1982）", url: "https://www.microsoft.com/en-us/research/publication/byzantine-generals-problem/", kind: "論文", license: "未確認；只引用說法與數字", note: "作者和年份。" }
verification:
  checked_on: "2026-12-30"
  reviewed_by: 林老師
  method: "下載論文 PDF 全文，文章的說法逐句對到頁碼；查證表裡的英文原句用程式確認出現在那一頁。再用新聞報導交叉核對。Python 例子由本站自己執行。"
  read: "論文第 1–15、19–21 頁（正文和附錄全部；第 16–18 頁是參考文獻）。新聞報導、演講頁、LINE 加密報告是用網頁擷取工具讀摘述，不是逐字全文。沒讀到：heise online（網站不讓工具讀）、演講完整影片。"
  rows:
    - { line: "發生什麼事", claim: "12 月 27 日，Judmayer 和 Gegenhuber 在漢堡 40C3 介紹研究", where: "media.ccc.de 演講頁；ZDF 12/27", result: "正確" }
    - { line: "發生什麼事", claim: "四個 App 都不保證群組成員看到一樣的內容", where: "論文第 1、2 頁", result: "正確", note: "do not guarantee any form of TC for group chats" }
    - { line: "發生什麼事", claim: "App 不會跳出警告", where: "論文第 1 頁摘要、第 7 頁", result: "正確", note: "without triggering warnings in their user interface" }
    - { line: "發生什麼事", claim: "加密沒有被破解；動手腳的人要本來就在群組裡，用改過的程式", where: "論文第 4 頁（威脅模型）、第 5 頁；ZDF", result: "正確", note: "The adversary is not capable of violating the security assumptions of cryptographic primitives" }
    - { line: "發生什麼事", claim: "論文 8 月在 USENIX Security 公開", where: "USENIX 論文頁", result: "正確", note: "第 7115–7134 頁" }
    - { line: "發生什麼事", claim: "園遊會投票的例子", where: "—", result: "觀點", note: "本站自編的例子，原理照論文第 8 頁圖 9" }
    - { line: "加密保護了什麼，沒保護什麼", claim: "端對端加密：只有兩端的手機打得開，伺服器看不到內容", where: "論文第 2 頁", result: "正確", note: "relays it to the intended recipients without knowing its content" }
    - { line: "加密保護了什麼，沒保護什麼", claim: "「對話紀錄一致性」的意思", where: "論文第 1 頁", result: "正確", note: "all members of a group conversation eventually converge to the same view of the message transcript" }
    - { line: "加密保護了什麼，沒保護什麼", claim: "投票特別嚴重，因為結果會顯示成正式的答案", where: "論文第 7 頁", result: "正確", note: "polls are particularly critical because their results are rendered as authoritative application state（「不會想到要懷疑」是本站的白話說明）" }
    - { line: "加密保護了什麼，沒保護什麼", claim: "信封和考卷的比喻", where: "—", result: "觀點" }
    - { line: "為什麼每個人可以收到不一樣的訊息", claim: "iMessage 和 Threema 替每個成員各包一封", where: "論文第 3 頁、第 4 頁表 1", result: "正確", note: "currently use a pairwise client fan-out approach for E2EE group communication（29 封是用每人一台裝置算的）" }
    - { line: "為什麼每個人可以收到不一樣的訊息", claim: "WhatsApp 和 Signal 平常一封給大家", where: "論文第 3 頁", result: "正確", note: "The server then distributes this ciphertext to all group members via a broadcast mechanism" }
    - { line: "為什麼每個人可以收到不一樣的訊息", claim: "打不開時單獨補寄，補寄的內容可以不同", where: "論文第 6 頁", result: "正確", note: "which provides an opportunity for equivocation by delivering recipient-specific content（文中沒有寫實作方法）" }
    - { line: "為什麼每個人可以收到不一樣的訊息", claim: "這是設計問題，不是單一程式錯誤", where: "論文第 14 頁", result: "正確", note: "these weaknesses arose from fundamental design choices rather than isolated implementation bugs" }
    - { line: "為什麼每個人可以收到不一樣的訊息", claim: "設計時沒有考慮成員自己不老實", where: "論文第 13 頁", result: "正確", note: "which does not account for participants targeting the consistency of the conversation" }
    - { line: "投票怎麼會算錯", claim: "Signal 和 Threema 用編號記票，WhatsApp 用選項文字算出的代碼", where: "論文第 8 頁", result: "正確", note: "WhatsApp encodes votes using a hash of the selected option, whereas Signal and Threema use an index" }
    - { line: "投票怎麼會算錯", claim: "換選項順序會讓票被記成別的選項", where: "論文第 8 頁圖 9", result: "正確", note: "his vote appears as Attack to the other participants" }
    - { line: "投票怎麼會算錯", claim: "WhatsApp 的代碼沒有包含題目，可以反過來問", where: "論文第 8 頁圖 10、第 9 頁", result: "正確", note: "voting hashes only consider the voting option text" }
    - { line: "投票怎麼會算錯", claim: "Python 選項編號例子的結果是 0 和鬆餅", where: "本站自己執行", result: "新增" }
    - { line: "四個 App 各有什麼問題", claim: "Threema：發起人結束投票時可以改別人的票", where: "論文第 9 頁", result: "正確", note: "a malicious poll creator can add, remove, or rewrite votes for any group participant upon closing the poll" }
    - { line: "四個 App 各有什麼問題", claim: "Threema：投票的人可以多塞看不出來的票", where: "論文第 9 頁", result: "正確", note: "a malicious voter can inject additional hidden votes, even in single-choice polls" }
    - { line: "四個 App 各有什麼問題", claim: "Signal：可以只對部分成員結束投票", where: "論文第 9 頁", result: "正確", note: "selectively sent poll close messages could make some members think a poll is still ongoing" }
    - { line: "四個 App 各有什麼問題", claim: "iMessage：總覽會顯示成別人投的，詳細畫面仍正確", where: "論文第 10 頁", result: "正確", note: "the detailed poll view still correctly attributes the vote" }
    - { line: "四個 App 各有什麼問題", claim: "WhatsApp：選項有細微改動時，票會消失而且沒有錯誤訊息", where: "論文第 9 頁", result: "正確", note: "are silently discarded without error for other participants" }
    - { line: "四個 App 各有什麼問題", claim: "WhatsApp 和 Signal 可以出現假的引用回覆；WhatsApp 沒有提醒", where: "論文第 9 頁、圖 11", result: "正確", note: "WhatsApp does not display any warning alongside the quoted message" }
    - { line: "四個 App 各有什麼問題", claim: "截圖只能證明那支手機的畫面", where: "ZDF 12/27；Notebookcheck 12/29", result: "正確", note: "引用的部分是本站依上一列延伸" }
    - { line: "群組越大，越難全部互相信任", claim: "群組上限：WhatsApp 1,024、Signal 1,001、Threema 256、iMessage 32", where: "論文第 4 頁表 1", result: "正確" }
    - { line: "群組越大，越難全部互相信任", claim: "App 從親友聊天變成可以用連結加入的大型群組", where: "論文第 13 頁", result: "正確", note: "platforms that support large, open groups where participants join via links or QR codes" }
    - { line: "群組越大，越難全部互相信任", claim: "〈拜占庭將軍問題〉是 1982 年的論文", where: "微軟研究院論文頁（Lamport、Shostak、Pease）", result: "新增", note: "故事是本站的白話摘要，沒有逐字對原論文" }
    - { line: "群組越大，越難全部互相信任", claim: "搗亂的人占三分之一以上，理論上無法保證一致；30 人最多 9 個", where: "論文第 19 頁", result: "正確", note: "is necessary to ensure that agreement on a common message transcript is theoretically possible under asynchrony and malicious participants（9 由本站計算：(30−1)÷3 取整數）" }
    - { line: "群組越大，越難全部互相信任", claim: "現在連 1 個人搗亂都沒有防", where: "論文第 4 頁註 4", result: "正確", note: "All described attacks work with at least one adversarial participant within a group." }
    - { line: "公司怎麼回應", claim: "2 月 6 日通知四家公司，超過 90 天才公開", where: "論文第 14 頁", result: "正確", note: "On February 6th, 2026 we responsibly disclosed the identified issues" }
    - { line: "公司怎麼回應", claim: "Meta 給 1,000 美元，打算保護投票題目，沒提整體設計", where: "論文第 14 頁", result: "正確", note: "adding security hashes protecting the poll question" }
    - { line: "公司怎麼回應", claim: "Apple 目前沒有打算改", where: "論文第 14 頁", result: "正確", note: "it does not currently plan changes related to transcript consistency" }
    - { line: "公司怎麼回應", claim: "Threema 打算修正灌票，短期不改整體設計", where: "論文第 14 頁", result: "正確", note: "inflated votes by a single participant（Threema 認為發起人假造結果比較不屬於它要防的範圍）" }
    - { line: "公司怎麼回應", claim: "Signal 說這不是明確的安全目標，重新設計後可能更接近", where: "論文第 14 頁", result: "正確", note: "its ongoing redesign of group chats may bring transcript consistency closer to its scope of future security goals" }
    - { line: "公司怎麼回應", claim: "回應時間大約 1、3、3、5 個月", where: "論文第 14 頁", result: "正確", note: "Signal took about five months to respond" }
    - { line: "公司怎麼回應", claim: "研究人員說，四家都確認結果、修掉一些和投票有關的小問題，近期沒有計畫重新設計", where: "ZDF 12/27；Notebookcheck 12/29", result: "正確", note: "讀擷取摘述，不是逐字全文" }
    - { line: "公司怎麼回應", claim: "哪些方法現在還有效", where: "Notebookcheck 也說不清楚", result: "未確認", note: "我們沒有自己測試" }
    - { line: "可以怎麼修", claim: "研究人員的修法：不收沒要求的補寄、讓全群知道、在畫面提醒", where: "論文第 11 頁", result: "正確", note: "Client implementations must drop unsolicited 1:1 group retransmissions." }
    - { line: "可以怎麼修", claim: "誤報多常發生還要更大規模測試", where: "論文第 12 頁", result: "正確", note: "accurately quantifying their real-world likelihood would require a largescale experiment" }
    - { line: "可以怎麼修", claim: "代碼把題目算進去，反過來問就行不通", where: "論文第 9 頁", result: "正確", note: "If hashing covered not only the selected voting option but also the corresponding poll question, such attacks would not be possible." }
    - { line: "可以怎麼修", claim: "Python 指紋例子的三個代碼", where: "本站自己執行", result: "新增", note: "SHA-256 取前 8 個字；簡化示範，不是 App 的實際做法" }
    - { line: "讀這篇研究要注意的地方", claim: "LINE 沒有被測試", where: "論文第 4 頁表 1 只有四個 App", result: "正確" }
    - { line: "讀這篇研究要注意的地方", claim: "LINE 端對端加密的項目和 50 人以下的範圍；清單沒寫投票", where: "LINE 加密報告 2025", result: "新增", note: "讀擷取摘述。報告只在「公告」功能提到投票，沒說投票本身怎麼保護" }
    - { line: "讀這篇研究要注意的地方", claim: "LINE 是台灣學生最常用的聊天 App", where: "—", result: "未確認", note: "一般印象，沒有附調查數據" }
    - { line: "讀這篇研究要注意的地方", claim: "研究人員只用自己的帳號測試", where: "論文第 14 頁", result: "正確", note: "we conducted all experiments exclusively using our own accounts" }
    - { line: "讀這篇研究要注意的地方", claim: "沒有找到真實案例", where: "Notebookcheck 12/29；Tech Times 12/28", result: "正確", note: "只代表沒找到，不代表沒有" }
    - { line: "讀這篇研究要注意的地方", claim: "研究人員說，有 AI 幫忙，願意花時間的人已經可以自己做出來", where: "ZDF 12/27", result: "正確", note: "讀擷取摘述" }
    - { line: "讀這篇研究要注意的地方", claim: "也可能是帳號或裝置被別人控制", where: "論文第 13 頁", result: "正確", note: "may instead arise from a threat actor who has compromised a user’s device participating in the respective group" }
    - { line: "跟我們有什麼關係", claim: "重要的決定用電話或當面再確認", where: "ZDF 12/27；Notebookcheck 12/29", result: "正確", note: "班級的做法是本站改寫" }
    - { line: "跟我們有什麼關係", claim: "保密、正確、一致是三件不同的事", where: "—", result: "觀點" }
  notes:
    - "文中只寫手機上會看到什麼，沒有寫怎麼修改程式。"
    - "園遊會投票是本站自編的例子。"
ai_roles:
  - { task: "選題、找來源、讀論文與報導、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐句對照原文、寫查證表、做圖表、執行 Python 例子", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "群組最多可以有幾個人"
    unit: "人"
    max: 1100
    note: "論文第 4 頁表 1（2026 年 1 月查到的上限）。"
    groups:
      - label: "人數上限"
        bars:
          - { label: "WhatsApp", value: 1024 }
          - { label: "Signal", value: 1001 }
          - { label: "Threema", value: 256 }
          - { label: "iMessage", value: 32 }
  - title: "通知後，大約多久才得到回應"
    unit: "個月"
    max: 6
    note: "論文第 14 頁，都是大約的時間；2 月 6 日通知。"
    groups:
      - label: "等待時間"
        bars:
          - { label: "Apple", value: 1 }
          - { label: "WhatsApp", value: 3 }
          - { label: "Threema", value: 3 }
          - { label: "Signal", value: 5 }
---

## 發生什麼事

班上在群組投票決定園遊會賣什麼。你打開手機，看到珍奶贏了；隔壁同學的手機上，贏的是鬆餅。兩支手機都沒有壞，App 也沒有跳出任何警告。

這是我們假設的例子，但是研究人員證明它做得到。12 月 27 日，Aljosha Judmayer 和 Gabriel Gegenhuber 在德國漢堡的 40C3 資安大會[介紹這項研究](https://media.ccc.de/v/40c3-2718-end-to-end-encryption-is-not-the-end-of-the-story-security-and-privacy-issues-in-signal-whatsapp-co)。他們和維也納大學等單位的同事測試了 WhatsApp、Signal、iMessage、Threema，結論是：這四個 App 都不保證群組裡每個人看到一樣的內容。

論文 8 月已經在資安研討會 USENIX Security 公開（[論文原文](https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf)），這次演講讓它再次受到注意。先講兩個重點：**加密沒有被破解**，外面的人還是看不到訊息；動手腳的人必須**本來就在群組裡**，而且要用改過的程式。

## 加密保護了什麼，沒保護什麼

這四個 App 都用**端對端加密**：訊息在你的手機上鎖起來，到對方的手機才打開，中間的伺服器看不到內容。

它能回答「外人看得到嗎？」，卻沒有回答另一個問題：「群組裡每個人收到的，是同一份嗎？」研究人員把第二件事叫做**對話紀錄一致性**（transcript consistency）。

可以想像老師發考卷。每份考卷都裝在密封的信封裡，沒有人能偷看。但是信封密封，不代表每個信封裡裝的是同一份考卷。

一般訊息不一致已經很麻煩，投票更麻煩。論文說，大家會把投票結果當成 App 算出來的正式答案，不會想到要懷疑它。

## 為什麼每個人可以收到不一樣的訊息

群組訊息有兩種送法：

- **一人一封。** iMessage 和 Threema 會替每個成員各包一封。群組有 30 個人，你的手機就要包 29 封。既然是分開包的，改過的程式就能在某一封裡放不同的內容。
- **一封給大家。** WhatsApp 和 Signal 平常只包一封，由伺服器分送給所有人，比較省力。

第二種聽起來比較安全，問題出在備用方案。有人的手機打不開訊息時，App 會單獨補寄一份給那個人。研究發現，補寄的內容可以和原本的不同，收到的人也不會看到「這份可能和別人不一樣」的提醒。

一人一封是為了安全，補寄是為了不漏訊息，都是合理的設計。論文認為，這是設計時沒有把「群組成員自己不老實」算進去，不是單一的程式錯誤。

## 投票怎麼會算錯

回到園遊會。假設你選了一個選項，App 送出去的不是「珍奶」兩個字，而是選項的編號。Signal 和 Threema 就是用編號記票。

如果發起投票的人動了手腳，讓小哲手機上的選項順序和大家相反，會發生什麼事？

```python
everyone = ["鬆餅", "珍奶"]   # 大家手機上的選項
xiaozhe  = ["珍奶", "鬆餅"]   # 小哲手機上的選項（順序被換過）

vote = xiaozhe.index("珍奶")  # 小哲想投珍奶，送出編號
print(vote)                   # 0
print(everyone[vote])         # 鬆餅
```

小哲投的是珍奶，大家的手機卻記成鬆餅。小哲自己的畫面完全正常。

學過串列（list）的人應該看得懂：編號要有意義，前提是**大家手上是同一份串列**。程式沒有算錯，錯的是沒有人檢查這個前提。

WhatsApp 不是用編號，而是用選項文字算出來的代碼，所以換順序沒有用。但是代碼沒有包含題目，因此可以把題目反過來問，例如有人看到「要賣珍奶嗎？」，有人看到「不要賣珍奶嗎？」，大家按的「是」意思就不同了。

## 四個 App 各有什麼問題

除了題目和選項，研究人員還找到各家自己的漏洞：

- **Threema：** 發起投票的人在結束投票時，可以改掉別人的票，也就是決定最後結果。投票的人也能多塞幾張看不出來的票。
- **Signal：** 發起人可以只對部分成員宣布投票結束，讓有些人以為還在投，有些人已經看到結果。
- **iMessage：** 投票的人可以讓總覽畫面顯示成別人投的。點進詳細畫面，名字才是對的。
- **WhatsApp：** 選項有細微改動時，投給它的票會在別人的手機上消失，沒有錯誤訊息。

投票以外，還有一個和學生很有關係的發現：**假的引用回覆**。在 WhatsApp 和 Signal，有人可以「回覆」一則根本不存在的訊息，畫面上看起來像某個人真的說過那句話。Signal 會註明找不到原始訊息，WhatsApp 測試時沒有任何提醒。

所以「有截圖為證」要打折扣。截圖只能證明那支手機的畫面長這樣，不能證明其他人也看到一樣的內容，也不能證明被引用的人說過那句話。

## 群組越大，越難全部互相信任

這些 App 一開始是給親友聊天用的，大家互相認識。現在的群組可以大到上千人，很多人是點連結加入的（見圖一）。

<div data-chart-slot="0"></div>

「有人可能說謊，其他人要怎麼達成一致？」是資訊科學的老問題。1982 年有一篇很有名的論文叫[〈拜占庭將軍問題〉](https://www.microsoft.com/en-us/research/publication/byzantine-generals-problem/)：幾位將軍只能靠傳令兵溝通，其中可能有叛徒，對不同的人說不同的話，忠誠的將軍要怎麼做出同一個決定？這次的論文畫投票例子時，用的也是將軍和副官，選項是「進攻」和「撤退」。

論文引用這類研究的結論：在訊息可能延遲的情況下，如果搗亂的人占了三分之一以上，理論上就無法保證大家達成一致。套到 30 人的班級：

```python
n = 30                 # 群組人數
print((n - 1) // 3)    # 9，最多能容忍幾個搗亂的人
```

9 個是理論上限，還要有專門的方法才做得到。現在的情況是，這四個 App 連 1 個人搗亂都沒有防。

## 公司怎麼回應

研究團隊 2 月 6 日先通知四家公司，過了超過 90 天才公開。論文記錄了到 7 月 29 日為止的回應（等待時間見圖二）：

<div data-chart-slot="1"></div>

- **Meta（WhatsApp）：** 給了 1,000 美元獎金，打算修正個別問題，例如把投票題目也納入保護；沒有說會改整體設計。
- **Apple（iMessage）：** 表示感謝，目前沒有打算為這件事改設計。
- **Threema：** 打算修正一個人灌票的問題；短期內不改整體設計。
- **Signal：** 說這目前不是它明確的安全目標，但是正在重新設計群組聊天，以後可能會更接近。

12 月 27 日，研究人員[對德國 ZDF 說](https://www.zdfheute.de/wirtschaft/unternehmen/gruppenchats-luecke-whatsapp-signal-chaos-communication-congress-100.html)，四家都確認了研究結果，也修掉一些和投票有關的小問題，但是近期都沒有計畫重新設計群組聊天。這和論文裡 Signal 的回應不太一樣，我們沒有找到 Signal 自己公開的說明。哪些方法現在還有效，我們沒有找到清楚的說明，所以上一節列的漏洞**可能有一部分已經修好**。

## 可以怎麼修

要保證上千人的群組每一刻都完全一致，很難，也會讓 App 變慢。研究人員提的是比較省力的做法：不收沒有要求過的補寄訊息；有人要求補寄時，讓全群都知道；訊息打不開或補寄過，就在畫面上提醒「這則可能和別人看到的不同」。他們也承認，提醒會不會太常誤報，還需要更大規模的測試。

投票還有一個更直接的辦法：幫整個投票算一個**指紋**。雜湊函數（hash）可以把任何文字變成一串固定長度的代碼，內容只要改一點，代碼就完全不同。論文說，如果 WhatsApp 的代碼把題目也算進去，「反過來問」這招就行不通。

我們用 Python 試試看，把題目和選項一起算：

```python
from hashlib import sha256

def code(question, options):
    text = question + "|" + "|".join(options)
    return sha256(text.encode()).hexdigest()[:8]

print(code("園遊會賣什麼？", ["鬆餅", "珍奶"]))    # e6e57005
print(code("園遊會賣什麼？", ["珍奶", "鬆餅"]))    # d78eb745
print(code("園遊會不賣什麼？", ["鬆餅", "珍奶"]))  # cdb3d0c0
```

換了順序或改了題目，代碼都不一樣。如果 App 投票時也送出這種代碼，別人的手機就能發現「這張票回答的不是同一題」。這是我們為了說明原理寫的簡化版，真正的 App 要考慮更多事。

## 讀這篇研究要注意的地方

- **沒有測 LINE。** 台灣學生最常用的 App 不在這次研究裡，所以不能說 LINE 有或沒有同樣的問題。[LINE 的加密報告](https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/)列出受端對端加密保護的項目：文字、位置、照片和檔案等，範圍是 50 人以下的群組；清單裡沒有寫到投票。
- **沒有看到真實案例。** 研究人員只用自己的帳號測試。[Notebookcheck 的報導](https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html)也說，沒有找到有人真的拿來騙人的紀錄。
- **不是按幾個鍵就能做。** 動手腳的人要會改程式。但是研究人員對 ZDF 說，有了 AI 幫忙，願意花時間的人已經可以自己做出來。
- **帳號被盜也算。** 搗亂的不一定是同學本人，也可能是盜走帳號的人。
- **狀況會變。** 各家回應是 7 月底的紀錄，現在的版本可能不同。

## 跟我們有什麼關係

班級、社團、專題小組常常在群組裡做決定。不用因為這篇研究就不用群組投票，選飲料、約時間照樣很好用。但是遇到比較重要的事，可以多做一步：

1. **重要的投票，當面再對一次。** 選幹部、決定班費怎麼用時，請每個人說出自己看到的題目和自己投了什麼，再和結果比對。
2. **覺得怪就換一條路問。** 直接打電話或當面問，不要只在同一個群組裡問。
3. **看到「某人說過這句話」的截圖，先問本人。** 引用回覆可以是假的，截圖也只是一支手機的畫面。

這也是寫程式的人要學的一課：資料有加密，不代表資料是對的，也不代表大家拿到的是同一份。保密、正確、一致，是三件不同的事，要分開檢查。

想一想：如果由你設計班級投票的 App，你會讓同學看到什麼，好讓大家能自己確認「我的票有算對」，又不會公開每個人投了誰？
