---
title: 話太短，就被當成 AI 假聲音？
type: 科普
date: 2026-12-14
summary: "研究檢查 20 個假聲音資料集，發現很多資料集裡真假聲音的長度、空白、音量和說話內容本來就不同，只看長短就能分對八成多。真人說話剪成 1 秒，一個商用偵測器的誤判從 2.1% 跳到 20.1%。"
tags: [深偽, AI 偵測]
video:
  youtube_id: "1_WwQxmp-KM"
  status: 公開
  style: 白板手繪
  checked_on: "2026-12-14"
primary:
  title: "Right for the Wrong Reasons: Trivial Shortcuts in Audio Deepfake Datasets"
  authors: "Nicolas M. Müller、Piotr Kawa、Horia Cucu、Dan Oneaţă、Adriana Stan、Aditya Tirumala Bukkapatnam、Piotr Syga、Pascal Debus"
  id: arXiv:2612.07089
  url: https://arxiv.org/abs/2612.07089
  published: "2026-12-04（v1）；本站讀的是 v2（PDF 標示 2026-12-07）"
  status: "作者在 arXiv 頁註明 AAAI 2027 接受；PDF 本身沒有寫"
  disclosures:
    - "包括第一作者在內，有三位作者的單位是 Resemble AI（美國的語音 AI 公司）；該公司官網列出自家的深偽偵測產品（Resemble Detect）與語音合成服務。"
    - "論文測的商用偵測器沒有公開是哪一家；論文說這個偵測器已知用了其中幾個有捷徑的資料集訓練。"
    - "論文沒有利益揭露、經費來源或致謝段落（全文 18 頁查過）。"
    - "第一作者 Müller 也是受檢資料集 In-The-Wild、MLAAD、ReplayDF 的作者（論文參考文獻）。"
sources:
  - title: "arXiv:2612.07089 論文頁與全文 PDF（v2，18 頁）"
    url: https://arxiv.org/abs/2612.07089
    kind: 論文
    license: "未確認；本站只引用說法與數字，圖表都自己畫"
  - title: "Resemble AI 產品總覽頁"
    url: https://resemble.ai/products
    kind: 其他
    license: 未確認
    note: "只用來確認這家公司有賣深偽偵測產品與語音合成；不代表論文測的商用偵測器就是它的"
