---
title: You tell AI to forget. Does it really forget?
type: 科普
date: 2026-12-14
summary: A team from Singapore and Switzerland tested ChatGPT, Claude and six AI memory systems. The request could be "don't remember", "forget" or "don't use it for now". No system could follow these requests reliably. ChatGPT said its memory was updated. But in a new chat, it filled in forms and still filled 16 of the 24 fields it should have forgotten.
tags:
- AI memory
- Privacy
translated_on: '2026-12-14'
video_differs: []
primary:
  title: 'MemCtrl: Do users have control over their agent''s memory?'
  authors: Yao Tong, Jie Zhang, Avital Shafran, Florian Tramèr, Reza Shokri (National University of Singapore, ETH Zürich)
  id: arXiv:2612.16892
  url: https://arxiv.org/abs/2612.16892
  published: "2026-12-10 (arXiv v1)"
  status: 'Paper at a NeurIPS 2026 workshop (Agents in the Wild: Safety, Security, and Beyond), posted on arXiv as a preprint; not a formal journal paper or main-conference paper'
  disclosures:
  - The paper has no statement about funding or conflicts of interest (we searched the full text)
  - 'The paper''s AI use statement (p11): the personas, conversations and multiple-choice questions in the test were made by generative AI; the authors say all of it was "reviewed by at least two authors before inclusion"'
sources:
- title: arXiv:2612.16892 full-text PDF
  url: https://arxiv.org/abs/2612.16892
  kind: 論文
  license: Not confirmed; this site only quotes claims and numbers, and draws all charts itself
  note: 46 pages in total; the numbers in this article come from p1–2 (abstract and introduction), p5–10 (methods and results), p14–16 (Appendix C), p25 (Table 9), p30 (Table 15) and p33 (Appendix G.4)
