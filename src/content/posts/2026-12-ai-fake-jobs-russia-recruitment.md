---
title: "「去俄羅斯當水電工，先拿 1.5 萬美元」：AI 公司揭露用假工作招募外國人上戰場的網路"
type: "時事"
date: "2026-12-17"
summary: "Anthropic、OpenAI 和 Meta 12 月 15 日揭露，一家莫斯科公司用臉書廣告、假裝成真人的聊天機器人和會監控手機的 App，以「非戰鬥工作」誘騙非洲等地的求職者到俄國，實際是送進俄軍。報告說這家公司把 Claude 當成「後台」，用來寫招募腳本、做客戶管理系統和 App。本文整理招募流程、數字、各方說法，以及高薪海外工作廣告的警訊。"
tags: ["求職詐騙", "AI 濫用", "資安", "媒體識讀"]
draft: false
video:
  youtube_id: "ueVPT6TYiF8"
  status: 公開
  style: "白板手繪"
  checked_on: "2026-12-20"
primary:
  title: "GTG-23003: Deceptive recruitment as a service（Anthropic 威脅情報報告，含 Meta 撰寫的章節）"
  authors: "Anthropic Threat Intelligence；Meta（第 7–8 頁）"
  url: "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia"
  published: "2026-12-15"
  status: "企業自行公布的調查報告，沒有經過外部審查。PDF 本站無法直接下載（網路設定擋住），透過網頁擷取工具讀存檔，回傳逐節摘述加頁碼與短句原文，不是逐字全文。"
  disclosures:
    - "利益關係：這份報告由 Anthropic 發布，寫本文草稿的 AI 是 Anthropic 的 Claude，也就是報告裡被濫用的工具。本文盡量引用報告以外的來源對照，並由林老師審稿。"
    - "被指控的 Skala Technologies 否認從事招募（見路透社轉述）。"
sources:
  - title: "Anthropic：Disrupting the use of Claude in a deceptive recruitment operation for Russia's war in Ukraine（2026/12/15）"
    url: "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia"
    kind: "官方"
    license: "未確認；只引用說法與數字"
    note: "報告的新聞頁，偵測經過與帳號數。"
  - title: "The Next Web：Anthropic, OpenAI, and Meta expose Russian war recruitment scheme（2026/12/16）"
    url: "https://thenextweb.com/news/anthropic-openai-and-meta-expose-russian-war-recruitment-scheme"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "轉述 OpenAI 報告的數字（約 20 國、60 多個平台、約 7 萬筆名單）。"
  - title: "Tech Times：Russian Army Recruitment Scam: Fake-Job App Could Record Audio and Wipe Phones, AI Labs Say（2026/12/16）"
    url: "https://www.techtimes.com/articles/332640/20261216/russian-army-recruitment-scam-fake-job-app-could-record-audio-wipe-phones-ai-labs-say.htm"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "OpenAI 列出的工具、約 70 人簽約、Ben Nimmo 的說法；Anthropic 沒有直接聯絡受害者。"
  - title: "Euromaidan Press：Job ads promise $15,000 for plumbing work in Russia（2026/12/16）"
    url: "https://euromaidanpress.com/2026/12/16/job-ads-promise-15000-for-plumbing-work-in-russia-anthropic-openai-and-meta-trace-them-to-a-moscow-firm-recruiting-for-war/"
    kind: "新聞"
    license: "未確認；只引用說法"
    note: "Skala 給路透社的否認；OpenAI 與 Anthropic 的引述。烏克蘭立場的媒體。"
  - title: "外交部領事事務局：防制海外求職詐騙宣導活動（2025/12/12）"
    url: "https://www.boca.gov.tw/cp-56-8031-95010-1.html"
    kind: "官方"
    license: "政府網站；只引用說法"