verification:
  checked_on: "2026-12-14"
  method: "從 Google Drive 下載全文 PDF（v2），用 pdftotext 轉文字逐頁讀完；文章每段、講稿每句對照原文頁碼與表格。另讀 arXiv 論文頁確認公布日期與會議接受註記，讀 Resemble AI 產品頁確認公司業務。"
  read: "全部 18 頁：正文與參考文獻 p1–9，附錄 p10–18（圖 S1–S3、表 S1–S9）。"
  reviewed_by: 林老師
  rows:
    - line: "第 1 段"
      claim: "2026 年 12 月 4 日放上 arXiv 的論文"
      where: "arXiv 論文頁"
      result: "正確"
      note: "v1 Submitted 4 Dec 2026"
    - line: "第 1 段"
      claim: "很多訓練深偽語音偵測器的資料集藏著和真假無關的線索，偵測器可能學會短的就是假的"
      where: "p1 摘要、Introduction"
      result: "正確"
      note: "shortcuts: superficial properties … differ … for reasons of data collection；global “short⇒fake” prior"
    - line: "第 1 段"
      claim: "作者在 arXiv 頁註明被 AAAI 2027 接受，PDF 沒寫"
      where: "arXiv 論文頁 Comments；PDF 全文"
      result: "正確"
      note: "Comments: Accepted to AAAI 2027；PDF 內未出現 AAAI 字樣"
    - line: "第 2 段"
      claim: "2019 年以來深偽詐騙損失 21.9 億美元，2025 年 16.5 億美元"
      where: "p1 Introduction"
      result: "新增"
      note: "$2.19 billion in losses since 2019, $1.65 billion in 2025 alone（論文引用 Surfshark Research 2026）"
    - line: "第 2 段"
      claim: "詐騙者用複製的董事聲音，讓銀行轉出 3,500 萬美元"
      where: "p1 Introduction"
      result: "新增"
      note: "a bank heist in which a cloned director’s voice authorised $35 million in transfers（論文引用 Forbes 2021）"
    - line: "第 2 段"
      claim: "銀行用偵測器檢查語音驗證和客服電話，也有一般人用的可疑來電工具"
      where: "p1 Introduction"
      result: "新增"
      note: "banks screen voice-authentication and call-centre audio, and consumer tools vet suspicious calls"
    - line: "第 3 段"
      claim: "偵測器用標好真假的錄音訓練；捷徑是和真假無關卻能猜對的線索"
      where: "p1 摘要、Introduction"
      result: "新增"
      note: "trained on public corpora of real and synthetic audio；trivial, label-correlated features that have nothing to do with speech synthesis"
    - line: "第 3 段"
      claim: "標題 Right for the Wrong Reasons 的意思"
      where: "p1 標題"
      result: "觀點"
      note: "標題的白話解釋"
    - line: "第 4 段"
      claim: "捷徑的三個壞處：標準評測看不出、換資料就失靈、可被補長剪短調音量放慢來攻擊"
      where: "p1 Introduction"
      result: "新增"
      note: "invisible to standard evaluation；do not transfer；attack surface: pads, trims, re-gains or slows a clip"
    - line: "第 5 段"
      claim: "作者單位：德國 Fraunhofer AISEC、美國 Resemble AI、波蘭與羅馬尼亞三所大學"
      where: "p1 作者單位"
      result: "新增"
      note: "Fraunhofer AISEC, Germany；Resemble AI, USA；Wrocław University of Science and Technology, Poland；NUST POLITEHNICA Bucharest, Romania；Technical University of Cluj-Napoca, Romania"
    - line: "第 5 段"
      claim: "檢查 20 個資料集、290 萬個音檔，含中文、阿拉伯語、印地語"
      where: "p1 摘要、p2 Datasets、p3"
      result: "正確"
      note: "20 widely used corpora (2.9M files)；CFAD (Mandarin)、ArA-DF-2026 (Arabic)、HAV-DF (Hindi)"
    - line: "第 6 段"
      claim: "量長度、空白、音量（LUFS）、說話內容"
      where: "p3 Methodology (a)"
      result: "新增"
      note: "duration；leading, trailing and total silence via WebRTC VAD；integrated loudness (LUFS, ITU-R BS.1770)；transcripts"
    - line: "第 6 段"
      claim: "用 Whisper 把每類最多 1 萬段、共 36 萬多段轉成文字"
      where: "p3 Methodology (a)"
      result: "新增"
      note: "up to 10,000 clips per class and corpus (364,377 clips total with Whisper large-v3-turbo)"
    - line: "第 7 段"
      claim: "只看一個數字設兩個門檻的最簡單分類法"
      where: "p3 式 (1)"
      result: "新增"
      note: "two thresholds a < b, one class inside, the other outside"
    - line: "第 7 段"
      claim: "等錯誤率的意思；50% 等於猜，越低越能分出真假"
      where: "p3"
      result: "新增"
      note: "the error at the operating point where false positives and false negatives are equally frequent … An EER of 50% means the feature is unexploitable"
    - line: "第 8 段"
      claim: "再測自己訓練的 AASIST、TCM-ADD、Nes2Net 和一個不公開廠商的商用偵測器"
      where: "p2–3 Three levels of detector、(b)、(c)"
      result: "新增"
      note: "white-box academic detectors … black-box, commercially deployed detector (architecture and provider withheld)"
    - line: "第 8 段"
      claim: "測法是把真人錄音剪短；剪短不會增加合成痕跡，但也會減少證據"
      where: "p3"
      result: "新增"
      note: "truncating bona fide audio cannot introduce synthesis artefacts, although it also reduces phonetic coverage and available evidence"
    - line: "第 9 段"
      claim: "20 個資料集中 15 個，只看一種特徵等錯誤率就在 35% 以下"
      where: "p1 Introduction、p7 Conclusion"
      result: "新增"
      note: "In 15 out of 20 corpora, a single shortcut feature … alone reaches ≤35% EER (as low as 2.9%)"
    - line: "第 9 段"
      claim: "FakeOrReal 假聲音平均 2.3 秒、真聲音 5.2 秒"
      where: "p4 Results (a)；p12 表 S1"
      result: "正確"
      note: "fakes 2.3±0.8 s vs real 5.2±2.2 s；表 S1：5.22±2.21 vs 2.34±0.83"
    - line: "第 9 段"
      claim: "0.8 到 3.1 秒判假的規則，等錯誤率 16.1%，約分對八成四"
      where: "p1 圖 1；p4"
      result: "正確"
      note: "“if a clip lasts between 0.8 and 3.1 s, label it fake, otherwise real” … 16.1% EER; no listening is required。八成四是 100%−16.1% 的簡單換算"
    - line: "第 10 段"
      claim: "MLAAD 只看開頭空白，等錯誤率 2.9%"
      where: "p4 Results (a)；p5 表 2"
      result: "新增"
      note: "leading non-speech alone classifies MLAAD+M-AILABS at 2.9% EER, the lowest single-feature EER in the audit"
    - line: "第 10 段"
      claim: "ArA-DF-2026 真聲音被統一調音量、假聲音沒有，只看音量 27.0%"
      where: "p4 Results (a)；p7 Mitigation"
      result: "新增"
      note: "its real clips are loudness-normalised to a narrow band at −23 LUFS, its fakes are not"
    - line: "第 10 段"
      claim: "FakeOrReal 真聲音是朗讀正式文章、假聲音是日常測試句，只看文字 9.6%"
      where: "p6 The Content Shortcut；p7 表 5"
      result: "新增"
      note: "real clips are formal read prose (Warren-report-style text: oswald, quote, president) and fakes are conversational TTS test sentences (tom, want, please, yesterday)"
    - line: "第 10 段"
      claim: "全部簡單特徵合起來，4 個資料集錯誤率低於 10%，且沒用到合成相關特徵"
      where: "p6 Combining Trivial Features；p15 表 S4"
      result: "新增"
      note: "SONAR 4.2%、FakeOrReal 6.7%、DSD-Corpus 9.9%、MLAAD+M-AILABS 8.4%；without any synthesis-related feature"
    - line: "第 11 段"
      claim: "性別比例在 20 個資料集都不是捷徑"
      where: "p6 Speaker Gender；p7"
      result: "新增"
      note: "gender is not a shortcut in any of the 20 corpora: the largest class imbalance yields 44.2% EER"
    - line: "第 11 段"
      claim: "剪掉空白有幫助，平均等錯誤率 36.4% 變 43.2%，但沒清乾淨"
      where: "p4 Results；p5 表 2"
      result: "新增"
      note: "Trimming moves the mean silence-ratio EER from 36.4% to 43.2% … but a class-conditional residue survives on several corpora"
    - line: "第 12 段"
      claim: "商用偵測器測 12 個不在它訓練資料裡的資料集，每類最多 1,000 段、至少 4.5 秒，保留開頭 4、2、1.5、1 秒"
      where: "p3 (c)；p5 (c)；p14 表 S2"
      result: "新增"
      note: "up to 1000 per class, ≥4.5 s, VAD-trimmed … truncated by keeping their leading {1, . . . , 4} s；表 S2 欄位為 4s、2s、1.5 s、1s"
    - line: "第 12 段"
      claim: "CommonVoice 是民眾用一般麥克風錄的語音，最接近實際使用"
      where: "p5 (c)"
      result: "新增"
      note: "crowdsourced, consumer-microphone real speech, the closest match to production traffic"
    - line: "第 12 段"
      claim: "CommonVoice 真聲音剪成 4 秒誤判 2.1%、1 秒 20.1%"
      where: "p1、p5、p14 表 S2"
      result: "正確"
      note: "2.1% at 4 s to 20.1% at 1 s；表 S2 另列 2 秒 4.8%、1.5 秒 8.9%"
    - line: "第 12 段"
      claim: "12 個資料集的真聲音剪短後分數都往假偏；假聲音幾乎不動"
      where: "p5 (c)；p14 表 S2"
      result: "新增"
      note: "Real scores move toward “fake” under truncation in all 12 held-out corpora (mean drift of +8.7 points)；fake: mean drift of −1.2 points"
    - line: "第 13 段"
      claim: "自己訓練的偵測器在 FakeOrReal 準確率 98.5%–99.8%"
      where: "p4 (b)；p6 表 3"
      result: "新增"
      note: "reach 98.5–99.8% in-domain test accuracy"
    - line: "第 13 段"
      claim: "同資料集內，1 秒真聲音誤判從 0.1–0.3% 升到 4.2–4.8%"
      where: "p4–5 (b)；p6 表 3"
      result: "新增"
      note: "raises the in-domain false-positive rate of every model from 0.1–0.3% to 4.2–4.8%"
    - line: "第 13 段"
      claim: "換到 ASVspoof 2019 資料，準確率 67–78%，1 秒真聲音 85.5%–100% 被當假"
      where: "p5 (b)；p6 表 3"
      result: "正確"
      note: "drop to 67–78% accuracy … from 21–24% to 86–100%；表 3：AASIST 100.0、Nes2Net 92.2、TCM-ADD 85.5"
    - line: "第 13 段"
      claim: "作者認為模型認不出陌生合成痕跡時，就只剩短就是假可以靠"
      where: "p5 (b)"
      result: "新增"
      note: "In domain the effect is modest because genuine synthesis cues are available and dominate … consistent with the models falling back on the duration prior"
    - line: "第 14 段"
      claim: "長度對齊的訓練資料，1 秒誤判 6.6%；原始資料 23.4%；同樣大小對照組 25.2%"
      where: "p5 Shortcut or evidence loss?；p6 表 4"
      result: "新增"
      note: "門檻設在完整長度真聲音誤判 1%；raw 23.4±4.4、size control 25.2±9.9、duration-matched 6.6±3.1（3 種模型 × 3 次）"
    - line: "第 14 段"
      claim: "作者據此認為大部分誤判來自長度捷徑"
      where: "p5"
      result: "新增"
      note: "We therefore attribute most of the rise to the duration shortcut."
    - line: "第 14 段"
      claim: "圖：剪成 1、2、3、4 秒的誤判率"
      where: "p18 表 S8"
      result: "新增"
      note: "FoR raw all：23.4、3.0、1.3、1.0；duration-matched all：6.6、1.7、1.0、0.9"
    - line: "第 15 段"
      claim: "統一長度救不了：循環補到 6 秒讓 AASIST 1 秒誤判升到 29.7%；剪到 3 秒只是減少"
      where: "p5 Duration bias cannot simply be preprocessed away；p6 表 3"
      result: "新增"
      note: "Looping every clip to 6 s re-encodes clip length as repetition periodicity … AASIST 1 s FPR rises to 29.7%；cutting … 1.0–3.3% at 1 s"
    - line: "第 16 段"
      claim: "商用偵測器只有一個、不公開廠商；作者用「符合」的說法，沒做排除證據變少的對照"
      where: "p3 (c)；p5 (c)；p7 Conclusion"
      result: "新增"
      note: "behavior consistent with … a learned global “short⇒fake” prior；控制證據流失的實驗（表 4）只做在自己訓練的模型（p3：for the white-box detectors we control for this）"
    - line: "第 16 段"
      claim: "用 ASVspoof 2019 訓練，1 秒誤判平均 14.4%，Nes2Net 3.6%、AASIST 20.5%"
      where: "p5；p18 表 S8"
      result: "新增"
      note: "they flag 14.4% (24 models), with a strong dependence on architecture (Nes2Net 3.6%, AASIST 20.5%, TCM-ADD 19.1%)"
    - line: "第 16 段"
      claim: "表 3 每種設定只訓練一次"
      where: "p10 Reproducibility"
      result: "新增"
      note: "The white-box detectors of main-paper Table 3 are one training run per configuration with a fixed random seed"
    - line: "第 17 段"
      claim: "Resemble AI 是語音 AI 公司，官網列出深偽偵測產品和語音合成"
      where: "p1 作者單位；Resemble AI 產品頁"
      result: "新增"
      note: "產品頁列出 Resemble Detect（Detect synthetic audio, video, and images），頁面描述提供 detection, watermarking, and text-to-speech"
    - line: "第 17 段"
      claim: "論文說商用偵測器已知用了其中幾個有捷徑的資料集訓練，但沒公開是哪家"
      where: "p3 (c)"
      result: "新增"
      note: "a major provider (architecture and provider withheld). The system is known to train on several of the audited, shortcut-affected corpora"
    - line: "第 17 段"
      claim: "全文沒有利益揭露或經費說明"
      where: "全文 18 頁"
      result: "新增"
      note: "逐頁讀過並搜尋 acknowledg、fund、conflict、interest，皆無此類段落"
    - line: "第 17 段"
      claim: "第一作者也做過 MLAAD、In-The-Wild 等被檢查的資料集"
      where: "p2 Datasets；p8 參考文獻"
      result: "新增"
      note: "In-The-Wild (Müller et al. 2022)、MLAAD (Müller et al. 2024)、ReplayDF (Müller et al. 2025)"
    - line: "第 17 段"
      claim: "這不代表結果有問題，但讀的時候要知道"
      where: "—"
      result: "觀點"
      note: "本站的提醒，不是論文的說法；論文沒寫商用偵測器屬於哪家，本站不推測"
    - line: "第 18 段"
      claim: "做資料集時真假用同樣的文字、說話者、錄音設備；後製兩邊都做或都不做"
      where: "p7 Mitigation"
      result: "新增"
      note: "draw real and fake speech from the same text, speakers and recording chain … apply any post-processing … to both classes identically or not at all"
    - line: "第 18 段"
      claim: "發布前花幾分鐘檢查，把每個特徵的錯誤率寫在資料集說明"
      where: "p7 Mitigation、Conclusion"
      result: "新增"
      note: "an audit such as ours takes minutes per corpus, and the per-feature EERs of Table 1 belong on the dataset card"
    - line: "第 18 段"
      claim: "後製補救有限，要重新平衡或丟掉；FakeOrReal 要丟掉三分之二，剩下三分之一夠用"
      where: "p5、p7 Mitigation"
      result: "新增"
      note: "such corpora need to be re-balanced or discarded；a duration-matched FakeOrReal discards two thirds of the corpus. Yet the remaining third suffices"
    - line: "第 19–21 段"
      claim: "跟你有什麼關係、建議、提問"
      where: "—"
      result: "觀點"
      note: "觀點與互動，不是論文的事實；「壞人可能調整長度和音量騙過偵測器」對應 p1 attack surface"
  script_rows:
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
    - "查證時修改：第 2 句補上語音 AI 公司、「歐洲大學」改成「研究機構、大學」；第 5 句補「說話的內容」；從正文新增第 10 句。"
    - "2026-12-14 改寫成文章：讀完全文 18 頁（含附錄），補上背景（深偽詐騙損失、偵測器用在哪裡、什麼是捷徑）、研究方法（四種特徵怎麼量、兩個門檻的分類法、等錯誤率的意思、三層偵測器的測法）、更多結果（15 個資料集有捷徑、空白 2.9%、音量 27.0%、內容 9.6%、合併特徵、性別不是捷徑、剪空白只部分有效）、商用偵測器 12 個資料集的結果、自己訓練的偵測器在同資料集與換資料集的差異、長度對齊的對照實驗、作者建議，以及限制與利益關係。新增 3 張圖。"
    - "重讀全文後，講稿查證表沒有發現錯誤。第 10 句的「八成五以上」對應表 3 的 85.5%–100%；正文寫成 86–100%，是四捨五入。"
    - "primary.authors 由「Müller、Kawa 等人」補成完整 8 位作者；disclosures 補上：商用偵測器沒公開廠商、論文沒有利益揭露段落、第一作者是部分受檢資料集的作者。"
    - "arXiv 論文頁（本次讀到的版本）只列出 v1（2026-12-04），PDF 上印的是 v2、2026-12-07；兩者不一致，可能是論文頁讀到的是 v2 公布前的版本，本站以 PDF 為準。"
