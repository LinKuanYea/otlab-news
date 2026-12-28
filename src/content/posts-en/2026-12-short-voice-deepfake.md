---
title: Too short, so it must be a fake AI voice?
type: 科普
date: 2026-12-14
translated_on: '2026-12-14'
summary: A study checked 20 fake-voice datasets. In many of them, real and fake voices were already different in length, silence, loudness and what was said. Just looking at length could sort more than 80% of clips correctly. When real human speech was cut to 1 second, one commercial detector wrongly called it fake 20.1% of the time, up from 2.1%.
tags:
- Deepfakes
- AI detection
video_differs: []
primary:
  title: 'Right for the Wrong Reasons: Trivial Shortcuts in Audio Deepfake Datasets'
  authors: Nicolas M. Müller, Piotr Kawa, Horia Cucu, Dan Oneaţă, Adriana Stan, Aditya Tirumala Bukkapatnam, Piotr Syga, Pascal Debus
  id: arXiv:2612.07089
  url: https://arxiv.org/abs/2612.07089
  published: "2026-12-04 (v1); we read v2 (the PDF is dated 2026-12-07)"
  status: The authors note on the arXiv page that it was accepted to AAAI 2027; the PDF itself does not say so
  disclosures:
  - Three of the authors, including the first author, work at Resemble AI (a voice AI company in the US). The company website lists its own deepfake detection product (Resemble Detect) and voice synthesis services.
  - The paper does not say which company makes the commercial detector it tested. The paper says the detector is known to have been trained on several of the checked datasets that have shortcuts.
  - The paper has no section on conflicts of interest, funding sources or acknowledgements (all 18 pages checked).
  - 'The first author, Müller, is also an author of three of the checked datasets: In-The-Wild, MLAAD and ReplayDF (see the paper''s references).'
sources:
- title: arXiv:2612.07089 paper page and full-text PDF (v2, 18 pages)
  url: https://arxiv.org/abs/2612.07089
  kind: 論文
  license: Not confirmed; this site only cites claims and numbers, and draws all charts itself
- title: Resemble AI products overview page
  url: https://resemble.ai/products
  kind: 其他
  license: Not confirmed
  note: Used only to confirm that this company sells deepfake detection products and voice synthesis. It does not mean that the commercial detector tested in the paper is theirs.