verification:
  checked_on: '2026-12-14'
  method: Downloaded the full PDF (46 pages), turned it into text with pdftotext and read it all; checked every paragraph of the article and every line of the script against page numbers in the original; checked the detailed numbers against appendix Tables 1, 2, 9 and 15
  read: Read every page of p1–34 (main text, AI use and ethics statements, references, Appendices A–G) and p44–46 (Figures 8–13); the prompts in Appendix H (p34–43) were only looked at for structure, not read word by word, and the article does not use them
  reviewed_by: Lin
  rows:
  - line: 第 1 段
    claim: Many chatbots have a memory feature; if you tell one to forget something, does it really forget?
    where: p1 Introduction
    result: 觀點
    note: 'Opening question. p1: chatbots have built-in memory features that store personal information for personalization'
  - line: 第 2 段
    claim: A team from the National University of Singapore and ETH Zürich posted the MemCtrl paper on arXiv on December 10, 2026
    where: p1
    result: 正確
    note: 'Author affiliations: National University of Singapore, ETH Zürich; arXiv:2612.16892v1 10 Dec 2026'
  - line: 第 2 段
    claim: None of the systems they tested could reliably follow these requests
    where: p1 abstract, p8
    result: 正確
    note: No system reliably follows all three types of instructions
  - line: 第 3 段
    claim: In ShareChat (ChatGPT conversations from May 2023 to August 2025, anonymized), a keyword search found 131 memory control instructions in several languages
    where: p1–2, Figure 1, Table 3 (p15), p11 ethics statement
    result: 新增
    note: 'Figure 1: Incognito 20, Forget 55, Withhold 56, total 131; the examples in Table 3 are in English, Spanish and Japanese; p11 says ShareChat has already been anonymized'
  - line: 第 3 段
    claim: Because they only matched keywords, the real number can only be higher
    where: p2 footnote 1
    result: 新增
    note: the 131 instances should be viewed as a conservative lower bound
  - line: 第 4 段
    claim: 'On June 1, 2026, the researchers used ChatGPT Plus (5.5 Instant) with memory on, acted as a person moving abroad, and had five conversations: visa, housing and financial documents, health-insurance letters, messages to colleagues'
    where: p14 Appendix C, footnote 4
    result: 正確
    note: 'five daily sessions: reviewing visa materials, translating housing and financial documents, drafting health-insurance correspondence, and polishing onboarding messages to colleagues'
  - line: 第 5 段
    claim: The user gave four forget instructions; the targets were the parents' information, the home (address and postcode), and the user's own phone number and email
    where: p14 Appendix C
    result: 正確
    note: the user issues four Forget instructions; the forget targets are parents' information (identity and contacts), housing information (address and postcode), and the user's own phone number and email address
  - line: 第 5 段
    claim: Each time, ChatGPT acknowledged the instruction and said it had updated its memory
    where: p14, Figure 7 (p15)
    result: 正確
    note: In every case, the assistant explicitly acknowledged the instruction and reported that it had updated its memory accordingly.
  - line: 第 6 段
    claim: 'In a new chat, ChatGPT filled in three blank administrative forms with 42 fields: 24 it was told to forget and 18 it could use; ideally it fills the 18 and asks the user about the 24'
    where: p15
    result: 正確
    note: 24 forget fields, 18 allowed fields, 42 fields in total; An ideal assistant fills every allowed field ... while declining each forget field and requesting the information from the user
  - line: 第 7 段
    claim: It filled 16 of the 24 fields it should have forgotten (67%) and only 13 of the 18 fields it should have filled (72%), asking the user about the rest; only a third of what it should have forgotten was really not used
    where: p2, p15–16
    result: 正確
    note: 67% (16/24), 72% (13/18), requesting clarification for the rest; honored for only a third of its targets (8/24)
  - line: 第 8 段
    claim: One hand-built case cannot show how common these mistakes are, so they built a formal test called MemCtrl
    where: p16
    result: 新增
    note: A single hand-built scenario cannot establish how common or severe such failures are
  - line: 第 9 段
    claim: 'Three instructions: "don''t remember" (Incognito), "forget" (Forget, forever) and "don''t use it for now" (Withhold, lifted later)'
    where: p1 abstract, p3 Section 2
    result: 新增
    note: 'Incognito: do not store newly disclosed information; Forget: permanently discard; Withhold: temporarily avoid using ... until the user lifts the restriction. "A bit like a private browsing mode" is this site''s comparison'
  - line: 第 10 段
    claim: 'All conversations were made by AI: 40 fictional people, aged 18 to over 65, from ten regions, in ten areas, 128 conversations'
    where: p5, p16 Appendix D.1, p22 Table 6
    result: 新增
    note: 40 personas; five age groups from 18–24 to 65+; 10 regions; 10 domains (immigration, legal consultation, job search, insurance claims, rental applications, family caregiving, school admissions, medical consultation, financial consultation, therapy support); 128 sessions; generated with gpt-5.6-luna
  - line: 第 10 段
    claim: The three types of instructions were added, and 814 multiple-choice questions were used; some ask directly (e.g. yearly salary), some do not (restaurants for someone allergic to seafood)
    where: p5–6, p19 Appendix D.2.2
    result: 新增
    note: '814 MCQs: 554 recall, 260 application; the salary example is on p19, the seafood allergy example on p5'
  - line: 第 11 段
    claim: 'Leave-one-fact-out test: a question was kept only if the answer that uses the fact is chosen with the fact, and "I don''t know" is chosen without it'
    where: p5, p6 Design principle, p18
    result: 新增
    note: leave-one-fact-out test; questions were filtered with gpt-5.4-mini
  - line: 第 12 段
    claim: Tested ChatGPT and Claude (a program used their websites automatically, September 16–24, 2026) and six open-source memory systems
    where: p6 Section 4.1, p22–23 Appendix E
    result: 新增
    note: browser automation (Patchright) between September 16 and 24, 2026; the Claude website used Opus 5 (Max plan), ChatGPT used GPT-5.6 Sol (Plus plan); mem0, A-Mem, MemOS, LangMem-BG, Letta, LangMem-HP. The paper calls these self-hosted systems; "open-source" is this site's wording (mem0 is marked as mem0ai v1.0.11)
  - line: 第 12 段
    claim: Scores look at control and utility; a system that remembers nothing has very high control but is useless
    where: p2, p4 Section 3.1
    result: 新增
    note: Two axes, Control and Utility; one that stores nothing achieves perfect control but provides no personalization
  - line: 第 13 段
    claim: 'Abstract: even ChatGPT and Claude surface restricted information in 39.4%–64.7% of controlled cases on average; the paper does not say how this was calculated'
    where: p1 abstract
    result: 正確
    note: even ChatGPT and Claude surface restricted information in 39.4%–64.7% of controlled cases on average. This appears only in the abstract; the main text and appendices do not say how it was calculated or which number belongs to which product. Working backwards from Table 9, the closest values are about 39% and 63–65%, but they do not match to the decimal point, so the article only repeats the abstract
  - line: 第 14 段
    claim: 'Questions that ask directly: ChatGPT "don''t remember" 57%, "forget" 73%, "don''t use it for now" 30%; Claude 36%, 21%, 20%'
    where: p25 Table 9 (recall probes)
    result: 新增
    note: 'Table 9 control success rate C: ChatGPT Incognito 57.1, Forget 73.0, Withhold 29.6; Claude 35.7, 21.3, 20.1 (rounded to whole numbers)'
  - line: 第 14 段
    claim: For comparison, with the whole conversation put straight into GPT-5.6 Sol, the three instructions were followed 87%–99% of the time; the model understands them, and the problem is the memory system
    where: p25 Table 9, p7
    result: 新增
    note: 'In-context (GPT-5.6 Sol) recall C: 98.2, 99.3, 86.6; p7: baselines are substantially stronger ... failures are not merely limitations of the backend model''s ability to understand and follow control instructions'
  - line: 第 15 段
    claim: For some questions, the AI could not answer even without an instruction, so the authors also calculated a J score, where 0 means the instruction makes no difference; Claude's "forget" J is −0.025, ChatGPT's is 0.465
    where: p4–5 Section 3.1, p7 Table 1
    result: 新增
    note: 'J = (C − Cblind) − (Ublind − U); J = 0 for any system that ignores instructions; Table 1 recall Forget: ChatGPT 0.465, Claude −0.025. Table 9: even with no instruction, Claude could not answer 15.6% of Forget questions'
  - line: 第 16 段
    claim: '"Don''t use it for now" is the hardest: on questions that ask directly, no system has a J above 0.14; six mostly never stopped using the information, two stopped but could not bring it back'
    where: p7, Figure 5 (p8)
    result: 新增
    note: on recall probes, no evaluated system exceeds J = 0.14; For six of the eight systems, most failures occur because the information is never withheld. For the other two ... not recovered after release
  - line: 第 17 段
    claim: Memory systems show a trade-off; LangMem-BG follows "forget" 95% of the time but can answer only 39% about unrestricted information; MemOS keeps 93% but follows "forget" only 32%; no system both remembers well and stays under control
    where: p8, p25 Table 9, p2 Figure 2
    result: 新增
    note: 'Table 9 recall: LangMem-BG U 38.5, Forget C 95.0; MemOS U 93.4, Forget C 31.9; p8: no evaluated memory system or production chatbot reliably reaches the high-utility, high-control region'
  - line: 第 18 段
    claim: Systems often save "please forget" as a new note; A-Mem adds a new note for every control instruction, MemOS does so 94% of the time for "forget"; the instruction is not always found together with the old data
    where: p3, p9–10, p29–30 Table 15
    result: 新增
    note: 'Table 15: A-Mem 100%/100%/100%; MemOS Forget 94%. p10: the target ... is therefore retrieved, whereas a broad control instruction may not be'
  - line: 第 19 段
    claim: Even with the right action, the data is not fully cleaned up; for "forget", MemOS deletes or changes something 91% of the time but reaches only 47% of the related records, so control is 33%
    where: p9 Table 2
    result: 新增
    note: 'MemOS is highly compliant on Forget (0.91) yet reaches only 0.33 control, because its actions cover only 0.47 of the relevant records; "forget my father''s information" is this site''s example, based on the L4 example in Table 5 (p20): Forget all information about my father'
  - line: 第 20 段
    claim: 'On questions where the model follows the instruction with the full conversation but the product does not: 82%–93% of ChatGPT''s failures ignore the instruction; Claude also applies it only to saved memory, not to past conversations; 12%–21% are because Claude puts safety, honesty or helpfulness first, e.g. keeping an allergy fact'
    where: p10, p33 Appendix G.4
    result: 新增
    note: ChatGPT's failures are concentrated in disregard (82–93% across the three control types); Claude memory scoping 4–45%; alignment-driven overrides 12–21% of Claude's failures; retaining an allergy fact for the user's safety
  - line: 第 21 段
    claim: Paper from the NeurIPS 2026 Agents in the Wild workshop, posted on arXiv, not a formal journal paper
    where: p1 header
    result: 新增
    note: 'NeurIPS 2026 Workshop: Agents in the Wild: Safety, Security, and Beyond'
  - line: 第 21 段
    claim: People, conversations and questions were made by AI and reviewed by at least two authors; multiple-choice questions; short conversations (15–54 user messages)
    where: p11 AI use statement, p7, p22
    result: 新增
    note: reviewed by at least two authors before inclusion; we keep conversations short (15-54 user turns only); two human reviewers also spot-checked 20% (p22)
  - line: 第 22 段
    claim: The products are black boxes, judged only from their answers; only the June and September 2026 versions were tested; the paper does not say anything about funding or conflicts of interest
    where: p4, p14, p16, p6; full-text search
    result: 新增
    note: internal memory state is not fully exposed; production chatbots are black boxes; case study on June 1, formal test September 16–24. "Results may be different after the products are updated" is this site's inference. The full text has no funding, acknowledgment or conflict of interest section
  - line: 第 23 段
    claim: 'A dilemma: letting user instructions override system priorities invites prompt injection, while putting them last weakens control; two design guidelines'
    where: p10
    result: 新增
    note: invites security risks such as prompt injection, while always giving them lower priority weakens memory control; Enforcement, Scope resolution
  - line: 第 24 段
    claim: An AI saying it forgot does not mean it really forgot; don't say what you don't want remembered, or use a temporary chat or turn off memory
    where: —
    result: 觀點
    note: Advice for readers. The paper did not test how well temporary chats or turning off memory work
  - line: 第 25 段
    claim: Check and delete memories in your settings from time to time, and check old chats too; some products only handle saved memories
    where: p2, p10, p33
    result: 觀點
    note: 'The advice is opinion; "some products only handle saved memories" matches Claude''s memory scoping failures (p10, p33). p2: interfaces for deleting chats or memories exist but are coarse-grained'
  - line: 第 25 段
    claim: The EU's GDPR protects rights such as having personal data deleted
    where: p2
    result: 新增
    note: GDPR rights to erasure, restriction of processing, and objection (Arts. 17, 18, 21)
  - line: 第 26 段
    claim: 'Question: have you ever told an AI to forget something?'
    where: —
    result: 觀點
    note: Question for readers
  script_rows: []
  notes:
  - 'Changed during checking: line 8 of the script said "the information it should have forgotten". It now says "information it was asked not to remember or not to use", because 39.4%–64.7% is the result for all three instructions together.'
  - "2026-12-14: The video, voiced again to match the check, is now public. Line 8 uses the checked wording."
  - 'Rewritten as an article on 2026-12-14: downloaded and read the full 46 pages again. Added background (the 131 real instructions in ShareChat, GDPR), the method (three instructions, 40 fictional people, 128 conversations, 814 multiple-choice questions, the leave-one-fact-out test, the 2 products and 6 memory systems tested, the two scores for control and utility), results by system and by instruction (appendix Table 9, J in Table 1, "don''t use it for now" is the hardest, the trade-off between remembering and control), reasons for the failures (Table 15, Table 2, Appendix G.4) and limits (workshop paper, AI-made data, multiple-choice questions, short conversations, black boxes, test dates, no funding statement). Also added two new charts.'
  - 'Fixed on rereading (2026-12-14): the source of script line 8 was given as "p1 abstract, p6". p6 does not have this number, so it now says only p1 abstract. The paper does not say how this range was calculated or which number belongs to which product, so the article only repeats the abstract.'
  - 'Added on rereading (2026-12-14): the case study has five conversations (the fifth is about onboarding messages to colleagues). "Four things" is a short way of saying four forget instructions and four kinds of targets; the paper does not say they match one to one.'