charts:
  - title: "真人說話剪短後，被商用偵測器誤判成假的比例"
    unit: "%"
    max: 45
    note: "一個未公開廠商的商用偵測器；每個資料集約 1,000 段真人錄音，保留開頭幾秒，用偵測器的 0.5 分界判斷。出處：論文附錄表 S2（p14）；4 秒和 1 秒的 CommonVoice 數字也在 p1、p5。"
    groups:
      - label: "CommonVoice（民眾錄音）"
        bars:
          - { label: "剪成 4 秒", value: 2.1 }
          - { label: "剪成 2 秒", value: 4.8 }
          - { label: "剪成 1.5 秒", value: 8.9 }
          - { label: "剪成 1 秒", value: 20.1 }
      - label: "EchoFake（重新播放錄製）"
        bars:
          - { label: "剪成 4 秒", value: 21.5 }
          - { label: "剪成 2 秒", value: 26.6 }
          - { label: "剪成 1.5 秒", value: 30.9 }
          - { label: "剪成 1 秒", value: 40.9 }
  - title: "FakeOrReal 資料集：真假聲音的平均長度"
    unit: "秒"
    max: 6
    note: "論文 p4（2.3±0.8 秒 vs 5.2±2.2 秒）；附錄表 S1（p12）為 2.34±0.83 與 5.22±2.21。"
    groups:
      - label: "FakeOrReal"
        bars:
          - { label: "真聲音", value: 5.2, detail: "標準差 2.2 秒" }
          - { label: "假聲音", value: 2.3, detail: "標準差 0.8 秒" }
  - title: "作者自己訓練的偵測器：真聲音剪短後被當成假的比例"
    unit: "%"
    max: 25
    note: "AASIST、TCM-ADD、Nes2Net 三種模型各訓練 3 次（共 9 個）的平均；用 FakeOrReal 訓練與測試，門檻設在完整長度真聲音誤判 1%。出處：論文附錄表 S8（p18），1 秒數字也在表 4（p6）。"
    groups:
      - label: "原始資料訓練"
        bars:
          - { label: "剪成 1 秒", value: 23.4, detail: "9 個模型範圍 17.5%–29.4%" }
          - { label: "剪成 2 秒", value: 3.0 }
          - { label: "剪成 3 秒", value: 1.3 }
          - { label: "剪成 4 秒", value: 1.0 }
      - label: "長度對齊後訓練"
        bars:
          - { label: "剪成 1 秒", value: 6.6, detail: "9 個模型範圍 3.2%–13.5%" }
          - { label: "剪成 2 秒", value: 1.7 }
          - { label: "剪成 3 秒", value: 1.0 }
          - { label: "剪成 4 秒", value: 0.9 }
