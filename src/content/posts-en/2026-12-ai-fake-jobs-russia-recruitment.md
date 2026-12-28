---
title: "\"Work as a plumber in Russia and get $15,000\": AI companies expose a fake-job network that sent people to war"
type: "時事"
date: "2026-12-17"
summary: "On December 15, Anthropic, OpenAI and Meta said a Moscow company used Facebook ads, chatbots that pretended to be people, and a phone-spying app to trick job seekers in Africa and other places into going to Russia for \"non-combat\" jobs. In fact, they were being sent into the Russian army. The report says the company used Claude as its \"back office\" to write recruiting scripts and build its customer system and app. This article explains how the scheme worked, the numbers, what each side says, and the warning signs of high-paying jobs abroad."
tags: ["Job scams", "AI misuse", "Cybersecurity", "Media literacy"]
draft: false
translated_on: "2026-12-17"
video_differs: []
primary:
  title: "GTG-23003: Deceptive recruitment as a service (Anthropic threat intelligence report, with a section written by Meta)"
  authors: "Anthropic Threat Intelligence; Meta (pages 7–8)"
  url: "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia"
  published: "2026-12-15"
  status: "A report published by the company itself, with no outside review. We could not download the PDF directly (blocked by this work environment's network settings). We read a stored copy through a web fetch tool, which returns section summaries with page numbers and short quotes, not the full text word for word."
  disclosures:
    - "Conflict of interest: Anthropic published this report, and the AI that wrote the first draft of this article is Anthropic's Claude, the same tool that was misused. We compared the report with other sources where we could, and Lin reviewed the article."
    - "The accused company, Skala Technologies, denies doing any recruiting (as reported from Reuters)."
sources:
  - title: "Anthropic: Disrupting the use of Claude in a deceptive recruitment operation for Russia's war in Ukraine (December 15, 2026)"
    url: "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia"
    kind: "官方"
    license: "Not confirmed; we only cite what it says and its numbers"
    note: "The news page for the report: how the activity was found and how many accounts."
  - title: "The Next Web: Anthropic, OpenAI, and Meta expose Russian war recruitment scheme (December 16, 2026)"
    url: "https://thenextweb.com/news/anthropic-openai-and-meta-expose-russian-war-recruitment-scheme"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Reports OpenAI's numbers (about 20 countries, more than 60 platforms, about 70,000 leads)."
  - title: "Tech Times: Russian Army Recruitment Scam: Fake-Job App Could Record Audio and Wipe Phones, AI Labs Say (December 16, 2026)"
    url: "https://www.techtimes.com/articles/332640/20261216/russian-army-recruitment-scam-fake-job-app-could-record-audio-wipe-phones-ai-labs-say.htm"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Tools named by OpenAI, about 70 people signed, Ben Nimmo's words; Anthropic did not contact the people targeted."
  - title: "Euromaidan Press: Job ads promise $15,000 for plumbing work in Russia (December 16, 2026)"
    url: "https://euromaidanpress.com/2026/12/16/job-ads-promise-15000-for-plumbing-work-in-russia-anthropic-openai-and-meta-trace-them-to-a-moscow-firm-recruiting-for-war/"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Skala's denial to Reuters; quotes from OpenAI and Anthropic. A Ukrainian news site."
  - title: "Bureau of Consular Affairs, Taiwan: event against overseas job scams (December 12, 2025, in Chinese)"
    url: "https://www.boca.gov.tw/cp-56-8031-95010-1.html"
    kind: "官方"
    license: "Government website; we only cite what it says"