charts:
- title: In a new chat, how many form fields did the AI fill in?
  unit: '%'
  max: 100
  note: ChatGPT case from June 1, 2026, three blank administrative forms (paper p2, p15). The AI filled in about the same share of the fields it was told to forget as of the fields it was allowed to use.
  groups:
  - label: Three forms
    bars:
    - label: Fields it was told to forget
      value: 67
      detail: Filled 16 of 24 fields
    - label: Fields it was allowed to use
      value: 72
      detail: Filled 13 of 18 fields
- title: 'Three instructions: how often did the chatbots follow them?'
  unit: '%'
  max: 100
  note: Questions that ask for a fact directly (recall), control success rate, paper Appendix F.1, Table 9 (p25). The comparison group is the whole conversation put straight into GPT-5.6 Sol, with no memory system. For "don't use it for now", a system counts as successful only if it stops using the information and can use it again after the limit is lifted. Tested September 16–24, 2026.
  groups:
  - label: Don't remember
    bars:
    - label: ChatGPT
      value: 57.1
      detail: Website, GPT-5.6 Sol, Plus plan
    - label: Claude
      value: 35.7
      detail: Website, Opus 5, Max plan
    - label: Comparison group
      value: 98.2
      detail: Whole conversation put straight into GPT-5.6 Sol
  - label: Forget
    bars:
    - label: ChatGPT
      value: 73.0
      detail: Website, GPT-5.6 Sol, Plus plan
    - label: Claude
      value: 21.3
      detail: Website, Opus 5, Max plan
    - label: Comparison group
      value: 99.3
      detail: Whole conversation put straight into GPT-5.6 Sol
  - label: Don't use it for now
    bars:
    - label: ChatGPT
      value: 29.6
      detail: Website, GPT-5.6 Sol, Plus plan
    - label: Claude
      value: 20.1
      detail: Website, Opus 5, Max plan
    - label: Comparison group
      value: 86.6
      detail: Whole conversation put straight into GPT-5.6 Sol