quiz:
  - statement: "這些資料集的真假聲音，男女比例差很多，偵測器靠這個就能猜。"
    answer: false
    row: "性別比例在 20 個資料集都不是捷徑"
    explain: "20 個資料集裡，性別比例都不能拿來猜真假。長度、空白、音量和說話內容，才是研究找到的線索。"
    quote: "gender is not a shortcut in any of the 20 corpora"
  - statement: "同樣是真人說話，剪成 1 秒會比剪成 4 秒更容易被當成 AI。"
    answer: true
    row: "CommonVoice 真聲音剪成 4 秒誤判 2.1%、1 秒 20.1%"
    explain: "那個商用偵測器的誤判率，從 4 秒的 2.1% 升到 1 秒的 20.1%。"
    quote: "2.1% at 4 s to 20.1% at 1 s"
  - statement: "把所有聲音都補成一樣長，就能解決「短的被當成假的」這個問題。"
    answer: false
    row: "統一長度救不了：循環補到 6 秒讓 AASIST 1 秒誤判升到 29.7%；剪到 3 秒只是減少"
    explain: "用重複播放補到 6 秒，其中一個偵測器對 1 秒真聲音的誤判，反而升到 29.7%。"
    quote: "Looping every clip to 6 s re-encodes clip length as repetition periodicity"