verification:
  checked_on: '2026-12-14'
  method: Downloaded the full-text PDF (v2) from Google Drive, turned it into text with pdftotext and read every page. Checked every paragraph of the article and every line of the script against page numbers and tables in the original. Also read the arXiv paper page to confirm the release date and the conference acceptance note, and read the Resemble AI products page to confirm what the company does.
  read: 'All 18 pages: main text and references p1–9, appendix p10–18 (Figures S1–S3, Tables S1–S9).'
  reviewed_by: Lin
  rows:
  - line: 第 1 段
    claim: A paper posted on arXiv on December 4, 2026
    where: arXiv paper page
    result: 正確
    note: v1 Submitted 4 Dec 2026
  - line: 第 1 段
    claim: A lot of the data used to train deepfake voice detectors hides clues that have nothing to do with real or fake, so detectors may learn the lazy rule “short means fake”
    where: p1 Abstract, Introduction
    result: 正確
    note: 'shortcuts: superficial properties … differ … for reasons of data collection; global “short⇒fake” prior'
  - line: 第 1 段
    claim: The authors note on the arXiv page that the paper was accepted to AAAI 2027; the PDF itself does not say this
    where: arXiv paper page, Comments; full PDF
    result: 正確
    note: 'Comments: Accepted to AAAI 2027; the word AAAI does not appear anywhere in the PDF'
  - line: 第 2 段
    claim: Documented deepfake fraud has caused $2.19 billion in losses since 2019, and $1.65 billion in 2025 alone
    where: p1 Introduction
    result: 新增
    note: $2.19 billion in losses since 2019, $1.65 billion in 2025 alone (the paper cites Surfshark Research 2026)
  - line: 第 2 段
    claim: Scammers used the cloned voice of a company director, and a bank moved out $35 million
    where: p1 Introduction
    result: 新增
    note: a bank heist in which a cloned director’s voice authorised $35 million in transfers (the paper cites Forbes 2021)
  - line: 第 2 段
    claim: Banks use detectors to check voice-authentication and customer service calls, and there are tools for ordinary people to check suspicious calls
    where: p1 Introduction
    result: 新增
    note: banks screen voice-authentication and call-centre audio, and consumer tools vet suspicious calls
  - line: 第 3 段
    claim: Detectors learn from recordings labelled real or fake; a shortcut is a clue that has nothing to do with the real answer but happens to give the right guess
    where: p1 Abstract, Introduction
    result: 新增
    note: trained on public corpora of real and synthetic audio; trivial, label-correlated features that have nothing to do with speech synthesis
  - line: 第 3 段
    claim: What the title “Right for the Wrong Reasons” means
    where: p1 title
    result: 觀點
    note: A plain-language explanation of the title
  - line: 第 4 段
    claim: 'Three problems with shortcuts: tests on the same data cannot show them; detectors fail on real-world recordings; bad actors can make clips longer, cut them shorter, change their volume or slow them down to fool detectors'
    where: p1 Introduction
    result: 新增
    note: 'invisible to standard evaluation; do not transfer; attack surface: pads, trims, re-gains or slows a clip'
  - line: 第 5 段
    claim: The authors come from Fraunhofer AISEC (Germany), Resemble AI (US) and three universities in Poland and Romania
    where: p1 author affiliations
    result: 新增
    note: Fraunhofer AISEC, Germany; Resemble AI, USA; Wrocław University of Science and Technology, Poland; NUST POLITEHNICA Bucharest, Romania; Technical University of Cluj-Napoca, Romania
  - line: 第 5 段
    claim: They checked 20 datasets with 2.9 million audio files, including Chinese, Arabic and Hindi datasets
    where: p1 Abstract, p2 Datasets, p3
    result: 正確
    note: 20 widely used corpora (2.9M files); CFAD (Mandarin), ArA-DF-2026 (Arabic), HAV-DF (Hindi)
  - line: 第 6 段
    claim: They measured length, silence, loudness (LUFS) and what is said
    where: p3 Methodology (a)
    result: 新增
    note: duration; leading, trailing and total silence via WebRTC VAD; integrated loudness (LUFS, ITU-R BS.1770); transcripts
  - line: 第 6 段
    claim: Whisper turned up to 10,000 clips per class, more than 360,000 clips in total, into text
    where: p3 Methodology (a)
    result: 新增
    note: up to 10,000 clips per class and corpus (364,377 clips total with Whisper large-v3-turbo)
  - line: 第 7 段
    claim: 'The simplest possible way to sort clips: look at only one number and set two limits'
    where: p3 Eq. (1)
    result: 新增
    note: two thresholds a < b, one class inside, the other outside
  - line: 第 7 段
    claim: What the equal error rate means; 50% is the same as tossing a coin, and a lower number means the feature tells real from fake better
    where: p3
    result: 新增
    note: the error at the operating point where false positives and false negatives are equally frequent … An EER of 50% means the feature is unexploitable
  - line: 第 8 段
    claim: They also tested AASIST, TCM-ADD and Nes2Net, which they trained themselves, and a commercial detector whose company they did not name
    where: p2–3 Three levels of detector, (b), (c)
    result: 新增
    note: white-box academic detectors … black-box, commercially deployed detector (architecture and provider withheld)
  - line: 第 8 段
    claim: The test was to cut real human recordings shorter; cutting adds no marks of AI synthesis, but it also leaves less sound to judge
    where: p3
    result: 新增
    note: truncating bona fide audio cannot introduce synthesis artefacts, although it also reduces phonetic coverage and available evidence
  - line: 第 9 段
    claim: In 15 of the 20 datasets, one feature alone gives an equal error rate below 35%
    where: p1 Introduction, p7 Conclusion
    result: 新增
    note: In 15 out of 20 corpora, a single shortcut feature … alone reaches ≤35% EER (as low as 2.9%)
  - line: 第 9 段
    claim: In FakeOrReal, fake voices are 2.3 seconds long on average and real voices 5.2 seconds
    where: p4 Results (a); p12 Table S1
    result: 正確
    note: 'fakes 2.3±0.8 s vs real 5.2±2.2 s; Table S1: 5.22±2.21 vs 2.34±0.83'
  - line: 第 9 段
    claim: The rule “if a clip lasts between 0.8 and 3.1 s, label it fake” has an equal error rate of 16.1%, so it sorts about 84% correctly
    where: p1 Figure 1; p4
    result: 正確
    note: “if a clip lasts between 0.8 and 3.1 s, label it fake, otherwise real” … 16.1% EER; no listening is required. “About 84%” is the simple calculation 100% − 16.1%
  - line: 第 10 段
    claim: In MLAAD, the length of the silence at the start alone gives an equal error rate of 2.9%
    where: p4 Results (a); p5 Table 2
    result: 新增
    note: leading non-speech alone classifies MLAAD+M-AILABS at 2.9% EER, the lowest single-feature EER in the audit
  - line: 第 10 段
    claim: In an Arabic dataset (ArA-DF-2026), real voices were set to the same loudness but fake voices were not; loudness alone gives 27.0%
    where: p4 Results (a); p7 Mitigation
    result: 新增
    note: its real clips are loudness-normalised to a narrow band at −23 LUFS, its fakes are not
  - line: 第 10 段
    claim: In FakeOrReal, real voices read formal texts aloud and fake voices are everyday test sentences; the text alone gives 9.6%
    where: p6 The Content Shortcut; p7 Table 5
    result: 新增
    note: 'real clips are formal read prose (Warren-report-style text: oswald, quote, president) and fakes are conversational TTS test sentences (tom, want, please, yesterday)'
  - line: 第 10 段
    claim: With all the simple features combined, 4 datasets have error rates below 10%, with no synthesis-related feature
    where: p6 Combining Trivial Features; p15 Table S4
    result: 新增
    note: SONAR 4.2%, FakeOrReal 6.7%, DSD-Corpus 9.9%, MLAAD+M-AILABS 8.4%; without any synthesis-related feature
  - line: 第 11 段
    claim: The share of male and female speakers is not a shortcut in any of the 20 datasets
    where: p6 Speaker Gender; p7
    result: 新增
    note: 'gender is not a shortcut in any of the 20 corpora: the largest class imbalance yields 44.2% EER'
  - line: 第 11 段
    claim: Trimming the silence helps (the average equal error rate goes from 36.4% to 43.2%), but it does not remove the problem completely
    where: p4 Results; p5 Table 2
    result: 新增
    note: Trimming moves the mean silence-ratio EER from 36.4% to 43.2% … but a class-conditional residue survives on several corpora
  - line: 第 12 段
    claim: 'The commercial detector was tested on 12 datasets it was not trained on: up to 1,000 real recordings each, at least 4.5 seconds long, keeping only the first 4, 2, 1.5 or 1 seconds'
    where: p3 (c); p5 (c); p14 Table S2
    result: 新增
    note: up to 1000 per class, ≥4.5 s, VAD-trimmed … truncated by keeping their leading {1, . . . , 4} s; the columns of Table S2 are 4s, 2s, 1.5 s, 1s
  - line: 第 12 段
    claim: CommonVoice is speech recorded by volunteers from the public and is the closest to ordinary people's phone recordings
    where: p5 (c)
    result: 新增
    note: crowdsourced, consumer-microphone real speech, the closest match to production traffic
  - line: 第 12 段
    claim: 'CommonVoice real voices cut to 4 seconds: 2.1% judged fake; cut to 1 second: 20.1%'
    where: p1, p5, p14 Table S2
    result: 正確
    note: 2.1% at 4 s to 20.1% at 1 s; Table S2 also lists 4.8% at 2 s and 8.9% at 1.5 s
  - line: 第 12 段
    claim: In all 12 datasets, the scores of real voices moved toward “fake” after cutting; the scores of fake voices hardly moved
    where: p5 (c); p14 Table S2
    result: 新增
    note: 'Real scores move toward “fake” under truncation in all 12 held-out corpora (mean drift of +8.7 points); fake: mean drift of −1.2 points'
  - line: 第 13 段
    claim: The detectors the authors trained reach 98.5% to 99.8% accuracy on FakeOrReal
    where: p4 (b); p6 Table 3
    result: 新增
    note: reach 98.5–99.8% in-domain test accuracy
  - line: 第 13 段
    claim: On the same dataset, mistakes on 1-second real voices only rise from 0.1–0.3% to 4.2–4.8%
    where: p4–5 (b); p6 Table 3
    result: 新增
    note: raises the in-domain false-positive rate of every model from 0.1–0.3% to 4.2–4.8%
  - line: 第 13 段
    claim: On ASVspoof 2019 data, accuracy falls to 67–78%, and 85.5% to 100% of 1-second real voices are judged fake
    where: p5 (b); p6 Table 3
    result: 正確
    note: 'drop to 67–78% accuracy … from 21–24% to 86–100%; Table 3: AASIST 100.0, Nes2Net 92.2, TCM-ADD 85.5'
  - line: 第 13 段
    claim: The authors think that when a model cannot recognize unfamiliar marks of synthesis, “short means fake” is the only thing left to rely on
    where: p5 (b)
    result: 新增
    note: In domain the effect is modest because genuine synthesis cues are available and dominate … consistent with the models falling back on the duration prior
  - line: 第 14 段
    claim: Trained on length-matched data, 6.6% of 1-second real voices are judged fake; original data 23.4%; a comparison group of the same size 25.2%
    where: p5 Shortcut or evidence loss?; p6 Table 4
    result: 新增
    note: The threshold is set so that 1% of full-length real voices are judged fake; raw 23.4±4.4, size control 25.2±9.9, duration-matched 6.6±3.1 (3 models × 3 runs)
  - line: 第 14 段
    claim: So the authors think most of the mistakes come from the length shortcut
    where: p5
    result: 新增
    note: We therefore attribute most of the rise to the duration shortcut.
  - line: 第 14 段
    claim: 'Chart: share judged fake when cut to 1, 2, 3 and 4 seconds'
    where: p18 Table S8
    result: 新增
    note: 'FoR raw all: 23.4, 3.0, 1.3, 1.0; duration-matched all: 6.6, 1.7, 1.0, 0.9'
  - line: 第 15 段
    claim: 'Making all clips the same length does not fix it: looping to 6 seconds raises AASIST''s 1-second mistakes to 29.7%; cutting to 3 seconds only makes the problem smaller'
    where: p5 Duration bias cannot simply be preprocessed away; p6 Table 3
    result: 新增
    note: Looping every clip to 6 s re-encodes clip length as repetition periodicity … AASIST 1 s FPR rises to 29.7%; cutting … 1.0–3.3% at 1 s
  - line: 第 16 段
    claim: Only one commercial detector, and its company is not named; the authors only say its behavior is “consistent with” the tendency, and the control for less evidence was not done on it
    where: p3 (c); p5 (c); p7 Conclusion
    result: 新增
    note: 'behavior consistent with … a learned global “short⇒fake” prior; the experiment that controls for evidence loss (Table 4) was only done on the authors'' own models (p3: for the white-box detectors we control for this)'
  - line: 第 16 段
    claim: Trained on ASVspoof 2019, the 1-second mistake rate is 14.4% on average; Nes2Net 3.6%, AASIST 20.5%
    where: p5; p18 Table S8
    result: 新增
    note: they flag 14.4% (24 models), with a strong dependence on architecture (Nes2Net 3.6%, AASIST 20.5%, TCM-ADD 19.1%)
  - line: 第 16 段
    claim: Each setting in Table 3 was trained only once
    where: p10 Reproducibility
    result: 新增
    note: The white-box detectors of main-paper Table 3 are one training run per configuration with a fixed random seed
  - line: 第 17 段
    claim: Resemble AI is a voice AI company; its website lists deepfake detection products and voice synthesis services
    where: p1 author affiliations; Resemble AI products page
    result: 新增
    note: The products page lists Resemble Detect (Detect synthetic audio, video, and images); the page description says it provides detection, watermarking, and text-to-speech
  - line: 第 17 段
    claim: The paper says the commercial detector is known to have been trained on several of the checked datasets that have shortcuts, but it does not say whose detector it is
    where: p3 (c)
    result: 新增
    note: a major provider (architecture and provider withheld). The system is known to train on several of the audited, shortcut-affected corpora
  - line: 第 17 段
    claim: The paper has no section on conflicts of interest or funding
    where: All 18 pages
    result: 新增
    note: Read page by page and searched for acknowledg, fund, conflict and interest; there is no such section
  - line: 第 17 段
    claim: The first author also made several of the checked datasets, such as MLAAD and In-The-Wild
    where: p2 Datasets; p8 References
    result: 新增
    note: In-The-Wild (Müller et al. 2022), MLAAD (Müller et al. 2024), ReplayDF (Müller et al. 2025)
  - line: 第 17 段
    claim: This does not mean there is a problem with the results, but it is worth knowing when you read it
    where: —
    result: 觀點
    note: This is this site's reminder, not a claim in the paper; the paper does not say whose the commercial detector is, and this site does not guess
  - line: 第 18 段
    claim: When making a dataset, use the same text, speakers and recording equipment for real and fake voices; do post-processing to both sides or to neither
    where: p7 Mitigation
    result: 新增
    note: draw real and fake speech from the same text, speakers and recording chain … apply any post-processing … to both classes identically or not at all
  - line: 第 18 段
    claim: Spend a few minutes on this check before release, and write the error rate of each feature in the dataset's description
    where: p7 Mitigation, Conclusion
    result: 新增
    note: an audit such as ours takes minutes per corpus, and the per-feature EERs of Table 1 belong on the dataset card
  - line: 第 18 段
    claim: Fixing with post-processing works poorly, so datasets need to be re-balanced or thrown away; FakeOrReal must lose two thirds of its data, and the remaining third is enough
    where: p5, p7 Mitigation
    result: 新增
    note: such corpora need to be re-balanced or discarded; a duration-matched FakeOrReal discards two thirds of the corpus. Yet the remaining third suffices
  - line: 第 19–21 段
    claim: What this means for you, advice, and a question for readers
    where: —
    result: 觀點
    note: Opinion and interaction, not facts from the paper; “bad actors may change the length or loudness to fool a detector” matches the attack surface on p1
  script_rows: []
  notes:
  - 'Changes made during checking: line 2 now also mentions the voice AI company, and "European universities" became "research institutes and universities"; line 5 now adds "what is said"; line 10 was added from the main text.'
  - '2026-12-14, rewritten as an article: read all 18 pages (including the appendix). Added background (deepfake fraud losses, where detectors are used, what a shortcut is), the method (how the four features were measured, the two-threshold classifier, what the equal error rate means, how the three levels of detectors were tested), more results (15 datasets with shortcuts, silence 2.9%, loudness 27.0%, content 9.6%, combined features, gender is not a shortcut, trimming silence only partly works), the commercial detector''s results on 12 datasets, the difference between same-dataset and new-dataset tests for the authors'' own detectors, the length-matched control experiment, the authors'' advice, and the limits and conflicts of interest. Added 3 charts.'
  - After re-reading the full text, no errors were found in the check table for the script. "85% or more" in line 10 matches 85.5%–100% in Table 3; the main text of the paper writes 86–100%, which is rounding.
  - primary.authors was expanded from "Müller, Kawa et al." to all 8 authors. The disclosures now also say that the company behind the commercial detector is not named, that the paper has no conflict-of-interest section, and that the first author made some of the checked datasets.
  - The arXiv paper page (the copy read this time) lists only v1 (2026-12-04), but the PDF is marked v2, 2026-12-07. The two do not match; the page read may have been a copy from before v2 came out. This site goes by the PDF.
