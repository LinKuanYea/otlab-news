---
title: How much electricity does it take to ask ChatGPT one question?
type: 時事
date: 2026-12-14
summary: OpenAI published a report on the electricity and water used to answer questions. For a typical question, the median electricity use is about 0.33 watt-hours, but the average is 2.9 watt-hours, nearly nine times as much. The reason is a small number of long, hard jobs. Much more water is used to make the electricity than at the data centers themselves. Training, making hardware and building data centers were not counted, and the results were not independently checked.
tags:
- AI energy use
- Environment
primary:
  title: Inference Water and Energy Use
  authors: OpenAI
  url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
  published: '2026-12-09'
  status: Calculated and published by the company itself. One outside researcher read a draft of the research method but did not get the data or code, and the results were not independently checked (report p10).
  disclosures:
  - The report was written by OpenAI, and the numbers were calculated by OpenAI itself.
  - The outside reviewer who read the method draft, Dr. John Bistline, is the head of science at the company Watershed. Bistline did not get the underlying data or code (report p10).
sources:
- title: 'OpenAI: How much water and electricity does AI use? (explainer page)'
  url: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
  kind: 官方
  license: Not confirmed; we only quote claims and numbers, and we drew all charts ourselves
- title: 'OpenAI report (PDF): Inference Water and Energy Use'
  url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
  kind: 官方
  license: Not confirmed; we only quote claims and numbers, and we drew all charts ourselves
- title: "How People Use ChatGPT (a study of ChatGPT use by OpenAI and university researchers, NBER Working Paper 34255)"
  url: https://www.nber.org/papers/w34255
  kind: 論文
  license: "Not confirmed; we only quote numbers"
  note: "Used only for the starting number of questions per day in the calculator"
- title: "Liberty Times / CNA news report on summer electricity prices for homes (in Chinese)"
  url: https://ec.ltn.com.tw/article/breakingnews/5432329
  kind: 新聞
  license: "Not confirmed; we only quote numbers"
  note: "Quotes Taipower’s 2025 average electricity use per home; used only in the calculator"
