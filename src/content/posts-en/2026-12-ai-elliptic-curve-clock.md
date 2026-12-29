---
title: "The internet's deadline to change its locks is moving closer. That does not mean the locks are broken"
type: "時事"
date: "2026-12-29"
summary: "On December 23, Axios cited unnamed sources who said major security leaders are preparing for the possibility of less than six months to move away from modern encryption. Its main example is a paper that Kaiyi Zhang, a postdoc at Tsinghua University in Beijing, wrote with an OpenAI model. It claims a new attack on elliptic curve cryptography, but at today's key sizes it is slower than the old method, and no human has reviewed it yet. This article separates two things: a deadline that moved closer, and locks that are broken. They are not the same."
tags: ["Cybersecurity", "Cryptography", "AI research", "Reading research"]
draft: false
translated_on: "2026-12-28"
video_differs: []
primary:
  title: "Kaiyi Zhang: Elliptic Curve Discrete Logarithms in L[1/2] Time (research preprint, version 1, December 16, 2026, 37 pages)"
  authors: "Kaiyi Zhang, Tsinghua University (Beijing)"
  url: "https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026"
  published: "2026-12-16"
  status: "Preprint, not peer-reviewed. The author writes that it is \"primarily AI-generated\" and that \"no part of the work has been both checked and understood by a human.\""
  disclosures:
    - "This article was written with help from Anthropic's Claude, and Anthropic is part of this story: it says it found weaknesses in encryption, it moved up its own deadline, and it limits Claude's cryptography research. OpenAI did the same three things, and we hold both companies to the same standard."
    - "We downloaded the full paper PDF directly from the author's GitHub. Mr. Lin supplied the full Axios text, and we rechecked every sentence against it on December 28, 2026. For the other statements and reports, we read stored copies with a web fetch tool and took summaries and quotes, not the full text word for word. We read the New York Times and Financial Times reports only as retold by other media."
