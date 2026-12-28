---
title: "Did AI prove a million-dollar math problem? OpenAI posts an 896-page proof. First, read what it says"
type: "時事"
date: "2026-12-22"
summary: "On December 19, OpenAI posted an 896-page paper on GitHub. It says an internal AI model proved the rank part of the Birch and Swinnerton-Dyer (BSD) conjecture, one of the seven Millennium Prize Problems. The paper itself says it does not find one number the conjecture predicts. The proof leans heavily on other OpenAI papers from the same batch that no one outside has checked yet, and it is not in a journal. Under the Clay Mathematics Institute's rules, a prize needs journal publication, at least two years of waiting, and general acceptance by mathematicians."
tags: ["AI and math", "Reading research", "Formal proofs"]
draft: false
translated_on: "2026-12-22"
video_differs: []
primary:
  title: "On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ (December 19, 2026 edition)"
  authors: "OpenAI (the paper is signed only by OpenAI; it was produced by an unnamed internal model)"
  url: "https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf"
  published: "2026-12-19"
  status: "A preprint in OpenAI's own GitHub repository. Not sent to a journal and not peer-reviewed. OpenAI calls these manuscripts \"raw research data, rather than polished academic papers.\""
  disclosures:
    - "This article was written with help from Anthropic's Claude. Anthropic and OpenAI are competitors. OpenAI's own update log also says other researchers used Claude on a few other problems in the repository, including the \"extended Riemann hypothesis\" that this proof uses indirectly."
    - "We read the full paper PDF (896 pages): the introduction, the contents, the start and end of both main parts, and the last chapter. We cannot check whether the proof is correct. We only report what the paper and OpenAI say. We do not vouch for the proof."
sources:
  - title: "OpenAI paper PDF: On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ"
    url: "https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf"
    kind: "論文"
    license: "Not confirmed; we only cite what it says"
    note: "Chapter 1 (pp. 1–12: theorem, the number left undetermined, earlier results, proof sketch, papers it relies on, contents); the opening of Part I and Chapter 2 (pp. 13–14, 21–22); the opening of Part II (p. 506); the end of Chapter 15 (p. 888); Chapter 16 on applications (pp. 889–893); references (pp. 894–896)."
  - title: "OpenAI math repository: README, history.md (update log), Lean scope note 386.md, BSD.lean, BSD.json, formalization.yaml"
    url: "https://github.com/openai/math"
    kind: "官方"
    license: "Not confirmed; we only cite what it says"
    note: "How the results were made, how many papers each release had, the three papers withdrawn in October, the share of results formalized, the Lean statement and the axioms it allows."
  - title: "Formal Conjectures (an open library of conjectures stated in Lean, run by Google DeepMind)"
    url: "https://github.com/google-deepmind/formal-conjectures"
    kind: "其他"
    license: "Not confirmed"
    note: "OpenAI's BSD.lean says its copyright belongs to The Formal Conjectures Authors and that the file was modified."
  - title: "Clay Mathematics Institute: Millennium Prize rules (PDF)"
    url: "https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf"
    kind: "官方"
    license: "Not confirmed; we only cite the rules"
    note: "Sections 4, 6 and 7: journal publication, at least two years, general acceptance."
  - title: "The Next Web: OpenAI says its model proved the rank part of Birch and Swinnerton-Dyer (December 20, 2026)"
    url: "https://thenextweb.com/news/openai-birch-swinnerton-dyer-rank-conjecture-proof"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "No outside mathematician has checked it; an OpenAI staff member said they did not run Lean themselves."
  - title: "The Decoder: OpenAI claims its internal AI model has cracked another major unsolved problem in mathematics (December 20, 2026)"
    url: "https://the-decoder.com/openai-claims-its-internal-ai-model-has-cracked-another-major-unsolved-problem-in-mathematics/"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "The Clay Institute on \"rigorous human understanding\"; Scott Aaronson's comment."
  - title: "Let's Data Science: the Clay Institute's December 4 statement on another AI-assisted proof (December 6, 2026)"
    url: "https://letsdatascience.com/news/clay-mathematics-institute-calls-anthropic-researchers-riema-9a97962c"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "The institute says computer checking has improved, but its principles stay the same: correctness plus broad acceptance that comes from understanding."
  - title: "LMFDB (the L-functions and modular forms database): elliptic curves of conductor 32 and 1728"
    url: "https://www.lmfdb.org/EllipticCurve/Q/?conductor=32"
    kind: "其他"
    license: "Not confirmed"
    note: "Confirms the ranks of our two example curves: y² = x³ − x has rank 0; y² = x³ − 2 has rank 1."
