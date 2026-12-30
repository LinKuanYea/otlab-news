---
title: "One group poll, different versions on different phones: researchers tested WhatsApp, Signal, iMessage and Threema"
type: "時事"
date: "2026-12-30"
summary: "Researchers in Austria found that four encrypted chat apps do not make sure that everyone in a group sees the same thing. One member with a modified app can make a poll's question, options or result differ between phones, and the apps give no warning. The encryption itself was not broken. We use a class poll and a few lines of Python to see what goes wrong and how to check."
tags: ["Messaging apps", "Encryption", "Polls"]
draft: false
translated_on: "2026-12-30"
video_differs: []
primary:
  title: "Send and Pretend: Exploiting Transcript Consistency Issues in End-to-End Encrypted Group Chats"
  authors: "Gabriel K. Gegenhuber, Moritz Grefner, Maximilian Günther, Matthäus Wininger, David Schmidt, Aljosha Judmayer"
  id: "arXiv:2607.27510"
  url: "https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf"
  published: "2026-08"
  status: "Published at USENIX Security 2026, a peer-reviewed conference. The team presented it at 40C3 on December 27, 2026."
  disclosures:
    - "Funding came from the Austrian government, the Christian Doppler Research Association and SBA Research, among others. Meta paid the researchers a $1,000 bug bounty."
    - "This article was written with help from Claude, made by Anthropic."