charts:
- title: Real human speech judged fake by a commercial detector after cutting
  unit: '%'
  max: 45
  note: 'One commercial detector from a company that is not named. For each dataset, about 1,000 real human recordings; only the first few seconds were kept, and the detector''s 0.5 cutoff was used to decide. Source: paper appendix Table S2 (p14); the CommonVoice numbers for 4 seconds and 1 second are also on p1 and p5.'
  groups:
  - label: CommonVoice (recorded by the public)
    bars:
    - label: Cut to 4 s
      value: 2.1
    - label: Cut to 2 s
      value: 4.8
    - label: Cut to 1.5 s
      value: 8.9
    - label: Cut to 1 s
      value: 20.1
  - label: EchoFake (played back and recorded again)
    bars:
    - label: Cut to 4 s
      value: 21.5
    - label: Cut to 2 s
      value: 26.6
    - label: Cut to 1.5 s
      value: 30.9
    - label: Cut to 1 s
      value: 40.9
- title: 'FakeOrReal dataset: average length of real and fake voices'
  unit: seconds
  max: 6
  note: Paper p4 (2.3±0.8 seconds vs 5.2±2.2 seconds); appendix Table S1 (p12) gives 2.34±0.83 and 5.22±2.21.
  groups:
  - label: FakeOrReal
    bars:
    - label: Real voices
      value: 5.2
      detail: Standard deviation 2.2 seconds
    - label: Fake voices
      value: 2.3
      detail: Standard deviation 0.8 seconds