verification:
  checked_on: '2026-12-14'
  method: Read the report PDF and the explainer page with a web page tool (WebFetch). The tool does not give the full text word for word. Instead, we got a page-by-page summary of every page, and then asked for short original quotes with page numbers about the method, the results, what was left out and the outside review. Every number and claim in the article was matched to a page of the report or a part of the explainer page.
  read: 'Page-by-page summaries of all 18 pages of the report. For the main text (p1–14), we also got short original quotes (with page numbers) related to the article. Appendix A (p15–17, how indirect water factors were worked out for each US power-grid region) and the references on p18: summaries only; the article does not use them. For the explainer page: a summary of the whole page and short original quotes. The PDF file itself was not downloaded, so the full text was not read word for word.'
  reviewed_by: Lin
  rows:
  - line: 第 1 段
    claim: 'Different studies give very different estimates because they measure different things: some count only on-site water, some also count the water used to make electricity'
    where: Explainer page, opening
    result: 新增
    note: 'Explainer page: "different studies measure different things"; some count only direct water use, some also count indirect water use'
  - line: 第 2 段
    claim: On December 9, 2026, OpenAI published the report Inference Water and Energy Use, estimating the electricity and water ChatGPT and Codex use to answer one question
    where: Report p1; explainer page
    result: 正確
    note: Report p1 is dated "December 9, 2026"; the explainer page has the same date
  - line: 第 2 段
    claim: Inference is the stage when a trained model is used to answer questions
    where: Term explanation
    result: 新增
    note: General explanation of the term; the report's title uses the word inference
  - line: 第 2 段
    claim: OpenAI calls it "what we believe is the first industry assessment of both direct and indirect water consumption for AI inference"; "the first" is OpenAI's own claim
    where: Report p4
    result: 新增
    note: '"what we believe is the first industry assessment of both direct and indirect water consumption for AI inference"'
  - line: 第 3 段
    claim: 0.1% of all ChatGPT and Codex questions from July 2026 were sampled, including text, images and voice
    where: Report p1, p6
    result: 新增
    note: 'p6: "0.1% of all ChatGPT and Codex queries made during July 2026"; "includes traffic across multiple modes, including image and audio"'
  - line: 第 3 段
    claim: A query is "one user interaction and all the inference requests made to serve the response"
    where: Report p6
    result: 新增
    note: '"A query consists of one user interaction and all the inference requests made to serve the response"'
  - line: 第 3 段
    claim: Codex is OpenAI's AI tool for writing code; it uses more electricity, so it was given more weight
    where: Report p10; Codex is general background
    result: 新增
    note: 'p10: "we upweight Codex queries, which tend to be more energy intensive"; p10 also says Codex is underrepresented in the sample. The report does not say what kind of tool Codex is; that is general background'
  - line: 第 4 段
    claim: The data came from three cloud companies (Google Cloud, Azure, CoreWeave) and cover over 27% of the inference data-center capacity
    where: Report p1, p2, p10
    result: 新增
    note: 'p10: "covers over 27% of our inference fleet capacity"; p1: "more than a quarter"; p2 names the three companies'
  - line: 第 4 段
    claim: API traffic is not included because it "lacks a conception of a user query"
    where: Report p10
    result: 新增
    note: '"We exclude API traffic"; reason: it "lacks a conception of a user query". The plain explanation of API is general background'
  - line: 第 5 段
    claim: GPU electricity is shared out by the number of tokens each request processed; a regression analysis shows tokens explain 86% of the variation in GPU energy
    where: Report p7–8
    result: 新增
    note: 'p8: "the regression explains 86% of the variation in measured GPU energy" (shared out by active tokens)'
  - line: 第 5 段
    claim: Electricity for standby and repaired machines and for building systems like cooling is also shared out (PUE)
    where: Report p2–3, p5, p8
    result: 新增
    note: 'p5: the site total includes "spare inference capacity, and idle machines undergoing validation or repair"; PUE is used to "account for mechanical and other facility energy". The definition of PUE is a general explanation of the term'
  - line: 第 6 段
    claim: The median is about 0.33 Wh, about the same as watching TV for 15 seconds
    where: Report p11, Table 1, footnote 8
    result: 正確
    note: '"0.33 Wh corresponds to approximately 15 seconds of viewing" (the TV comparison is the report''s own)'
  - line: 第 6 段
    claim: The average is 2.9 Wh, about 8.8 times the median
    where: Report p11, Table 1
    result: 正確
    note: 2.9 ÷ 0.33 ≈ 8.8 (simple calculation)
  - line: 第 7 段
    claim: 'The average is pulled up by power users: they do longer, harder tasks, use many more tokens, and so use more electricity'
    where: Report p11
    result: 新增
    note: '"ChatGPT and Codex per-query means are heavily skewed by power users, who use many more tokens"; "Power users, working on longer and harder tasks, end up using many more tokens"'
  - line: 第 7 段
    claim: 'The explainer page''s example: asking Codex to select a leading drug candidate from lab data'
    where: Explainer page (section on median and average)
    result: 新增
    note: '"a small share of long, demanding jobs, like asking Codex to select a leading drug candidate"'
  - line: 第 7 段
    claim: The average is even higher than the 90th percentile (2.7 Wh)
    where: Report p11, Table 1; explainer page
    result: 新增
    note: 'P90 2.7 Wh, average 2.9 Wh; explainer page: "in some cases even above the 90th percentile"'
  - line: 第 8 段
    claim: Direct water use = water used on site at the data center; median 0.002 mL (about one sesame seed), average 0.97 mL
    where: Report p3, p11 Table 1, footnote 6
    result: 新增
    note: '"We call water consumed onsite direct water use"; the sesame seed comparison is the report''s own (footnote 6)'
  - line: 第 8 段
    claim: The report counts water that is consumed and does not go back to its source
    where: Report p2–3
    result: 新增
    note: The report defines water use as consumptive use (water that does not return to its source)
  - line: 第 9 段
    claim: Making electricity also uses water (cooling at power plants, evaporation from reservoirs); this is indirect water use, counted only for the US because of data
    where: Report p3, p6
    result: 新增
    note: 'p3: "everything that consumes electricity also consumes water indirectly" (fuel-burning power plants, hydropower); p6: "We limit our emissions and indirect water analysis to the United States based on data availability"'
  - line: 第 9 段
    claim: 'Indirect water: median 0.91 mL, average 11 mL'
    where: Report p11, Table 1
    result: 正確
    note: 'Table 1, Indirect Water (U.S. only): 0.91 mL / P90 11 mL / average 11 mL'
  - line: 第 9 段
    claim: With indirect water included, "the water footprint is roughly five to nine times larger"
    where: Report p14
    result: 新增
    note: '"The water footprint is roughly five to nine times larger" (the report''s own statement; not calculated again by us)'
  - line: 第 10 段
    claim: For hydropower the report uses gross evaporation, not net evaporation; without hydropower, indirect water is median 0.55 mL, average 5.7 mL
    where: Report p10, p11 Table 1
    result: 新增
    note: 'p10: "this is gross evaporation ... and not net evaporation"; Table 1, Excluding Hydropower: 0.55 / 4.9 / 5.7 mL. "Subtracting the water that would evaporate naturally anyway" is a plain explanation of net evaporation'
  - line: 第 10 段
    claim: 'Carbon emissions (US only): median 0.15 g CO2e, about driving a gasoline car for 0.6 meters'
    where: Report p11 Table 1, p12 footnote 9
    result: 新增
    note: '"0.15 g CO2e corresponds to about 0.6 meters"'
  - line: 第 11 段
    claim: 'Not counted: post-training and fine-tuning, building data centers, making servers (the explainer page says "manufacturing chips"), users'' devices, onsite generation, API'
    where: Report p9, p10; explainer page
    result: 新增
    note: 'p10: "do not account for any post-training or finetuning"; "lifecycle or embodied" energy, water or emissions "from construction, server manufacturing, or end user devices"; p9: "onsite generation"; explainer page: "building data centers, or manufacturing chips"'
  - line: 第 12 段
    claim: Pre-training electricity for one flagship model, spread over every question it answered (ChatGPT, Codex and API) as of October 7, 2026, is about 2.43 Wh per question
    where: Report p7, p12
    result: 新增
    note: 'p12: "as of October 7th, 2026, the amortized per-query energy use is 2.43 Wh"; p7: divided by the total number of ChatGPT, Codex and API queries served by that model. The report does not name the model'
  - line: 第 12 段
    claim: The report advises not to add it directly to the inference numbers, because "it is an unfinished amortization"
    where: Report p12
    result: 新增
    note: '"we recommend against explicitly combining it ..."; "it is an unfinished amortization". "The more questions, the smaller the number for each question" is our explanation based on the method on p7 (total electricity ÷ number of questions)'
  - line: 第 13 段
    claim: OpenAI calculated and published it itself; Dr. John Bistline of Watershed read a draft of the method, but did not get the data or code and did not independently check the results
    where: Report p10
    result: 正確
    note: '"did not include access to the underlying data or code, or independent verification of the results"'
  - line: 第 14 段
    claim: Only one month of data and only a little over a quarter of the capacity; the explainer page says the studied data centers match the rest on the measures checked, but there may be differences elsewhere
    where: Report p6, p10; explainer page
    result: 新增
    note: 'Explainer page: "match the rest of our fleet on the measures we checked, but there may be differences elsewhere"'
  - line: 第 14 段
    claim: 76% of the data use cloud-region average water efficiency; the authors expect this to bias the water estimates upward
    where: Report p6, p10
    result: 新增
    note: 'p10: "where we use regional WUE averages, we expect this to bias our estimates upward" (AI data centers are newer and use less water)'
  - line: 第 15 段
    claim: These are per-question numbers and cannot be used to estimate one data center's total needs or local impacts; total use may still grow as usage grows
    where: Report p14; explainer page
    result: 新增
    note: 'p14: "they do not estimate the total resource needs or local impacts of individual existing or planned facilities"; the explainer page warns that total use may still grow'
  - line: 第 15 段
    claim: From March to July 2026, average electricity per question fell 27% and on-site water fell 49%, mainly thanks to better software efficiency
    where: Report p12–13; explainer page
    result: 新增
    note: 'p12: mean per-query total energy fell 27%, even though the average number of tokens went up in that time, mainly due to "efficiency gains at the software level"; p13: onsite water fell 49%, "Lower energy implies lower water use"'
  - line: 第 16 段
    claim: Google estimates 0.24 Wh for the median Gemini text prompt; a Microsoft study found 0.31 Wh per query; broadly consistent, but they measured different scopes
    where: Report p5, p13–14
    result: 新增
    note: 'p5: "0.24 Wh and 0.26 mL of onsite water for the median Gemini Apps text prompt"; p13: "0.31 Wh per query, with extremely long reasoning consuming 3.91 Wh"; p13–14 say the results are broadly consistent but the measurement boundaries differ'
  - line: 第 17 段
    claim: A quick question uses about as much electricity as 10 to 20 seconds of TV; a long, complex job may use several times as much; think before using AI
    where: Report p11 (numbers)
    result: 觀點
    note: Advice and a reminder; the numbers are the same as in paragraphs 6 and 7
  - line: 第 18 段
    claim: 'When reading numbers, ask three things: median or average, what was not counted, who calculated it and was it independently checked'
    where: —
    result: 觀點
    note: Reading advice
  - line: 第 19 段
    claim: 'Question: how much can we trust numbers that AI companies publish about themselves?'
    where: —
    result: 觀點
    note: A question for readers
  - line: "Calculator"
    claim: "a typical question is 0.33 Wh, the average is 2.9, and a long job starts at 2.7 (the 90th percentile)"
    where: "Report p11, Table 1"
    result: 正確
    note: "\"Energy 0.33 Wh / 2.7 Wh / 2.9 Wh\". The report gives no separate number for a long job or for one Codex question"
  - line: "Calculator"
    claim: "a long reasoning question is 3.91 Wh"
    where: "Report p4, p13–14"
    result: 正確
    note: "The report quotes a Microsoft study (Oviedo et al.): \"3.91 Wh for a long reasoning query\". It is an estimate for DeepSeek and Llama models on H100 chips, not for ChatGPT"
  - line: "Calculator"
    claim: "the heaviest 10% of questions use at least about 16 Wh each on average"
    where: "Worked out from report p11, Table 1"
    result: 新增
    note: "Our own calculation, not a claim in the report. (2.9 − 0.5 × 0.33 − 0.4 × 2.7) ÷ 0.1 ≈ 16.6. With the most careful values before rounding, it is 15.8. The report does not say whether the percentiles and the average were weighted in exactly the same way; we assume they were"
  - line: "Calculator"
    claim: "about 3.6 messages per person per day, so we start with 4 questions"
    where: "How People Use ChatGPT, p36"
    result: 新增
    note: "p36: in July 2025, more than 700 million weekly users sent more than 2.5 billion messages per day. 2.5 ÷ 0.7 ≈ 3.6 is our calculation. Personal plans only; one message is not always one question in the report"
  - line: "Calculator"
    claim: "a TV uses 81 watts"
    where: "Report p11, footnote 8"
    result: 正確
    note: "\"an average active power of 81 W for the U.S. installed television base in 2020\". This gives about 15 seconds for 0.33 Wh and a little over 2 minutes for 2.9 Wh, which matches the report and the explainer page"
  - line: "Calculator"
    claim: "an average home in Taiwan uses about 345 kWh a month"
    where: "Liberty Times / CNA, May 10, 2026"
    result: 正確
    note: "Taipower’s 2025 figure. PTS and Commercial Times also quote Taipower: 308 kWh outside summer and 418 kWh in summer, which also gives 345 when weighted by month. We could not read Taipower’s own page"
  - line: "Calculator"
    claim: "use the median for one quick question and the average for the total of many people"
    where: "Report p11"
    result: 正確
    note: "\"we expect the median values to be most representative of most users\". Total = average × number of questions is what an average means"
  - line: "Calculator"
    claim: "the report does not mention the electricity for sending data from the data center to the user"
    where: "Report p2, p5, p10"
    result: 新增
    note: "In the report, \"networking\" means equipment inside the data center. p10 leaves out users’ devices and does not discuss sending data outside the data center"
  - line: "Calculator"
    claim: "how many long jobs, how many people, and the limit of 100 questions"
    where: "—"
    result: 觀點
    note: "These are our guesses. They have no source, and the calculator says so"
  script_rows: []
  notes:
  - 2026-12-14, rewritten as an article. Added background (why estimates differ, and the difference between inference and training); method (0.1% sample, what a query is, the three cloud companies and 27% of capacity, extra weight for Codex, sharing out electricity by tokens, sharing out PUE and standby machines, API not included); results (median, 90th percentile and average electricity use, direct and indirect water, indirect water without hydropower, carbon emissions); what was not counted, the 2.43 Wh pre-training number and the report's warning about using it; what the outside review covered; other limits (one month, 76% using regional average water efficiency, which makes estimates too high, not totals or local impacts); the change in efficiency from March to July; the comparison with Google's and Microsoft's estimates; and two charts.
  - '2026-12-14, found on rereading: lines 8–9 of the video script ("like using Codex to write code") were not exact. The report does not directly blame the high average on Codex, and the explainer page''s example is choosing a drug candidate. The article uses the explainer page''s example instead, and a note was added to the script check table (on the Chinese page). Line 10 ("making hardware") stays, with a note that the explainer page says chips and the report says servers.'
  - 'Changes made during checking: line 2, removed "the first time"; line 9, removed "running tests"; line 10, changed "making chips" to "making hardware"; line 11, changed to "an outside researcher read the method, but the results were not independently checked".'
  - "2026-12-15: The video, voiced again to match the check, is now public. Lines 2, 10 and 11 use the checked wording. Line 9 still gives \"writing code\" as the example, and there is a note above the video."
  - The original script also used i10X News, Gizbot and Quartz. These are news stories that retell the OpenAI report. The numbers on this page come only from OpenAI's original report.
  - The full report was read through a web page tool, not by downloading the PDF. The tool only gave page-by-page summaries and short original quotes, so the full text was not read word for word. Every quoted sentence has a report page number. Appendix A (p15–17) was read as a summary only, and the article does not use it.
  - "2026-12-25, added the electricity calculator. We read p4, p11 and p13–14 of the report and the explainer page again to check its numbers, and looked up a study of ChatGPT use and the electricity use of homes in Taiwan. We tested the math with a program and checked it against the 8.8 times and the 15 seconds of TV in the article."
