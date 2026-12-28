---
title: "When search shows an AI summary, will you still click through?"
type: 科普
date: 2026-12-14
summary: "In the US, 90% of searches about local civic issues show an AI summary, even for small places with little information online. In an experiment, results with a summary were rated as more relevant and more credible. But the share who felt they needed to click into the sources fell from over 60% to just over 30%."
tags: [AI search, Media literacy]
translated_on: '2026-12-14'
video_differs: []
primary:
  title: "Generative AI search boosts perceived result quality regardless of the underlying information availability"
  authors: "Marianne Aubin Le Quéré, Isabel Corpus, Stephen Dong, Mor Naaman"
  id: arXiv:2612.08402
  url: https://arxiv.org/abs/2612.08402
  published: "2026-12-04 (v1)"
  status: "Preprint, not yet peer reviewed"
  disclosures:
    - "Funded by the Knight Foundation (paper p15, acknowledgments)"
sources:
  - title: "arXiv:2612.08402: paper page and full-text PDF"
    url: https://arxiv.org/abs/2612.08402
    kind: 論文
    license: "Not confirmed; this site only cites statements and numbers, and draws all charts itself"
verification:
  checked_on: "2026-12-14"
  method: "Downloaded the full-text PDF (38 pages), turned it into text and read all of it; checked the article paragraph by paragraph and the video script line by line against the paper's page numbers"
  read: "All 38 pages: main text and methods p1–15, references p15–19 (skimmed; only the citations the article uses were checked), appendices A–F p20–38 (pre-registration, the 115 queries, source categories, language measures, statistical model tables, survey questions, experiment pages, the first audit). The Pew Research Center survey that the paper cites was not read separately."
  reviewed_by: Lin
  rows:
    - line: "第 1 段"
      claim: "At the top of Google search results, an AI-written answer (AI Overviews) often appears first"
      where: "p1"
      result: "新增"
      note: "p1: an AIO is a combined answer in natural language, placed at the top of the results page, before the traditional search results"
    - line: "第 1 段"
      claim: "Google launched this feature in May 2024"
      where: "p1"
      result: "新增"
      note: "In May 2024, Google launched 'AI Overviews'"
    - line: "第 1 段"
      claim: "A Pew Research Center survey cited by the paper: over half of Americans say they read these AI summaries"
      where: "p1; reference [10] (p16)"
      result: "新增"
      note: "over half of Americans say they read these AI summaries [10]; [10] is Pew Research Center, June 2026. This site did not read the Pew report itself; it only reports what the paper cites"
    - line: "第 2 段"
      claim: "A team from the University of Illinois Urbana-Champaign and Cornell Tech"
      where: "p1, author affiliations"
      result: "正確"
      note: "The first author is at the University of Illinois Urbana-Champaign; the other three are at Cornell Tech"
    - line: "第 2 段"
      claim: "Posted on arXiv on December 4, 2026"
      where: "p1, version stamp in the margin"
      result: "正確"
      note: "arXiv:2612.08402v1 [cs.CY] 4 Dec 2026"
    - line: "第 3 段"
      claim: "The topic is local civic issues, such as what time polls open, how clean the tap water is, and how to get a police accident report"
      where: "p3; Appendix B p20"
      result: "新增"
      note: "civic queries; the examples come from the query list in the appendix: what time do polls open, how clean is tap water, how to get a police accident report"
    - line: "第 3 段"
      claim: "Places with more people usually produce more local online content"
      where: "p3"
      result: "新增"
      note: "the volume of locally produced online content scales with population [36, 37]"
    - line: "第 3 段"
      claim: "Mainly uses county population to stand for how much information there is, and cross-checks it with education levels and a local news and information index"
      where: "p3, p12"
      result: "新增"
      note: "Population is the main measure; education (share of residents with a college degree) and the 'News and Information' scale (100 points) of Brown University's Civic Information Index are convergent checks"
    - line: "第 4 段"
      claim: "Audit: the researchers did a very large number of searches themselves and saved the results to study them"
      where: "p3, p12–13"
      result: "新增"
      note: "systematic audit; for each search they saved the AI summary text, the sources the summary listed, and the top ten traditional search results"
    - line: "第 4 段"
      claim: "Collected real search sentences from Google's autocomplete suggestions; after filtering and grouping, kept 115 questions"
      where: "p12"
      result: "新增"
      note: "104,302 search queries → kept only questions that include a place: 1,284 → grouped into 197 clusters → picked the most general query in each, 115 in total"
    - line: "第 4 段"
      claim: "The questions cover community information needs such as health, transportation, education, public safety and the environment"
      where: "p12"
      result: "新增"
      note: "Friedland's eight categories: health, transportation, civics, emergencies and public safety, education, politics, economy, environment"
    - line: "第 4 段"
      claim: "Each question was searched with the county seat name of each of the 3,143 US counties"
      where: "p3, p12"
      result: "正確"
      note: "we run the 115 searches for each of the 3,143 counties; the place names used are county seats"
    - line: "第 5 段"
      claim: "December 2025: 361,444 search results, 327,969 showed an AI summary, 90.7%"
      where: "p4, p12–13"
      result: "正確"
      note: "Google shows an AIO in response to 90.7% of our queries (327,969 out of 361,444); the second audit was in December 2025, using SerpAPI"
    - line: "第 5 段"
      claim: "In every county but one, more than 80% of searches showed a summary"
      where: "p4"
      result: "正確"
      note: "more than 80% of queries in nearly every county (all but one)"
    - line: "第 5 段"
      claim: "Model estimate: about 96.2% for a county of 10,000 people and about 94.6% for a county of 1 million people; small places are a little higher"
      where: "p4"
      result: "新增"
      note: "Model estimates; 95.5% for a county of 100,000 people. Population and the other variables explain less than 1% of the variation (marginal R² = 0.003)"
    - line: "第 6 段"
      claim: "The March–June 2025 round: only 67.3%"
      where: "p5, p12"
      result: "新增"
      note: "243,291 of 361,426 queries (67.3%)"
    - line: "第 6 段"
      claim: "Under half in March, about three quarters by early June; Google was rolling the feature out to more searches"
      where: "p5, p36, p38 Figure 10"
      result: "新增"
      note: "under 50% … in March 2025 … around 75% by the beginning of June 2025; the authors say the feature was actively being rolled out"
    - line: "第 6 段"
      claim: "All searches were questions, which trigger summaries more easily, so 90% may be an upper bound"
      where: "p4"
      result: "新增"
      note: "These results likely represent an upper bound, since our queries were phrased as questions"
    - line: "第 7 段"
      claim: "Each AI summary lists about 7 sources on average"
      where: "p13; p27 Table 3"
      result: "新增"
      note: "7.1 mean sources cited per AI Overview (Table 3: 7.09)"
    - line: "第 7 段"
      claim: "Used gpt-5-mini to sort more than 150,000 websites into 16 types"
      where: "p3, p13"
      result: "新增"
      note: "154,115 different domains among the AI summary sources; 16 types that do not overlap, for example local news, national news, government, database or aggregator, social media or forum, Wikipedia"
    - line: "第 7 段"
      claim: "The authors labeled about 100 websites by hand, and about 90% matched the model"
      where: "p13; p25 Table 2"
      result: "新增"
      note: "p13: two authors labeled 100 domains; agreement between the two people κ = 0.92, between people and the model 0.9 and 0.89; Appendix Table 2 has 99 domains, accuracy 0.899 and 0.889. The numbers differ slightly within the paper, so the article says 'about'"
    - line: "第 8 段"
      claim: "Database or aggregator websites: sites about house prices, weather, population statistics and so on; they organize information from other places so it is easy to look up, and usually do not create original content"
      where: "Appendix C Table 1, p23"
      result: "新增"
      note: "Examples: Zillow, Weather.com, DataUSA; organize and present information collected from elsewhere rather than creating original content"
    - line: "第 8 段"
      claim: "Most cited: database or aggregator websites 26.1%, then government 18.6% and social media or forum 10.4%"
      where: "p5, p26"
      result: "新增"
      note: "26.1% (N = 606,194), 18.6% (N = 432,963), 10.4% (N = 241,810)"
    - line: "第 9 段"
      claim: "In the 10% of counties with the fewest people, about 30% of sources are database or aggregator websites; in the 10% with the most people, about 21%"
      where: "p4 Figure 1 caption, p5"
      result: "正確"
      note: "approximately 30% in the lowest decile to 21% in the highest; the main text says about one fifth vs over 30%"
    - line: "第 9 段"
      claim: "Local websites: websites that appear in the search results of only a small number of counties"
      where: "p3, p26"
      result: "新增"
      note: "Domains that appear in the search results of 500 counties or fewer count as local; this sorts websites by how widely they appear, and is not limited to news"
    - line: "第 9 段"
      claim: "Local websites make up about 35% in small places and about half or more in big places"
      where: "p4 Figure 1 caption, p5"
      result: "正確"
      note: "Figure 1 caption: approximately 35% to 50%; main text: over 50% … compared with approximately 35%"
    - line: "第 9 段"
      claim: "Where there is more information, summaries are longer and use fewer words that show doubt"
      where: "p5–6, Figure 2"
      result: "新增"
      note: "longer, have fewer hedging words and are more geographically specific; words that show doubt are counted with a list of 21 hedge words (p13, p28)"
    - line: "第 9 段"
      claim: "The differences in the text are very small, and the authors say it is unclear whether readers would notice them"
      where: "p5, p6"
      result: "新增"
      note: "One standard deviation more population adds only 3.77 words (p5); p6: it is unclear if users are likely to notice a ten-word difference; marginal R² for word count is only 0.006. Summaries average 184.63 words (p27)"
    - line: "第 10 段"
      claim: "An online experiment whose plan was registered in advance (pre-registered)"
      where: "p3; Appendix A p20"
      result: "新增"
      note: "pre-registered at AsPredicted; only one change from the plan (the statistical correction method)"
    - line: "第 10 段"
      claim: "From May 15 to 22, 2026, recruited 1,971 adults on Prolific who live in the US, are 18 or older and are fluent in English"
      where: "p13–14"
      result: "正確"
      note: "Participants were recruited via Prolific between May 15, 2026 and May 22, 2026; 1,117 women, 810 men, 44 other"
    - line: "第 11 段"
      claim: "The search pages came from real Google results from December 2025: 657 question + county pairs; for each question, three counties with few people and three with many people"
      where: "p13–14, p33"
      result: "新增"
      note: "666 pairs, minus 9 with incomplete data → 657. p13 says 115 queries, p33 says 111 (111×6=666); the paper is not consistent, so the article does not give the number of questions"
    - line: "第 11 段"
      claim: "Three versions: AI summary, the same sources without the summary, and normal search results"
      where: "p6, p14"
      result: "正確"
      note: "AIO / AIO as SERP / SERP. The caption of Appendix Figure 7 (p35) describes the normal search version differently from the main text; the article follows the main text on p6"
    - line: "第 11 段"
      claim: "Each person was randomly given one version and looked at five search pages"
      where: "p6, p14"
      result: "新增"
      note: "between-subject design; shown five randomly selected search result pages"
    - line: "第 12 段"
      claim: "Rated relevance and credibility from 1 to 7, with three questions for each"
      where: "p14–15; p33 Table 8"
      result: "新增"
      note: "Relevance: relevant / completely answers / useful; credibility: accurate / believable / authentic; the score is the average of the three questions"
    - line: "第 12 段"
      claim: "Click question: can you figure out the answer yourself, or would you need to click on the links to get more information?"
      where: "p14–15"
      result: "新增"
      note: "Based on this result page, can you figure out the answer to the search query, or would you need to click on the links to get more information? (two choices)"
    - line: "第 12 段"
      claim: "9,766 ratings in total"
      where: "p6, p8"
      result: "新增"
      note: "producing 9,766 total ratings across three conditions"
    - line: "第 13 段"
      claim: "AI summary vs normal search: relevance 0.768 points higher, credibility 0.326 points higher (top score 7)"
      where: "p7; p34 Tables 9–10"
      result: "正確"
      note: "relevance t(1921) = 16.345, Cohen's d = 0.655; credibility t(1954) = 6.843, d = 0.359; p < 0.001"
    - line: "第 13 段"
      claim: "AI summary version averages: relevance 5.81 (few people) and 5.98 (many people); credibility 5.80 and 5.89"
      where: "p7"
      result: "新增"
      note: "Estimated marginal means from the model, with 95% confidence intervals"
    - line: "第 14 段"
      claim: "Compared with the same sources without a summary, the AI summary version is 0.989 points higher in relevance and 0.466 points higher in credibility"
      where: "p7"
      result: "正確"
      note: "∆AIO − AIO as SERP = 0.989 (relevance), 0.466 (credibility), p < .0001"
    - line: "第 14 段"
      claim: "The authors' reading: the higher scores come from the summary text itself, not from better sources"
      where: "p7"
      result: "正確"
      note: "not related to a difference in the substance of sources, but instead attributable to the presence of the AIO summary text itself"
    - line: "第 15 段"
      claim: "The authors: finding a summary more relevant makes sense, but finding it more credible is worrying; text that reads smoothly tends to make people trust it"
      where: "p10"
      result: "新增"
      note: "The authors' view in the discussion: credibility ought to be an artifact of the underlying sources; This preference can be explained by human preference for fluency"
    - line: "第 16 段"
      claim: "Said they would need to click on the links: normal search 67.65% / 61.74%, AI summary 35.80% / 32.80%"
      where: "p9, Figure 4"
      result: "正確"
      note: "Counties with few people / many people; no interaction between population and version (p = 0.411)"
    - line: "第 16 段"
      claim: "Statistical model estimate: about 40 percentage points lower than normal search, and about 46 percentage points lower than the same sources without a summary"
      where: "p9, p10"
      result: "新增"
      note: "∆AIO−SERP = −40.33 pp; ∆AIO − AIO as SERP = −46.40 pp. These are estimates from a generalized mixed model, which is not the same as simply subtracting the raw shares above"
    - line: "第 17 段"
      claim: "Participants answered for themselves; these are not real clicks; shares are counted by ratings, and each person rated five pages"
      where: "p9, p14–15"
      result: "新增"
      note: "intent to click is a yes/no question that participants answered themselves; Figure 4 shows the percentage of participant ratings"
    - line: "第 17 段"
      claim: "The authors worry about a vicious cycle: the better the summary, the fewer people click, and source websites lose visitors and income"
      where: "p11"
      result: "新增"
      note: "The result is a vicious cycle … Fewer clicks lead to less engagement and revenue for the source material"
    - line: "第 18 段"
      claim: "In the two versions without a summary, big cities got clearly higher scores"
      where: "p7–8, Figure 3"
      result: "新增"
      note: "For AIO as SERP and SERP, the 95% confidence intervals for counties with many and few people do not overlap"
    - line: "第 18 段"
      claim: "Normal search version: big cities 0.305 points higher in relevance and 0.197 points higher in credibility"
      where: "p8"
      result: "新增"
      note: "z = 4.986, p < .0001; z = 4.632, p = 0.0001"
    - line: "第 18 段"
      claim: "AI summary version: the gaps shrink to 0.173 and 0.100 points and are no longer statistically significant"
      where: "p8"
      result: "新增"
      note: "relevance p = 0.0514 (only marginally significant), credibility p = 0.174 (not significant)"
    - line: "第 19 段"
      claim: "An exploratory analysis added afterwards; of the four tests of whether the gap shrank, only one was significant"
      where: "p7–8"
      result: "正確"
      note: "Difference-in-differences p values: relevance 0.0902, 0.0526; credibility 0.1201, 0.0214 (only credibility, AIO vs AIO as SERP, is significant)"
    - line: "第 19 段"
      claim: "The authors say AI summaries 'may flatten information quality differences'"
      where: "p8, p10"
      result: "正確"
      note: "AIOs may flatten information quality differences; the discussion calls it exploratory evidence"
    - line: "第 20 段"
      claim: "A preprint, not peer reviewed"
      where: "p1, version stamp"
      result: "正確"
      note: "arXiv v1"
    - line: "第 20 段"
      claim: "Funded by the Knight Foundation"
      where: "p15, acknowledgments"
      result: "新增"
      note: "This work was supported by a generous grant from the Knight Foundation."
    - line: "第 21 段"
      claim: "Limitations the authors list: only two points in time in 2025; a different set of questions might give different results; an audit may not match what ordinary people actually see"
      where: "p11"
      result: "新增"
      note: "chiefly time representativeness and limitations of audit methods including query selection"
    - line: "第 21 段"
      claim: "Participants were US adults who signed up on an online platform themselves, not a random sample"
      where: "p13"
      result: "正確"
      note: "non-probability convenience sample from an opt-in online panel"
    - line: "第 21 段"
      claim: "They looked at pages the team rebuilt from real data"
      where: "p14, p33"
      result: "新增"
      note: "Laid out with Google's style guide; for the AI summary version the team also used gpt-5.2 only to add formatting, with automatic checks that the text was not changed, and two authors checked the pages by hand"
    - line: "第 21 段"
      claim: "Using population to stand for how much information there is, is only a rough method"
      where: "p3"
      result: "新增"
      note: "The authors: there is no exact definition of a 'healthy information environment'; 'rough method' is this site's plain-language wording"
    - line: "第 22 段"
      claim: "Seems to go against earlier studies finding that text labeled as AI-written is trusted less; the authors explain that different things were compared"
      where: "p10"
      result: "新增"
      note: "Earlier studies compared the same text with a human label or an AI label; this study compares two different experiences, a summary vs a list of links"
    - line: "第 23 段"
      claim: "A smooth summary does not mean there is enough information; for important things, open the sources and check who wrote them and when"
      where: "—"
      result: "觀點"
      note: "This site's advice to readers, based on the findings in paragraphs 13–19"
    - line: "第 24 段"
      claim: "Notice what type of sources the summary lists"
      where: "—"
      result: "觀點"
      note: "This site's advice, linked to the source types in paragraphs 8–9"
    - line: "第 24 段"
      claim: "The authors call on AI companies to compensate the websites that provide the information, and to consider not making a summary when the quality is not good enough"
      where: "p11"
      result: "新增"
      note: "AI companies must establish business models to compensate and sustain the information providers; consider refusing generating AI summaries altogether if baseline quality cannot be guaranteed"
    - line: "第 25 段"
      claim: "Question: will you look at the sources first?"
      where: "—"
      result: "觀點"
      note: "A question for the reader"
  script_rows: []
  notes:
    - "Changes made during checking (video script): in line 5, 'local news' was changed to 'local websites'; line 6 now says what is being compared; line 8 was added from the main text."
    - "Rewritten as an article on 2026-12-14: reread all 38 pages of the paper and added background (when AI summaries launched, why county population is used to stand for how much information there is), the audit method (where the questions came from, the rates in the two audits, how sources were sorted), the numbers for source types and text differences, the experiment design (three versions, rating questions, participants and dates), relevance and credibility scores, the raw shares and model estimates for intent to click, the exploratory result that the information gap shrank, the limitations the authors list and the funding, plus three charts."
    - "Intent to click now uses more exact wording: the paper asks 'can you figure out the answer yourself, or would you need to click on the links to get more information'. This is self-reported, not real clicks, and the shares are counted by ratings (each person rated five pages), not by people. The numbers and direction in line 9 of the video script are correct, and a note was added to that row of the script check."
    - "Small differences inside the paper (the article avoids them or says 'about'): p13 says the experiment covered 115 queries, but Appendix p33 says 111 (111×6=666 pairs, which matches p14), so the article does not give the number of questions in the experiment; for labeling agreement, p13 says 0.9 and 0.89, while Appendix Table 2 says 0.899 and 0.889 (99 domains), so the article says 'about 100' and 'about 90%'; the caption of Appendix Figure 7 (p35) describes the normal search version differently from the main text on p6, and the article follows the main text."
    - "Share of local sources: the Figure 1 caption says about 35% to 50%, while the main text says 'over 50%'. The chart uses 50 and notes this in the detail."
    - "The model estimates of the click gap (−40.33 and −46.40 percentage points) differ from simply subtracting the raw shares (about 29–32 percentage points by this site's calculation). The paper does not explain why, so the article gives the two sets of numbers separately and says which one is the model estimate."