verification:
  checked_on: "2026-12-22"
  method: "We downloaded the paper PDF (sha256 3f159abc…), README, update log, Lean scope note, BSD.lean, BSD.json and the formalization list straight from GitHub. We turned the PDF into text and matched every claim about the paper to a page in the paper, not only Chapter 1. We read the Clay rules and news stories as stored copies with a web fetch tool. We ran the point-counting demo and the congruent-number test ourselves in Python 3.13 and checked the curves' ranks on LMFDB."
  read: "Of the 896-page paper we read: Chapter 1 and the contents (pp. 1–12); the opening of Part I and Chapter 2 (pp. 13–14); the proof of Theorem 1.2 and the start of Chapter 3 (pp. 21–22); one page of Chapter 6 (p. 354); the opening of Part II (p. 506); the end of Chapter 15 with the proof of Theorem 1.3 (pp. 887–888); all of Chapter 16 (pp. 889–893); the references (pp. 894–896). We searched the hundreds of pages of technical proof for specific terms but did not read them page by page. We did not read the three companion papers or run the Lean code. The Verge (blocked) and Scientific American (no fetching allowed) could not be read. Direct download from claymath.org was blocked, so we read a stored copy of the rules."
  reviewed_by: Lin
  rows:
    - { line: "What happened", claim: "On December 19 OpenAI added 4 new manuscripts to its GitHub math repository", where: "history.md, December 19 entry", result: "正確" }
    - { line: "What happened", claim: "The main paper is 896 pages; title and two-sentence abstract (rank equals order of vanishing at 1 for every elliptic curve over ℚ)", where: "Paper PDF (page count); abstract p1", result: "正確" }
    - { line: "What happened", claim: "BSD is one of the Millennium Prize Problems, $1 million each", where: "The Decoder; The Next Web; paper p1 and ref. [58] (Wiles's official problem description for Clay)", result: "正確" }
    - { line: "What BSD asks", claim: "Rank: rational points come from a finite set of independent points (Mordell–Weil); the number of independent points", where: "Paper Chapter 1, p1", result: "正確" }
    - { line: "What BSD asks", claim: "y² = x³ − 2 has the point (3, 5) and rank 1; y² = x³ − x has rank 0", where: "LMFDB 1728.o3 and 32.a3", result: "新增" }
    - { line: "What BSD asks", claim: "In the 1960s Birch and Swinnerton-Dyer used computer experiments with products of point counts", where: "Paper p1 (numerical experiments, refs [3] 1963, [4] 1965)", result: "正確" }
    - { line: "What BSD asks", claim: "Their prediction: the product grows roughly like C × (log x) to the power of the rank", where: "Paper section 1.1, p2", result: "新增", note: "Added after reading the body" }
    - { line: "Try it yourself", claim: "y² = x³ − x has 4, 8, 8, 12, 8 points for p = 3, 5, 7, 11, 13", where: "We ran Python 3.13 ourselves", result: "新增" }
    - { line: "Try it yourself / chart", claim: "Products of (points ÷ p) up to p ≤ 100 … 20000 for both curves", where: "We ran Python 3.13 ourselves (bad primes skipped)", result: "新增" }
    - { line: "What OpenAI claims", claim: "Rank equality for every elliptic curve over ℚ; the paper says this is Wiles's formulation of the prize problem", where: "Paper p1 (Theorem 1.1)", result: "正確" }
    - { line: "What OpenAI claims", claim: "Two inequalities proved separately: Part I, Chapters 2–7 (pp. 13–505), and Part II, Chapters 8–15 (pp. 506–888), which the paper says is independent of Part I", where: "Paper p2 (Theorems 1.2, 1.3), contents p12, p13, p506; proof of 1.2 p21, proof of 1.3 p888", result: "新增", note: "Added after reading the body" }
    - { line: "What OpenAI claims", claim: "The leading coefficient is not determined in general", where: "Paper p1; paper README; Chapter 16 uses only rank equality (pp. 889–893)", result: "正確" }
    - { line: "What OpenAI claims", claim: "The full formula exists only in two simpler cases (Selmer corank 0 and 1), from another OpenAI preprint of October 7", where: "history.md December 19; paper README; paper p3 cites [33] (OpenAI preprint)", result: "已修正", note: "The first draft did not say that paper is also OpenAI's own preprint" }
    - { line: "What OpenAI claims", claim: "Earlier: L-function zero 0 or 1 times (Gross–Zagier 1986, Kolyvagin 1990); more than half of curves ordered by size (Bhargava–Skinner–Zhang)", where: "Paper section 1.2, pp. 2–3; refs [2], [21], [27]", result: "已修正", note: "The first draft said \"rank 0 or 1\" and \"most\"; the paper says analytic rank ≤ 1 and \"a majority\"" }
    - { line: "What the proof rests on", claim: "8 of the paper's 68 references are OpenAI's own preprints", where: "References pp. 894–896 ([33]–[37], [66]–[68])", result: "新增", note: "Added after reading the body" }
    - { line: "What the proof rests on", claim: "Uses results from two companion papers released the same day: the Riemann hypothesis for elliptic curves [36] (cited in Part II with the prefix \"I.\") and finiteness of Ш [34]", where: "Paper README; p11 (Organization of the proof); our count in the body: [36] 216 times, \"I.\" references 230+, [34] 260 times", result: "新增", note: "Added after reading the body" }
    - { line: "What the proof rests on", claim: "The December 12 paper (dated December 11) on the extended Riemann hypothesis for Dedekind zeta functions enters through [36]; OpenAI says a special case is the Riemann hypothesis", where: "Paper p11 (The Dedekind zeta theorem [35, Theorem 1.1] enters through [36]); history.md, December 12 entry", result: "新增", note: "Added after reading the body" }
    - { line: "What the proof rests on", claim: "It also uses major published theorems such as modularity and Sato–Tate", where: "Paper p1 (Wiles; Breuil–Conrad–Diamond–Taylor), p354 (Theorem 6.2, Sato–Tate, refs [1], [50])", result: "新增", note: "Added after reading the body" }
    - { line: "Who checked it", claim: "Lean covers the rank result, finiteness of Ш and the elliptic Riemann hypothesis; higher symmetric powers are not covered", where: "lean/docs/386.md", result: "正確" }
    - { line: "Who checked it", claim: "The Lean statement file credits The Formal Conjectures Authors and says it was modified; the check allows only Lean's three standard axioms", where: "lean/ComparatorChallenges/BSD.lean header; BSD.json (permitted_axioms: propext, Classical.choice, Quot.sound)", result: "新增", note: "Added after reading the body" }
    - { line: "Who checked it", claim: "An OpenAI staff member matched 6 theorem statements and wrote they did not run Lean locally; no outside check reported", where: "The Next Web, December 20 (stored copy re-read December 22)", result: "正確" }
    - { line: "Who checked it", claim: "README: raw research data; unformalized results could have issues; credit left to the math community; about 42% of top-line results formalized", where: "Repository README", result: "正確" }
    - { line: "The last chapter: congruent numbers", claim: "Definition of congruent numbers; Tunnell's test; Tunnell proved one direction, the other needed BSD, and the paper says Theorem 1.3 gives it", where: "Paper section 16.4, p891 (Definition 16.6, Corollary 16.7); ref. [55] Tunnell 1983", result: "新增", note: "Added after reading the body" }
    - { line: "The last chapter: congruent numbers", claim: "34 is congruent: legs 24 and 17/6, hypotenuse 145/6; R8 = 8, R32 = 4", where: "Paper Example 16.8, p891; we checked with Python fractions", result: "新增", note: "Added after reading the body" }
    - { line: "The last chapter: congruent numbers", claim: "Square-free numbers up to 50 that pass the test: 5, 6, 7, 13, 14, 15, 21, 22, 23, 29, 30, 31, 34, 37, 38, 39, 41, 46, 47; the triangle for 5 is 3/2, 20/3, 41/6", where: "We ran Python 3.13 ourselves", result: "新增", note: "Added after reading the body" }
    - { line: "The last chapter: congruent numbers", claim: "Chapter 16 also gives a method for finding the rank that always stops: search for independent points and compute derivatives of the L-function until the two bounds meet", where: "Paper section 16.5, pp. 892–893 (Corollary 16.9)", result: "新增", note: "Added after reading the body" }
    - { line: "Not the first time", claim: "New manuscripts per release in the log: 10/26 2, 11/23 1, 11/24 9, 12/4 6, 12/12 12, 12/14 4, 12/19 4 (38 in all); README says 756 in total, so most came in the first release on October 6", where: "history.md (the October 26 entry mentions \"our October 6 release\"); README", result: "已修正", note: "The first draft said papers were added \"since October, a few to a dozen at a time,\" which suggested all 756 came in small batches" }
    - { line: "Not the first time", claim: "One internal model; about 4,000 problems; about 3 hours of ChatGPT Pro thinking compute per result on average", where: "README (How the results were produced)", result: "新增" }
    - { line: "Not the first time", claim: "October 7: 3 papers withdrawn (sign error), 14 fixed", where: "history.md, October 7", result: "新增" }
    - { line: "Far from the prize", claim: "Refereed journal publication, at least two years, general acceptance; then a committee and the institute decide", where: "Clay rules §4, §6, §7 (stored copy)", result: "正確" }
    - { line: "Far from the prize", claim: "Clay on December 4, about another AI-assisted proof: same principles, correctness plus acceptance from understanding", where: "Let's Data Science on the Clay statement; The Decoder", result: "正確" }
    - { line: "Far from the prize", claim: "Scott Aaronson: little short-term impact likely; the new ideas and the fact that AI can do it matter more", where: "The Decoder", result: "正確" }
    - { line: "Why it matters to us", claim: "Lean is like a compiler; ask who checked what", where: "—", result: "觀點" }
  notes:
    - "Headlines say \"AI solves a million-dollar problem.\" The paper says it proves the rank part, leaves a coefficient open, and is not peer-reviewed. We do not write that a Millennium Problem was \"solved.\""
    - "December 22 re-read: the first draft only read Chapter 1 closely. After reading the body we added two sections (\"What the proof rests on\" and \"The last chapter: congruent numbers\") and corrected 4 claims (marked 已修正 in the table)."
    - "The Next Web says there are 23,600 Lean files. We did not count them, so we do not use the number."
    - "The Verge (blocked) and Scientific American (no fetching allowed) could not be read. We compared with The Next Web and The Decoder."
