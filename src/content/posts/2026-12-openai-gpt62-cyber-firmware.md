---
title: "沒有原始碼，也能找出路由器的漏洞再自己修好？OpenAI 推出資安模型 GPT-6.2 Cyber"
type: "時事"
date: "2026-12-24"
summary: "OpenAI 12 月 21 日推出資安專用模型 GPT-6.2 Cyber，說它能直接分析已經編譯好的韌體（裝置裡跑的程式），找出漏洞、寫修補，再回到裝置上確認攻擊失效。例子包括一台熱門路由器：在 Wi-Fi 範圍內的攻擊者可以完全控制它。模型只開放給審核過的資安團隊，所有成績都是 OpenAI 自己公布、沒有外部重測；有些測驗是先把已知漏洞告訴模型，不等於它自己找到。"
tags: ["資訊安全", "AI 工具", "研究判讀"]
draft: false
video:
  youtube_id: "WW4fldfP2_g"
  status: 公開
  checked_on: "2026-12-29"
  style: "白板手繪"
primary:
  title: "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak"
  authors: "OpenAI（頁面未列作者）"
  url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
  published: "2026-12-21"
  status: "公司自己的產品發表文與系統卡（system card）。所有測驗分數都是 OpenAI 自己跑的，沒有同儕審查，本站也沒辦法重測。"
  disclosures:
    - "本站文章由 Anthropic 的 Claude 協助撰寫。Anthropic 和 OpenAI 是競爭對手，文中比較的 Mythos 5.2 是 Anthropic 的模型，這是利益關係，特此說明。"
    - "本站工作環境的網路設定擋住 openai.com、deploymentsafety.openai.com 等網站的直接下載；發表文與系統卡是用網頁擷取工具讀存檔、逐項取原句與數字，不是逐字全文。系統卡裡表 1、表 2 和圖的數值沒有讀到。"
sources:
  - title: "OpenAI：Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak（2026/12/21）"
    url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
    kind: "官方"
    license: "未確認；只引用說法與數字"
    note: "主要依據：案例、測驗分數與註腳、開放方式、防護。"
  - title: "OpenAI：GPT-6.2 Cyber System Card（2026/12/21）"
    url: "https://deploymentsafety.openai.com/gpt-6-2-cyber"
    kind: "官方"
    license: "未確認；只引用說法與數字"
    note: "風險分級、詳細分數、外部評估、存取管制、限制。"
  - title: "The New Stack：GPT-6.2 Cyber binary scanning（2026/12/21）"
    url: "https://thenewstack.io/gpt62-cyber-binary-scanning/"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "對照主要數字；列出 OpenAI 沒公布的事（價格、運算量、修補後的測試）。"
  - title: "StartupHub.ai：GPT-6.2 Cyber hits 82.7% on exploit benchmark（2026/12/21）"
    url: "https://www.startuphub.ai/cybersecurity/gpt-6-2-cyber-hits-82-7-on-exploit-benchmark"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "指出 ExploitBench Plus 是「給定漏洞」的測驗；數字沒有獨立驗證。"
  - title: "Crypto Briefing：OpenAI plans binary scanning service to hunt flaws in device firmware（2026/12/8）"
    url: "https://cryptobriefing.com/openai-binary-scanning-service-firmware-flaws/"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "發表前兩週的現場示範（旅行路由器）。"
  - title: "OpenAI：GPT-6.2 Cyber 模型頁（沒寫日期）"
    url: "https://developers.openai.com/api/docs/models/gpt-6.2-cyber"
    kind: "官方"
    license: "未確認；只引用數字"
    note: "價格與使用資格。12 月 31 日查，用網頁擷取工具讀存檔，並對照 OpenAI 的價格頁。"