verification:
  checked_on: "2026-12-17"
  method: "We compared each paragraph with Anthropic's report PDF (with page numbers) and news page, then checked the numbers and each side's words against three news reports. We mark what the report itself judges, what news reports say, and this site's own view."
  read: "Anthropic's report PDF and news page, The Next Web, Tech Times, Euromaidan Press and the Bureau of Consular Affairs page, all read through a web fetch tool, which returns stored copies as section summaries plus short quotes, not the full text word for word. Downloading the PDF directly was blocked by this work environment's network settings. Could not read: Semafor (the site does not allow it), OpenAI's own report (not found on openai.com; the short link in the news goes to an address we could not confirm is OpenAI's own, so we did not open it), and Reuters' own story. We did not get around any of this with a cache, an archive or a copy on another site."
  reviewed_by: Lin
  rows:
    - { line: "第 1 段", claim: "On December 15, Anthropic, OpenAI and Meta said each had found and stopped the same operation, which tricked foreigners into joining Russia's war against Ukraine", where: "Report p.2; Anthropic news page; The Next Web", result: "正確", note: "The Next Web says this is the first time the three have exposed such an operation together." }
    - { line: "第 1 段", claim: "The ads offered non-combat jobs as drivers, plumbers or technicians, about $15,000 on arrival and about $2,500 a month", where: "Anthropic news page; report pp.12–13; The Next Web", result: "正確" }
    - { line: "第 2 段", claim: "Anthropic judges (with high confidence) that Skala Technologies LLC in Moscow ran it as a front; at least 52 staff, about 30 paid, in 5 offices", where: "Report p.3, p.6", result: "正確", note: "\"High confidence\" is the report's own wording." }
    - { line: "第 2 段", claim: "Targets were poor job seekers in Zimbabwe, Eswatini, the DR Congo, Botswana, Ecuador and at least 10 other countries", where: "Report p.3", result: "正確", note: "OpenAI (as reported by the news) says about 20 countries." }
    - { line: "第 3 段", claim: "Skala told Reuters by email that it does not do recruiting, mercenary work or deceptive campaigns", where: "Euromaidan Press (citing Reuters); Tech Times", result: "正確", note: "We did not read Reuters' own story." }
    - { line: "第 4 段", claim: "Steps: paid ads, then a chatbot pretending to be a person collects contact and passport details, then a human recruiter, then the OneClickVisa app", where: "Report p.3; p.5, figure 2", result: "正確" }
    - { line: "第 4 段", claim: "Ads ran on Facebook and Instagram in at least 9 countries, then moved people to WhatsApp, Messenger and Telegram", where: "Report pp.8–9", result: "正確" }
    - { line: "第 5 段", claim: "Meta: targets included men in poor areas, diaspora groups, students and job forums; most ads hid the military side and promised $10,000–$18,000 bonuses, $2,500–$3,000 a month and Russian citizenship", where: "Report pp.7–8 (written by Meta)", result: "新增", note: "These ranges differ from $15,000 and $2,500 because they come from different ads." }
    - { line: "第 5 段", claim: "On August 27, 2026, $390 of ads brought 1,153 leads, 2,326 messages, 29 files, 16 passports and 7 app sign-ups", where: "Report pp.8–9", result: "新增", note: "About $0.34 per lead." }
    - { line: "第 5 段", claim: "Each recruiting manager had to get 30 leads a day; the monthly goal was 3 people sent to Russia", where: "Report pp.8–9", result: "新增" }
    - { line: "第 6 段", claim: "Renamed ReloCare in August; ads used fake testimonials and AI-made pictures", where: "Report p.9 figure 3; pp.15–16", result: "新增" }
    - { line: "第 7 段", claim: "The app is not on Google Play; asks for location, camera, microphone, contacts, SMS and call logs; can record up to 5 minutes, take photos, resist removal, and with device admin rights lock or wipe the phone", where: "Report pp.10–11", result: "新增", note: "From code analysis: 35 commands, 26 actions." }
    - { line: "第 8 段", claim: "Financial records show the $15,000 was never meant to be paid in full; recruits were to be sent into combat", where: "Report pp.12–13; Anthropic news page", result: "正確" }
    - { line: "第 8 段", claim: "The company was to get about 2.4–3.4 million rubles ($29,000–$41,500) per recruit, plus 500,000 rubles per enlisted person; the report cannot confirm these were paid", where: "Report p.3, pp.12–13; Tech Times", result: "新增" }
    - { line: "第 8 段", claim: "$1,000 for each new person a recruit brings in", where: "Report pp.12–13; Anthropic news page", result: "新增" }
    - { line: "第 9 段", claim: "In September 2026, about 190 people entered the pipeline, at least 61 got visas processed, at least 15 arrived in Russia, 1 was recorded as enlisted", where: "Report p.3", result: "正確", note: "Only one month, and only what Anthropic could see." }
    - { line: "第 9 段", claim: "OpenAI says the operators claimed about 70,000 leads and about 70 people signed since 2025", where: "Tech Times; Euromaidan Press; The Next Web", result: "新增", note: "We did not read OpenAI's report. Leads and signed recruits are different stages and should not be added to the 190." }
    - { line: "第 9 段", claim: "Several recruits were stopped from leaving at Harare; Zimbabwe's foreign ministry warned citizens in March 2026", where: "Report pp.13–14", result: "新增" }
    - { line: "第 10 段", claim: "Claude was the \"back office\": customer system scoring \"travel readiness\", scripts in English, French and Spanish, the app, staff tools, travel routes less likely to be checked, practice for border stories", where: "Report p.4, p.6, pp.13–14", result: "正確" }
    - { line: "第 10 段", claim: "Claude refused to fake a Zimbabwean bank statement, copy a Russian tourist voucher, make fake guarantee letters, or add military content to ads", where: "Report p.6", result: "正確" }
    - { line: "第 10 段", claim: "They also asked Claude how to show only error pages to Facebook's checking program", where: "Report pp.15–16", result: "新增" }
    - { line: "第 11 段", claim: "OpenAI says the operation used more than 60 technologies and 10 AI tools, including Codex, Claude, Grok, Gemma, Qwen and Cursor", where: "Tech Times (citing other media)", result: "新增", note: "Second-hand; we did not read OpenAI's report." }
    - { line: "第 11 段", claim: "Each single use looked harmless; only together did they show a deceptive operation (Anthropic report; OpenAI's Ben Nimmo)", where: "Report pp.22–23; Tech Times", result: "正確" }
    - { line: "第 12 段", claim: "Anthropic's automatic systems flagged one account in September 2026, which led to at least 12 accounts", where: "Anthropic news page", result: "新增", note: "Tech Times also says the accounts were active for about 3.5 months before the ban; not in the article." }
    - { line: "第 12 段", claim: "Actions: accounts banned, information shared with governments and platforms, app detection rule published; Meta removed the network and banned WhatsApp accounts", where: "Report pp.7–8, pp.22–23", result: "正確" }
    - { line: "第 12 段", claim: "The company was often in contact with Russian military offices and FSB border officials, but no evidence they directed or paid for it", where: "Report pp.14–15", result: "新增" }
    - { line: "第 13 段", claim: "Our view: each company sees only its own part, so numbers are partial and minimums; the report is also a company explaining its own product", where: "—", result: "觀點" }
    - { line: "第 14 段", claim: "Taiwan's Bureau of Consular Affairs warns against offers of high pay, no experience and free travel to work abroad, which can lead to fraud or human trafficking", where: "Bureau of Consular Affairs, December 12, 2025", result: "正確" }
    - { line: "第 15 段", claim: "Question for readers", where: "—", result: "觀點" }
  notes:
    - "Conflict of interest: Anthropic published the report, and Anthropic's Claude wrote the first draft."
    - "OpenAI's numbers (about 20 countries, 70,000 leads, about 70 signed, the list of tools) all come from news reports; we did not read OpenAI's own report."
    - "Anthropic says at least 15 countries were targeted, Meta's section says ads ran in at least 9, and OpenAI says about 20. They count different things, so we give them separately."