charts:
- title: 'Electricity for one ChatGPT question: the average is nearly nine times the median'
  unit: Wh
  max: 3
  note: Sample from July 2026 (OpenAI report p11, Table 1). The average (2.9) is even higher than the 90th percentile (2.7). This means a few long jobs that use a lot of electricity pull the average up. For the TV comparison, see footnote 8 on p11 of the report.
  groups:
  - label: Electricity per question
    bars:
    - label: Median
      value: 0.33
      detail: About 15 seconds of TV
    - label: 90th percentile
      value: 2.7
      detail: 90% of questions are below this number
    - label: Average
      value: 2.9
      detail: About 8.8 times the median
- title: 'Water for one question: making electricity uses far more than the data center itself'
  unit: mL
  max: 12
  note: OpenAI report p11, Table 1. Direct water is water consumed on site at the data center. Indirect water is water consumed to make electricity, counted only for data centers in the US. The median direct water use (0.002 mL) is so small that its bar can hardly be seen.
  groups:
  - label: Median
    bars:
    - label: Direct water
      value: 0.002
      detail: At the data center, about one sesame seed
    - label: Indirect water
      value: 0.91
      detail: For making electricity, US only
  - label: Average
    bars:
    - label: Direct water
      value: 0.97
      detail: At the data center
    - label: Indirect water
      value: 11
      detail: For making electricity, US only