verification:
  checked_on: "2026-12-17"
  method: "文章逐段對照 Anthropic 報告 PDF（寫頁碼）與新聞頁，再用三篇報導對照數字與各方說法。報告自己的判斷、新聞轉述、本站觀點分開標示。"
  read: "Anthropic 報告 PDF 與新聞頁、The Next Web、Tech Times、Euromaidan Press、領事事務局頁面，全部透過網頁擷取工具讀存檔，回傳逐節摘述加短句原文，不是逐字全文；PDF 直接下載被本環境網路設定擋住。讀不到：Semafor（網站不允許擷取）、OpenAI 自己的報告（openai.com 上找不到；新聞給的短網址轉到無法確認是官方網域的位址，沒有打開）、路透社原文。沒有用快取、封存或轉載站繞過。"
  reviewed_by: 林老師
  rows:
    - line: "第 1 段"
      claim: "12 月 15 日 Anthropic、OpenAI、Meta 揭露他們各自發現並中斷同一個行動：用欺騙方式招募外國人參加俄國對烏克蘭的戰爭"
      where: "Anthropic 報告 p.2；Anthropic 新聞頁；The Next Web"
      result: "正確"
      note: "The Next Web 稱這是三家首次聯合揭露此類行動。"
    - line: "第 1 段"
      claim: "廣告說是去俄國當司機、水電工、技師的非戰鬥工作，抵達領約 15,000 美元、每月約 2,500 美元"
      where: "Anthropic 新聞頁；報告 p.12–13；The Next Web"
      result: "正確"
    - line: "第 2 段"
      claim: "Anthropic 判斷由莫斯科的 Skala Technologies LLC 經營，這是招募用的掩護公司（高度信心）；至少 52 名員工、約 30 人在 5 個辦公室支薪"
      where: "報告 p.3、p.6"
      result: "正確"
      note: "「高度信心」是報告自己的評估用語。"
    - line: "第 2 段"
      claim: "鎖定辛巴威、史瓦帝尼、剛果民主共和國、波札那、厄瓜多等至少 15 國的經濟弱勢求職者"
      where: "報告 p.3（5 國加至少 10 國）"
      result: "正確"
      note: "OpenAI（新聞轉述）說約 20 國。"
    - line: "第 3 段"
      claim: "Skala 給路透社電子郵件否認從事招募、傭兵或欺騙活動"
      where: "Euromaidan Press（引路透社）；Tech Times"
      result: "正確"
      note: "路透社原文本站沒讀到。"
    - line: "第 4 段"
      claim: "流程：付費廣告→假裝真人的聊天機器人蒐集聯絡方式與護照→真人招募員→要求安裝 OneClickVisa App"
      where: "報告 p.3、p.5 圖 2"
      result: "正確"
    - line: "第 4 段"
      claim: "廣告在至少 9 國的 Facebook、Instagram 投放，再轉到 WhatsApp、Messenger、Telegram"
      where: "報告 p.8–9"
      result: "正確"
    - line: "第 5 段"
      claim: "Meta：目標包括經濟困頓地區的男性、海外移民社群、學生、求職論壇；多數廣告隱藏軍事性質，承諾簽約獎金 1 萬到 1.8 萬美元、月薪 2,500 到 3,000 美元、俄國公民身分"
      where: "報告 p.7–8（Meta 撰寫）"
      result: "新增"
      note: "Meta 數字範圍和 Anthropic 的 15,000、2,500 不同，因為是不同廣告。"
    - line: "第 5 段"
      claim: "2026 年 8 月 27 日一天廣告 390 美元，換到 1,153 筆名單、2,326 則訊息、29 份檔案、16 本護照、7 個 App 註冊"
      where: "報告 p.8–9"
      result: "新增"
      note: "每筆名單約 0.34 美元。"
    - line: "第 5 段"
      claim: "招募經理每天要拿 30 筆名單，每月目標送 3 人到俄國"
      where: "報告 p.8–9"
      result: "新增"
    - line: "第 6 段"
      claim: "8 月改名 ReloCare；廣告用假見證和 AI 生成圖片"
      where: "報告 p.9 圖 3、p.15–16"
      result: "新增"
    - line: "第 7 段"
      claim: "App 不在 Google Play；要求位置、相機、麥克風、聯絡人、簡訊、通話紀錄權限；可錄音最長 5 分鐘、拍照、讓自己難以移除，有裝置管理員權限時可鎖機或清空手機"
      where: "報告 p.10–11"
      result: "新增"
      note: "報告用靜態分析：35 個指令、26 種動作。"
    - line: "第 8 段"
      claim: "財務模型顯示 15,000 美元從來沒打算全額支付；新兵要被送上戰場"
      where: "報告 p.12–13；Anthropic 新聞頁"
      result: "正確"
      note: "原文：the operation never intended to make the one-time payment in full（The Next Web 引述）。"
    - line: "第 8 段"
      claim: "公司每送一人約收 240 萬到 340 萬盧布（約 2.9 萬到 4.15 萬美元），入伍另有 50 萬盧布；報告無法確認是否真的付了"
      where: "報告 p.3、p.12–13；Tech Times"
      result: "新增"
    - line: "第 8 段"
      claim: "每介紹一人給 1,000 美元"
      where: "報告 p.12–13；Anthropic 新聞頁"
      result: "新增"
    - line: "第 9 段"
      claim: "2026 年 9 月約 190 人進入流程，至少 61 人辦簽證，至少 15 人抵達俄國，1 人記錄為入伍"
      where: "報告 p.3"
      result: "正確"
      note: "只是 9 月一個月、只是 Anthropic 看到的部分。"
    - line: "第 9 段"
      claim: "OpenAI 說操作者聲稱約 7 萬筆名單，自 2025 年約 70 人簽約"
      where: "Tech Times；Euromaidan Press；The Next Web"
      result: "新增"
      note: "OpenAI 原報告本站沒讀到。名單與簽約人數是不同階段，不能和 190 人相加。"
    - line: "第 9 段"
      claim: "數名新兵在辛巴威首都哈拉雷被拒絕出境；辛巴威外交部 2026 年 3 月曾警告公民"
      where: "報告 p.13–14"
      result: "新增"
    - line: "第 10 段"
      claim: "Claude 被當成「後台」：建客戶管理系統並依「出發準備度」打分、寫英法西文腳本、開發 App、管理員工、規劃比較不會被盤查的轉機路線、演練過境說詞"
      where: "報告 p.4、p.6、p.13–14"
      result: "正確"
    - line: "第 10 段"
      claim: "Claude 拒絕偽造辛巴威銀行對帳單、複製俄國旅遊憑證、做假擔保信、在宣傳品加軍事內容"
      where: "報告 p.6"
      result: "正確"
    - line: "第 10 段"
      claim: "也問 Claude 怎麼讓 Facebook 的檢查程式只看到錯誤頁"
      where: "報告 p.15–16"
      result: "新增"
    - line: "第 11 段"
      claim: "OpenAI 說操作者用了 Codex、Claude、Grok、Gemma、Qwen、Cursor 等 10 種 AI 工具、60 多項技術"
      where: "Tech Times（轉述其他媒體）"
      result: "新增"
      note: "二手轉述，OpenAI 原報告沒讀到。"
    - line: "第 11 段"
      claim: "Anthropic 報告：單看每個工作都無害，放在一起才看出是欺騙行動；OpenAI 的 Ben Nimmo 也說每次使用看起來都很平常"
      where: "報告 p.22–23；Tech Times"
      result: "正確"
    - line: "第 12 段"
      claim: "Anthropic 2026 年 9 月由自動系統標記一個帳號，連到至少 12 個帳號"
      where: "Anthropic 新聞頁"
      result: "新增"
      note: "Tech Times 另寫帳號活動約 3.5 個月後才封鎖，文中沒寫。"
    - line: "第 12 段"
      claim: "處置：封帳號、分享指標給政府和平台、公開 App 偵測規則；Meta 移除網路、封 WhatsApp 帳號"
      where: "報告 p.7–8、p.22–23"
      result: "正確"
    - line: "第 12 段"
      claim: "報告說和俄國兵役單位、FSB 邊防常聯繫，但沒有證據顯示它們指揮或出錢"
      where: "報告 p.14–15"
      result: "新增"
    - line: "第 13 段"
      claim: "本站觀點：AI 公司能看到的只是自己平台上的一塊，數字是下限也是片段；這份報告也是公司替自己產品說明"
      where: "—"
      result: "觀點"
    - line: "第 14 段"
      claim: "領事事務局提醒不要輕信以高薪、免經驗、免費旅遊為由邀請出國工作，可能遭詐騙或人口販運"
      where: "領事事務局 2025/12/12 新聞"
      result: "正確"
    - line: "第 15 段"
      claim: "給讀者的提問"
      where: "—"
      result: "觀點"
  notes:
    - "利益關係：報告是 Anthropic 發布，本文草稿由 Anthropic 的 Claude 撰寫。"
    - "OpenAI 的數字（約 20 國、7 萬筆名單、約 70 人簽約、工具清單）都是新聞轉述，本站沒有讀到 OpenAI 原報告。"
    - "Anthropic 寫至少 15 國，Meta 一節寫廣告在至少 9 國投放，OpenAI 說約 20 國：計算範圍不同，文中分開寫。"