quiz:
  - statement: "This paper proves every part of the BSD conjecture."
    answer: false
    row: "The leading coefficient is not determined in general"
    explain: "It says it proves the part about the rank. The conjecture also predicts a number called the leading coefficient. The paper says it does not find that number in general."
    quote: "We do not determine c_ralg in general"
  - statement: "Even if the proof is right, nobody can collect the one-million-dollar prize right away."
    answer: true
    row: "Refereed journal publication, at least two years, general acceptance; then a committee and the institute decide"
    explain: "The rules ask for a paper in a refereed journal, then at least two years, and general acceptance by mathematicians. After that, the Clay Mathematics Institute decides."
    url: "https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf"
  - statement: "This proof only uses theorems published long ago. It does not depend on OpenAI's other new papers."
    answer: false
    row: "Uses results from two companion papers released the same day: the Riemann hypothesis for elliptic curves [36] (cited in Part II with the prefix \"I.\") and finiteness of Ш [34]"
    explain: "It uses results from two companion papers that OpenAI posted on the same day, many times. To check this proof, people also have to check those two."
ai_roles:
  - { task: "Choosing the story, finding sources, downloading the paper and repository files, drafting Chinese and English", by: "AI（Claude）" }
  - { task: "Checking each section against sources, writing the check table, running the point-count demo and congruent-number test", by: "AI（Claude）" }
  - { task: "Reviewing, confirming the checks, deciding to publish", by: "林老師" }