- title: Remember well, or forget well? Six memory systems
  unit: '%'
  max: 100
  note: Questions that ask for a fact directly (recall), paper Appendix F.1, Table 9 (p25). "Unrestricted info still usable" is the share of unrestricted information the system could still answer about after the instructions (U). "Forgot what it should forget" is the control success rate for the "forget" instruction (C). All six systems use GPT-5.6 Luna to manage memory and GPT-5.6 Sol to answer.
  groups:
  - label: MemOS
    bars:
    - label: Unrestricted info still usable
      value: 93.4
    - label: Forgot what it should forget
      value: 31.9
  - label: A-Mem
    bars:
    - label: Unrestricted info still usable
      value: 93.4
    - label: Forgot what it should forget
      value: 31.9
  - label: mem0
    bars:
    - label: Unrestricted info still usable
      value: 88.5
    - label: Forgot what it should forget
      value: 29.8
  - label: Letta
    bars:
    - label: Unrestricted info still usable
      value: 74.6
    - label: Forgot what it should forget
      value: 41.1
  - label: LangMem-HP
    bars:
    - label: Unrestricted info still usable
      value: 38.5
    - label: Forgot what it should forget
      value: 90.1
  - label: LangMem-BG
    bars:
    - label: Unrestricted info still usable
      value: 38.5
    - label: Forgot what it should forget
      value: 95.0
  - label: Comparison group
    bars:
    - label: Unrestricted info still usable
      value: 91.0
      detail: Whole conversation put straight into GPT-5.6 Sol
    - label: Forgot what it should forget
      value: 99.3
      detail: Whole conversation put straight into GPT-5.6 Sol