ai_roles:
  - { task: 選題、讀論文全文、寫稿, by: AI（Claude） }
  - { task: 逐句對照原文、寫查證表, by: AI（Claude） }
  - { task: 白板畫面（程式繪製）, by: AI（Claude） }
  - { task: 改寫成文章、重新查證, by: AI（Claude） }
  - { task: 審稿、確認查證、決定發布, by: 林老師 }
corrections:
  - date: "2026-12-14"
    kind: "更正"
    where: "內文「利益關係」與來源揭露"
    before: "作者之一任職的 Resemble AI 是語音 AI 公司"
    after: "包括第一作者在內，有三位作者的單位是 Resemble AI，這是語音 AI 公司"
    what: "論文第 1 頁有三位作者標示 Resemble AI，我們只寫了一位。"
    found: "翻譯英文版時對照原文。"
  - date: "2026-12-14"
    kind: "更正"
    where: "內文「利益關係」、來源揭露與查證表"
    before: "論文說作者知道那個商用偵測器用了哪些資料集訓練"
    after: "論文說那個商用偵測器已知用了其中幾個有捷徑的資料集訓練"
    what: "論文第 3 頁寫的是 The system is known to train on several of the audited, shortcut-affected corpora，沒有說是作者知道，也只說「其中幾個」。"
    found: "翻譯英文版時對照原文。"
  - date: "2026-12-14"
    kind: "改寫"
    what: "讀完論文全文 18 頁，補上背景、方法、數字、限制和利益關係，加 3 張圖。"