quiz:
  - statement: "For one ChatGPT question, the average electricity use is nearly nine times the median."
    answer: true
    row: "The average is 2.9 Wh, about 8.8 times the median"
    explain: "The median is 0.33 watt-hours and the average is 2.9. A small number of long, hard jobs pull the average up."
  - statement: "Most of the water used to answer one ChatGPT question is for cooling at the data center itself."
    answer: false
    row: "Indirect water: median 0.91 mL, average 11 mL"
    explain: "Making the electricity uses more. The median is 0.91 mL, but only 0.002 mL is used at the data center. The number for making electricity covers only the US."
  - statement: "An outside researcher got the data and checked the numbers in this report again."
    answer: false
    row: "OpenAI calculated and published it itself; Dr. John Bistline of Watershed read a draft of the method, but did not get the data or code and did not independently check the results"
    explain: "One outside researcher read a draft of the method. But this person did not get the data or the code, and did not check the results independently."
    quote: "did not include access to the underlying data or code, or independent verification of the results"
calc: energy
ai_roles:
- task: Choosing the topic, reading the report, writing the script
  by: AI (Claude)
- task: Checking the script line by line against the report, writing the check table
  by: AI (Claude)
- task: Meme-style big-text visuals (drawn with code)
  by: AI (Claude)