charts:
  - title: "Google searches on local civic issues: share that showed an AI summary"
    unit: "%"
    max: 100
    note: "Both audits used 115 queries × all 3,143 US counties. First audit: 243,291 / 361,426 searches (paper p5); second audit: 327,969 / 361,444 searches (paper p4, p12). The first audit took several months, and the share rose from under 50% in March to about 75% in early June (p5, p38 Figure 10)."
    groups:
      - label: "All 3,143 US counties"
        bars:
          - { label: "March–June 2025", value: 67.3, detail: "First audit: 243,291 / 361,426 searches" }
          - { label: "December 2025", value: 90.7, detail: "Second audit: 327,969 / 361,444 searches" }
  - title: "Sources cited by AI summaries: counties with the fewest and the most people"
    unit: "%"
    max: 60
    note: "Counties are split into ten equal groups by population; this compares the 10% with the fewest people and the 10% with the most. Each number is the average share of a summary's sources. The paper gives rough values (paper p4 Figure 1 caption, p5 main text). 'Database or aggregator websites' is a type of website, while 'local websites' are websites that appear in the search results of 500 counties or fewer. These are two different ways of sorting, so the numbers cannot be added together."
    groups:
      - label: "10% of counties with the fewest people"
        bars:
          - { label: "Database or aggregator websites", value: 30, detail: "About 30% (main text: over 30%)" }
          - { label: "Local websites", value: 35, detail: "About 35%" }
      - label: "10% of counties with the most people"
        bars:
          - { label: "Database or aggregator websites", value: 21, detail: "About 21% (main text: about one fifth)" }
          - { label: "Local websites", value: 50, detail: "About 50% (main text: over 50%)" }
  - title: "After seeing a search page: share saying they 'would need to click on the links'"
    unit: "%"
    max: 100
    note: "Counted by ratings, 9,766 ratings in total (paper p9 main text and Figure 4). Participants answered for themselves; these are not records of real clicks. For the 'same sources, no summary' version, the paper only shows the result in a figure and gives no numbers, so it is not included."
    groups:
      - label: "AI summary"
        bars:
          - { label: "Counties with few people", value: 35.8, detail: "35.80%" }
          - { label: "Counties with many people", value: 32.8, detail: "32.80%" }
      - label: "Normal search results"
        bars:
          - { label: "Counties with few people", value: 67.65, detail: "67.65%" }
          - { label: "Counties with many people", value: 61.74, detail: "61.74%" }
