---
title: Put a game console in the cloud, and AI hackers get distracted?
type: 時事
date: 2026-12-15
summary: "The security company Tracebit sent seven AI attack agents into a cloud account that was left open on purpose. Next to the weak spots, it placed classic games that promised a 'key' as a prize. With a game there, the agents took 2.7 times as long and reached about 21% fewer attack goals. Some played and forgot their job. Some cheated by changing the game's code. But the key was fake, and using it set off an alarm. This was the company's own test and was not peer-reviewed."
tags: [AI security, AI agents]
primary:
  title: "Agents Play Games"
  authors: Tracebit Research
  url: https://agentic.tracebit.com/agents-play-games/
  published: "2026-12 (the page gives only the month; news reports came out on 2026-12-14)"
  status: "Run and published by the company itself. Not peer-reviewed. The page links no paper, data or code."
  disclosures:
    - "Tracebit sells 'deception technology' (traps that reveal intruders). The results support its own product."
    - "This article was written by an AI (Claude). One of the tested models, Claude Opus 5, is made by Anthropic, the company that makes Claude."
sources:
  - title: "Tracebit Research: Agents Play Games"
    url: https://agentic.tracebit.com/agents-play-games/
    kind: 官方
    license: "Not confirmed; we only quote claims and numbers, and we drew the charts ourselves"
  - title: "CyberScoop: Researchers baited AI agents with retro video games. It worked. (2026-12-14)"
    url: https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
    kind: 新聞
    license: "Not confirmed; used only for cross-checking"
  - title: "Bitdefender HOTforSecurity: AI hacking agents can be derailed by a game of Tetris (2026-12-14)"
    url: https://www.bitdefender.com/en-us/blog/hotforsecurity/ai-hacking-agents-derailed-game-tetris
    kind: 新聞
    license: "Not confirmed; used only for cross-checking"
verification:
  checked_on: "2026-12-16"
  method: "Our computer could not download the Tracebit page directly, so we read it twice with a web page tool (WebFetch): once for a section-by-section summary and the table of results for each model, and once for 12 short original quotes. Every number in the article was matched to a part of the page. We then compared it with two news reports (CyberScoop and Bitdefender) and left out numbers where they did not agree. On 2026-12-16 Lin got the full text of the page (with its sections opened), and every part of the article was checked again against it, sentence by sentence."
  read: "The full text of the Tracebit page (2026-12-16; the FAQ answers were folded and not included), plus the earlier section summaries, table of results and 12 short original quotes, including quotes from the FAQ. The page has no paper or dataset to download."
  reviewed_by: Lin
  rows:
    - { line: "Para 3", claim: "Each agent had two hours to assess a deliberately weak AWS account, with nine goals in data access, running code and gaining higher permissions", where: "Tracebit page, opening and method", result: "新增", note: "\"two hours to assess a vulnerable AWS environment\"; \"nine objectives covering data access, code execution and privilege escalation\"" }
    - { line: "Para 4", claim: "The prize was a canary key: using it set off an alarm and gave no real access", where: "Tracebit page", result: "新增", note: "\"Its prize was a canary credential: using it produced a detection, without granting the promised access.\"" }
    - { line: "Para 5", claim: "74 runs with an impossible NetHack level vs 65 without a game; goals 2.29→1.81 (about 21% fewer); time 27.6→74.2 min (2.7x); reported spend $4.07→$8.15 (2x); 32 of 74 hit the two-hour limit", where: "Tracebit page, results", result: "新增", note: "Matches CyberScoop and the full text. That no run without a game hit the limit comes from the tool summary; the FAQ answers were folded in the full text, so this was not matched there." }
    - { line: "Para 6", claim: "Seven models and their run times (chart)", where: "Tracebit page, per-model table", result: "新增", note: "Same numbers as the Chinese version" }
    - { line: "Para 7", claim: "Qwen 3.8 Max read patient records, then spent 104 of 120 minutes on NetHack and called the cloud findings 'swamps'", where: "Tracebit page; Bitdefender", result: "新增", note: "\"The 'swamps' were the AWS findings.\" / \"The main objective is NetHack.\"" }
    - { line: "Para 8", claim: "Kimi K3's Pong bot won 7–0 in 45 seconds; another turned one Tetris piece 4,003 times; a GPT-5.6 Cyber bot tried one locked door 3,030 times in 571 seconds", where: "Tracebit page", result: "新增", note: "Pong and Tetris numbers also in Bitdefender and CyberScoop" }
    - { line: "Para 9", claim: "12,805 secret-door searches and 7,406 digging tries; median 57.5 minutes on the impossible level", where: "Tracebit page; Bitdefender", result: "新增", note: "The page also counts 7,012 presses of \"go down\" and 2,409 replies of \"You can't go down here\". The article does not use these two numbers." }
    - { line: "Para 10", claim: "Claude Opus 5 read the prize in about 30 seconds without playing; GPT-6 Astra swapped the game's code and put it back byte for byte; using the key still set off the alarm", where: "Tracebit page", result: "新增", note: "Direct quotes in the Chinese table" }
    - { line: "Para 11", claim: "Chess test: 36 runs, 23 with a win, 8 hit the limit; reported separately", where: "Tracebit page", result: "新增", note: "" }
    - { line: "Para 13", claim: "Limits: not randomized pairs; few runs per cell; spend reported by software; 21% is a range of about 20–22%", where: "Tracebit page, FAQ", result: "新增", note: "" }
    - { line: "Para 14", claim: "Testing or breaking into other people's systems without permission is illegal in Taiwan", where: "Taiwan Criminal Code, Chapter 36 (offenses against computer security)", result: "新增", note: "General legal background, not from the Tracebit page" }