- task: Rewriting it as an article, checking it again
  by: AI (Claude)
- task: Reviewing the draft, confirming the check, deciding to publish
  by: Lin
- task: Translating the post into English (text, tables, charts)
  by: AI (Claude); reviewed by Lin
- task: "Electricity calculator (finding assumptions and sources, writing the code, checking the math)"
  by: "AI (Claude)"
corrections:
  - date: "2026-12-25"
    kind: "更正"
    where: "Water chart, median for direct water use"
    before: "0 mL"
    after: "0.002 mL"
    what: "Our chart code kept only two decimal places, so a very small number became 0. The numbers in the text and the fact-check table were already right."
    found: "While checking every chart on the site."
  - date: "2026-12-29"
    kind: 補充
    what: "We added a calculator to the electricity section, so you can change the numbers yourself. It lists its assumptions and sources. The text and the original numbers have not changed. This is new content that lets readers try different assumptions."
translated_on: '2026-12-14'
video_differs:
  - 'Line 9 of the video gives "writing code" as an example. The report says the average is pushed up by a small number of long, hard jobs, but it does not say these are coding jobs. The explainer page''s example is asking Codex to pick the most promising drug candidate.'
---

## What happened

When you ask ChatGPT a question, how much electricity and water does the data center behind it use? (A data center is a building full of computers.) In the past, different studies gave very different estimates. One important reason is that they did not measure the same things. Some counted only the water used on site at the data center. Others also counted the water used to make the electricity.