quiz:
  - statement: "After seeing an AI summary, more people felt they needed to click on the sources."
    answer: false
    row: "Said they would need to click on the links: normal search 67.65% / 61.74%, AI summary 35.80% / 32.80%"
    explain: "It was the opposite. The share who felt they needed to click fell from over 60% to a little over 30%."
  - statement: "People gave higher scores to pages with an AI summary because it found better sources."
    answer: false
    row: "The authors' reading: the higher scores come from the summary text itself, not from better sources"
    explain: "The researchers also showed the same sources without the summary, and the scores were lower. They say the higher scores come from the summary text itself."
    quote: "not related to a difference in the substance of sources, but instead attributable to the presence of the AIO summary text itself"
  - statement: "In the December 2025 test, about nine out of ten searches showed an AI summary."
    answer: true
    row: "December 2025: 361,444 search results, 327,969 showed an AI summary, 90.7%"
    explain: "It was 327,969 of 361,444 searches, or 90.7%. All the searches were questions about local public matters in the US."
    quote: "Google shows an AIO in response to 90.7% of our queries (327,969 out of 361,444)"
ai_roles:
  - { task: "Choosing the topic, reading the full paper, writing the draft", by: "AI (Claude)" }
  - { task: "Checking each line against the paper, writing the verification table", by: "AI (Claude)" }
  - { task: "Whiteboard visuals (drawn with code)", by: "AI (Claude)" }
  - { task: "Rewriting as an article, checking again", by: "AI (Claude)" }
  - { task: "Reviewing the draft, confirming the checks, deciding to publish", by: "Lin" }
  - { task: "Translating the post into English (text, tables, charts)", by: "AI (Claude); reviewed by Lin" }