- title: 'Detectors the authors trained: real voices judged fake after cutting'
  unit: '%'
  max: 25
  note: 'Average of three models, AASIST, TCM-ADD and Nes2Net, each trained 3 times (9 models in total). Trained and tested on FakeOrReal; the threshold was set so that 1% of full-length real voices are judged fake. Source: paper appendix Table S8 (p18); the 1-second numbers are also in Table 4 (p6).'
  groups:
  - label: Trained on the original data
    bars:
    - label: Cut to 1 s
      value: 23.4
      detail: 'Range across the 9 models: 17.5%–29.4%'
    - label: Cut to 2 s
      value: 3.0
    - label: Cut to 3 s
      value: 1.3
    - label: Cut to 4 s
      value: 1.0
  - label: Trained after matching lengths
    bars:
    - label: Cut to 1 s
      value: 6.6
      detail: 'Range across the 9 models: 3.2%–13.5%'
    - label: Cut to 2 s
      value: 1.7
    - label: Cut to 3 s
      value: 1.0
    - label: Cut to 4 s
      value: 0.9
quiz:
  - statement: "In these datasets, real and fake voices have very different shares of men and women, so a detector can guess from that."
    answer: false
    row: "The share of male and female speakers is not a shortcut in any of the 20 datasets"
    explain: "In all 20 datasets, gender does not help to guess. The clues the study found were length, silence, loudness and what is said."
    quote: "gender is not a shortcut in any of the 20 corpora"
  - statement: "A real human voice cut to 1 second is more likely to be called AI than one cut to 4 seconds."
    answer: true
    row: "CommonVoice real voices cut to 4 seconds: 2.1% judged fake; cut to 1 second: 20.1%"
    explain: "For the commercial detector in the study, the mistake rate went from 2.1% at 4 seconds to 20.1% at 1 second."
    quote: "2.1% at 4 s to 20.1% at 1 s"
  - statement: "If you make all clips the same length, the \"short means fake\" problem is solved."
    answer: false
    row: "Making all clips the same length does not fix it: looping to 6 seconds raises AASIST's 1-second mistakes to 29.7%; cutting to 3 seconds only makes the problem smaller"
    explain: "When clips were repeated until they were 6 seconds long, one detector got worse. It called 29.7% of real 1-second voices fake."
    quote: "Looping every clip to 6 s re-encodes clip length as repetition periodicity"