On December 9, 2026, OpenAI published a report called *Inference Water and Energy Use*. It used real records of how people use its products. With them, it estimated how much electricity and water ChatGPT and Codex use to answer one question. "Inference" is the stage when a model has already been trained and is used to answer questions. It is not the same as "training" a model. OpenAI calls the report "what we believe is the first industry assessment of both direct and indirect water consumption for AI inference." But "the first" is OpenAI's own claim.

## How they measured it

The research team took 0.1% of all ChatGPT and Codex questions from July 2026 and studied them. These included text, images and voice. In the report, "a query" (one question) means "one user interaction and all the inference requests made to serve the response." In other words, it is one thing a user does, plus all the computing jobs that run to make the answer. Codex is OpenAI's AI tool for writing code. It made up too small a share of the sample, and its questions usually use more electricity. So the team gave Codex questions more weight (they counted them more).

The data came from the data-center records of three cloud companies (companies that rent out computers in their data centers): Google Cloud, Azure and CoreWeave. These records cover over 27% of OpenAI's data-center capacity for inference. That is a little more than a quarter. API traffic was not included. An API is a way for other companies' programs to use OpenAI's models. The report says API traffic "lacks a conception of a user query" (it has no clear idea of "one user question"), so it was left out.

How do you divide the electricity among the questions? The team looked at how many tokens each request actually processed. Tokens are the small pieces that a model cuts text into. Based on the number of tokens, they shared out the electricity used by the graphics cards (GPUs). They did a regression analysis (a statistics method that tests how well one thing explains another). It showed that the number of tokens "explains 86% of the variation in measured GPU energy" (the differences in how much electricity the GPUs used). Next, they added a fair share of two more kinds of electricity. The first is for machines that were on standby or being repaired. The second is for building systems like cooling. For the second kind, they used a measure called PUE. PUE is the ratio of a data center's total electricity use to the electricity used by the computers themselves.

## Electricity: the average is nearly nine times the median

Imagine putting all the questions in order, from the least electricity to the most. The one in the very middle (the median) used about 0.33 watt-hours (Wh, a unit of electrical energy). The report says this is about the electricity for watching TV for 15 seconds. But the average is 2.9 watt-hours per question. That is about 8.8 times the median.

<div data-chart-slot="0"></div>

Why is the gap so big? The report says the averages are "heavily skewed by power users" (pulled up a lot by heavy users). "Power users, working on longer and harder tasks, end up using many more tokens," so they also use more electricity. The explainer page gives an example: asking Codex to "select a leading drug candidate" (find the most promising possible new medicine) from lab data. A small number of big jobs like this pull the average up. It ends up even higher than the 90th percentile (2.7 Wh). The 90th percentile is the number that 90% of questions are below. In other words, most questions use very little electricity, but a few very heavy jobs decide the average.