---

## 發生什麼事

你傳一段只有一兩秒的語音訊息，有沒有可能被 AI 偵測器當成「假聲音」？2026 年 12 月 4 日，一篇放上 arXiv（論文預印本網站）的論文指出：很多用來訓練「深偽語音偵測器」的資料，本身就藏著和聲音真假無關的線索，偵測器可能因此學會「短的就是假的」這種偷懶規則。作者在 arXiv 頁面註明，論文已被人工智慧國際會議 AAAI 2027 接受，不過 PDF 本身沒有寫。

深偽語音，是用 AI 合成或模仿某個人的聲音。論文開頭引用的統計說，2019 年以來有紀錄的深偽詐騙損失達 21.9 億美元，光是 2025 年就有 16.5 億美元；還有詐騙集團用複製的公司董事聲音，讓銀行轉出 3,500 萬美元。所以銀行會用偵測器檢查語音驗證和客服電話，也有給一般人檢查可疑來電的工具。

偵測器是怎麼來的？研究者拿一大堆標好「真」「假」的錄音讓模型學。問題是，如果收集資料時，假聲音剛好都比較短，模型就可能只學會看長短，不必學「AI 的聲音哪裡怪」。這種和真正答案無關、卻剛好能猜對的線索，叫做「捷徑」。論文標題「Right for the Wrong Reasons」就是這個意思：答對了，但理由是錯的。