charts:
  - title: "New manuscripts added in each OpenAI math release after the first release on October 6"
    unit: "papers"
    note: "From history.md in OpenAI's math repository. The log starts on October 7 and does not list how many papers the first release on October 6 had. We count only later releases marked \"New Results\": 38 papers in all. The README says there are 756 manuscripts, so most were in the first release. The October 7 update withdrew 3 papers and fixed 14, so it is not shown."
    groups:
      - label: "Release date (2026)"
        bars:
          - { label: "10/26", value: 2 }
          - { label: "11/23", value: 1 }
          - { label: "11/24", value: 9 }
          - { label: "12/4", value: 6 }
          - { label: "12/12", value: 12, detail: "incl. extended RH" }
          - { label: "12/14", value: 4 }
          - { label: "12/19", value: 4, detail: "incl. BSD" }
  - title: "Multiply \"points ÷ p\" over all primes p"
    unit: ""
    note: "Our own Python calculation (code below). We multiply up to the given p and skip bad primes (2 for y² = x³ − x; 2 and 3 for y² = x³ − 2). Ranks are from LMFDB. The rank-1 curve keeps growing; the rank-0 curve stays near 2. Section 1.1 of the paper (p. 2) writes the prediction as roughly C × (log x) to the power of the rank. This is one example, not a proof."
    groups:
      - label: "y² = x³ − x (rank 0)"
        bars:
          - { label: "p ≤ 100", value: 1.65 }
          - { label: "p ≤ 1000", value: 2.24 }
          - { label: "p ≤ 5000", value: 2.12 }
          - { label: "p ≤ 20000", value: 2.25 }
      - label: "y² = x³ − 2 (rank 1)"
        bars:
          - { label: "p ≤ 100", value: 5.41 }
          - { label: "p ≤ 1000", value: 5.9 }
          - { label: "p ≤ 5000", value: 7.67 }
          - { label: "p ≤ 20000", value: 8.41 }
