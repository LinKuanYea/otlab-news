---
title: "Lab data, or computer random numbers? AI scans of millions of papers flag hundreds"
type: "時事"
date: "2026-12-21"
summary: "Starting December 10, a startup called Blacklight and researcher Dan Elton's Metascience Observatory each reported the same thing. They used AI tools to scan millions of papers and found hundreds where numbers shown as measured data exactly match the output of common random number generators with common seeds. Nature reported on December 18 that the two lists add up to 740 papers. This does not mean every paper was faked, but authors and journals have started to investigate."
tags: ["Reading research", "Random numbers", "AI tools", "Research integrity"]
draft: false
translated_on: "2026-12-21"
video_differs: []
primary:
  title: "Blacklight Science: papers-report-rng-data (December 10, 2026; updated December 16–18)"
  authors: "Blacklight Science (founder Derik Kauffman)"
  url: "https://blacklight.science/posts/papers-report-rng-data/"
  published: "2026-12-10"
  status: "Results posted on a company blog. Not peer-reviewed. The company says it keeps updating the entries."
  disclosures:
    - "Blacklight's founder used Anthropic's Claude in his search (Gizmodo, citing The New York Times). Elton's screening step also uses a Claude model. This article was written with help from Claude, so we note this conflict of interest."
    - "Our work environment's network settings blocked direct downloads from blacklight.science, metascienceobservatory.org and nature.com. We read stored copies with a web fetch tool and got summaries and numbers, not the full text word for word. The Nature page failed to load; we only read a summary of it."
sources:
  - title: "Blacklight Science: report on 500 papers with random-number data (December 10, 2026)"
    url: "https://blacklight.science/posts/papers-report-rng-data/"
    kind: "其他"
    license: "Not confirmed; we only cite what it says and its numbers"
    note: "What was scanned, what was excluded, two examples, journal counts, no claims about intent, limits."
  - title: "Dan Elton: Detecting unreported random number generator usage in scientific papers and datasets (December 10, 2026)"
    url: "https://moreisdifferent.blog/p/detecting-random-number-generator"
    kind: "其他"
    license: "Not confirmed; we only cite what it says and its numbers"
    note: "The matching pipeline, about 8 million PMC papers, where the 423 findings were, 34 checked by hand, how to read journal rankings."
  - title: "Metascience Observatory: Screening Europe PMC articles for RNG-generated data"
    url: "https://metascienceobservatory.org/scaling-forensic-metascience/findings/projects/europepmc-rng"
    kind: "其他"
    license: "Not confirmed"
    note: "Current list size and the review status of each paper."
  - title: "Institute for Protein Design, University of Washington: Statement on this week's Blacklight findings (December 12, 14 and 17)"
    url: "https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/"
    kind: "官方"
    license: "Not confirmed; we only cite what it says"
    note: "A response from the authors of a flagged paper."
  - title: "The Scientist: A Startup's Claim That 500 Papers Contain Random Data Divides Scientists"
    url: "https://www.the-scientist.com/a-startup-s-claim-that-500-papers-contain-random-data-divides-scientists-75411"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Criticism and support from research-integrity experts."
  - title: "Gizmodo: AI Startup Claims Hundreds of Scientific Papers Used 'Random' Number Generators… (December 15, 2026)"
    url: "https://gizmodo.com/ai-startup-claims-hundreds-of-scientific-papers-used-random-number-generators-to-produce-data-including-one-from-a-nobel-prize-winner-2000853018"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "How it started; what pseudorandom means."
  - title: "Nature: AI flags hundreds of papers with data seemingly created by random number generators (December 18, 2026)"
    url: "https://www.nature.com/articles/d41586-026-04116-6"
    kind: "新聞"
    license: "Not confirmed"
    note: "The 740 total and publishers' responses. We could not open the page and only read ai.info's summary of it."