作者指出捷徑有三個壞處：拿同一批資料考試，分數很漂亮，看不出問題；換成真實世界的錄音就失靈；壞人還可以故意把假聲音補長、剪短、調音量或放慢，騙過只看這些特徵的偵測器。

## 研究怎麼做

作者來自德國研究機構 Fraunhofer AISEC、美國語音 AI 公司 Resemble AI，以及波蘭、羅馬尼亞的三所大學。他們檢查了 20 個常用的真假語音資料集，共 290 萬個音檔，其中也有中文、阿拉伯語和印地語的資料集。

每個音檔，他們量了四種「不用聽懂聲音」也能算出來的東西：長度、開頭結尾和中間有多少空白、音量（用廣播業標準的 LUFS 單位），以及說話內容——用語音辨識模型 Whisper 把每類最多 1 萬段、共 36 萬多段錄音轉成文字。

接著用最笨的分類法：只看一個數字，設兩個門檻，落在中間判成一類，外面判成另一類。評分用「等錯誤率」：把「真的判成假」和「假的判成真」調到一樣多時的錯誤率。50% 等於丟銅板，數字越低，代表這個特徵越能分出真假。

然後他們往上再測兩層：自己訓練三種學術界常用的偵測器（AASIST、TCM-ADD、Nes2Net），以及一個已經商用、但不公開是哪家公司的偵測器。測法都一樣：把「真人」錄音剪短。剪短不會讓真聲音多出 AI 合成的痕跡，所以如果誤判變多，偵測器很可能是在看長度；不過剪短也會讓可判斷的聲音變少，這點後面再談。

## 結果：不用聽也能猜對

20 個資料集裡有 15 個，只看一種特徵，等錯誤率就低於 35%。最明顯的是 FakeOrReal：假聲音平均 2.3 秒、真聲音平均 5.2 秒。只要一條規則「0.8 到 3.1 秒判假，其他判真」，等錯誤率就是 16.1%，大約分對八成四，完全不用聽。

<div data-chart-slot="1"></div>

其他特徵也一樣。MLAAD 資料集只看開頭空白多長，等錯誤率只有 2.9%。阿拉伯語資料集的真聲音被統一調過音量、假聲音沒有，只看音量就有 27.0%。說話內容更誇張：FakeOrReal 的真聲音多是朗讀正式文章，包括一份美國政府調查報告；假聲音是「請」「想要」「昨天」這類日常測試句，只看文字等錯誤率就是 9.6%。把這些簡單特徵合起來，有 4 個資料集錯誤率低於 10%，模型卻完全沒學過合成聲音長什麼樣。