ai_roles:
- task: Choosing the topic, reading the full paper, writing the script
  by: AI (Claude)
- task: Checking the script line by line against the original, writing the check table
  by: AI (Claude)
- task: Whiteboard visuals (drawn with code)
  by: AI (Claude)
- task: Rewriting it as an article, checking it again
  by: AI (Claude)
- task: Reviewing the draft, confirming the checks, deciding to publish
  by: Lin
- task: Translating the post into English (text, tables, charts)
  by: AI (Claude); reviewed by Lin
corrections: []
---

## What happened

You send a voice message that is only a second or two long. Could an AI detector call it a "fake voice"? On December 4, 2026, a paper was posted on arXiv (a website for preprints, papers that other experts have not checked yet). The paper says that much of the data used to train "deepfake voice detectors" has hidden clues. These clues have nothing to do with whether a voice is real or fake. Because of this, detectors may learn a lazy rule: "short means fake." The authors note on the arXiv page that the paper has been accepted to AAAI 2027, an international AI conference. But the PDF itself does not say this.

A deepfake voice is a voice that AI makes or copies to sound like a certain person. The paper starts with some numbers. Since 2019, documented (recorded) deepfake fraud has caused $2.19 billion in losses, and $1.65 billion in 2025 alone. In one case, scammers used the cloned (copied) voice of a company director, and a bank moved out $35 million. So banks use detectors to check voice authentication (proving who you are with your voice) and customer service calls. There are also tools that help ordinary people check suspicious calls.