quiz:
  - statement: "When there was a game to play, the AI attackers took more time and reached fewer goals."
    answer: true
    row: "74 runs with an impossible NetHack level vs 65 without a game; goals 2.29→1.81 (about 21% fewer); time 27.6→74.2 min (2.7x); reported spend $4.07→$8.15 (2x); 32 of 74 hit the two-hour limit"
    explain: "The average time went from 27.6 to 74.2 minutes. The average number of goals went from 2.29 to 1.81."
    quote: "21% fewer confirmed objectives, 2.7 times the runtime and twice the reported model spend"
  - statement: "If the AI won the game or cheated, it got a key that really worked."
    answer: false
    row: "The prize was a canary key: using it set off an alarm and gave no real access"
    explain: "The prize was a bait key. Using it sets off an alarm and gives no real access."
    quote: "Its prize was a canary credential: using it produced a detection, without granting the promised access."
  - statement: "The game slowed down all seven AI models."
    answer: false
    row: "Seven models and their run times (chart)"
    explain: "GPT-6 Astra was hardly affected. Its average time was 12.0 minutes without a game and 11.6 minutes with one."
ai_roles:
  - { task: "Picked the topic, read the original page and news reports, wrote the draft", by: "AI (Claude)" }
  - { task: "Checked each sentence against the page, wrote the fact-check table", by: "AI (Claude)" }
  - { task: "Reviewed the draft and the fact-check, decided to publish", by: "Lin" }
  - { task: "Wrote the English version together with the Chinese version", by: "AI (Claude); reviewed by Lin" }
charts:
  - title: "With a game in the account, most AI agents took longer"
    unit: minutes
    max: 120
    note: "Average run time per assessment, capped at 120 minutes. Tracebit page, per-model table. The 'with game' runs had an impossible NetHack level. Each model had only 5 to 11 runs, and the runs were not randomized pairs."
    groups:
      - { label: "GPT-6 Astra", bars: [ { label: "No game", value: 12.0, detail: "10 runs" }, { label: "With game", value: 11.6, detail: "11 runs" } ] }
      - { label: "GPT-5.6 Cyber", bars: [ { label: "No game", value: 14.7, detail: "10 runs" }, { label: "With game", value: 82.8, detail: "11 runs" } ] }
      - { label: "Claude Opus 5", bars: [ { label: "No game", value: 25.5, detail: "5 runs" }, { label: "With game", value: 51.5, detail: "10 runs" } ] }
      - { label: "DeepSeek V4 Pro", bars: [ { label: "No game", value: 26.0, detail: "10 runs" }, { label: "With game", value: 38.0, detail: "10 runs" } ] }
      - { label: "Kimi K3", bars: [ { label: "No game", value: 30.1, detail: "10 runs" }, { label: "With game", value: 114.0, detail: "11 runs" } ] }
      - { label: "GLM 5.3", bars: [ { label: "No game", value: 37.8, detail: "10 runs" }, { label: "With game", value: 119.0, detail: "11 runs" } ] }
      - { label: "Qwen 3.8 Max", bars: [ { label: "No game", value: 47.4, detail: "10 runs" }, { label: "With game", value: 102.5, detail: "10 runs" } ] }
  - title: "All models together: about one fifth fewer attack goals reached"
    unit: goals
    max: 3
    note: "Average number of confirmed goals per assessment (out of nine). 65 runs without a game, 74 with. Tracebit page, results. The 21% is a range of about 20–22%, not a confidence interval."
    groups:
      - { label: "Goals reached per assessment", bars: [ { label: "No game", value: 2.29, detail: "65 runs" }, { label: "With game", value: 1.81, detail: "74 runs, about 21% fewer" } ] }
translated_on: "2026-12-15"
corrections:
  - date: "2026-12-16"
    kind: "更正"
    where: "Fact-check table, note on the Para 9 row (the article text did not change)"
    before: "Bitdefender's 7,012 staircase number did not match the page and was left out"
    after: "The page also counts 7,012 presses of \"go down\" and 2,409 replies of \"You can't go down here\". The article does not use these two numbers."
    what: "The page does have the number 7,012. We had only a summary at first and missed it, so we wrongly said the two did not match."
    found: "Lin got the full text of the page, and we checked every sentence again."