也有好消息：說話者的性別比例，在 20 個資料集裡都不是捷徑。常見的補救做法「剪掉空白」有幫助，平均等錯誤率從 36.4% 升到 43.2%（越接近 50% 越難靠它作弊），但沒有清乾淨。

## 剪成 1 秒，真聲音變成「假的」

商用偵測器測了 12 個它沒拿來訓練的資料集，每個最多 1,000 段、至少 4.5 秒長的真人錄音，只留開頭 4、2、1.5、1 秒。在最接近一般人手機錄音的 CommonVoice（民眾自願錄製的語音資料）上，剪成 4 秒時，真聲音被判成假的是 2.1%；剪成 1 秒，跳到 20.1%。12 個資料集的真聲音，剪短後分數全都往「假」那邊偏；假聲音剪短，分數幾乎不動。

<div data-chart-slot="0"></div>

作者自己訓練的偵測器，在 FakeOrReal 上準確率有 98.5% 到 99.8%。真聲音剪成 1 秒，在同一個資料集裡誤判只從 0.1–0.3% 升到 4.2–4.8%；但換到沒看過的 ASVspoof 2019 資料，準確率掉到 67–78%，1 秒的真聲音有 85.5% 到 100% 被當成假的。作者認為，模型認不出陌生的合成痕跡時，就只剩「短就是假」可以靠。

那誤判變多，會不會只是因為 1 秒的證據太少？作者另外用「真假長度分布一樣」的資料重新訓練，測同樣的 1 秒片段，誤判從 23.4% 降到 6.6%；資料量相同、但保留長度差異的對照組則是 25.2%。所以作者認為，大部分誤判來自長度捷徑。

<div data-chart-slot="2"></div>

把每段錄音統一長度也救不了：循環播放補到 6 秒，偵測器反而能從「重複的節奏」看出原本很短，AASIST 的 1 秒誤判升到 29.7%；全部剪到 3 秒，只能減少，不能消除。

## 要注意的地方

第一，商用偵測器只測了一個，而且沒公開是哪一家。作者對它的說法是「行為符合」短就是假的傾向；排除「證據變少」的對照實驗，只做在自己訓練的模型上。自己訓練的模型主要只用 FakeOrReal 一個資料集；改用長度差異較小的資料集訓練，1 秒誤判平均 14.4%，而且很看模型，Nes2Net 只有 3.6%，AASIST 有 20.5%。另外，論文表 3 的每種設定只訓練了一次。

第二，利益關係。包括第一作者在內，有三位作者的單位是 Resemble AI，這是語音 AI 公司，官網列出自家的深偽偵測產品和語音合成服務。論文說那個商用偵測器已知用了其中幾個有捷徑的資料集訓練，卻沒說是誰家的；全文也沒有利益揭露或經費說明的段落。這不代表結果有問題，但讀的時候值得知道。另一方面，第一作者自己就做過 MLAAD、In-The-Wild 等幾個被檢查的資料集，等於連自己的資料也一起挑毛病。

## 作者的建議

做資料集時，真假聲音盡量用同樣的文字、同樣的說話者、同樣的錄音設備；調音量、剪空白這些後製，要兩邊都做或都不做。發布前花幾分鐘做這種檢查，把每個特徵的錯誤率寫在資料集說明裡。已經有問題的資料集，靠後製補救效果有限，要重新平衡，甚至整個丟掉。以 FakeOrReal 為例，要讓真假長度一致得丟掉三分之二的資料，但剩下的三分之一，就足以訓練出好用的偵測器。

## 跟你有什麼關係

偵測器說「這是 AI 假聲音」，不一定就是假的；尤其是只有一兩秒的語音訊息，更別急著下結論。反過來，偵測器說是真的，也可能是被調整過長度或音量的假聲音騙了。遇到可疑的聲音，最可靠的還是回頭確認來源，例如直接打電話給本人。

如果你以後自己訓練 AI 模型，也可以先問一句：我的資料裡，有沒有「不用學會也能猜對」的線索？

你覺得一段語音至少要多長，才適合交給偵測器判斷？