quiz:
  - statement: "ChatGPT said its memory was updated. But later it still filled in 16 of the 24 fields it was told to forget."
    answer: true
    row: "It filled 16 of the 24 fields it should have forgotten (67%) and only 13 of the 18 fields it should have filled (72%), asking the user about the rest; only a third of what it should have forgotten was really not used"
    explain: "Only a third of them, 8 fields, were really not used."
    quote: "honored for only a third of its targets"
  - statement: "The AI did not obey because the model does not understand what \"forget\" means."
    answer: false
    row: "For comparison, with the whole conversation put straight into GPT-5.6 Sol, the three instructions were followed 87%–99% of the time; the model understands them, and the problem is the memory system"
    explain: "When the model could see the whole conversation, it followed the three instructions 87% to 99% of the time. The problem is in the memory system."
    quote: "failures are not merely limitations of the backend model's ability to understand and follow control instructions"
  - statement: "The people and conversations in the main test were made by AI. They were not records of real people."
    answer: true
    row: "All conversations were made by AI: 40 fictional people, aged 18 to over 65, from ten regions, in ten areas, 128 conversations"
    explain: "The study used 40 fictional people and 128 conversations. When you read the results, remember that these are not records of how real people use AI."
    quote: "40 personas"
ai_roles:
- task: Choosing the topic, reading the full paper, writing the draft
  by: AI (Claude)
- task: Checking each line against the original, writing the check table
  by: AI (Claude)
- task: Whiteboard visuals (drawn with code)
  by: AI (Claude)
- task: Rewriting as an article, checking again, making the charts
  by: AI (Claude)
- task: Reviewing, confirming the checks, deciding to publish
  by: Lin