sources:
  - { title: "Paper: Send and Pretend (USENIX Security 2026)", url: "https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf", kind: "論文", license: "Not confirmed; we only cite what it says", note: "Main source. We downloaded the full PDF from the authors' GitHub and checked line by line." }
  - { title: "USENIX paper page", url: "https://www.usenix.org/conference/usenixsecurity26/presentation/gegenhuber", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Where the paper was published, and page numbers." }
  - { title: "The authors' GitHub (paper and demo videos)", url: "https://github.com/sbaresearch/transcript-consistency", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Where we got the PDF; we did not use the code." }
  - { title: "40C3 talk page (December 27, 2026)", url: "https://media.ccc.de/v/40c3-2718-end-to-end-encryption-is-not-the-end-of-the-story-security-and-privacy-issues-in-signal-whatsapp-co", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Speakers, date and summary; we did not watch the full video." }
  - { title: "ZDFheute: a gap in group chats (December 27, 2026, in German)", url: "https://www.zdfheute.de/wirtschaft/unternehmen/gruppenchats-luecke-whatsapp-signal-chaos-communication-congress-100.html", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Latest company answers and the researchers' advice." }
  - { title: "Notebookcheck: polls can show different results (December 29, 2026)", url: "https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Cross-check of the answers; no real cases." }
  - { title: "Tech Times: different messages in one group (December 28, 2026)", url: "https://www.techtimes.com/articles/333055/20261228/one-member-can-show-others-different-messages-encrypted-signal-whatsapp-group-chats-study-finds.htm", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Cross-check of each app's problems and the numbers." }
  - { title: "digital-magazin.de: group chats at 40C3 (in German)", url: "https://digital-magazin.de/gruppenchats-40c3-verschluesselung-manipulation/", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Cross-check of the talk." }
  - { title: "LINE Encryption Report 2025", url: "https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/", kind: "官方", license: "Not confirmed; we only cite what it says", note: "What LINE's end-to-end encryption covers." }
  - { title: "Microsoft Research: The Byzantine Generals Problem (1982)", url: "https://www.microsoft.com/en-us/research/publication/byzantine-generals-problem/", kind: "論文", license: "Not confirmed; we only cite what it says", note: "Authors and year." }
verification:
  checked_on: "2026-12-30"
  reviewed_by: Lin
  method: "We downloaded the full PDF of the paper and checked each statement against its page. A program confirmed that every English quote in the table appears on the page given. News reports were used to cross-check. We ran the Python examples ourselves."
  read: "The paper: pages 1–15 and 19–21 (all of the main text and the appendix; pages 16–18 are references). Company answers, news reports, the talk page and LINE's report were read as extracted summaries, not word for word. Not read: heise online (blocks reading tools), the full talk video."
  rows:
    - { line: "What happened", claim: "On December 27, Judmayer and Gegenhuber presented the work at 40C3 in Hamburg", where: "media.ccc.de talk page; ZDF, December 27", result: "正確" }
    - { line: "What happened", claim: "None of the four apps makes sure that group members see the same thing", where: "Paper, pages 1 and 2", result: "正確", note: "do not guarantee any form of TC for group chats" }
    - { line: "What happened", claim: "The apps show no warning", where: "Paper, page 1 (abstract) and page 7", result: "正確", note: "without triggering warnings in their user interface" }
    - { line: "What happened", claim: "The encryption was not broken; the cheater is already in the group and uses a modified app", where: "Paper, page 4 (threat model) and page 5; ZDF", result: "正確", note: "The adversary is not capable of violating the security assumptions of cryptographic primitives" }
    - { line: "What happened", claim: "The paper came out in August at USENIX Security", where: "USENIX paper page", result: "正確", note: "Pages 7115–7134" }
    - { line: "What happened", claim: "The school fair example", where: "—", result: "觀點", note: "Our own example; the idea follows Figure 9 on page 8" }
    - { line: "What encryption protects, and what it does not", claim: "End-to-end encryption: only the phones at each end can open a message; the server cannot read it", where: "Paper, page 2", result: "正確", note: "relays it to the intended recipients without knowing its content" }
    - { line: "What encryption protects, and what it does not", claim: "What transcript consistency means", where: "Paper, page 1", result: "正確", note: "all members of a group conversation eventually converge to the same view of the message transcript" }
    - { line: "What encryption protects, and what it does not", claim: "Polls are especially serious because results look like the official answer", where: "Paper, page 7", result: "正確", note: "polls are particularly critical because their results are rendered as authoritative application state (\"Do not think of doubting them\" is our plain wording)" }
    - { line: "What encryption protects, and what it does not", claim: "The envelope and test comparison", where: "—", result: "觀點" }
    - { line: "How can people get different messages?", claim: "iMessage and Threema pack one envelope per member", where: "Paper, page 3, and page 4, Table 1", result: "正確", note: "currently use a pairwise client fan-out approach for E2EE group communication (29 assumes one device per person)" }
    - { line: "How can people get different messages?", claim: "WhatsApp and Signal normally send one envelope to everyone", where: "Paper, page 3", result: "正確", note: "The server then distributes this ciphertext to all group members via a broadcast mechanism" }
    - { line: "How can people get different messages?", claim: "A separate copy is sent when a message cannot be opened, and it can be different", where: "Paper, page 6", result: "正確", note: "which provides an opportunity for equivocation by delivering recipient-specific content (We do not describe how it is done)" }
    - { line: "How can people get different messages?", claim: "It is a design problem, not a single bug", where: "Paper, page 14", result: "正確", note: "these weaknesses arose from fundamental design choices rather than isolated implementation bugs" }
    - { line: "How can people get different messages?", claim: "The design did not plan for dishonest members", where: "Paper, page 13", result: "正確", note: "which does not account for participants targeting the consistency of the conversation" }
    - { line: "How can a poll go wrong?", claim: "Signal and Threema count votes by number; WhatsApp uses a code made from the option", where: "Paper, page 8", result: "正確", note: "WhatsApp encodes votes using a hash of the selected option, whereas Signal and Threema use an index" }
    - { line: "How can a poll go wrong?", claim: "Swapping the options makes a vote count for another option", where: "Paper, page 8, Figure 9", result: "正確", note: "his vote appears as Attack to the other participants" }
    - { line: "How can a poll go wrong?", claim: "WhatsApp's code does not include the question, so it can be turned around", where: "Paper, page 8, Figure 10, and page 9", result: "正確", note: "voting hashes only consider the voting option text" }
    - { line: "How can a poll go wrong?", claim: "The Python list example prints 0 and waffles", where: "We ran it ourselves", result: "新增" }
    - { line: "What went wrong in each app", claim: "Threema: the poll maker can change votes when closing the poll", where: "Paper, page 9", result: "正確", note: "a malicious poll creator can add, remove, or rewrite votes for any group participant upon closing the poll" }
    - { line: "What went wrong in each app", claim: "Threema: a voter can add hidden votes", where: "Paper, page 9", result: "正確", note: "a malicious voter can inject additional hidden votes, even in single-choice polls" }
    - { line: "What went wrong in each app", claim: "Signal: a poll can be closed for only some members", where: "Paper, page 9", result: "正確", note: "selectively sent poll close messages could make some members think a poll is still ongoing" }
    - { line: "What went wrong in each app", claim: "iMessage: the overview shows another name, but the detailed view is right", where: "Paper, page 10", result: "正確", note: "the detailed poll view still correctly attributes the vote" }
    - { line: "What went wrong in each app", claim: "WhatsApp: votes for a slightly changed option disappear with no error", where: "Paper, page 9", result: "正確", note: "are silently discarded without error for other participants" }
    - { line: "What went wrong in each app", claim: "Fake quoted replies are possible in WhatsApp and Signal; WhatsApp shows no warning", where: "Paper, page 9 and Figure 11", result: "正確", note: "WhatsApp does not display any warning alongside the quoted message" }
    - { line: "What went wrong in each app", claim: "A screenshot shows only what one phone displayed", where: "ZDF, December 27; Notebookcheck, December 29", result: "正確", note: "The part about quotes follows from the row above" }
    - { line: "The bigger the group, the harder it is to trust everyone", claim: "Group limits: WhatsApp 1,024, Signal 1,001, Threema 256, iMessage 32", where: "Paper, page 4, Table 1", result: "正確" }
    - { line: "The bigger the group, the harder it is to trust everyone", claim: "The apps grew from family chats to large groups joined by link", where: "Paper, page 13", result: "正確", note: "platforms that support large, open groups where participants join via links or QR codes" }
    - { line: "The bigger the group, the harder it is to trust everyone", claim: "\"The Byzantine Generals Problem\" is a 1982 paper", where: "Microsoft Research paper page (Lamport, Shostak, Pease)", result: "新增", note: "The story is our summary; we did not check the 1982 paper line by line" }
    - { line: "The bigger the group, the harder it is to trust everyone", claim: "Agreement cannot be guaranteed if one third or more cheat; for 30 people the limit is 9", where: "Paper, page 19", result: "正確", note: "is necessary to ensure that agreement on a common message transcript is theoretically possible under asynchrony and malicious participants (We calculated 9: (30−1)÷3, rounded down)" }
    - { line: "The bigger the group, the harder it is to trust everyone", claim: "The apps are not protected against even one cheater", where: "Paper, page 4, footnote 4", result: "正確", note: "All described attacks work with at least one adversarial participant within a group." }
    - { line: "How the companies answered", claim: "The team told the companies on February 6 and waited more than 90 days", where: "Paper, page 14", result: "正確", note: "On February 6th, 2026 we responsibly disclosed the identified issues" }
    - { line: "How the companies answered", claim: "Meta paid $1,000 and plans to protect the poll question; no change to the overall design was mentioned", where: "Paper, page 14", result: "正確", note: "adding security hashes protecting the poll question" }
    - { line: "How the companies answered", claim: "Apple has no plans to change this at present", where: "Paper, page 14", result: "正確", note: "it does not currently plan changes related to transcript consistency" }
    - { line: "How the companies answered", claim: "Threema plans to fix extra votes, but not the overall design soon", where: "Paper, page 14", result: "正確", note: "inflated votes by a single participant (Threema sees a poll maker faking results as less relevant to what it protects against)" }
    - { line: "How the companies answered", claim: "Signal said this is not a clear security goal, but its redesign may bring it closer", where: "Paper, page 14", result: "正確", note: "its ongoing redesign of group chats may bring transcript consistency closer to its scope of future security goals" }
    - { line: "How the companies answered", claim: "Answers took about 1, 3, 3 and 5 months", where: "Paper, page 14", result: "正確", note: "Signal took about five months to respond" }
    - { line: "How the companies answered", claim: "The researchers said that all four confirmed the findings and fixed smaller poll problems, but plan no redesign soon", where: "ZDF, December 27; Notebookcheck, December 29", result: "正確", note: "We read extracted summaries, not the full text" }
    - { line: "How the companies answered", claim: "Which methods still work today", where: "Notebookcheck also says this is not clear", result: "未確認", note: "We did not test this ourselves" }
    - { line: "How could it be fixed?", claim: "The researchers' fixes: refuse resends nobody asked for, tell the group, show a note", where: "Paper, page 11", result: "正確", note: "Client implementations must drop unsolicited 1:1 group retransmissions." }
    - { line: "How could it be fixed?", claim: "Larger tests are needed to learn how often false alarms happen", where: "Paper, page 12", result: "正確", note: "accurately quantifying their real-world likelihood would require a largescale experiment" }
    - { line: "How could it be fixed?", claim: "If the code covers the question, turning it around does not work", where: "Paper, page 9", result: "正確", note: "If hashing covered not only the selected voting option but also the corresponding poll question, such attacks would not be possible." }
    - { line: "How could it be fixed?", claim: "The three codes in the Python fingerprint example", where: "We ran it ourselves", result: "新增", note: "First 8 characters of SHA-256; a simple demo, not what the apps do" }
    - { line: "What to keep in mind", claim: "LINE was not tested", where: "Paper, page 4, Table 1 lists only four apps", result: "正確" }
    - { line: "What to keep in mind", claim: "What LINE's end-to-end encryption covers, for groups of up to 50; polls are not on the list", where: "LINE Encryption Report 2025", result: "新增", note: "We read an extracted summary. The report mentions polls only under the announcement feature and does not say how polls are protected" }
    - { line: "What to keep in mind", claim: "LINE is the chat app that students in Taiwan use most", where: "—", result: "未確認", note: "Common knowledge; no survey is cited" }
    - { line: "What to keep in mind", claim: "The researchers used only their own accounts", where: "Paper, page 14", result: "正確", note: "we conducted all experiments exclusively using our own accounts" }
    - { line: "What to keep in mind", claim: "No real cases were found", where: "Notebookcheck, December 29; Tech Times, December 28", result: "正確", note: "It means none were found, not that none exist" }
    - { line: "What to keep in mind", claim: "The researchers said that, with AI, anyone willing to spend some time can already do it", where: "ZDF, December 27", result: "正確", note: "We read an extracted summary" }
    - { line: "What to keep in mind", claim: "The account or device may be controlled by someone else", where: "Paper, page 13", result: "正確", note: "may instead arise from a threat actor who has compromised a user’s device participating in the respective group" }
    - { line: "What does this mean for us?", claim: "Confirm important decisions by phone or in person", where: "ZDF, December 27; Notebookcheck, December 29", result: "正確", note: "The classroom version is ours" }
    - { line: "What does this mean for us?", claim: "Secret, correct and the same for everyone are three different things", where: "—", result: "觀點" }
  notes:
    - "We describe what people would see on their phones, not how to modify an app."
    - "The school fair poll is our own example."
ai_roles:
  - { task: "Finding the topic and sources, reading the paper and reports, drafting in Chinese and English", by: "AI (Claude)" }
  - { task: "Checking each line against the source, making the fact-check table and charts, running the Python", by: "AI (Claude)" }
  - { task: "Reviewing the draft, confirming the checks, deciding to publish", by: "Mr. Lin" }
charts:
  - title: "How many people can be in one group"
    unit: "people"
    max: 1100
    note: "Paper, page 4, Table 1 (limits as of January 2026)."
    groups:
      - label: "Maximum size"
        bars:
          - { label: "WhatsApp", value: 1024 }
          - { label: "Signal", value: 1001 }
          - { label: "Threema", value: 256 }
          - { label: "iMessage", value: 32 }
  - title: "About how long each company took to answer"
    unit: "months"
    max: 6
    note: "Paper, page 14. All times are approximate; the team wrote on February 6."
    groups:
      - label: "Waiting time"
        bars:
          - { label: "Apple", value: 1 }
          - { label: "WhatsApp", value: 3 }
          - { label: "Threema", value: 3 }
          - { label: "Signal", value: 5 }
---

## What happened

Your class uses a group poll to decide what to sell at the school fair. On your phone, bubble tea wins. On your classmate's phone, waffles win. Neither phone is broken, and the app shows no warning.

This is an example we made up, but researchers have shown that it can be done. On December 27, Aljosha Judmayer and Gabriel Gegenhuber [presented the work](https://media.ccc.de/v/40c3-2718-end-to-end-encryption-is-not-the-end-of-the-story-security-and-privacy-issues-in-signal-whatsapp-co) at 40C3, a security conference in Hamburg, Germany. With colleagues from the University of Vienna and other institutes, they tested WhatsApp, Signal, iMessage and Threema. Their finding: none of the four makes sure that everyone in a group sees the same thing.

The paper came out in August at USENIX Security, a research conference ([read the paper](https://www.usenix.org/system/files/usenixsecurity26-gegenhuber.pdf)). The talk brought it back into the news. Two points first. **The encryption was not broken**, so outsiders still cannot read the messages. And the cheater must **already be in the group** and use a modified app.

## What encryption protects, and what it does not

All four apps use **end-to-end encryption**. A message is locked on your phone and opened only on the other person's phone. The server in the middle cannot read it.

This answers the question "Can outsiders read it?" It does not answer another question: "Did everyone in the group get the same message?" The researchers call this second idea **transcript consistency**.

Think of a teacher handing out tests. Each test is in a sealed envelope, so nobody can look inside. But a sealed envelope does not tell you that every envelope holds the same test.

Different messages are bad enough. Polls are worse. The paper says that poll results are shown as the app's official answer, so people do not think of doubting them.

## How can people get different messages?

There are two ways to send a group message:

- **One envelope per person.** iMessage and Threema pack a separate envelope for every member. In a group of 30, your phone packs 29 envelopes. Because they are packed one by one, a modified app can put something different in one of them.
- **One envelope for everyone.** WhatsApp and Signal normally pack only one, and the server passes it to all members. This saves work.

The second way sounds safer. The problem is the backup plan. When someone's phone cannot open a message, the app sends that person a separate copy. The researchers found that this copy can be different from the first one, and the person sees no note saying "this may not match what others see".

Separate envelopes are there for safety, and resending is there so that no message is lost. Both make sense. The paper says the cause is the design, which did not plan for a dishonest group member. It is not a single programming mistake.

## How can a poll go wrong?

Back to the school fair. When you choose an option, the app may not send the words "bubble tea". It may send the option's number. Signal and Threema count votes by number.

What if the person who made the poll cheats, so that the options on Zhe's phone are in the opposite order?

```python
everyone = ["waffles", "bubble tea"]   # options on most phones
zhe      = ["bubble tea", "waffles"]   # options on Zhe's phone (swapped)

vote = zhe.index("bubble tea")         # Zhe picks bubble tea; the number is sent
print(vote)                            # 0
print(everyone[vote])                  # waffles
```

Zhe voted for bubble tea, but everyone else's phone counts it as waffles. Zhe's own screen looks completely normal.

If you have learned about lists, you can see why. A number only has meaning when **everyone holds the same list**. The code does not count wrongly. The problem is that nobody checks the lists.

WhatsApp does not use numbers. It uses a code made from the text of the option, so swapping the order does not work. But the code does not include the question, so the question can be turned around. Some people see "Should we sell bubble tea?" and others see "Should we not sell bubble tea?" Now the same "yes" means two different things.

## What went wrong in each app

Besides questions and options, the researchers found problems that belong to each app:

- **Threema:** The person who made the poll can change other people's votes when closing it. In other words, that person can decide the result. A voter can also add extra votes that nobody can see.
- **Signal:** The poll maker can close the poll for only some members. Some people think voting is still open while others already see the result.
- **iMessage:** A voter can make the overview show someone else's name. The detailed view still shows the right name.
- **WhatsApp:** If an option is changed in a tiny way, votes for it disappear on other people's phones, with no error message.

One more finding matters to students: **fake quoted replies**. In WhatsApp and Signal, someone can "reply" to a message that never existed. It looks as if another person really said it. Signal adds a note that it cannot find the original message. WhatsApp showed no warning in the tests.

So be careful with "I have a screenshot". A screenshot shows what one phone displayed. It does not show that others saw the same thing, or that the quoted person ever said it.

## The bigger the group, the harder it is to trust everyone

These apps began as a way to chat with family and friends who knew each other. Today a group can have about a thousand people, and many of them join by a link (chart 1).

<div data-chart-slot="0"></div>

"If someone may lie, how can the others agree?" is an old question in computer science. A famous paper from 1982 is called ["The Byzantine Generals Problem"](https://www.microsoft.com/en-us/research/publication/byzantine-generals-problem/). Some generals can only send messengers to each other. One of them may be a traitor who tells different people different things. How can the loyal generals make the same decision? The new paper also uses a general and lieutenants in its poll example. The options are "attack" and "retreat".

The paper uses a result from this research. When messages can be delayed, agreement cannot be guaranteed if one third or more of the members cheat. For a class of 30:

```python
n = 30                 # people in the group
print((n - 1) // 3)    # 9, the most cheaters it can handle
```

Nine is the limit in theory, and it needs a special method. Right now, these four apps are not protected against even one cheater.

## How the companies answered

The team told the four companies on February 6 and waited more than 90 days before going public. The paper lists the answers up to July 29 (chart 2 shows the waiting times):

<div data-chart-slot="1"></div>

- **Meta (WhatsApp):** Paid a $1,000 reward and plans to fix single problems, for example by protecting the poll question too. It did not say it would change the overall design.
- **Apple (iMessage):** Said thank you. It has no plans at present to change the design for this.
- **Threema:** Plans to stop one person from adding extra votes. It will not change the overall design soon.
- **Signal:** Said that this is not one of its clear security goals today. But it is redesigning group chats and may move closer to it.

On December 27, the researchers [told the German broadcaster ZDF](https://www.zdfheute.de/wirtschaft/unternehmen/gruppenchats-luecke-whatsapp-signal-chaos-communication-congress-100.html) that all four confirmed the findings and fixed some smaller problems with polls. But none of them plans to redesign its group chats soon. This does not quite match what Signal said in the paper, and we could not find a public statement from Signal. We also could not find a clear list of which methods still work. **Some of the problems in the last section may already be fixed.**

## How could it be fixed?

Keeping a group of a thousand people fully in step at every moment is hard, and it would slow the app down. The researchers suggest lighter steps. Do not accept a resent message that nobody asked for. When someone asks for a resend, tell the whole group. When a message could not be opened or was sent again, show a note: "This may be different from what others see." They also say that larger tests are needed to learn how often such notes would be false alarms.

For polls there is a more direct idea: give the whole poll a **fingerprint**. A hash function turns any text into a code of fixed length. Change the text a little and the code is completely different. The paper says that if WhatsApp's code also covered the question, turning the question around would not work.

Let's try it in Python and put the question and the options together:

```python
from hashlib import sha256

def code(question, options):
    text = question + "|" + "|".join(options)
    return sha256(text.encode()).hexdigest()[:8]

q = "What should our class sell?"
print(code(q, ["waffles", "bubble tea"]))   # 42636f39
print(code(q, ["bubble tea", "waffles"]))   # 20e286b5
q2 = "What should our class NOT sell?"
print(code(q2, ["waffles", "bubble tea"]))  # 1a583830
```

A new order or a new question gives a new code. If an app sent a code like this with each vote, other phones could notice that "this vote answers a different poll". This is a simple version to show the idea. A real app has much more to think about.

## What to keep in mind

- **LINE was not tested.** The app that students in Taiwan use most is not in this study. We cannot say that LINE has the same problem, or that it does not. [LINE's encryption report](https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/) lists what its end-to-end encryption covers: text, locations, photos, files and so on, in groups of up to 50 people. Polls are not on the list.
- **No real cases were found.** The researchers used only their own accounts. [Notebookcheck](https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html) also found no reports of anyone using this to cheat people.
- **It takes more than a few taps.** The cheater has to be able to modify an app. But the researchers told ZDF that, with help from AI, anyone willing to spend some time can already do it.
- **A stolen account counts too.** The cheater may not be your classmate. It may be someone who took over your classmate's account.
- **Things change.** The company answers are from the end of July. The apps may be different now.

## What does this mean for us?

Classes, clubs and project teams often decide things in a group chat. You do not have to stop using polls because of this study. They are still fine for choosing drinks or finding a time to meet. For more important decisions, add one more step:

1. **Check important votes face to face.** When you choose class leaders or decide how to spend class money, ask everyone to say what question they saw and what they voted for. Then compare that with the result.
2. **If something looks strange, ask another way.** Call or ask in person. Do not ask only in the same group chat.
3. **If a screenshot says someone said something, ask that person first.** A quoted reply can be fake, and a screenshot shows only one phone.

There is a lesson for programmers too. Encrypted data is not always correct data, and it does not mean that everyone has the same copy. Secret, correct and the same for everyone are three different things. Check each one.

Think about it: if you designed a voting app for your class, what would you show so that students can check "my vote was counted correctly" without showing how each person voted?