sources:
  - { title: "Kaiyi Zhang's paper PDF, README and GitHub project kzoacn/math", url: "https://github.com/kzoacn/math", kind: "論文", license: "Paper CC BY 4.0; code MIT", note: "The algorithm's claims, what was machine-checked, the AI role (pages 1, 2, 31)." }
  - { title: "Axios: Scoop: New AI breakthroughs cut encryption's survival clock (December 23, 2026)", url: "https://www.axios.com/2026/12/23/ai-encryption-survival-clock", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Full text, supplied by Mr. Lin: the less-than-six-months claim, comments by Green, Schneier and Rubin, limits by AI companies and their timelines." }
  - { title: "Scott Aaronson's blog Shtetl-Optimized (December 16, 2026)", url: "https://scottaaronson.blog/?p=10496", kind: "其他", license: "Not confirmed; we only cite what it says", note: "Zhang's estimate of about 2^151 steps at 256 bits, against about 2^128 for the old method." }
  - { title: "NSA press release: NSA Advises Immediate Transition to Post-Quantum Cryptography (December 2, 2026)", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/", kind: "官方", license: "US government work", note: "Advises those who run national security systems to speed up the move to post-quantum cryptography right away." }
  - { title: "Joint statement by ONCD, NSA and CISA (December 2, 2026)", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/", kind: "官方", license: "US government work", note: "No \"immediate and widespread threat\"." }
  - { title: "Joint statement by OpenAI and Anthropic (December 5, 2026)", url: "https://openai.com/index/joint-statement-recent-advances-cryptography/", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Found weaknesses while testing models, reported them, not publishing methods, own systems switched by the first half of 2027." }
  - { title: "NIST statement (December 3, 2026)", url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security", kind: "官方", license: "US government work", note: "Still confident in the post-quantum standards; will publish a faster retirement timeline." }
  - { title: "Google: Keeping HTTPS connections safe in Chrome (December 3, 2026; updated December 11)", url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Stops trusting certificate authorities with P-256 keys from March 15, 2027." }
  - { title: "Germany's BSI: KI-Modelle und Kryptografie (December 15, 2026; updated December 18)", url: "https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/KI-Modelle_Kryptografie_261215.html", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Consumers need not act for now; replace 256-bit curves with at least 384 bits as a temporary step." }
  - { title: "UK NCSC: NCSC advises urgent action on migration to post-quantum cryptography (December 2, 2026)", url: "https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Most users and systems should take a measured approach." }
  - { title: "CNA: Administration for Cyber Security to publish government post-quantum migration strategy by year end (December 4, 2026, in Chinese)", url: "https://www.cna.com.tw/news/afe/202612040272.aspx", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Taiwan's government agencies aim to finish by 2035." }
  - { title: "ctlogs.dev: Chrome P-256 CA distrust (third-party count)", url: "https://ctlogs.dev/blog/post-quantum-tls-certificates", kind: "其他", license: "Not confirmed; we only cite its numbers", note: "Key types of certificates issued in November 2026." }
  - { title: "Liberty Times: AI threatens encryption, response window may shrink to under six months (December 24, 2026, in Chinese)", url: "https://news.ltn.com.tw/news/world/breakingnews/5683120", kind: "新聞", license: "Not confirmed", note: "A Chinese summary of Axios, used for comparison." }
  - { title: "Google DeepMind: Dedicated cryptanalysis safeguards for Gemini (December 27, 2026)", url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Limits on using Gemini to break cryptography." }
  - { title: "Anthropic: Cyber safeguards for cryptanalysis (December 8, 2026)", url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Update to its usage policy." }
  - { title: "OpenAI usage policies (updated December 17, 2026)", url: "https://openai.com/policies/usage-policies/", kind: "官方", license: "Not confirmed; we only cite what it says", note: "What is banned, what is exempt, and the changelog." }
  - { title: "IACR Board of Directors statement (December 21, 2026)", url: "https://iacr.org/policy/ai_statement.html", kind: "官方", license: "Not confirmed; we only cite what it says", note: "The cryptology association's position on AI restrictions." }
  - { title: "The Next Web on Zhang's paper and the account ban (December 18, 2026)", url: "https://thenextweb.com/news/gpt-6-3-astra-elliptic-curve-attack-kaiyi-zhang", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "The ban; retells the Financial Times interview with Peikert." }
  - { title: "PostQuantum.com: overview of the follow-up papers (updated December 22, 2026)", url: "https://postquantum.com/security-pqc/ai-ecdlp-paper-pipeline/", kind: "其他", license: "Not confirmed; we only cite what it says", note: "The 18 follow-up papers, cost estimates, and whether anyone checked them." }
  - { title: "Let's Data Science: estimates for Zhang's paper (December 17, 2026)", url: "https://letsdatascience.com/news/tsinghua-researcher-says-gpt-63-astra-built-slower-elliptic-fe35b6bf", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Reports Ruffing's estimate of more than 2^2000." }
  - { title: "The Block, retelling the New York Times of December 7 (December 8, 2026)", url: "https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Unnamed sources say the weakness involves elliptic curves." }
  - { title: "Cointelegraph, retelling the New York Times cost estimate (December 10, 2026)", url: "https://cointelegraph.com/news/anthropics-elliptic-curve-attack-could-cost-hundreds-of-millions-to-billions", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "An attack would cost hundreds of millions to billions of dollars." }
  - { title: "TechCrunch: OpenAI plans a pilot for cryptography researchers (December 21, 2026)", url: "https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Daybreak for Cryptography." }
verification:
  checked_on: "2026-12-28"
  method: "We downloaded the full paper PDF from the author's GitHub, converted it to text and compared it sentence by sentence. For Axios, we used the full text supplied by Mr. Lin and rechecked every Chinese and English sentence, the charts and this table. For the other statements and reports, we read stored copies with a web fetch tool, took quotes and numbers item by item, and compared them with each other. We ran the small-curve example and the year calculation ourselves in Python."
  read: "Read word for word: the full Axios report of December 23; the full 37-page paper (focusing on pages 1–4, 7–9 and 31; we cannot judge whether the math proofs on pages 5–30 are correct), the project front page, README and Lean notes. Read as stored summaries and quotes: Aaronson's blog, the NSA press release, the joint statement by three US offices, the OpenAI and Anthropic joint statement, both companies' usage policies, the Google DeepMind post, the IACR statement, NIST, Chrome, BSI, NCSC, CNA, Commercial Times, The Next Web, PostQuantum.com, Let's Data Science and TechCrunch. Original not read: the New York Times, December 7 and 9 (we read The Block and Cointelegraph), the Financial Times (we read The Next Web), Zhang's taken-down post, Kiltz's paper PDF (we read quotes on PostQuantum.com), Ruffing's post on X, the NSA technical advisory PDF and the CISA page."
  reviewed_by: "Lin"
  rows:
    - { line: "What happened", claim: "Axios, December 23: major security leaders are quietly preparing for the possibility of less than six months to move away from modern encryption", where: "Axios full text, opening paragraph", result: "已修正", note: "The sources are unnamed. Our first draft wrongly said \"leaders of big cybersecurity companies\" and \"worst case\"" }
    - { line: "What happened", claim: "Axios does not explain how six months was estimated and does not say encryption will be broken in six months", where: "Axios full text, read throughout", result: "新增", note: "The \"Threat level\" part only says some leaders question whether six months is enough to upgrade their most critical systems" }
    - { line: "What happened", claim: "Kaiyi Zhang is a postdoctoral researcher at Tsinghua University in Beijing and used OpenAI's GPT-6.3 Astra", where: "Axios, \"Driving the news\"; paper page 31 names OpenAI Codex; transcripts/README says GPT-6.3 Astra was used in the research phase", result: "正確" }
    - { line: "What happened", claim: "Axios says the method is still slower than existing techniques for attacking widely used elliptic curves", where: "Axios, \"Driving the news\"", result: "新增" }
    - { line: "A deadline to change the locks is not the day the locks open", claim: "US government: no \"immediate and widespread threat\"; OpenAI and Anthropic: not \"an immediate threat to the public\"; BSI: no acute threat at present", where: "Joint statement by three US offices, December 2; OpenAI and Anthropic joint statement, December 5; BSI update, December 18", result: "正確", note: "All three describe the overall situation. The US statement also warns that fast AI progress could change this" }
    - { line: "A deadline to change the locks is not the day the locks open", claim: "Many US companies depend on technology vendors that must also support the new algorithms", where: "Axios, \"The big picture\"", result: "新增" }
    - { line: "A deadline to change the locks is not the day the locks open", claim: "Rubin (CEO of Illumio): \"I think we're racing a clock that is not a real clock\"; tomorrow it could be much faster", where: "Axios, \"Threat level\"", result: "新增" }
    - { line: "Encryption depends on a problem that is hard to solve backwards", claim: "A 256-bit curve has about 10^77 possibilities", where: "Our calculation (2^256 is about 1.16 × 10^77)", result: "新增" }
    - { line: "Try it yourself", claim: "On y² = x³ + x + 1 (mod 13), adding the point (4, 2) nine times returns to the point at infinity; 5 times gives (11, 11)", where: "We ran it in Python; the paper's Example 3.3 uses the same curve and point (page 7)", result: "新增" }
    - { line: "Try it yourself", claim: "At one trillion tries per second, 2^128 steps take about 10^19 years", where: "Our calculation", result: "新增" }
    - { line: "What the paper says", claim: "Version 1 of the paper, December 16, 37 pages, claims a classical algorithm for elliptic curve discrete logarithms in time L[1/2, √12]", where: "Paper page 1 abstract; README", result: "正確" }
    - { line: "What the paper says", claim: "The author says it is the first publicly described classical method to reach L[1/2] (\"to the best of our knowledge\")", where: "Paper page 1 abstract", result: "正確" }
    - { line: "What the paper says", claim: "The paper says it is primarily AI-generated, awaits human review, and neither time bound predicts a practical crossover", where: "Paper page 1", result: "正確" }
    - { line: "What the paper says", claim: "As of this version, no part has been both checked and understood by a human", where: "Paper page 31, Provenance", result: "正確" }
    - { line: "What the paper says", claim: "The Lean proof that comes with the paper only covers a version with some constant c, not the √12 in the abstract", where: "Paper page 1, abstract, Theorems 1.1 and 1.2; page 31", result: "已修正", note: "Our first draft wrongly said the √12 is in the title" }
    - { line: "What the paper says", claim: "On December 18, a contributor added files that they say fully prove √12; the front page still says the bound awaits full formal verification", where: "GitHub kzoacn/math, merge #7 (commit 35a9c81), THEOREM12_README, front page README", result: "新增", note: "A December 18 note by the Cloud Security Alliance also says these files had no independent review" }
    - { line: "Are today's keys still safe?", claim: "At 256 bits, Zhang estimates about 2^151 steps; the common old method (Pollard rho) needs about 2^128", where: "Aaronson's blog, December 16, citing Zhang; The Next Web, December 18, same numbers", result: "未確認", note: "Not in the paper itself; Zhang's original post was taken down" }
    - { line: "Are today's keys still safe?", claim: "2^151 is 2^23 times 2^128, about 8.4 million times", where: "Our calculation", result: "新增" }
    - { line: "Are today's keys still safe?", claim: "Ruffing (Blockstream), using the limits in the paper's proof, estimates more than 2^2000 steps at 256 bits", where: "Let's Data Science, December 17; Trending Topics, December 17; Cloud Security Alliance, December 18", result: "未確認", note: "Read only as reported by others; Ruffing called it preliminary and used an AI model" }
    - { line: "Are today's keys still safe?", claim: "18 follow-up papers appeared on December 16–20, all disclosing some AI use; Kiltz's version is about 2^87 counting only the leading term, below the old method, but \"does not imply a practical attack\"; no full independent check found", where: "PostQuantum.com, updated December 22", result: "新增", note: "A single source. It quotes Kiltz: \"the hidden constants are large, so our bound does not imply a practical attack.\" We could not open Kiltz's PDF" }
    - { line: "Are today's keys still safe?", claim: "Green (Johns Hopkins) said, \"That is amazing\"; Axios reports Green as saying it opens a new avenue for exploration", where: "Axios, \"Driving the news\"", result: "已修正", note: "Our first draft put Axios's words in quotation marks as Green's" }
    - { line: "Are today's keys still safe?", claim: "Peikert (Michigan): not yet a practical attack, but extremely strong in theory", where: "The Next Web, citing the Financial Times", result: "正確" }
    - { line: "Are today's keys still safe?", claim: "The 120 in chart 1 is the security goal in the BSI's technical guideline; BSI also warns that if the new results are confirmed and improved, 256-bit and 384-bit curves could both fall below it", where: "BSI update, December 18", result: "已修正", note: "The German says \"angestrebte\" (aimed for). Our first draft called it a requirement" }
    - { line: "Are today's keys still safe?", claim: "Schneier: even a major breakthrough could leave hackers billions of years away from reading private emails; also warned against blindly trusting AI company warnings", where: "Axios, \"Reality check\"", result: "正確", note: "Our first draft left out the second half" }
    - { line: "A post taken down and an account banned", claim: "Zhang's blog post was taken down; the page says \"To prevent public panic, this article has been taken down\"; the paper and code remain on GitHub", where: "Axios, \"Between the lines\"; kaiyizhang.com stored copy (read December 26); we downloaded the paper from GitHub again on December 28", result: "正確" }
    - { line: "A post taken down and an account banned", claim: "Zhang says OpenAI banned the account on December 15; as of December 18, OpenAI had not publicly explained why", where: "The Next Web, December 18; Aaronson's blog", result: "正確", note: "The time of the ban is Zhang's own account" }
    - { line: "A post taken down and an account banned", claim: "Anthropic changed its usage policy on December 8; Opus 5.6 (December 21) blocks most cryptography research and large areas of advanced math; Anthropic says it started broad on purpose", where: "Anthropic announcement, December 8; Axios, \"Between the lines\"", result: "正確" }
    - { line: "A post taken down and an account banned", claim: "OpenAI changed its usage policy on December 17 to ban developing or improving attacks on widely used cryptography; explaining published work and designing new schemes are exempt; it also plans a researcher pilot", where: "OpenAI usage policies and changelog; Axios, \"Between the lines\" (nearly a week after release); TechCrunch, December 21", result: "正確" }
    - { line: "A post taken down and an account banned", claim: "On December 27, Google announced safeguards on its newest Gemini models against breaking cryptography", where: "Google DeepMind blog, December 27", result: "新增" }
    - { line: "A post taken down and an account banned", claim: "IACR, December 21: access to AI tools \"must not depend on security clearances, citizenship, or institutional prestige\"", where: "IACR statement, position 6; Axios, \"The other side\"", result: "新增", note: "The statement itself does not name any company" }
    - { line: "What else happened this month", claim: "On December 2, the NSA advised those who run national security systems to \"immediately accelerate\" the move to post-quantum cryptography and said AI companies had disclosed discoveries affecting some cryptographic systems in use", where: "NSA press release", result: "已修正", note: "The word is \"advises.\" Our first draft said \"told\"" }
    - { line: "What else happened this month", claim: "The same day, a joint ONCD, NSA and CISA statement said there is no immediate and widespread threat", where: "Joint statement, sentence 10", result: "正確" }
    - { line: "What else happened this month", claim: "On December 5, OpenAI and Anthropic said they each found weaknesses while testing unreleased models, reported them, are not publishing methods, and moved their own switch from several years out to the first half of 2027", where: "OpenAI and Anthropic joint statement; Axios, \"The big picture\"", result: "正確" }
    - { line: "What else happened this month", claim: "New York Times, December 7: unnamed sources say the weakness involves elliptic curve cryptography, one says only a weaker version; December 9: Anthropic researchers estimate an attack would cost hundreds of millions to billions of dollars", where: "The Block, December 8; Cointelegraph, December 10; TechCrunch, December 22 (all retelling)", result: "未確認", note: "We did not read the original; the companies have not said publicly which encryption is affected" }
    - { line: "What else happened this month", claim: "NIST, December 3: still confident in the post-quantum standards; will publish a more aggressive retirement timeline", where: "NIST statement", result: "正確" }
    - { line: "What else happened this month", claim: "Chrome: from March 15, 2027, it stops trusting certificate authorities with ECDSA P-256 keys, and affected sites show a full-page warning", where: "Google blog, paragraph 3", result: "正確" }
    - { line: "What else happened this month", claim: "Amazon, Cisco, JPMorgan Chase, Microsoft, Okta and Cloudflare are also speeding up adoption of stronger encryption standards", where: "Axios, \"The big picture\"", result: "新增" }
    - { line: "What else happened this month", claim: "Of website certificates issued in November 2026, about 50.8% used P-256, 39.4% used RSA 2048, and 0 used post-quantum keys", where: "ctlogs.dev third-party count (about 629 million)", result: "新增", note: "A third-party count, not an official number" }
    - { line: "What else happened this month", claim: "Chrome's rule is about the key of the certificate authority, not the website's own key", where: "Google blog (updated December 11)", result: "已修正", note: "Our first draft made it sound as if every website with a P-256 key must change" }
    - { line: "Found by AI, and written by AI", claim: "The paper says Zhang set the goal and OpenAI Codex contributed substantially to design, derivations, formalization, tests and writing", where: "Paper page 31", result: "正確" }
    - { line: "Found by AI, and written by AI", claim: "Zhang published the research chat logs on GitHub", where: "Project transcripts/README.md", result: "新增" }
    - { line: "Found by AI, and written by AI", claim: "Cryptographers have spent years urging companies to upgrade", where: "Axios, \"Reality check\"", result: "新增", note: "Our first draft gave Schneier a view he did not state here; we removed it" }
    - { line: "Found by AI, and written by AI", claim: "Our view: even if this paper turns out to be wrong, changing the locks is still worth doing", where: "—", result: "觀點" }
    - { line: "What this means for us", claim: "BSI: consumers do not need to act for now; UK NCSC: for most users and systems, overall cyber resilience matters, with \"a measured approach\" to migration", where: "BSI point 9; NCSC CEO statement", result: "已修正", note: "Our first draft said \"individuals do not need urgent action,\" which is not in the statement" }
    - { line: "What this means for us", claim: "BSI recommends replacing 256-bit curves with at least 384 bits where an immediate switch to post-quantum cryptography is not possible; this cannot replace that switch", where: "BSI points 7 and 8 (December 18 update)", result: "正確" }
    - { line: "What this means for us", claim: "Taiwan's Administration for Cyber Security plans to publish a government post-quantum migration strategy by year end, with a 2035 target", where: "CNA, December 4; Commercial Times, December 10", result: "正確", note: "As of December 28, we have not found that it has been published" }
    - { line: "What this means for us", claim: "Our view: your online bank and your LINE will not be broken tomorrow because of this paper", where: "Based on Axios (\"still slower than existing techniques\") and BSI (no acute threat at present)", result: "觀點" }
  notes:
    - "After getting the full Axios text on December 28, 2026, we rechecked every sentence. We fixed 8 mistakes in our first draft. For example, it called the \"security leaders\" leaders of \"big cybersecurity companies,\" gave Schneier a view he did not state, and made it sound as if Chrome's rule affects more than half of all websites."
    - "We do not judge whether the paper's math proof is correct. We only report what the paper itself claims and its stated limits, plus what experts said."
    - "This article contains no details that could be used for an attack. The small-curve example is a common textbook case in a world of only 13 numbers that anyone can compute."
    - "Neither 2^151 nor 2^2000 appears in the paper. We read both only as reported by others, so we mark them as unconfirmed."
ai_roles:
  - { task: "Choosing the topic, finding sources, downloading the paper, reading statements and reports, writing the Chinese and English drafts", by: "AI (Claude)" }
  - { task: "Checking each sentence against sources, writing the fact-check table, running the small-curve example", by: "AI (Claude)" }
  - { task: "Reviewing, confirming the fact-check, deciding to publish", by: "Mr. Lin" }
charts:
  - title: "How many steps to solve one 256-bit elliptic curve?"
    unit: "power of 2"
    max: 160
    note: "These numbers are powers of 2: each +1 means twice as many steps, so higher is harder to break. 2^128 for the old method is the usual estimate. 2^151 is Zhang's rough estimate and counts only the biggest part of the formula (reported on Aaronson's blog, December 16); it is not in the paper. Using the limits in the paper's proof, Ruffing got more than 2^2000, which does not fit on this chart. 120 is the security goal in the BSI's technical guideline (update of December 18)."
    groups:
      - label: "Steps needed (power of 2)"
        bars:
          - { label: "BSI security goal", value: 120, detail: "Germany's BSI wants at least this much" }
          - { label: "Old method", value: 128, detail: "Pollard rho, about 2^128 steps" }
          - { label: "New paper", value: 151, detail: "Author's rough estimate, unconfirmed; about 8.4 million times slower" }
  - title: "Website certificates issued in November 2026: the website's own key type"
    unit: "%"
    max: 60
    note: "A third-party site, ctlogs.dev, counted about 629 million publicly logged certificates. Not an official number; the rest is about 0.3%. These are the websites' own keys. What Chrome will stop trusting from March 15, 2027 is P-256 keys of the authorities that issue certificates. That is a different key."
    groups:
      - label: "Share"
        bars:
          - { label: "P-256 (curve)", value: 50.8 }
          - { label: "RSA 2048", value: 39.4 }
          - { label: "P-384 (curve)", value: 6.4 }
          - { label: "RSA 4096", value: 3.1 }
          - { label: "Post-quantum", value: 0 }
---

## What happened

On December 23, the US news site Axios reported that major security leaders are quietly preparing for one possibility: they may have "less than six months" to move away from modern encryption. That is much shorter than many people expected. This comes from unnamed sources. Axios did not explain how the six months were estimated, and it did not say that encryption will be broken in six months.

The report's main example is Kaiyi Zhang, a postdoctoral researcher at Tsinghua University in Beijing. Using OpenAI's new model GPT-6.3 Astra, Zhang posted a paper on December 16 (Beijing time) that claims a new way to attack the math problem behind "elliptic curve cryptography." The same Axios report says the method is still slower than existing ways of attacking the elliptic curves in wide use today.

## A deadline to change the locks is not the day the locks open

This story mixes two things that are easy to confuse:

- **The deadline to change the locks:** the date by which security leaders think new encryption should be in place. It is an estimate for preparing early, and it keeps changing.
- **The locks being broken:** someone really has a method that can open the keys we use today, in a time and at a cost that are possible.

As of December 28, we found no public evidence that the second thing has happened. The US government says there is no "immediate and widespread threat." OpenAI and Anthropic say their findings "aren't an immediate threat to the public." Germany's cybersecurity agency, BSI, also says there is no acute threat at present.

So why hurry? First, changing the locks takes a long time. Axios says many US companies must wait until their technology suppliers also support the new algorithms. Second, nobody knows what has been found but not made public. Andrew Rubin, CEO of the security company Illumio, told Axios, "I think we're racing a clock that is not a real clock." Rubin means that whatever the speed is today, it could be much faster tomorrow.

## Encryption depends on a problem that is hard to solve backwards

When you open your school website, send a LINE message or pay by card, encryption protects you. One big family of it is called public-key cryptography. It is built on problems that are easy to compute forwards but very hard to compute backwards.

Elliptic curve cryptography uses this problem. On a curve there is a starting point P and a special rule for "adding" points. Add P to itself k times and you get Q. A computer does this in an instant. But if you only know P and Q, finding k is very hard. This is called the discrete logarithm problem. On the 256-bit curves used today, there are about 10^77 possible values of k.

The best general method we know (called Pollard rho, from 1978) needs about 2^128 steps. Even a computer that tries one trillion steps per second would need about 10^19 years. That is hundreds of millions of times the age of the universe.

## Try it yourself

In a tiny "toy world," solving it backwards is easy. The curve below is y² = x³ + x + 1, and every number is the remainder after dividing by 13. The paper uses the same curve and point in its example on page 7.

```python
p = 13  # a world with only 13 numbers: 0 to 12

def add(P, Q):
    # "adding" two points on y² = x³ + x + 1
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0:
        return None          # the "point at infinity", like zero
    if P == Q:
        s = (3*x1*x1 + 1) * pow(2*y1, -1, p) % p
    else:
        s = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (s*s - x1 - x2) % p
    return (x3, (s*(x1 - x3) - y1) % p)

P = (4, 2)
Q = (11, 11)       # someone added P to itself k times and got Q

R, k = P, 1
while R != Q:      # try one by one
    R, k = add(R, P), k + 1
print(k)           # 5
```

Here there are only 9 possibilities (adding P nine times returns to the point at infinity), so we find k after 5 tries. A real curve has about 2^256 possibilities, so trying them one by one is impossible, and the smarter old method still needs 2^128 steps. The new paper tries to find a path whose cost grows more slowly as the numbers get bigger.

## What the paper says

The paper is 37 pages long and is called "Elliptic Curve Discrete Logarithms in L[1/2] Time." It claims a method that works on any elliptic curve over any finite field and does not need a quantum computer. Its running time is described by a formula called L[1/2]. The author says that, as far as he knows, it is the first publicly described method of this kind to reach that level for general elliptic curves.

Roughly, L[1/2] means the difficulty grows more slowly than before as keys get longer. With the best old method, the number of steps is about the square root of the number of possibilities (2^128 for 256 bits), so every 2 extra bits doubles the work. If the paper is right, longer keys protect you less than people thought.

But on page 1 the paper itself says: "This primarily AI-generated work awaits human review. Neither time bound predicts a practical crossover." In other words, it does not say at what key size the new method would start to beat the old one. On page 31 it adds that "no part of the work has been both checked and understood by a human."

The paper comes with a Lean proof (Lean is a tool that lets a computer check a math proof step by step). But that proof only covers a version with "some constant," not the √12 given in the abstract. On December 18, another contributor added files to the project and said they fully prove √12 in Lean. However, the project's front page still says the √12 bound "awaits full formal verification," and we found no independent check.

## Are today's keys still safe?

For the 256-bit keys used today, the new method is still slower than the old one. According to Scott Aaronson, a computer scientist at the University of Texas, Zhang roughly estimated about 2^151 steps for his method, compared with about 2^128 for the old one. That is 23 more powers of two, or about 8.4 million times slower. This number is not in the paper, and Zhang's original post has been taken down, so we mark it as unconfirmed.

This kind of rough estimate counts only the biggest part of the formula. The parts left out may be very large. Tim Ruffing, a researcher at the company Blockstream, used the limits in the paper's own proof instead and got more than 2^2000 steps. (Ruffing called this a preliminary estimate made with help from AI.) The two numbers are so far apart that nobody can yet say what the real cost is. What they share is that both are slower than the old method.

<div data-chart-slot="0"></div>

Within days, 18 follow-up papers appeared, and all of them say they used some AI. In a version by the German cryptographer Eike Kiltz, the step count falls below the old method if you look only at the biggest part of the formula. But Kiltz writes that the constants left out are large, so the result "does not imply a practical attack." As of December 22, we found no independent check of the full argument of any of these papers.

Three experts quoted in news reports each make a different point:

- **Matthew Green (Johns Hopkins University):** told Axios, "That is amazing." In Axios's words, Green said the method opens a new avenue for exploration.
- **Chris Peikert (University of Michigan):** told the Financial Times it is "not yet a practical attack" but "extremely strong" in theory. Peikert worries that AI could keep improving it until it works in practice.
- **Bruce Schneier (cryptographer):** told Axios that even after a major breakthrough, hackers could still be billions of years away from reading your private emails. Schneier also warned people not to blindly trust warnings from AI companies while their most worrying findings stay secret: "There's random fears, but no one knows what the hell they're scared about."

## A post taken down and an account banned

Zhang says OpenAI banned the account on the morning of December 15. As of a December 18 report, OpenAI had not publicly explained why. Zhang later removed the blog post that introduced the research. The page now only says: "To prevent public panic, this article has been taken down." The paper, the Lean proofs and the research chat logs are still on his GitHub. We could still download them on December 28.

This month, three AI companies limited the use of their models for research on breaking encryption:

- **Anthropic:** changed its usage policy on December 8. Claude Opus 5.6, released on December 21, blocks even more. Axios says it blocks most cryptography research and large areas of advanced math. Anthropic told Axios this is on purpose, because it is not clear which area of math could lead to the next breakthrough.
- **OpenAI:** changed its usage policy on December 17, nearly a week after its new model came out. Axios says Green and others had publicly and sharply criticized its safeguards for encryption research. Explaining published work and designing new encryption are still allowed. OpenAI also plans a pilot program that gives selected researchers access to advanced models.
- **Google:** announced on December 27 that its newest Gemini models have similar limits.

Cryptographers argue that such limits make it harder to find weaknesses in the new standards and to build stronger encryption. On December 21, the International Association for Cryptologic Research (IACR) said that access to these AI tools must not depend on security clearances, citizenship or how famous an institution is.

## What else happened this month

The deadline did not start moving because of Zhang's paper. Governments and big companies had already acted two weeks earlier:

- **December 2, the US National Security Agency (NSA):** advised those who run national security systems to "immediately accelerate" the move to "post-quantum cryptography." It said US AI companies had disclosed discoveries that "impact the security of some cryptographic systems." The same day, a joint statement by three US government offices said there is no "immediate and widespread threat."
- **December 3, the US NIST:** said it is still confident that the new post-quantum standards are secure, and that it will publish a faster timeline for retiring old encryption.
- **December 5, OpenAI and Anthropic:** said in a joint statement that each had found weaknesses in some internet encryption while testing unreleased models. They reported them to the US government but are not publishing their methods. Both moved their own switch to new encryption from several years away to the first half of 2027. They said the weaknesses "aren't an immediate threat to the public" and did not say which encryption was affected. On December 7, the New York Times cited unnamed sources who said the weakness involves elliptic curve cryptography; one said it affects only a weaker version. On December 9, it reported that Anthropic researchers estimate a real attack would cost hundreds of millions to billions of dollars. Nobody outside can confirm whether any of this is related to Zhang's method.
- **Google Chrome:** from March 15, 2027, it will stop trusting certificate authorities whose keys use P-256, a 256-bit elliptic curve. Websites that have not replaced their certificates will show a full-page warning.
- **Other companies:** Axios says Amazon, Cisco, JPMorgan Chase, Microsoft, Okta and Cloudflare are also moving faster to stronger encryption standards.

"Post-quantum cryptography" uses a different set of math problems. It was designed to resist future quantum computers, and now it is also seen as the way out against new AI-found methods.

Do website certificates use the new encryption yet? A third-party site, ctlogs.dev, counted about 629 million website certificates issued in November 2026. More than half had P-256 keys, and none had a post-quantum key. This does not mean all these websites will show a warning next March. Chrome's rule is about the key of the authority that issues the certificate, not the website's own key.

<div data-chart-slot="1"></div>

## Found by AI, and written by AI

On page 31, the paper explains who did what. Zhang set the research goal. OpenAI's Codex contributed substantially to the algorithm design, the math, the computer proofs, the tests and the writing. He also published the research chat logs on GitHub.

This raises a new problem. AI can write a hard, 37-page math paper much faster than humans can review it. So people must decide whether to change their locks early before they know if the paper is right. Axios notes that cryptographers have been urging companies to upgrade for years. So our view is this: even if this paper turns out to be wrong, changing the locks is still worth doing.

One more thing should be clear: this article was written with help from Claude, and Claude is made by Anthropic. Anthropic is part of this story. It says it found weaknesses in encryption, it moved up its own deadline, and it limits Claude's cryptography research. OpenAI did the same three things. We hold both companies to the same standard, and the source of every claim is in the fact-check table, so you can check for yourself.

## What this means for us

- **You don't need to do anything now.** Germany's cybersecurity agency, BSI, says ordinary consumers do not need to act for now. The UK's National Cyber Security Centre (NCSC) says that for most users and systems, good overall security still matters most, along with "a measured approach" to the new encryption. Your online bank and your LINE will not be broken tomorrow because of this paper.
- **Websites and companies need to act.** If an organization cannot switch to post-quantum cryptography right away, BSI recommends replacing 256-bit curves with curves of at least 384 bits. But this is only a temporary step and cannot replace the move to post-quantum cryptography.
- **Taiwan has a timeline too.** On December 4, the Ministry of Digital Affairs' Administration for Cyber Security said it would publish a migration strategy for government agencies by the end of the year, with a target of 2035. As of December 28, we have not found that it has been published.
- **What you might see:** after March 2027, if an old website makes Chrome show a full-page warning, this change of locks may be the reason.

Think about it: if a paper is important, but even its author says "no human has fully understood it," how would you decide whether to trust it? How long would you wait, and who would you ask to check it?