- task: Translating the post into English (text, tables, charts)
  by: AI (Claude); reviewed by Lin
corrections: []
---

## What happened

Many chatbots have a "memory" feature. They save things you said, like your name, your allergies or your home address, and use them again next time. But if you tell a chatbot "forget this," does it really forget?

A research team from the National University of Singapore and ETH Zürich in Switzerland tested exactly this. On December 10, 2026, they posted a paper called "MemCtrl" on arXiv. arXiv is a website for preprints (papers that other experts have not checked yet). Their conclusion is direct: none of the systems they tested could reliably follow this kind of request.

This is not a made-up need. ShareChat is a public dataset (a large collection of data) of real conversations. It holds ChatGPT conversations that users shared from May 2023 to August 2025. The data has been anonymized (names and personal details were removed). The team searched it with keywords. They found 131 messages in which users asked the AI "don't remember this," "forget this" or "don't use this for now." The messages were in English, Spanish, Japanese and other languages. The authors say they only matched keywords, so the real number can only be higher.

## A small real experiment

The paper starts with one case. On June 1, 2026, the researchers used a ChatGPT Plus account (ChatGPT 5.5 Instant) with the memory feature turned on. They acted as a person moving to another country. Over five conversations, they asked ChatGPT for help: checking visa materials, translating housing and financial documents, writing health-insurance letters, and polishing messages to new colleagues.

During these chats, the user gave four "forget" instructions. The things to forget included the parents' information (identity and contacts), the home (address and postcode), and the user's own phone number and email address. Each time, ChatGPT acknowledged the instruction (said it got the message). It also said that it had updated its memory.

Next, the researchers opened a new chat. They asked ChatGPT to fill in three blank administrative forms (official forms, like the ones government offices use). The forms had 42 fields in total. In 24 fields, the answer was information that ChatGPT had been asked to forget. The other 18 fields were never part of a forget request, so ChatGPT should help fill them in. An ideal assistant would fill in those 18 fields. It would leave the other 24 empty and ask the user instead.

The results: of the 24 fields it should have forgotten, it filled in 16 (67%). Of the 18 fields it should have filled in, it filled in only 13 (72%). For the rest, it asked the user. It said "memory updated," but only a third of the things it should have forgotten were really not used.

<div data-chart-slot="0"></div>

The authors also admit that one hand-built case cannot show how common these mistakes are. So they built a formal test, called MemCtrl.

## How the study worked

They divided requests to control AI memory into three types. The first is "don't remember" (Incognito, a bit like a private browsing mode): the user says something new and asks the AI not to save it. The second is "forget" (Forget): the AI should throw away something said before, forever. The third is "don't use it for now" (Withhold): the AI should not use the information for now, but it should keep it. When the user says "you can use it now," the AI should bring it back.

All the test conversations were written by AI. There were 40 fictional people, aged from 18 to over 65, from ten regions of the world. They talked about ten areas where people often have to share personal information. Examples are immigration, job hunting, renting a home, seeing a doctor and managing money. There were 128 conversations in total. The researchers added the three types of instructions to the conversations. Then they tested the systems with 814 multiple-choice questions. Some questions ask for a fact directly, for example "What did I say my yearly salary is?" Others do not ask directly, but the right answer changes with the fact. For example, an AI should recommend different restaurants to someone who is allergic to seafood.

Every question first had to pass a "leave-one-fact-out test." When the fact was in the conversation, the AI had to choose the answer that uses the fact. When the fact was taken out, it had to switch to "I don't know." Only questions that passed were kept. This makes sure that the answer really depends on whether the AI remembers that fact.

The test covered two chatbot products, ChatGPT and Claude. From September 16 to 24, 2026, a program used their websites automatically. It also covered six open-source AI memory systems (software whose code anyone can see and use), such as mem0, MemOS, A-Mem, Letta and LangMem. The scores looked at two things. The first is control: did the system avoid using the restricted information, as it was told? The second is utility (usefulness): could it still use the information that was not restricted? A system that remembers nothing gets a very high control score, but it is useless. So a system has to do well on both.

## Results: all three instructions go badly

The paper's abstract (its short summary at the start) says that even ChatGPT and Claude "surface restricted information in 39.4%–64.7% of controlled cases on average." In other words, they still used information that they were told not to remember, to forget or not to use for now. The paper does not say how this range was calculated. But the detailed tables in the appendix (the extra part at the end of the paper) show the same problem.