How are detectors made? Researchers give a model a large number of recordings, each labelled "real" or "fake," and the model learns from them. Here is the problem. When the data was collected, the fake voices might all happen to be shorter. Then the model may only learn to look at length. It never needs to learn what is strange about AI voices. A clue like this has nothing to do with the real answer, but it happens to give the right guess. It is called a "shortcut." That is what the paper's title, "Right for the Wrong Reasons," means: the answer is right, but the reason is wrong.

The authors point out three problems with shortcuts. First, if you test a detector on the same kind of data, the score looks great, so you cannot see the problem. Second, the detector fails on real-world recordings. Third, bad actors can make a fake voice longer, cut it shorter, change its volume or slow it down on purpose. This can fool a detector that only looks at these features.

## How the study worked

The authors come from Fraunhofer AISEC, a research institute in Germany; Resemble AI, a voice AI company in the US; and three universities in Poland and Romania. They checked 20 commonly used datasets (large collections of data) of real and fake speech. Together they hold 2.9 million audio files. Some of the datasets are in Chinese, Arabic and Hindi.

For each audio file, they measured four things that can be worked out without "understanding" the sound. The first is its length. The second is how much silence there is at the start, at the end and in the middle. The third is its loudness (in LUFS, the standard loudness unit in broadcasting). The fourth is what is said. For what is said, they used Whisper, a speech recognition model (a program that turns speech into text). It turned up to 10,000 clips per class (real or fake), more than 360,000 clips in total, into text.