quiz:
  - statement: "這些廣告一開始就寫明，工作內容是到俄國當兵。"
    answer: false
    row: "廣告說是去俄國當司機、水電工、技師的非戰鬥工作，抵達領約 15,000 美元、每月約 2,500 美元"
    explain: "廣告寫的是司機、水電工、技師這類「非戰鬥工作」，還說抵達就能領大約 1.5 萬美元。"
  - statement: "報告說，對方從來沒打算把承諾的 1.5 萬美元全部付清。"
    answer: true
    row: "財務模型顯示 15,000 美元從來沒打算全額支付；新兵要被送上戰場"
    explain: "這是從對方的財務模型看出來的。招募來的人，是要被送上戰場。"
    quote: "the operation never intended to make the one-time payment in full"
  - statement: "報告證實，這個行動是俄國政府指揮和出錢的。"
    answer: false
    row: "報告說和俄國兵役單位、FSB 邊防常聯繫，但沒有證據顯示它們指揮或出錢"
    explain: "報告說這家公司常和俄國兵役單位、邊防人員聯繫，但沒有證據顯示是他們指揮或出錢。"
ai_roles:
  - { task: "選題、找來源、讀報告與報導、寫中英文草稿", by: "AI（Claude）" }
  - { task: "逐段對照來源、寫查證表", by: "AI（Claude）" }
  - { task: "審稿、確認查證、決定發布", by: "林老師" }