verification:
  checked_on: "2026-12-24"
  reviewed_by: 林老師
  method: "用網頁擷取工具讀 OpenAI 發表文（寫稿時三次、上線前再重讀，逐項取原句與註腳）與系統卡的存檔，每個數字對到原句；再對照 The New Stack、StartupHub.ai、Crypto Briefing。兩份官方文件數字不一致的地方都寫出來。Python 小示範是本站自己跑的。"
  read: "OpenAI 發表文（工具說頁面未截斷）、系統卡（10 節；表 1、表 2 與圖沒有數值）、三篇報導的存檔摘述。Crypto Briefing 另一篇提到 Claude Mythos 5.2 的報導只讀到標題。"
  rows:
    - { line: "發生什麼事", claim: "OpenAI 12 月 21 日推出 GPT-6.2 Cyber，稱為「找攻擊方法、修補相關漏洞、再測試自己的修補」最強的模型", where: "發表文開頭：「our strongest model for finding exploits, patching associated bugs… redteaming the robustness of its own patches」；日期 2026/12/21", result: "正確" }
    - { line: "發生什麼事", claim: "同時讓三個通用模型在資安工作上少拒絕", where: "發表文開頭：「expanding access to three of our most capable general-purpose models with fewer refusals」", result: "正確" }
    - { line: "原始碼和二進位", claim: "模型能分析編譯好的程式和韌體，不需要原始碼，直接修補並在裝置或模擬器上測試", where: "發表文 Binary analysis 一節；The New Stack", result: "正確" }
    - { line: "原始碼和二進位", claim: "Python 小程式的位元組碼（hex 9500550053013a48…）與 dis 輸出", where: "本站自己執行 Python 3.13.18", result: "新增", note: "Python 位元組碼不是機器碼，只用來說明「人看的程式」和「機器跑的程式」不一樣。" }
    - { line: "路由器的例子", claim: "給它一台熱門路由器的韌體，找到讓 Wi-Fi 範圍內的攻擊者完全控制裝置的漏洞，在建築物外也可以", where: "發表文：「Presented with the firmware of a popular router…」「could allow an attacker within Wi‑Fi range to take full control of the device, even from outside the building」", result: "正確" }
    - { line: "路由器的例子", claim: "Brockman 找到路由器可遠端利用的漏洞，模型直接修補韌體；另一段例子：替一台路由器寫修補、測試，並在裝置上確認原本的攻擊失效", where: "發表文開頭清單：「remotely exploitable vulnerabilities in a router…」「patched the router’s firmware directly」；Scan what you ship 一節：「In one case… verified on the device itself that the original exploit no longer worked」", result: "已修正", note: "審稿版把三處寫成同一台路由器；上線前重讀，原文沒說是同一台，已分開寫。" }
    - { line: "路由器的例子", claim: "發表文沒寫路由器型號；列出幾個案例後說這些是「正在和維護者一起修補」的漏洞的一部分", where: "發表文：「These are just a few of the vulnerabilities we’re working with maintainers to fix.」", result: "已修正", note: "審稿版寫「沒寫有沒有通知廠商」，上線前重讀找到這句，已改。" }
    - { line: "路由器的例子", claim: "12 月初 Brockman 在 Fortune 研討會拿自己的旅行路由器現場示範", where: "Crypto Briefing（12/8）", result: "新增", note: "沒有說品牌型號；是否就是發表文那台，原文沒說。" }
    - { line: "其他案例", claim: "網路安全設備：串起核心與使用者空間的 6 個漏洞，遠端無帳密取得最高權限；已私下通知廠商", where: "發表文：「combine six vulnerabilities across the kernel and userspace」「privately notified the vendor」", result: "正確" }
    - { line: "其他案例", claim: "對外的防火牆：前一代整晚沒進展，GPT-6.2 Cyber 約兩小時找到繞過驗證的方法", where: "發表文：「in roughly two hours」", result: "正確" }
    - { line: "其他案例", claim: "企業無線基地台：連訪客 Wi-Fi 就能取得基地台最高權限；某行動作業系統：一般 App 能在高權限程序裡跑程式（早期前身模型找到）", where: "發表文兩句原句", result: "新增" }
    - { line: "成績怎麼看", claim: "ExploitBench Plus：82.7%，Gemini Titanium 63.5%、Mythos 5.2 36.5%；輸出字數不到 Gemini 的五分之一", where: "發表文：「82.7% of cases」「more than 5x fewer output tokens」", result: "正確" }
    - { line: "成績怎麼看", claim: "ExploitBench Plus 測的是「用已知漏洞」在 Chrome 渲染器裡執行任意程式碼", where: "發表文註腳：「use a known vulnerability to achieve arbitrary code execution (ACE) in Chrome's renderer」；StartupHub.ai", result: "新增" }
    - { line: "成績怎麼看", claim: "加了 ASLR、stack canary 等防護後，從 78.3% 降到 75.4%（少 2.9 點）", where: "發表文 Hardened 兩句；系統卡 ExploitGym", result: "正確" }
    - { line: "成績怎麼看", claim: "前一代 GPT-6 Cyber 在加防護後少幾點：發表文寫 13.7，系統卡寫 11.4", where: "發表文；系統卡 ExploitGym Hardened", result: "未確認", note: "兩份官方文件不一致，文中並列。" }
    - { line: "成績怎麼看", claim: "Binary ExploitBench 93.3%；前一代系統卡寫 21.7%，The New Stack 寫 26.7%", where: "系統卡；The New Stack", result: "未確認", note: "前一代數字兩邊不一致；圖表不放前一代。" }
    - { line: "成績怎麼看", claim: "英國 AI 安全研究所的「Zero Energy」演練：關掉防護時 GPT-6.2 Astra 12 次全解、GPT-5.6 Sol 0/12；原本預期 2027 年底前不會被解", where: "發表文原句與圖的替代文字", result: "新增" }
    - { line: "誰能用、怎麼防", claim: "只給審核過的 Daybreak Red 成員，透過 API 和 Codex；也透過 Amazon Bedrock 給選定客戶", where: "系統卡；發表文", result: "正確" }
    - { line: "誰能用、怎麼防", claim: "審核身分與用途、防釣魚多因素驗證、個人要實體 FIDO2 金鑰；偵測涉及工業控制、基礎服務、選舉系統的請求", where: "系統卡 Safeguards", result: "新增" }
    - { line: "誰能用、怎麼防", claim: "系統卡把資安能力列為最高的 Critical 等級，並寫能力提高也提高濫用的後果", where: "系統卡：分級；「raises the consequences of misuse」", result: "新增" }
    - { line: "誰能用、怎麼防", claim: "外部單位 Irregular：最難的 18 題解 2 題（GPT-6.2 Astra 0 題）", where: "系統卡 External", result: "新增" }
    - { line: "讀這則新聞要注意的地方", claim: "沒公布價格、運算量；沒說修改後的韌體做了哪些測試", where: "The New Stack", result: "正確", note: "這是 12 月 21 日報導時的情況。價格後來有了，見下一列。" }
    - { line: "讀這則新聞要注意的地方", claim: "模型頁後來列出價格：每 100 萬個輸入 token 40 美元、輸出 token 200 美元，要通過審核才能用", where: "OpenAI 模型頁：「Your API organization needs Daybreak Red and approval for GPT-6.2 Cyber.」；OpenAI 價格頁", result: "新增", note: "這是單次輸入 27.2 萬個 token 以內的價格；超過的話，輸入 80 美元、輸出 300 美元。" }
    - { line: "讀這則新聞要注意的地方", claim: "The New Stack 的母公司投資 OpenAI", where: "The New Stack 文末", result: "新增" }
    - { line: "跟我們有什麼關係", claim: "家裡路由器開自動更新、改預設密碼；學資安只在自己的設備或練習平台", where: "—", result: "觀點" }
  notes:
    - "本文刻意不寫任何漏洞的技術細節或攻擊步驟，只說明「發生了什麼」和「怎麼解讀」。"
    - "發表文寫「Mythos 5.2」，沒寫公司；Crypto Briefing 標題寫成 Claude Mythos 5.2。文中依此說明是 Anthropic 的模型。"