verification:
  checked_on: "2026-12-21"
  method: "We read stored copies of four first-hand pages (Blacklight, Elton, the Observatory, the institute's statement) with a web fetch tool and took each number from them. Then we compared them with The Scientist, Gizmodo and a summary of Nature's report. We ran the random-number demo and both code examples ourselves in Python (NumPy 2.5.3)."
  read: "Four first-hand pages (stored-copy summaries and numbers, not the full text word for word), The Scientist and Gizmodo (stored-copy summaries), ai.info's summary of Nature's report. The Nature page failed to load. We did not read each flagged paper."
  reviewed_by: Lin
  rows:
    - { line: "What happened", claim: "On December 10, Blacklight reported 500 papers after scanning over a million papers with open source data", where: "Blacklight report, opening", result: "正確" }
    - { line: "What happened", claim: "Nature reported on December 18 that the two lists add up to 740 papers", where: "ai.info summary of Nature", result: "未確認", note: "We could not open the Nature page" }
    - { line: "Computer random numbers aren't random", claim: "Computer random numbers are pseudorandom: the same seed and the same algorithm give the same numbers every time", where: "Blacklight, method; Gizmodo", result: "正確" }
    - { line: "Computer random numbers aren't random", claim: "The first five normal random numbers from NumPy with seed 42 (0.4967 and so on); the same seed gives the same list twice, seed 7 gives a different one", where: "We ran it ourselves in Python (NumPy 2.5.3)", result: "新增" }
    - { line: "Computer random numbers aren't random", claim: "3.58 + 0.25 × 15 random numbers from seed 42 starts 3.70, 3.55, 3.74", where: "We ran it ourselves in Python; the formula is from Blacklight's first example", result: "新增" }
    - { line: "Two examples", claim: "A 2026 PLOS One paper: oxygen uptake of 15 athletes equals 3.58 + 0.25 × seed-42 random numbers, to 14 decimal places", where: "Blacklight, example 1", result: "新增" }
    - { line: "Two examples", claim: "A 2021 Nature paper: 78 angles match a stretch of MATLAB's default random numbers", where: "Blacklight, example 2", result: "新增" }
    - { line: "How they found them", claim: "It started with an anonymous October comment on PubPeer saying a paper's figure came from NumPy seed 42", where: "Elton, background; Gizmodo", result: "新增" }
    - { line: "How they found them", claim: "Elton's pipeline: make outputs for many generators and seeds; pull numbers from tables, supplementary files and PDF graphics; match on a GPU; AI screens out innocent cases; about 8 million PMC papers in 8–9 days", where: "Elton, method", result: "新增" }
    - { line: "Results, and how sure they are", claim: "Elton's 423 findings: 77 in tables, 237 in supplementary files, 105 in graphics; about 5 per 100,000 papers", where: "Elton, results", result: "新增" }
    - { line: "Results, and how sure they are", claim: "34 checked by hand; the AI was right on 33 (97%)", where: "Elton, footnote", result: "新增" }
    - { line: "Results, and how sure they are", claim: "The Observatory now lists 415 papers, each marked as checked by a person or not", where: "Observatory page (stored copy, December 20)", result: "新增" }
    - { line: "Not the same as faking", claim: "Disclosed simulations, plotting jitter and imputation were excluded; no claims about intent; numbers may be forgotten placeholders or undisclosed simulations", where: "Blacklight, method and ending", result: "正確" }
    - { line: "Not the same as faking", claim: "The institute of David Baker, 2024 Nobel laureate in chemistry, admitted data problems in one paper, apologized, re-measured and shared the images; an AI review of 200+ of its papers flagged 4 more", where: "Institute statement, December 12, 14, 17", result: "新增" }
    - { line: "Read journal rankings with care", claim: "Nature Communications had the most (168); this reflects its open-data rule, not worse journals", where: "Blacklight journal chart; Elton, journals", result: "正確" }
    - { line: "The debate", claim: "Criticism: many unchecked results at once, methods not shared, may discourage open data, at least one misread", where: "The Scientist", result: "正確" }
    - { line: "The debate", claim: "Several publishers began investigating or looking at data-checking tools", where: "The Scientist (Springer Nature); ai.info summary of Nature", result: "正確" }
    - { line: "Things to watch for", claim: "Blacklight estimates over 1% and a doubling in a year, without explaining how; only common seeds can be found", where: "Blacklight, limits", result: "正確" }
    - { line: "Things to watch for", claim: "Seed 42 rose from about 2022, perhaps linked to AI agents making fake data; the author calls this a guess", where: "Elton, ending", result: "正確" }
    - { line: "What this means for us", claim: "Our view: label random demo data clearly; the same goes for science fair data", where: "—", result: "觀點" }
  notes:
    - "500, 415, 409 and 380 come from different teams and dates and keep changing. We say whose number it is and from which day."
    - "\"Matches random numbers\" is not the same as \"faked\". Both teams say they make no claims about intent. We do not use the words \"fake papers\"."