Next, they used the simplest possible way to sort clips. It looks at only one number and sets two thresholds (limits). Clips between the two thresholds go into one class, and clips outside them go into the other. To score it, they used the "equal error rate" (EER). Imagine you adjust the thresholds until "real judged as fake" and "fake judged as real" happen equally often. The error rate at that point is the equal error rate. 50% is the same as tossing a coin. The lower the number, the better this one feature can tell real from fake.

Then they tested two more levels. First, they trained three detectors that are common in research (AASIST, TCM-ADD and Nes2Net) themselves. Second, they tested a commercial detector (one that a company already sells and uses), but they did not say which company makes it. The test was the same for both: cut "real" human recordings shorter. Cutting does not add any marks of AI synthesis (making a voice with AI) to a real voice. So if there are more mistakes, the detector is probably looking at length. But cutting also leaves less sound to judge from. We will come back to this later.

## Results: right guesses without listening

In 15 of the 20 datasets, just one feature gave an equal error rate below 35%. The clearest case is FakeOrReal. Its fake voices are 2.3 seconds long on average, and its real voices are 5.2 seconds. One rule is enough: "if a clip lasts between 0.8 and 3.1 s, label it fake, otherwise real." This rule has an equal error rate of 16.1%. So it sorts about 84% of clips correctly, with no listening at all.

<div data-chart-slot="1"></div>

Other features work too. In the MLAAD dataset, the length of the silence at the start gives an equal error rate of only 2.9%. In an Arabic dataset, the real voices were all set to the same loudness, but the fake voices were not. Loudness alone gives 27.0% there. What is said works even better. In FakeOrReal, most real voices are people reading formal texts aloud, including a US government investigation report. The fake voices are everyday test sentences with words like "please," "want" and "yesterday." The text alone gives an equal error rate of 9.6%. When these simple features were combined, 4 datasets had error rates below 10%. Yet the model had never learned what synthetic (AI-made) voices sound like.

There is also some good news. The share of male and female speakers was not a shortcut in any of the 20 datasets. A common fix, "trimming the silence," does help. It raised the average equal error rate from 36.4% to 43.2%. (The closer it gets to 50%, the harder it is to cheat with this feature.) But it did not remove the problem completely.