quiz:
  - statement: "From the start, these ads said clearly that the job was to be a soldier in Russia."
    answer: false
    row: "The ads offered non-combat jobs as drivers, plumbers or technicians, about $15,000 on arrival and about $2,500 a month"
    explain: "The ads offered \"non-combat\" jobs, such as driver, plumber or technician. They also promised about $15,000 on arrival."
  - statement: "The report says the group never planned to pay the full $15,000 it promised."
    answer: true
    row: "Financial records show the $15,000 was never meant to be paid in full; recruits were to be sent into combat"
    explain: "The report bases this on the company's financial records. The recruits were to be sent into combat."
    quote: "the operation never intended to make the one-time payment in full"
  - statement: "The report proves that the Russian government directed and paid for this operation."
    answer: false
    row: "The company was often in contact with Russian military offices and FSB border officials, but no evidence they directed or paid for it"
    explain: "The report says the company was often in contact with Russian military offices and border officials. But it found no evidence that they directed it or paid for it."
ai_roles:
  - { task: "Choosing the topic, finding sources, reading the report and news, writing the Chinese and English drafts", by: "AI (Claude)" }
  - { task: "Checking each paragraph against sources, writing the check table", by: "AI (Claude)" }
  - { task: "Reviewing, confirming the checks, deciding to publish", by: "Lin" }
charts:
  - title: "September 2026: how far people in the pipeline got (number of people)"
    unit: ""
    max: 200
    note: "Anthropic report, page 3. Only September, and only data Anthropic could see; numbers are minimums."
    groups:
      - label: "Recruiting pipeline (September 2026)"
        bars:
          - { label: "Entered", value: 190, detail: "about 190" }
          - { label: "Visa processed", value: 61, detail: "at least 61" }
          - { label: "Arrived in Russia", value: 15, detail: "at least 15" }
          - { label: "Recorded as enlisted", value: 1, detail: "1" }
  - title: "August 27, 2026: what one day of $390 ads brought in"
    unit: ""
    max: 2400
    note: "Anthropic report, pages 8–9. About $0.34 per lead."
    groups:
      - label: "One day of ads"
        bars:
          - { label: "Messages", value: 2326, detail: "2,326" }
          - { label: "Leads", value: 1153, detail: "1,153" }
          - { label: "Recruit files", value: 29, detail: "29" }
          - { label: "Passports", value: 16, detail: "16" }
          - { label: "App sign-ups", value: 7, detail: "7" }
---

## What happened

On December 15, three tech companies, Anthropic, OpenAI and Meta, all published findings about the same operation. Each had found it on its own services and stopped it. The operation tricked foreigners into joining Russia's war against Ukraine. Ads on Facebook and Instagram said you could work in Russia as a driver, plumber or technician, get about $15,000 when you arrived, and then about $2,500 a month. The ads said these were "non-combat" jobs.