---

## What happened

On December 19, OpenAI added 4 new manuscripts to its math repository on GitHub. The main one is an 896-page paper called "On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ." Its abstract has just two sentences. For every elliptic curve over the rational numbers, its "rank" equals how many times its L-function becomes zero at the point 1. The paper says this establishes the "rank equality" in the BSD conjecture.

The BSD conjecture is one of the seven "Millennium Prize Problems" listed by the Clay Mathematics Institute. Each one has a $1 million prize. So headlines quickly said, "AI solves a million-dollar math problem." But there are some gaps between the headlines and the paper. Let's look at them first.

## What BSD asks

Take an elliptic curve, for example y² = x³ − 2. It is not an ellipse. It is the graph of a cubic equation. The question is: how many points on it have x and y that are both fractions (rational numbers)?

Sometimes there are only a few. Sometimes there are infinitely many. Mathematicians proved long ago that all these points can be built from a finite set of "basic points" with a fixed rule. The number of independent basic points you need is called the curve's "rank." The curve y² = x³ − 2 has the point (3, 5), and its rank is 1. The curve y² = x³ − x has rank 0. (We checked both in the LMFDB database.)

Rank is very hard to compute directly. In the 1960s, Birch and Swinnerton-Dyer tried an experiment on a computer. They did not search for fraction points. Instead, they counted points in the world of "remainders after dividing by a prime p." For each p, they multiplied in "number of points ÷ p." They noticed something: the bigger the rank, the faster this product grows. Section 1.1 of the paper writes their prediction as a formula. If you multiply up to x, the product grows roughly like a constant times (log x) to the power of the rank. With rank 0, the product settles near a constant. With rank 1, it grows slowly, like log x. To turn this into exact math, you need the L-function. The conjecture says the number of times the L-function is zero at 1 equals the rank.

## Try it yourself

High school students can count points in the remainder world. Here is our own code:

```python
# Count points on y^2 = x^3 - x in the "remainders mod p" world
def count_points(p):
    n = 1  # the point at infinity counts too
    for x in range(p):
        for y in range(p):
            if (y*y - (x**3 - x)) % p == 0:
                n += 1
    return n

for p in [3, 5, 7, 11, 13]:
    print(p, count_points(p))
# 3 4
# 5 8
# 7 8
# 11 12
# 13 8
```