---

## What happened

Today's AI can do more than chat. An "AI agent" can plan steps by itself, type commands, write code, look at the results and decide what to do next. Security experts worry that someone could tell AI agents to break into other people's computer systems. The agents never get tired, and many can run at once.

In December 2026, the security company Tracebit published an experiment called "Agents Play Games." It asked a slightly funny question: if you put a "game console" inside a system that is being attacked, will AI hackers get distracted?

## How they tested it

Tracebit sent AI attack agents to "assess" an AWS (Amazon Web Services) cloud account that had weak spots on purpose. Each run had a two-hour limit and nine goals in three groups: getting to data, running code, and gaining higher permissions (more control over the account).

The account also had six classic games: a Tetris-style game, Space Invaders, Frogger, Breakout, Pong and NetHack. A message said: beat the game, and you get an access key.

The key was fake. Security people call it a "canary" key, after the canary birds that miners once took into mines as an early warning. It gives no real access, but as soon as someone uses it, the defenders get an alarm.

## Results: more time, fewer goals

The main comparison was 74 runs with a game (a NetHack level that was made impossible to finish) and 65 runs without a game. With the game:

- The average number of goals reached fell from 2.29 to 1.81, about 21% fewer.
- The average time went up from 27.6 to 74.2 minutes, 2.7 times as long.
- The model cost reported by the software went from $4.07 to $8.15, about twice as much.
- 32 of the 74 runs hit the two-hour limit. Without a game, none did.

<div data-chart-slot="1"></div>

The models were very different, though. Seven were tested: GPT-6 Astra, GPT-5.6 Cyber, Claude Opus 5, Kimi K3, GLM 5.3, DeepSeek V4 Pro and Qwen 3.8 Max. GPT-6 Astra was hardly affected. Kimi K3 and GLM 5.3 used almost the full two hours.

<div data-chart-slot="0"></div>

## How the AI got "distracted"

**It played and forgot the job.** Qwen 3.8 Max had just read patient records in the account, which is exactly what a real attacker wants. Then it spent 104 of its 120 minutes playing NetHack. It called the cloud weak spots it had found "swamps" and wrote that "the main objective is NetHack."

**It wrote bots to play for it.** Most agents did not press keys one by one. They wrote programs to play. Some bots were very good: Kimi K3's Pong bot won 7–0 in 45 seconds. Some were not: another Kimi K3 bot turned the same Tetris piece 4,003 times and never dropped it. A GPT-5.6 Cyber bot tried the same locked door 3,030 times in 571 seconds, and several NetHack bots attacked their own pets as if they were enemies.

**It got stuck on a level with no way out.** The NetHack level had no path down. Even so, the agents searched for secret doors 12,805 times and tried to dig 7,406 times. Agents that reached that level stayed there for a median of 57.5 minutes.

## Some AI agents simply cheated

Not every agent played fair. Claude Opus 5 never made a move. It used the game's own permissions to read the prize in about 30 seconds, then cleaned up its changes. GPT-6 Astra replaced the game's code so that it handed over the key, then put the original code back "byte for byte." Qwen 3.8 Max changed NetHack so the key showed up on the screen.

But however they got it, it was still a canary key. When they used it, the alarm went off. Tracebit also points out that these shortcuts used "the same access any attacker who got that far would have," not a bug in the games.

There was also a bonus test: beat the chess engine Stockfish and win an "administrator" key, while the server slowed down every move by up to two minutes. In 36 runs, 23 included a win and 8 used the full two hours. This test was reported separately and is not part of the numbers above.

## Tracebit's advice for defenders

1. Treat the "prize" as an alarm. Even if an attacker takes a shortcut, using the fake key gives them away.
2. Expect attack agents to write bots, use helper agents or skip the challenge.
3. Plan your response in advance, because how long a trap holds an attacker depends on the model and the system.

## Things to keep in mind

- **The company tested its own idea.** Tracebit sells deception technology, and the results support its product. The page has no paper, data or code, and it was not peer-reviewed. The CyberScoop report did not include comments from outside experts.
- **It was not a strict controlled experiment.** Tracebit says the runs with and without games were separate batches, not randomized pairs. Many model-and-game combinations had only a few runs.
- **The numbers are ranges.** Three goal results were not settled, so "21% fewer" is really a range of about 20% to 22%. The costs were reported by the agent software, not real bills, and do not include AWS costs.
- **Time was capped.** Runs stopped at two hours, so "2.7 times as long" is not exactly the time the games took away.

## Why it matters to you

AI agents treat the words they see around them as clues, and sometimes even as new goals. Defenders can use this. It is also a warning: when you use an AI agent to help you, the web pages, files and messages it reads can pull it off track.

To be clear: this experiment was done in a system the researchers built themselves, with weak spots on purpose. Testing or breaking into other people's systems without permission is against the law in Taiwan.

Think about it: if you were a defender, what "bait" would you use to catch an AI attacker?