charts:
  - title: "2026 年 9 月：進入招募流程的人，最後到哪一步"
    unit: 人
    max: 200
    note: "Anthropic 報告第 3 頁。只算 9 月、只算 Anthropic 看到的資料；數字是「至少」。"
    groups:
      - label: "招募流程（2026 年 9 月）"
        bars:
          - { label: "進入流程", value: 190, detail: "約 190 人" }
          - { label: "辦簽證", value: 61, detail: "至少 61 人" }
          - { label: "抵達俄國", value: 15, detail: "至少 15 人" }
          - { label: "記錄為入伍", value: 1, detail: "1 人" }
  - title: "2026 年 8 月 27 日：一天 390 美元廣告換到什麼"
    unit: 筆
    max: 2400
    note: "Anthropic 報告第 8–9 頁。每筆名單約 0.34 美元。"
    groups:
      - label: "一天的廣告成果"
        bars:
          - { label: "訊息", value: 2326, detail: "2,326 則" }
          - { label: "名單", value: 1153, detail: "1,153 筆" }
          - { label: "招募檔案", value: 29, detail: "29 份" }
          - { label: "護照", value: 16, detail: "16 本" }
          - { label: "App 註冊", value: 7, detail: "7 個" }
---

## 發生什麼事

12 月 15 日，三家科技公司 Anthropic、OpenAI 和 Meta 同時公布調查：他們在自己的服務上各自發現、也各自中斷了同一個行動，這個行動用欺騙的方式招募外國人，送去參加俄羅斯對烏克蘭的戰爭。臉書和 Instagram 上的廣告說，到俄國當司機、水電工或技師，抵達就領約 15,000 美元，之後每月約 2,500 美元，而且是「非戰鬥」工作。

Anthropic 的報告判斷，背後是一家在莫斯科登記的軟體公司 Skala Technologies，這家公司是招募用的掩護（報告寫「高度信心」）。它至少有 52 名員工，約 30 人在莫斯科 5 個辦公室支薪。鎖定的對象是辛巴威、史瓦帝尼、剛果民主共和國、波札那、厄瓜多，以及至少另外 10 個國家裡，經濟弱勢的求職者。

Skala 透過電子郵件告訴路透社：「我們沒有從事招募、傭兵或欺騙活動。」

## 從一則廣告到上飛機

報告描述的流程有四步：付費廣告 → 假裝成真人的聊天機器人，蒐集聯絡方式和護照資料 → 真人招募員接手 → 要求安裝一個叫 OneClickVisa 的 App。廣告在至少 9 個國家的 Facebook 和 Instagram 投放，再把人帶到 WhatsApp、Messenger 和 Telegram 聊。