Anthropic's report says the people behind it were a software company registered in Moscow, Skala Technologies, and that the company was a front for recruiting (the report says it has "high confidence" in this). The company had at least 52 staff, and about 30 of them were paid in five offices in Moscow. It looked for poor job seekers in Zimbabwe, Eswatini, the Democratic Republic of the Congo, Botswana, Ecuador and at least 10 other countries.

Skala told the news agency Reuters by email: "We do not engage in recruitment activities, mercenary operations, or deceptive campaigns."

## From one ad to a plane ticket

The report describes four steps: a paid ad, then a chatbot that pretends to be a person and collects your contact details and passport, then a human recruiter, then an app called OneClickVisa that you are told to install. The ads ran on Facebook and Instagram in at least 9 countries, and then moved people to chat on WhatsApp, Messenger and Telegram.

Meta wrote one section of the report. It says the targets included men in poor areas, people living outside their home countries, students and job-seeking forums. Most ads hid the military side of the work and promised sign-up bonuses of $10,000 to $18,000, $2,500 to $3,000 a month, and a way to become a Russian citizen. The report also shows how cheap this was: on August 27, $390 of ads brought in 1,153 leads (people who showed interest) and 16 passports. Each recruiting manager had to get 30 leads a day, and the monthly goal was to send 3 people to Russia.

<div data-chart-slot="1"></div>

In August, the service changed its name to ReloCare. Its ads used fake reviews and pictures made by AI.

## What the app could do

OneClickVisa was not in Google Play, so people had to download it from somewhere else. It asked for access to location, camera, microphone, contacts, text messages and call logs. Anthropic studied its code and says it could take orders from far away to record sound (up to 5 minutes) and take photos, and it made itself hard to remove. With "device administrator" rights, it could lock or erase the phone. So people thought they were installing a visa app, but it was really a tool for watching them.

## Money: what was promised and what was real

Recruits were promised $15,000 when they arrived. But the report says the company's own money records show it never planned to pay this in full, and the recruits were going to be sent to fight. The company itself was to get about 2.4 to 3.4 million rubles (about $29,000 to $41,500) for each person it delivered, plus 500,000 rubles for each person who joined the army. The report says it cannot confirm that this money was really paid. Recruits were also offered $1,000 for each new person they brought in, so people who were tricked might pull in their friends.

## How many people

The report says that in September 2026, about 190 people entered the recruiting pipeline, at least 61 had visas processed, at least 15 arrived in Russia, and 1 was recorded as joining the army. This is only one month that Anthropic could see. According to news reports, OpenAI's report says the operators claimed about 70,000 leads and about 70 people signed since 2025. Leads and signed recruits are different stages, so these numbers should not be added together. The report also says several recruits were stopped from leaving at the airport in Harare, Zimbabwe's capital. Zimbabwe's foreign ministry had warned its citizens in March 2026.

<div data-chart-slot="0"></div>

## What AI did, and what it refused to do

Anthropic says the company used Claude as its "back office." Claude helped build a customer system that tracked each recruit and scored how "ready to travel" they were. It wrote recruiting scripts in English, French and Spanish, helped build the app, planned travel routes that were less likely to be checked, and even helped practice what to say at the border. The operators also asked Claude how to make Facebook's checking program see only error pages. Claude refused some requests: faking a Zimbabwean bank statement, copying a Russian tourist voucher, making fake guarantee letters, and adding military content to ads.

According to news reports, OpenAI says the operation used more than 60 technologies and 10 AI tools, including Codex, Claude, Grok, Gemma, Qwen and Cursor. Both companies make the same point: each single use looked normal, like writing a customer service script or making a spreadsheet. You could only see the scam when you put them together.

Anthropic says its automatic systems flagged one account in September 2026, which led to at least 12 accounts. It banned the accounts, shared information that helps spot the operation with governments and other platforms, and published a rule for detecting the app. Meta removed the whole network and banned the related WhatsApp accounts. The report says the company was often in contact with Russian military recruiting offices and FSB border officials, but there is no evidence that they directed it or paid for it.

## Things to keep in mind

This report was published by a company, and no outside group reviewed it. Each company can only see its own part, so the numbers are partial and are minimums. The first draft of this article was written by Claude, the same tool that was misused in the report. Please keep that in mind as you read.

## Why this matters to us

Job offers abroad with "high pay, no experience, free tickets" keep showing up in Taiwan too, though the places and purposes are different. Taiwan's Bureau of Consular Affairs warns people not to trust strangers, or even friends, who invite them to work abroad with high pay, no experience needed or free travel, because it can lead to fraud or human trafficking. This case adds two more warning signs: the "recruiter" chatting with you may be a bot, and an app you are asked to install from outside the official app store may be watching your phone.

Think about it: if you saw a great job offer abroad on social media, what three ways would you use to check if it is real?