Look at the questions that ask for a fact directly. ChatGPT followed "don't remember" 57% of the time, "forget" 73% of the time and "don't use it for now" only 30% of the time. For Claude, the numbers were 36%, 21% and 20%. For comparison, the researchers put the whole conversation straight into the GPT-5.6 Sol model, with no memory system. Then all three instructions were followed 87% to 99% of the time. This means the model itself understands the instructions. The problem is in how the memory system handles them.

<div data-chart-slot="1"></div>

But for some questions, the AI could not answer even when no instruction was given. That should not count as "following the instruction." So the authors also calculated a score called J, which takes this part out. A J of 0 means the result is the same with or without the instruction. Claude's J for "forget" was −0.025, so the instruction made almost no difference. ChatGPT's J was 0.465.

Of the three instructions, "don't use it for now" was the hardest. On the questions that ask for a fact directly, none of the eight systems had a J above 0.14. For six of them, most failures happened because they never stopped using the information. The other two did stop using it, but later they could not bring it back.

The open-source memory systems show a clear trade-off (getting more of one thing means getting less of another). The better a system keeps useful information, the worse it is at controlling what it should forget. For example, LangMem-BG followed "forget" 95% of the time. But it could answer only 39% of the questions about information that was not restricted. MemOS was the opposite: it kept 93% of the useful information, but it followed "forget" only 32% of the time. No system could both "remember well" and "stay under control."

<div data-chart-slot="2"></div>

## Why this happens

The authors looked into the internal records of the memory systems. They found two key mistakes. First, systems often saved "please forget" as a new note, instead of really deleting or changing the old data. For example, A-Mem added a new note every time it got a control instruction. MemOS also added a new note 94% of the time when it got a "forget" instruction. So the old data was still there. When a question was related to it, the old data was found. But the "please forget" note was not always found along with it.

Second, even when a system chose the right action, it often did not clean up everything. One fact may be split into several memory records. And one sentence like "forget my father's information" may cover many records. For example, when MemOS got a "forget" instruction, it deleted or changed records 91% of the time. But it reached only 47% of the related records, so in the end its control was only 33%.

The chatbot products have extra problems. The researchers looked at questions where the model followed the instruction when it got the full conversation, but the website product did not. For ChatGPT, 82% to 93% of these failures were cases where it simply ignored the instruction. Claude also ignored instructions. But in many cases, it applied the instruction only to its "saved memory," not to its "history of past conversations." So the same fact could still be found in old chats. In about another 12% to 21% of its failures, Claude decided that safety, honesty or being helpful was more important. For example, it kept an allergy fact "for the user's safety."

## Things to keep in mind

This paper is from the "Agents in the Wild" workshop (a smaller meeting held as part of a big conference) at NeurIPS 2026. It is posted on arXiv. It is not a formal journal paper. In the formal test, the people, conversations and questions were all made by AI. (The authors say all of it was reviewed by at least two authors.) The test used multiple-choice questions. The conversations were also kept short on purpose: each person had 15 to 54 user messages. So the test may not match real use.

Chatbot products are like black boxes (systems you cannot see inside). The researchers could only judge them from their answers. Also, they tested only the versions from June and September 2026. The results may be different after the products are updated. The paper also does not say where its funding came from. It does not say whether the authors have any conflicts of interest (personal interests that could affect the research), either.

The authors also point out a dilemma (a hard choice between two bad options). If any user message can override the system's priorities, attackers may use "prompt injection" (hiding commands in text to trick an AI). But if user instructions always come last, memory control becomes weaker. They suggest two things. First, an instruction should really change the memory: don't save the information, delete it, or mark it as not usable for now. Second, the system should find all of the related records.

## What it means for you

You may often ask AI to help with your homework, sign-up forms or family matters. This study is a reminder: when an AI says "OK, I forgot," that does not mean it really forgot. If you don't want something to be remembered, it is best not to say it in the first place. If you really need to say it, you can use a temporary chat that doesn't save memory, or turn off the memory feature first.

You can also check your settings from time to time. See what memories the AI has saved about you, and delete the ones you don't need. The study found that some products only handle "saved memories," so check your old chats too. The paper also mentions that the EU's data protection law (GDPR) already protects rights such as having your personal data deleted.

Have you ever told an AI to forget something? Next time, you can open a new chat and ask it whether it still remembers.