Meta 在報告裡寫的那一節說，目標包括經濟困頓地區的男性、海外移民社群、學生和求職論壇；多數廣告刻意不提軍事，承諾簽約獎金 1 萬到 1.8 萬美元、月薪 2,500 到 3,000 美元，還有取得俄國公民身分的機會。報告也列出這門生意的效率：8 月 27 日一天花 390 美元買廣告，換到 1,153 筆名單、16 本護照。招募經理每天要拿 30 筆名單，每月目標是送 3 個人到俄國。

<div data-chart-slot="1"></div>

8 月，這個服務改名 ReloCare；廣告裡有假的見證和 AI 生成的圖片。

## 那個 App 能做什麼

OneClickVisa 不在 Google Play，要另外下載安裝。它要求的權限包括位置、相機、麥克風、聯絡人、簡訊和通話紀錄。Anthropic 分析程式碼後說，它能接收遠端指令錄音（最長 5 分鐘）、拍照，讓自己很難移除；如果拿到「裝置管理員」權限，還能鎖住或清空手機。也就是說，求職者以為裝的是簽證 App，實際上是一個監控工具。

## 錢：承諾的和實際的

新兵被承諾抵達後領 15,000 美元。但報告說，從他們內部的財務資料看，這筆錢從來沒打算全額付出，新兵最後是要被送上戰場。公司這邊，每送一個人約可收 240 萬到 340 萬盧布（約 2.9 萬到 4.15 萬美元），入伍的人另有 50 萬盧布；報告也說，無法確認這些錢是否真的付了。另外，每介紹一個新的人，介紹人可以拿 1,000 美元，這讓受騙的人也可能去找朋友。

## 有多少人被騙

報告說，2026 年 9 月一個月，約 190 人進入招募流程，至少 61 人辦了簽證，至少 15 人抵達俄國，1 人被記錄為入伍。這只是 Anthropic 看得到的一個月。根據新聞轉述，OpenAI 的報告說操作者自己聲稱有約 7 萬筆名單、從 2025 年以來約 70 人簽約。名單和簽約是不同階段，這些數字不能相加。報告也提到，有幾名新兵在辛巴威首都哈拉雷被拒絕出境；辛巴威外交部 2026 年 3 月就曾警告國民。

<div data-chart-slot="0"></div>

## AI 在裡面做了什麼、拒絕了什麼

Anthropic 說，這家公司把 Claude 當成「後台」：建立追蹤每個新兵的客戶管理系統，依「出發準備度」打分；寫英文、法文、西班牙文的招募腳本；開發那個 App；規劃比較不會被盤查的轉機路線，甚至演練過境時要怎麼說。他們也問 Claude 怎麼讓臉書的檢查程式只看到錯誤頁。Claude 拒絕了幾件事：偽造辛巴威的銀行對帳單、複製俄國旅遊憑證、做假的擔保信，以及在宣傳品加入軍事內容。

根據新聞轉述，OpenAI 說這個行動用了 60 多項技術、10 種 AI 工具，包括 Codex、Claude、Grok、Gemma、Qwen 和 Cursor。兩家公司都講到同一個重點：單看每一次使用都很平常，例如寫一份客服腳本、做一個資料表，要把它們放在一起才看得出是詐騙。

Anthropic 說，它的自動系統在 2026 年 9 月標記到一個帳號，追下去連到至少 12 個帳號；之後封鎖帳號、把可辨識這個行動的資料分享給政府和其他平台，也公開了偵測那個 App 的規則。Meta 移除了整個網路，封鎖相關的 WhatsApp 帳號。報告說，這家公司和俄國的兵役單位、FSB 邊防單位常有聯繫，但沒有證據顯示這些單位指揮或出錢。

## 讀這則新聞要注意的地方

這份報告是公司自己發布的，沒有外部審查；每家公司只看得到自己平台上的一塊，所以數字是片段，也是下限。本文的草稿是 Claude 寫的，也就是報告裡被濫用的工具，請把這點放在心上讀。

## 跟我們有什麼關係

這種「高薪、免經驗、包機票」的海外工作，台灣也一直在發生，只是目的地和用途不同。外交部領事事務局提醒，不要輕信陌生人甚至朋友用高薪、免經驗、免費旅遊為理由邀你出國工作，可能遭到詐騙或人口販運。這次的案例還多了兩個警訊：一開始陪你聊天的「招募員」可能是機器人；要你從官方商店以外安裝的 App，可能正在監看你的手機。

想一想：如果你在社群看到一則條件很好的海外工作廣告，你會用哪三個方法查它是不是真的？