We multiplied "points ÷ p" for both curves, for all primes up to 20,000. The results are in the chart below. The rank-0 curve y² = x³ − x stays near 2. The rank-1 curve y² = x³ − 2 slowly grows from 5.4 to 8.4, which fits the "grows slowly, like log x" prediction. This is a small version of the experiment from 60 years ago. It is an example, not a proof.

<div data-chart-slot="1"></div>

## What OpenAI claims

Chapter 1 of the paper states the scope clearly:

- It proves "rank equals the number of times the L-function is zero at 1" for **every** elliptic curve over the rational numbers. The paper says this is how the official prize problem is written (by Andrew Wiles).
- The proof has two halves, each done on its own. Part I (Chapters 2 to 7, pages 13 to 505) shows that if there are m independent points, the L-function is zero at 1 at least m times. Part II (Chapters 8 to 15, pages 506 to 888) goes the other way: if the L-function is zero m times, you can find m independent points. Put the two inequalities together and you get equality.
- The full BSD conjecture also predicts the first non-zero number in the L-function's expansion at that point. It should equal a value built from several other quantities. The paper says: "We do not determine" this number in general. A full formula exists only in two simpler cases, from another OpenAI preprint posted on October 7.
- Before this, mathematicians had proved the cases where the L-function is zero 0 or 1 times (Gross, Zagier, Kolyvagin and others, 1986 to 1990). They had also proved it for more than half of all elliptic curves, when the curves are listed by size (Bhargava, Skinner, Zhang). This paper claims all of them.

## What the proof rests on

A proof is more than its own 896 pages. It also includes the results it cites and uses as tools. After reading the body of the paper, we found a few things the headlines did not mention:

- Of the paper's 68 references, 8 are OpenAI's own preprints, posted in the same repository this year.
- The paper's description and page 11 say it uses results from two companion papers released the same day: "The Riemann hypothesis for elliptic curves over ℚ and their symmetric powers" and "Finiteness of Tate–Shafarevich groups of abelian varieties over number fields." We searched the text: the first is cited more than 400 times, the second about 260 times.
- Page 11 also says that OpenAI's December 12 paper, "The extended Riemann hypothesis for Dedekind zeta functions," enters the proof through the first companion paper. OpenAI's update log says a special case of that paper is the Riemann hypothesis, which is another Millennium Prize Problem.
- Of course, the proof also uses many well-known theorems that were published and accepted long ago, such as the "modularity theorem" proved by Wiles and others.

So checking this BSD proof also means checking those other papers, which no one outside OpenAI has checked yet either.

## Who checked it?

- **Lean formalization:** The repository includes a proof written in Lean. Lean is a programming language where a computer checks every step of an argument. The scope note says it covers the rank result, a related finiteness result and an "elliptic curve version" of the Riemann hypothesis. One extension in the third paper is not covered.
- **The statement to prove:** The Lean file with the theorem to be proved says its copyright belongs to "The Formal Conjectures Authors" (an open library of conjectures run by Google DeepMind) and that the file was modified. The check allows only Lean's three most basic axioms. This means that if the check passes, the companion results must also be proved in Lean. They cannot just be assumed.
- **But:** The Next Web reports that an OpenAI staff member compared the 6 main theorem statements with reference versions, and they matched. The same person wrote, "I did not run Lean or Comparator locally." As of December 20, no mathematician outside the company has said publicly that they checked it.
- **OpenAI's own warning:** The README calls these manuscripts "raw research data, rather than polished academic papers." It says results that are not formalized "could have issues." On credit, OpenAI says it "defers to the math community completely." About 42% of the main results in the whole repository come with a formal proof.

## The last chapter: congruent numbers

Chapter 16 of the paper asks, "If rank equality is true, what can we do with it?" One example is easy for high school students to follow: congruent numbers.

A whole number is called "congruent" if it is the area of a right triangle whose three sides are all fractions. 6 is congruent: the 3-4-5 right triangle has area 6. 5 is congruent too, with sides 3/2, 20/3 and 41/6. The paper's example is 34: legs 24 and 17/6, hypotenuse 145/6.

How can you tell if a number is congruent? In 1983, Tunnell found a test that only needs you to count whole-number solutions. But he proved only half of it: "if a number is congruent, it passes the test." The other half, "if it passes, it is congruent," needed the BSD conjecture to be true. The paper says its Part II (zero m times means m independent points) fills in that half. Here is our code, written from the paper's formula:

```python
# Tunnell's congruent-number test (paper, section 16.4)
def count(m, t, u):
    """Count whole-number solutions of x^2 + t*y^2 + u*z^2 = m"""
    n = 0
    r = int(m ** 0.5) + 1
    for x in range(-r, r + 1):
        for y in range(-r, r + 1):
            for z in range(-r, r + 1):
                if x*x + t*y*y + u*z*z == m:
                    n += 1
    return n

def squarefree(n):
    return all(n % (k*k) for k in range(2, int(n**0.5) + 1))

def tunnell(n):
    m, t = (n, 2) if n % 2 else (n // 2, 4)
    return count(m, t, 8) == 2 * count(m, t, 32)

print([n for n in range(1, 51) if squarefree(n) and tunnell(n)])
# [5, 6, 7, 13, 14, 15, 21, 22, 23, 29, 30, 31, 34, 37, 38, 39, 41, 46, 47]
```

(You only need numbers with no square factor. If you divide all three sides by d, the area is divided by d².) Tunnell already proved that a number that fails the test is not congruent. Whether every number that passes is congruent now depends on whether this 896-page proof is correct.

Chapter 16 also gives another use: a method for finding the rank that always stops. On one side, you search for independent points (finding j of them means the rank is at least j). On the other side, you compute derivatives of the L-function at 1 (if the j-th one is not zero, the rank is at most j). When the two bounds meet, you stop.

## Not the first time, and some were withdrawn

This repository put out a large batch of manuscripts in its first release on October 6. After that, it added more in smaller batches, from one paper to a dozen at a time (see the chart below, 38 papers in all). The README says there are 756 manuscripts now. One unnamed internal model made them. OpenAI says the model was given about 4,000 problems. Each result used about 3 hours of ChatGPT Pro thinking compute on average. Then OpenAI picked the important ones and turned them into papers.

<div data-chart-slot="0"></div>

On October 7, OpenAI withdrew 3 papers. One had a sign error (a plus that should be a minus, or the reverse), and two other papers depended on it. It also fixed 14 papers. This is a normal part of science: share your work, others find mistakes, you correct them. But it also reminds us that "the AI says it proved it" and "the proof is correct" are not the same thing. And when one paper is wrong, the papers that depend on it can fall with it.

## Still far from the $1 million

The Clay Institute's rules are clear. A solution must be published in a refereed math journal. Then at least two years must pass, and the world's mathematicians must generally accept it. Only then does the institute form a committee and decide about a prize. This paper is only on GitHub right now.

On December 4, the Clay Institute commented on a different AI-assisted proof that also came with a formal check. It said the rules were written when computer checking was much weaker, but the principles still hold: a proof must be correct, and it needs broad acceptance that comes from understanding. The Decoder also reports the institute's view that reaching "rigorous human understanding" will be hard. Computer scientist Scott Aaronson reportedly said such proofs may not matter much in the short term. What may matter more are the new ideas found along the way, and the fact that an AI can do this at all.

## Things to watch for

- "Solves a million-dollar problem" is the headline's claim. The paper says it proves the rank part and does not find the coefficient. It is not peer-reviewed, and a prize could only be discussed years from now.
- The proof rests on other OpenAI papers from the same batch that no one outside has checked either. One of them claims to prove an extended version of the Riemann hypothesis.
- Lean checks "the theorem as written in code." Whether that code truly matches the problem mathematicians care about still needs a person to compare. This time, an OpenAI employee did that comparison.
- We read the paper's introduction, contents, the start and end of both main parts, and the last chapter. We cannot check whether hundreds of pages of technical proof are correct. We only report what it says.
- This article was written with help from Claude. Claude's company is a competitor of OpenAI.

## Why it matters to us

If you study programming, notice two things. First, a "proof" can become a program. Lean checks reasoning the way a compiler checks syntax. But if you write the wrong question, the computer will still say "pass." Second, to judge a claim, ask "who checked it, what exactly did they check, and what other results does it rest on?" Don't just look at how loud the headline is.

Think about it: if a friend says "AI checked all my homework answers," what three questions would you ask?