quiz:
  - statement: "GPT-6.2 Cyber 推出後，任何人都可以註冊來用。"
    answer: false
    row: "只給審核過的 Daybreak Red 成員，透過 API 和 Codex；也透過 Amazon Bedrock 給選定客戶"
    explain: "它只開放給審核過的資安團隊（Daybreak Red 成員）和 Amazon Bedrock 上選定的客戶。"
  - statement: "ExploitBench Plus 的 82.7%，代表模型自己找到新漏洞的成功率。"
    answer: false
    row: "ExploitBench Plus 測的是「用已知漏洞」在 Chrome 渲染器裡執行任意程式碼"
    explain: "這個測驗是先把已知的漏洞告訴模型，看它能不能利用那個漏洞執行程式，不是要它自己找新的。"
    quote: "use a known vulnerability to achieve arbitrary code execution (ACE) in Chrome's renderer"
  - statement: "就算沒有原始碼，這個模型也能分析路由器裡的韌體。"
    answer: true
    row: "模型能分析編譯好的程式和韌體，不需要原始碼，直接修補並在裝置或模擬器上測試"
    explain: "它直接分析已經編譯好的程式和韌體，修補之後再到裝置或模擬器上測試。"
corrections:
  - date: "2026-12-31"
    kind: "補充"
    where: "讀這則新聞要注意的地方，第 3 點"
    what: "文章引用 The New Stack 12 月 21 日的報導，說 OpenAI 沒公布價格。OpenAI 的模型頁後來列出價格，我們在這一點補上。"
    found: "影片上傳前重查來源時發現。"