quiz:
  - statement: "With the same seed and the same algorithm, a computer gives exactly the same \"random\" numbers every time."
    answer: true
    row: "Computer random numbers are pseudorandom: the same seed and the same algorithm give the same numbers every time"
    explain: "Computer random numbers are \"pseudorandom\". A fixed formula makes them one after another. So they can be repeated, and that is how the tools could find them."
  - statement: "If a tool flags a paper, that proves the authors faked their data on purpose."
    answer: false
    row: "Disclosed simulations, plotting jitter and imputation were excluded; no claims about intent; numbers may be forgotten placeholders or undisclosed simulations"
    explain: "The people who ran the scan make no claim about intent. The numbers may be placeholders that someone forgot to replace, or a simulation that was not explained."
  - statement: "Nature Communications had the most flagged papers, so it is a worse journal than the others."
    answer: false
    row: "Nature Communications had the most (168); this reflects its open-data rule, not worse journals"
    explain: "This has to do with its rule that authors must share their raw data. Only open data can be checked."
ai_roles:
  - { task: "Choosing the topic, finding sources, reading first-hand pages and news, drafting in Chinese and English", by: "AI (Claude)" }
  - { task: "Checking each section against the sources, writing the check table, running the random-number demo", by: "AI (Claude)" }
  - { task: "Reviewing, confirming the checks, deciding to publish", by: "Lin" }
charts:
  - title: "Blacklight's 500 papers (December 10): the journals that came up most"
    unit: "papers"
    note: "Blacklight's journal chart (December 10 version; some entries were corrected later). 136 journals in all; only the top 6 are shown. A high count partly means the journal publishes a lot and asks authors to share raw data. It does not mean the journal is worse."
    groups:
      - label: "Flagged papers"
        bars:
          - { label: "Nature Communications", value: 168 }
          - { label: "PLOS One", value: 47 }
          - { label: "Nature", value: 20 }
          - { label: "PeerJ", value: 19 }
          - { label: "Communications Biology", value: 14 }
          - { label: "Scientific Reports", value: 12 }
  - title: "Elton's 423 findings: where the numbers were hiding"
    unit: "findings"
    note: "Dan Elton's blog (December 10, updated December 12–13). Supplementary files are the spreadsheets and data files attached to a paper. Few people read them closely, yet most findings were there. The three groups add up to 419, four fewer than the total of 423; the source does not explain the gap."
    groups:
      - label: "Where the numbers were"
        bars:
          - { label: "Supplementary files", value: 237 }
          - { label: "Points in PDF figures", value: 105 }
          - { label: "Tables in the paper", value: 77 }
corrections:
  - date: "2026-12-21"
    kind: "補充"
    where: "Note under the second chart"
    what: "The three groups (237 supplementary files, 105 PDF figures, 77 tables) add up to 419, four fewer than Elton's total of 423. The source does not explain the gap, so the chart note now says so. No numbers were changed."
    found: "While re-reading Elton's post for the video."
---

## What happened

On December 10, a startup called Blacklight Science posted on its blog. It had used AI tools to scan more than a million papers that share their raw data. In 500 of them, numbers presented as lab measurements were exactly the same as the output of a computer's random number generator. The papers did not say the numbers were simulated. On the same day, researcher Dan Elton posted a second list of his own. Nature reported on December 18 that, without double counting, the two lists add up to 740 papers. (We could not open the Nature page, so this number comes from a summary of it.)

## Computer random numbers aren't random

If you have written code, you may have used `random`. Computer random numbers are called *pseudorandom*. Nobody rolls a die. A fixed formula makes them one after another, starting from a value called a **seed**.

Think of a very thick book full of numbers. The numbers look like they follow no pattern, and the seed tells you which page to start reading on. Start on the same page and you always read the same numbers. This is on purpose: programmers need a program to give the same result every time, so they can repeat a result and find mistakes.

We tried it ourselves with Python's NumPy. (The real output has more digits. We kept 4.)

```python
import numpy as np

# Seed 42, then 5 normal random numbers
np.random.seed(42)
print(np.random.randn(5))
# [ 0.4967 -0.1383  0.6477  1.523  -0.2342]

# Same seed, run it again
np.random.seed(42)
print(np.random.randn(5))
# [ 0.4967 -0.1383  0.6477  1.523  -0.2342]
# exactly the same

# Change the seed to 7
np.random.seed(7)
print(np.random.randn(5))
# [ 1.6905 -0.4659  0.0328  0.4075 -0.7889]
# a different list
```