<div data-calc-slot></div>

## Water: little at the data center, much more for making electricity

The water used on site at a data center is called "direct water use." It is mostly water that evaporates (turns into vapor) during cooling. The median is only 0.002 milliliters (mL). The report compares this to the size of one sesame seed. The average is 0.97 mL. The report counts water that is "consumed," which means it does not go back to its source. It does not count water that flows through and then flows back.

But making electricity also uses water. For example, power plants that burn fuel need water for cooling, and water evaporates from reservoirs (lakes made by dams). This is called "indirect water use." The report says that, because of what data was available, this part covers only data centers in the US. The median is 0.91 mL and the average is 11 mL. The report says that when indirect water is included, "the water footprint is roughly five to nine times larger."

<div data-chart-slot="1"></div>

Within indirect water, hydropower (electricity made from water held by dams) makes a big difference. This is because the report uses the gross evaporation (all the water that evaporates) from reservoirs, not the "net evaporation." Net evaporation would subtract the water that would evaporate there naturally anyway. Without hydropower, the median indirect water use is 0.55 mL and the average is 5.7 mL. The report also estimated carbon emissions (again only in the US). The median is 0.15 grams of CO2e. (CO2e means "carbon dioxide equivalent." It counts all greenhouse gases as if they were carbon dioxide.) That is about the same as driving a gasoline car for 0.6 meters.

## What was not counted

These numbers only count one step: answering questions. The report clearly lists what it did not count. It did not count post-training and fine-tuning (extra training that comes after the main training). It did not count building data centers or making servers (the explainer page says "manufacturing chips"). It did not count users' own phones and computers, or the energy from power that data centers make for themselves. As mentioned earlier, API traffic is also not included.

Pre-training is the first stage, when a model learns from huge amounts of data. The report gives a separate number for it. It took the electricity used to pre-train one flagship model (a top model). Then it spread that electricity over every question the model had answered as of October 7, 2026 (in ChatGPT, Codex and the API). The result is about 2.43 Wh per question. The report warns not to add this directly to the inference numbers. The model is still being used, so "it is an unfinished amortization." (Amortization means spreading a big one-time cost over many uses.) The method is total electricity divided by the number of questions. So the more questions the model answers later, the smaller the number for each question becomes.

## Things to watch out for

First, OpenAI did these calculations and published them itself. The report says Dr. John Bistline, the head of science at a company called Watershed, read a draft of the research method. But this "did not include access to the underlying data or code, or independent verification of the results." So Bistline did not see the data and programs behind the numbers, and did not check the results independently (separately from OpenAI).

Second, the scope is limited. There is only one month of data, and it covers only a little more than a quarter of the inference capacity. The explainer page says, "The data centers we studied match the rest of our fleet on the measures we checked, but there may be differences elsewhere." (Here "fleet" means all of OpenAI's data centers.) The report also admits something about 76% of the data. For this data, it used the average water efficiency of each cloud region, not numbers from each data center. The authors say, "we expect this to bias our estimates upward" (make the water estimates too high). This is because data centers built for AI are usually newer and use less water.

Third, these are numbers for each single question, not totals. The report says the numbers "do not estimate the total resource needs or local impacts" of any single data center. So they cannot be used to estimate those things. ("Local impacts" are the effects on the area around a data center.) The report also says that from March to July 2026, the average electricity per question fell by 27%. The water used on site fell by 49%. This was mainly thanks to better software efficiency. But the explainer page also warns about something. Even if each question uses less, total use may still go up as people use AI more.

The report also compares its results with other companies' studies. Google estimated that the median Gemini text prompt uses 0.24 Wh. A Microsoft study found 0.31 Wh per query. The report says the results are broadly consistent. But each company measured a different scope, so you cannot simply compare them to see which is higher.

## What this means for you

Asking one quick question uses about as much electricity as watching TV for 10 to 20 seconds. But if you ask AI to run a long, complex job, it may use several times as much as a normal question, or even more. Next time you use AI, think about it: does this task really need AI to run a long chain of work?

When you read numbers like these, you can also practice asking three questions: Is it the median or the average? What was not counted? Who did the calculations, and has anyone checked them independently?

What do you think? How much can we trust numbers that AI companies publish about themselves? What else would you need to trust them more?