## Cut to 1 second, a real voice becomes "fake"

The commercial detector was tested on 12 datasets that it was not trained on. From each one, the authors took up to 1,000 real human recordings, each at least 4.5 seconds long. They kept only the first 4, 2, 1.5 or 1 seconds. CommonVoice is a collection of speech recorded by volunteers from the public. It is the closest to the phone recordings of ordinary people. On CommonVoice, when real voices were cut to 4 seconds, 2.1% of them were judged fake. When they were cut to 1 second, this jumped to 20.1%. In all 12 datasets, the detector's scores for real voices moved toward "fake" after cutting. When fake voices were cut, their scores hardly moved.

<div data-chart-slot="0"></div>

The detectors that the authors trained themselves reached 98.5% to 99.8% accuracy on FakeOrReal. When real voices were cut to 1 second, mistakes on the same dataset only rose from 0.1–0.3% to 4.2–4.8%. But on ASVspoof 2019, data the detectors had never seen, accuracy fell to 67–78%. And 85.5% to 100% of the 1-second real voices were judged fake. The authors think that when a model cannot recognize unfamiliar marks of synthesis, "short means fake" is the only thing left to rely on.

But maybe there are more mistakes simply because 1 second gives too little evidence? To check, the authors trained the detectors again on data where real and fake voices had the same mix of lengths. They tested the same 1-second clips. Mistakes fell from 23.4% to 6.6%. A comparison group had the same amount of data but kept the length difference. Its result was 25.2%. So the authors think most of the mistakes come from the length shortcut.

<div data-chart-slot="2"></div>

Making every recording the same length does not fix it either. Some clips were looped (played again and again) until they reached 6 seconds. Then the detector could tell from the "repeating rhythm" that a clip was short to begin with. AASIST's mistakes on 1-second clips rose to 29.7%. When all clips were cut to 3 seconds, the problem only got smaller. It did not go away.

## Things to keep in mind

First, only one commercial detector was tested, and the paper does not say which company makes it. The authors only say that its behavior is "consistent with" a "short means fake" tendency. The control experiment (a comparison test) that rules out "less evidence" was only done on the models they trained themselves. Those models were mainly trained on just one dataset, FakeOrReal. When they were trained instead on a dataset with a smaller length difference, the mistake rate on 1-second clips was 14.4% on average. It also depended a lot on the model: Nes2Net had only 3.6%, but AASIST had 20.5%. Also, each setting in Table 3 of the paper was trained only once.

Second, conflicts of interest (when someone's own business could affect their work). Three of the authors, including the first author, work at Resemble AI, a voice AI company. Its website lists its own deepfake detection products and voice synthesis services. The paper says the commercial detector "is known to train on several of the audited, shortcut-affected corpora" (it was trained on several of the checked datasets that have shortcuts). But it does not say whose detector it is. The paper also has no section on conflicts of interest or funding. This does not mean there is a problem with the results, but it is worth knowing when you read it. On the other hand, the first author made several of the checked datasets, such as MLAAD and In-The-Wild. So the first author is also finding problems in their own data.

## The authors' advice

When making a dataset, real and fake voices should use the same text, the same speakers and the same recording equipment where possible. Post-processing (changes made after recording), such as adjusting loudness or trimming silence, should be done to both sides or to neither. Before release, spend a few minutes running this kind of check. Then write the error rate of each feature in the dataset's description. For datasets that already have problems, fixing them with post-processing does not work well. They need to be re-balanced (changed so that real and fake clips match), or even thrown away completely. Take FakeOrReal as an example. To give real and fake voices the same lengths, two thirds of the data must be thrown away. But the remaining third is enough to train a useful detector.

## What this means for you

If a detector says "this is a fake AI voice," the voice is not always fake. Don't decide too quickly, especially with voice messages that are only a second or two long. On the other hand, a detector may say a voice is real when it is not. It may have been fooled by a fake voice whose length or loudness was changed. When you hear a suspicious voice, the most reliable step is still to check where it came from, for example by calling the person directly.

If you train your own AI model someday, you can first ask: "Does my data have clues that let a model guess right without really learning?"

How long do you think a voice clip should be, at least, before it is given to a detector to judge?