With one more line, these random numbers turn into numbers that look like measurements:

```python
np.random.seed(42)
# centered on 3.58, spread about 0.25
data = 3.58 + 0.25 * np.random.randn(15)
print(data.round(2))
# [3.7  3.55 3.74 3.96 3.52 3.52 3.97
#  3.77 3.46 3.72 3.46 3.46 3.64 3.1
#  3.15]
```

These 15 numbers look just like measurements from 15 people. In the first example below, Blacklight says the 15 numbers in a paper are exactly what this line makes.

So if someone makes numbers with a common tool and a common seed, anyone can make them again and compare them digit by digit. 42 is one of the most popular seeds in code examples.

## Two examples

Blacklight gave two examples. In a 2026 PLOS One paper, Figure 1 shows the oxygen uptake of 15 athletes in a 3,000-meter run. All 15 numbers equal "3.58 plus 0.25 times the seed-42 random numbers", the same to 14 decimal places. Real measurements could never match that closely by chance. In a 2021 Nature paper, 78 angles in a figure are the same as a stretch of MATLAB's default random numbers.

## How they found them

It started in October. On PubPeer, a website where scientists discuss papers, an anonymous comment said one paper's figure was made with NumPy seed 42. After that, two groups ran large searches.

Elton explained his method. First, the computer makes long lists of random numbers from many tools and many seeds. Next, it pulls numbers out of papers: from tables, from attached data files, and from the points in PDF figures. A graphics card then looks for matches. Finally, an AI model reads the context and removes innocent cases. He scanned about 8 million open-access papers in medicine and life sciences. The run took 8 to 9 days.

## Results, and how sure they are

Elton found 423 cases, about 5 in every 100,000 papers. Most of them (237) were in *supplementary files*, the spreadsheets attached to a paper. That is more than in the paper's own tables (77), because few people read the attached files closely. He checked 34 cases carefully by hand. The AI's judgment was right on 33, about 97%. The unchecked cases may still include mistakes. His website now lists 415 papers and marks whether a person has checked each one.

<div data-chart-slot="1"></div>

## Not the same as faking

Both teams stress that they make no claims about why the numbers are there. Some uses are normal: a paper that says its data is simulated, small "jitter" that plotting software adds so dots don't overlap, or a standard way of filling in missing values. These were removed. Some of the rest may be placeholder numbers that someone forgot to replace, or simulations that were not explained. Either way, any conclusion built on those numbers needs a second look.

One flagged paper has David Baker, the 2024 Nobel Prize winner in chemistry, as senior author. On December 12, his institute said the data had problems and apologized to readers and the journal. On December 14, it re-measured the data by hand from 67 electron microscope images and shared them. On December 17, it said an AI agent had checked more than 200 of its papers and flagged 4 more. Baker said he takes full responsibility as senior author.

## Read journal rankings with care

On Blacklight's list, Nature Communications had the most papers: 168. But both teams warn that this journal publishes many papers and asks authors to share raw data, so its papers are *easier to check*. Journals that keep data hidden can't be checked at all. A high rank does not mean a worse journal.

<div data-chart-slot="0"></div>

## The debate

Not everyone agrees with this approach. The Scientist reported several concerns from research-integrity experts. Posting hundreds of AI results that no person has checked can make correcting the record harder. Blacklight's blog does not say which AI it used or how many cases people checked. Some worry scientists will stop sharing data. Someone has already shown that at least one case was a misread. Meanwhile, Springer Nature and other publishers have started investigating flagged papers and looking at data-checking tools.

## Things to watch for

- 500, 415 and 740 come from different teams on different days, and they keep changing. Blacklight corrected some entries between December 16 and 18.
- Blacklight estimates that over 1% of research papers with real data have this problem, and that the share doubled in a year. It does not explain how it got these numbers.
- The method only finds common tools with common seeds. Rare seeds or hand-typed numbers can't be found, so these lists show only part of the picture.
- Elton saw seed 42 become more common from about 2022. He suspects AI coding tools that make up data for people, but he says this is a guess.

## What this means for us

Using random numbers to make demo data is normal. We do it in class too. The problem starts when those numbers get copied into a report, a science fair project or a paper without a clear label. Then readers take them as real. Three good habits for projects: say which data is simulated and which seed you used; keep your raw data together with your code; and before you hand it in, check where every number in every chart came from.

Think about it: if someone pointed at a table in your report and asked, "Where did these numbers come from?", could you answer?