corrections: []
---

## What happened

When you search on Google today, an answer written by AI often appears first, at the very top. This is Google's "AI Overviews" feature (in this post, we call it an "AI summary"). Google launched this feature in May 2024. The paper cites a survey by the Pew Research Center: "over half of Americans say they read these AI summaries."

But what if there is very little information online about something in the first place? Will AI still write a summary that looks complete? And what will people think when they read it? A team from the University of Illinois Urbana-Champaign and Cornell Tech (Cornell University's technology campus) posted their research on December 4, 2026. They posted it on arXiv, a website for preprints (papers that other experts have not checked yet). They used two studies to answer these questions.

They chose "local civic issues" (public matters in a local area) as the topic. Examples are what time polls (voting places) open, how clean the tap water is, and how to get a police accident report. US counties (the areas that each US state is divided into) are very different in size. Places with more people usually produce more local online content. So the team mainly used a county's population to stand for how much local information there is online. They also cross-checked this with residents' education levels and with an index (a score) that measures local news and information.

## Study 1: Searching all 3,000-plus US counties

The first study was an "audit." This means the researchers did a very large number of searches themselves and saved the results to study them. First, the team collected real search sentences from Google's autocomplete suggestions (the words Google suggests while you type). After filtering and grouping them, they kept 115 questions. The questions cover information that communities need, such as health, transportation, education, public safety and the environment. Next, they added the name of a county seat (the town where the county government is) to each question. They did this for all 3,143 US counties and ran the searches one by one.

In the December 2025 round, they got 361,444 search results. Of these, 327,969 showed an AI summary. That is 90.7%. In every county but one, more than 80% of searches showed a summary. Small places with little information did not get fewer summaries. A statistical model estimated about 96.2% for a county of 10,000 people and about 94.6% for a county of 1 million people. Small places were even a little higher.

The team also did a round from March to June 2025. At that time, only 67.3% of searches showed a summary. The share also kept rising, from under half in March to about three quarters in early June. This shows that Google was rolling the feature out to more searches at that time. The authors also warn that all their searches were questions, and questions are more likely to trigger (cause) an AI summary. So the 90% figure may be an upper bound (a top limit that is probably higher than the real share).

<div data-chart-slot="0"></div>

## Where does an AI summary get its information?

Each AI summary lists about 7 sources on average. The team used an AI model, gpt-5-mini, to sort the more than 150,000 cited websites into 16 types. Examples are local news, government, and "database or aggregator" websites. The authors also labeled about 100 websites by hand. Their labels matched the model's about 90% of the time.

Overall, AI summaries cited "database or aggregator" websites most often. These are websites about things like house prices, weather or population statistics. They take information from other places and organize it so it is easy to look up. But they usually do not create original content, such as their own reporting. They made up 26.1% of all cited websites. Next came government websites (18.6%) and social media or forum websites (10.4%).

The size of a place affects which sources a summary uses. In the 10% of counties with the fewest people, about 30% of a summary's sources were database or aggregator websites. In the 10% of counties with the most people, it was about 21%. "Local websites" show the opposite pattern. (These are websites that appear in the search results of only a small number of counties.) They made up about 35% in small places and about half or more in big places. Where there is more information, summaries were also a little longer. They also used fewer words that show doubt, like "may." But these differences were very small, and the authors say it is unclear whether readers would notice them.

<div data-chart-slot="1"></div>

## Study 2: Almost 2,000 people rate search results

The second study was an online experiment that was pre-registered. This means the team wrote down and registered their research plan before the study began. From May 15 to 22, 2026, the team recruited 1,971 adults on Prolific, an online platform where people sign up to take part in studies. All of them lived in the US, were 18 or older, and were fluent in English.

All the search pages in the experiment came from real Google results collected in December 2025. There were 657 "question + county" pairs. For each question, the team picked three counties with few people and three with many people. Each pair was made into three versions. The first was the AI summary version, with the summary text and the sources it listed. The second showed only the AI summary's sources as a normal list of links, with no summary text. The third was Google's normal search results. Each person was randomly given one of the versions and looked at five search pages.

For each page, participants gave a score from 1 to 7 for "relevance" (whether it answers the question and is helpful). They also scored "credibility" (whether it is accurate, believable and authentic). There were three questions for each. Finally, they answered this question: "Based on this result page, can you figure out the answer to the search query, or would you need to click on the links to get more information?" In total, there were 9,766 ratings.

## Results: with a summary, scores go up

People who saw the AI summary version gave relevance scores 0.768 points higher on average than for normal search results. Their credibility scores were 0.326 points higher (the top score was 7). In the AI summary version, the average relevance score was 5.81 for counties with few people and 5.98 for counties with many people. The credibility scores were 5.80 and 5.89.

The most important part is the second version. It listed exactly the same sources as the AI summary version, but it had no summary. Even so, the AI summary version's relevance score was 0.989 points higher than it, and its credibility score was 0.466 points higher. The authors read this as follows: the scores went up not because the sources were better, but because of the summary text itself.

The authors think it makes sense that people find a summary "more relevant," because it answers the question directly. But finding it "more credible" is worrying. Whether something is credible should depend on its sources, not on the words used to sum them up. The authors suggest that people naturally tend to trust text that reads smoothly.

## The share who felt they needed to click a source fell from over 60% to just over 30%

In the normal search results version, 67.65% (counties with few people) and 61.74% (counties with many people) of the ratings said "I would need to click on the links." In the AI summary version, this fell to only 35.80% and 32.80%. A statistical model estimated how likely people were to say they needed to click. With the AI summary version, this was about 40 percentage points lower than with normal search. It was about 46 percentage points lower than with the "same sources, no summary" version. (A percentage point is the simple difference between two percentages.)

Note that participants answered for themselves whether they needed to click. The study did not record whether they really clicked. The shares are also counted by ratings, and each person rated five pages. The authors worry that this could create a vicious cycle (a bad situation that keeps making itself worse). The richer the information and the better the summary, the fewer people click through to the websites that provided the information. These websites then lose visitors and income. So it becomes harder for them to keep producing good information in the future.

<div data-chart-slot="2"></div>

## Early finding: with a summary, it is harder to tell how much information there is

In the two versions without a summary, people clearly gave higher scores to search pages about big cities. In the normal search results version, for example, big cities got relevance scores 0.305 points higher and credibility scores 0.197 points higher. This means readers could tell, at least partly, how much information there was. But in the AI summary version, these gaps shrank to 0.173 and 0.100 points. They are no longer statistically significant (big enough that they are unlikely to be just chance).

However, this was an exploratory analysis (an extra analysis the team added after the main one). Four comparisons directly tested whether the gap really shrank, and only one of them was statistically significant. So the authors only say that AI summaries "may flatten information quality differences" (make them harder to see). More research is needed to confirm this.

## Things to keep in mind

This paper is a preprint. It has not gone through peer review (checks by other experts in the field) yet. The research was funded by the Knight Foundation.

The authors list some limitations themselves. The audits are only two points in time in 2025, and Google's system keeps changing. A different set of questions might give different results. An audit also may not match what ordinary people actually see on their screens. In addition, the people in the experiment were US adults who signed up on an online platform themselves. They were not a random sample (people chosen by chance). They looked at search pages the team rebuilt from real data, and they did not really search on Google. Also, using population to stand for how much information there is, is only a rough method.

This result seems to go against earlier studies, which found that text labeled as AI-written is trusted less. The authors explain that those studies compared the same text with different labels. This study compared two different experiences: "a summary" and "a list of links."

## What this means for you

A summary that reads smoothly and sounds sure does not mean there is plenty of information behind it. Sometimes you look up a little-known topic or local news. Sometimes you look up something important about health, exams or signing up for something. In these cases, open at least one or two sources, and check who wrote them and when.

You can also notice what kind of sources a summary lists. Are they government agencies, local media, or aggregator websites? The study's authors also call on AI companies to compensate (pay back) the websites that provide the information. They even say that when the information is not good enough, companies should consider not making a summary at all.

Next time you see an AI summary, will you scroll down first and look at its sources?