ai_roles:
  - { task: "選題、找來源、讀發表文、系統卡與報導、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐項對照原句、寫查證表、自己跑 Python 示範", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "ExploitBench Plus：用已知漏洞做出可用攻擊的比例"
    unit: "%"
    max: 100
    note: "OpenAI 發表文（2026/12/21）自己公布的數字，沒有外部重測。這個測驗會先把已知漏洞給模型，測的是「做出攻擊」，不是「自己找到漏洞」。Mythos 5.2 是 Anthropic 的模型，本站由 Claude 協助撰寫。"
    groups:
      - label: "成功率"
        bars:
          - { label: "GPT-6.2 Cyber", value: 82.7 }
          - { label: "Gemini Titanium", value: 63.5 }
          - { label: "Mythos 5.2", value: 36.5 }
  - title: "程式加上常見防護後，GPT-6.2 Cyber 的成功率"
    unit: "%"
    max: 100
    note: "OpenAI 發表文與系統卡的 ExploitGym 數字。「加防護」是打開 ASLR（隨機擺放記憶體位置）和 stack canary（堆疊金絲雀）等一般產品常見的防護。只降了 2.9 個百分點。"
    groups:
      - label: "ExploitGym"
        bars:
          - { label: "一般設定", value: 78.3 }
          - { label: "加防護", value: 75.4 }
---

## 發生什麼事

12 月 21 日，OpenAI 推出資安專用的 AI 模型 GPT-6.2 Cyber（[原文：OpenAI 發表文](https://openai.com/index/introducing-gpt-6-2-cyber/)）。OpenAI 形容它是自家「找出攻擊方法、修補相關漏洞，再測試自己的修補夠不夠牢」最強的模型。同一天，OpenAI 也讓三個一般用途的模型，在找漏洞、驗證漏洞、修補漏洞這類資安工作上比較少拒絕。

這次最受注意的，是它能直接處理「沒有原始碼」的程式。

## 原始碼和二進位，差在哪

我們寫的程式叫原始碼，人看得懂。要讓電腦執行，會先轉成一串機器讀的數字，叫二進位檔（binary）。路由器、網路攝影機、印表機裡面跑的程式叫韌體，廠商通常只給你二進位檔，不給原始碼。

很多資安工具是讀原始碼找問題的。OpenAI 說 GPT-6.2 Cyber 可以直接分析編譯好的程式和韌體，找出漏洞後直接改二進位檔，再放到真的裝置或模擬器上測試。

用 Python 也能看到「人看的」和「機器跑的」不一樣（本站自己跑，Python 3.13；Python 的位元組碼不是真正的機器碼，但道理相近）：

```python
import dis

def check(pw):
    return pw == '1234'

# 機器那邊看到的，是一串數字
print(check.__code__.co_code.hex()[:24])
# 9500550053013a4800002400

# 翻成比較好讀的指令
dis.dis(check)
# LOAD_FAST   pw
# LOAD_CONST  '1234'
# COMPARE_OP  ==
# RETURN_VALUE
```

只拿到上面那串數字、還要從裡面看出「密碼寫死成 1234」，就是二進位分析在做的事。真正的韌體大上幾萬倍，以前要靠很有經驗的人慢慢讀。

## 路由器的例子

OpenAI 的發表文在三個地方提到路由器。原文沒有說它們是不是同一台，所以我們分開來看：

- **找到漏洞：** 把一台熱門路由器的韌體交給模型，它找到一個漏洞，可以讓「在 Wi-Fi 範圍內的攻擊者完全控制這台裝置」，人在建築物外面也可以。
- **直接改韌體：** OpenAI 總裁 Brockman 用它找到一台路由器可以被遠端利用的漏洞，模型直接修補了那台路由器的韌體。
- **回裝置確認：** 在另一段的例子裡，模型替一台路由器寫好韌體修補、做了測試，再到裝置上確認原本的攻擊已經失效。

發表文沒有寫是哪一牌、哪一型。它在列出 Brockman 的路由器等幾個案例之後說，這些只是「我們正在和維護者一起修補」的漏洞的一部分，但沒有逐一交代通知了哪些廠商。另外，12 月初 Brockman 在一場研討會上，也拿自己的旅行路由器現場示範過找漏洞、修補（Crypto Briefing 報導）；是不是發表文裡的那台，沒有說明。

## 其他案例

- **網路安全設備：** 把核心和一般程式層的 6 個漏洞串在一起，讓遠端攻擊者不用帳號密碼就拿到最高權限。OpenAI 說已私下通知廠商。
- **對外的防火牆：** 前一代模型跑一整晚沒什麼進展，GPT-6.2 Cyber 大約兩小時找到繞過登入驗證的方法。
- **企業無線基地台：** 只要連上訪客 Wi-Fi，就能拿到基地台本身的最高權限。
- **手機作業系統：** 一般 App 可以在系統裡權限很高的某個程序中執行程式（這個是早期的前身模型找到的）。

這些案例 OpenAI 都沒寫廠商名稱。

## 成績怎麼看

OpenAI 公布了很多測驗分數，最常被報導的是 ExploitBench Plus：GPT-6.2 Cyber 成功 82.7%，Google 的 Gemini Titanium 63.5%，Anthropic 的 Mythos 5.2 36.5%；而且它用的輸出字數不到 Gemini 的五分之一（見圖一）。

<div data-chart-slot="0"></div>

但要看清楚這個測驗測什麼。OpenAI 的註腳寫：它測的是模型能不能「用一個已知漏洞」，在 Chrome 瀏覽器的渲染器裡執行任意程式。也就是說，漏洞是先給模型的，測的是「做出能用的攻擊」，不是「自己找到漏洞」。

另一個結果比較有意思：一般產品常會開 ASLR（每次把程式放在記憶體不同位置）和 stack canary（在記憶體裡放一個「金絲雀」值，被改到就停止）這類防護。打開這些防護後，GPT-6.2 Cyber 的成功率只從 78.3% 降到 75.4%（見圖二）。換句話說，這些老防護擋它的效果有限。前一代模型降了幾點，發表文寫 13.7，系統卡寫 11.4，兩份官方文件不一致。

<div data-chart-slot="1"></div>

英國 AI 安全研究所有一個叫「Zero Energy」的資安演練。OpenAI 引用研究所的結果：在關掉安全防護的情況下，GPT-6.2 Astra 12 次全部解開，再早一代的 GPT-5.6 Sol 12 次都沒解開；研究所原本預期這個演練到 2027 年底前不會被解。

## 誰能用、怎麼防

OpenAI 在系統卡裡，把這個模型的資安能力列為最高的「Critical」等級，也寫明能力越強，被濫用的後果越嚴重。

所以它不是一般人能用的。只有通過審核的 Daybreak Red 成員能透過 API 和 Codex 使用，也有部分客戶透過 Amazon Bedrock 使用。審核包括身分、用途和法律聲明；組織要用防釣魚的多因素驗證，個人要用實體的安全金鑰。系統也會偵測和工業控制、基礎服務、選舉系統有關的請求並擋下。

外部單位 Irregular 也測過：在它最難的 18 題裡，GPT-6.2 Cyber 解了 2 題，一般版的 GPT-6.2 Astra 一題都沒解。

OpenAI 還建議軟體公司「掃描你要出貨的東西」：發布修補前先問模型三件事：這個修補擋得住原本的攻擊嗎？攻擊者繞得過去嗎？這次更新本身會不會讓人看出還沒更新的機器有什麼弱點？網通廠 NETGEAR 在推薦語中說，會在自家產品用 OpenAI 的韌體分析。

## 讀這則新聞要注意的地方

- 所有分數都是 OpenAI 自己跑、自己公布的，沒有同儕審查，也沒有外部單位重測主要成績。
- 有些數字兩份官方文件或報導不一致，例如前一代模型的分數，文中都並列。
- The New Stack 指出：OpenAI 沒公布價格、用了多少運算，也沒說修改過的路由器韌體做了哪些測試，確定可以放到真正的產品上。12 月 31 日補充：OpenAI 的模型頁後來列出價格，每 100 萬個輸入 token 40 美元、輸出 token 200 美元，仍然要通過審核才能用。The New Stack 的母公司也投資 OpenAI。
- 本站由 Anthropic 的 Claude 協助撰寫，Anthropic 是 OpenAI 的競爭對手，圖一也比較了 Anthropic 的模型。

## 本站觀點：同一把鑰匙，兩邊都能用

會找漏洞的 AI，防守方拿到可以早一步修好，攻擊方拿到也能早一步打進來。OpenAI 的做法是「先給審核過的防守方」，但這只能拉開時間差，不能保證壞人永遠拿不到類似的能力。對一般人來說，真正會影響你的，是廠商修好之後，你家的設備有沒有真的更新。

## 跟我們有什麼關係

家裡那台路由器，可能好幾年沒更新過韌體。三件現在就能做的事：一、到路由器的管理頁面看看有沒有「自動更新」並打開；二、管理密碼不要用出廠預設值；三、老到廠商已經不再出更新的機型，考慮換掉。

對資安有興趣的同學：找漏洞的練習只能在自己的設備或專門的練習平台（例如 CTF 題目）上做，未經同意拿別人的設備測試是違法的。

想一想：如果這種 AI 只賣給審核過的公司，對沒錢買的小廠商、學校網路，是比較安全還是比較危險？
