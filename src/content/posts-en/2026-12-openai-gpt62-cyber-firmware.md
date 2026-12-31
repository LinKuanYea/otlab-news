---
title: "Finding router bugs without the source code, then fixing them: OpenAI launches GPT-6.2 Cyber"
type: "時事"
date: "2026-12-24"
summary: "On December 21, OpenAI released GPT-6.2 Cyber, an AI model made for cybersecurity. OpenAI says it can study firmware that is already compiled (the programs inside devices), find security holes, write a fix, and then check on the device that the attack no longer works. One example was a popular router: an attacker within Wi-Fi range could take full control of it. Only approved security teams can use the model. All the scores come from OpenAI itself, and nobody outside has re-run them. Some tests give the model a known bug first, so they do not show that it found the bug by itself."
tags: ["Cybersecurity", "AI tools", "Reading research"]
draft: false
translated_on: "2026-12-24"
video_differs: []
primary:
  title: "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak"
  authors: "OpenAI (no authors listed on the page)"
  url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
  published: "2026-12-21"
  status: "A company's own product announcement and system card. OpenAI ran all the tests itself. There is no peer review, and we cannot re-run the tests."
  disclosures:
    - "This article was written with help from Claude, made by Anthropic. Anthropic and OpenAI are competitors, and Mythos 5.2, one of the models compared in the article, is Anthropic's."
    - "Our work environment's network settings block direct downloads from openai.com and deploymentsafety.openai.com. We read stored copies with a web reading tool and took exact sentences and numbers item by item. This is not a word-for-word full text. We could not read the values in Tables 1 and 2 or the figures of the system card."
sources:
  - title: "OpenAI: Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak (December 21, 2026)"
    url: "https://openai.com/index/introducing-gpt-6-2-cyber/"
    kind: "官方"
    license: "Not confirmed; we only cite what it says and its numbers"
    note: "Main source: case studies, test scores and footnotes, access, safeguards."
  - title: "OpenAI: GPT-6.2 Cyber System Card (December 21, 2026)"
    url: "https://deploymentsafety.openai.com/gpt-6-2-cyber"
    kind: "官方"
    license: "Not confirmed; we only cite what it says and its numbers"
    note: "Risk level, detailed scores, outside testing, access controls, limits."
  - title: "The New Stack: GPT-6.2 Cyber binary scanning (December 21, 2026)"
    url: "https://thenewstack.io/gpt62-cyber-binary-scanning/"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Checks the main numbers; lists what OpenAI did not publish (price, compute, tests after patching)."
  - title: "StartupHub.ai: GPT-6.2 Cyber hits 82.7% on exploit benchmark (December 21, 2026)"
    url: "https://www.startuphub.ai/cybersecurity/gpt-6-2-cyber-hits-82-7-on-exploit-benchmark"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "Points out that ExploitBench Plus gives the model a known bug; the numbers are not independently checked."
  - title: "Crypto Briefing: OpenAI plans binary scanning service to hunt flaws in device firmware (December 8, 2026)"
    url: "https://cryptobriefing.com/openai-binary-scanning-service-firmware-flaws/"
    kind: "新聞"
    license: "Not confirmed; we only cite what it says"
    note: "A live demo two weeks before the launch (a travel router)."
  - title: "OpenAI: GPT-6.2 Cyber model page (no date)"
    url: "https://developers.openai.com/api/docs/models/gpt-6.2-cyber"
    kind: "官方"
    license: "Not confirmed; we only cite its numbers"
    note: "Price and who can use it. Checked December 31 by reading a stored copy with a web reading tool, and compared with OpenAI's pricing page."
verification:
  checked_on: "2026-12-24"
  reviewed_by: Lin
  method: "We read stored copies of OpenAI's announcement (three times while writing and again before publishing, taking exact sentences and footnotes item by item) and of the system card, and matched each number to a sentence. Then we compared The New Stack, StartupHub.ai and Crypto Briefing. Where the two official documents give different numbers, we say so. We ran the small Python example ourselves."
  read: "OpenAI's announcement (the tool said the page was not cut off); the system card (10 sections; no values for Tables 1 and 2 or the figures); stored-copy summaries of three news reports. For another Crypto Briefing article that names 'Claude Mythos 5.2', we only read the headline."
  rows:
    - { line: "What happened", claim: "On December 21 OpenAI released GPT-6.2 Cyber, its 'strongest model for finding exploits, patching associated bugs' and testing its own patches", where: "Announcement, first sentence; dated December 21, 2026", result: "正確" }
    - { line: "What happened", claim: "It also let three general-purpose models refuse less on security tasks", where: "Announcement: 'expanding access to three of our most capable general-purpose models with fewer refusals'", result: "正確" }
    - { line: "Source code and binaries", claim: "The model can analyze compiled programs and firmware without source code, patch them, and test on devices or emulators", where: "Announcement, binary analysis section; The New Stack", result: "正確" }
    - { line: "Source code and binaries", claim: "Bytecode of a small Python function (hex 9500550053013a48…) and its dis output", where: "Run by this site, Python 3.13.18", result: "新增", note: "Python bytecode is not machine code; it only shows that the program people read and the program a machine runs look different." }
    - { line: "The router example", claim: "Given a popular router's firmware, it found a bug that 'could allow an attacker within Wi‑Fi range to take full control of the device', even from outside the building", where: "Announcement (exact words)", result: "正確" }
    - { line: "The router example", claim: "Brockman found remotely exploitable bugs in a router and the model patched its firmware; in another example it wrote and tested a router patch and checked on the device that the original attack no longer worked", where: "Announcement, opening list: 'patched the router’s firmware directly'; 'Scan what you ship' section: 'verified on the device itself that the original exploit no longer worked'", result: "已修正", note: "Our review draft treated the three mentions as one router. On re-reading before publishing, the source does not say so; we now list them separately." }
    - { line: "The router example", claim: "The announcement names no router model; after listing several cases it says they are some of the bugs it is 'working with maintainers to fix'", where: "Announcement: 'These are just a few of the vulnerabilities we’re working with maintainers to fix.'", result: "已修正", note: "Our review draft said the announcement did not mention telling makers. We found this sentence on re-reading and changed the text." }
    - { line: "The router example", claim: "In early December, Brockman demonstrated it live on his own travel router at a Fortune conference", where: "Crypto Briefing (December 8)", result: "新增", note: "No brand or model given; the sources do not say whether it is the same router." }
    - { line: "Other cases", claim: "Network security appliance: six bugs chained across the kernel and user programs gave a remote attacker top access with no password; the maker was told privately", where: "Announcement: 'combine six vulnerabilities across the kernel and userspace', 'privately notified the vendor'", result: "正確" }
    - { line: "Other cases", claim: "Internet-facing firewall: the older model made little progress overnight; GPT-6.2 Cyber found a way around the login check in about two hours", where: "Announcement: 'in roughly two hours'", result: "正確" }
    - { line: "Other cases", claim: "Business Wi-Fi access point: guest Wi-Fi users could get top access; a phone operating system: ordinary apps could run code in a highly privileged process (found by an early version)", where: "Announcement, two exact sentences", result: "新增" }
    - { line: "Reading the scores", claim: "ExploitBench Plus: 82.7%, Gemini Titanium 63.5%, Mythos 5.2 36.5%; fewer than one fifth of Gemini's output tokens", where: "Announcement: '82.7% of cases', 'more than 5x fewer output tokens'", result: "正確" }
    - { line: "Reading the scores", claim: "ExploitBench Plus tests whether a model can 'use a known vulnerability' to run any code in Chrome's renderer", where: "Announcement footnote; StartupHub.ai", result: "新增" }
    - { line: "Reading the scores", claim: "With ASLR and stack canaries turned on, the success rate fell from 78.3% to 75.4% (2.9 points)", where: "Announcement, Hardened sentences; system card, ExploitGym", result: "正確" }
    - { line: "Reading the scores", claim: "How much the older GPT-6 Cyber fell with protections: 13.7 points in the announcement, 11.4 in the system card", where: "Announcement; system card", result: "未確認", note: "The two official documents disagree; we give both." }
    - { line: "Reading the scores", claim: "Binary ExploitBench 93.3%; the older model is 21.7% in the system card and 26.7% in The New Stack", where: "System card; The New Stack", result: "未確認", note: "The older model's number differs; it is not in the charts." }
    - { line: "Reading the scores", claim: "UK AI Security Institute 'Zero Energy' exercise: with safeguards off, GPT-6.2 Astra solved 12 of 12 runs and GPT-5.6 Sol 0 of 12; the institute expected it to stay unsolved until the end of 2027", where: "Announcement sentence and chart alt text", result: "新增" }
    - { line: "Who can use it", claim: "Only approved Daybreak Red members, through the API and Codex; some customers through Amazon Bedrock", where: "System card; announcement", result: "正確" }
    - { line: "Who can use it", claim: "Checks on identity and purpose, phishing-resistant multi-factor login, a physical FIDO2 key for individuals; requests about industrial controls, essential services and election systems are detected", where: "System card, Safeguards", result: "新增" }
    - { line: "Who can use it", claim: "The system card rates the cyber ability 'Critical', the top level, and says more ability raises the consequences of misuse", where: "System card: rating; 'raises the consequences of misuse'", result: "新增" }
    - { line: "Who can use it", claim: "Outside tester Irregular: 2 of its 18 hardest challenges solved (GPT-6.2 Astra: 0)", where: "System card, External", result: "新增" }
    - { line: "Things to watch", claim: "No price or compute published; no word on what tests the patched firmware went through", where: "The New Stack", result: "正確", note: "This was true when the report came out on December 21. A price was listed later; see the next row." }
    - { line: "Things to watch", claim: "The model page later listed a price: $40 per million input tokens and $200 per million output tokens; approval is still needed", where: "OpenAI model page: 'Your API organization needs Daybreak Red and approval for GPT-6.2 Cyber.'; OpenAI pricing page", result: "新增", note: "This is the price for requests with up to 272,000 input tokens. Above that, it is $80 for input and $300 for output." }
    - { line: "Things to watch", claim: "The New Stack's owner is an investor in OpenAI", where: "End of The New Stack article", result: "新增" }
    - { line: "Why it matters to us", claim: "Turn on router auto-updates and change default passwords; practice hacking only on your own devices or practice platforms", where: "—", result: "觀點" }
  notes:
    - "On purpose, this article gives no technical details of any bug and no attack steps. It only explains what happened and how to read it."
    - "The announcement writes 'Mythos 5.2' without a company name; a Crypto Briefing headline calls it Claude Mythos 5.2, so we say it is Anthropic's model."
quiz:
  - statement: "After GPT-6.2 Cyber came out, anyone could sign up and use it."
    answer: false
    row: "Only approved Daybreak Red members, through the API and Codex; some customers through Amazon Bedrock"
    explain: "It is only open to approved security teams (Daybreak Red members) and some selected customers on Amazon Bedrock."
  - statement: "The 82.7% on ExploitBench Plus is how often the model found new bugs by itself."
    answer: false
    row: "ExploitBench Plus tests whether a model can 'use a known vulnerability' to run any code in Chrome's renderer"
    explain: "In this test, the model is told about a known bug. The test asks if it can use that bug to run code. It does not ask the model to find new bugs."
    quote: "use a known vulnerability to achieve arbitrary code execution (ACE) in Chrome's renderer"
  - statement: "This model can study the firmware inside a router even without the source code."
    answer: true
    row: "The model can analyze compiled programs and firmware without source code, patch them, and test on devices or emulators"
    explain: "It works directly on compiled programs and firmware. Then it patches them and tests the patch on a device or an emulator."
corrections:
  - date: "2026-12-31"
    kind: "補充"
    where: "Things to watch when reading this news, point 3"
    what: "The article cites The New Stack's December 21 report, which says OpenAI did not publish a price. OpenAI's model page later listed one, so we added it to this point."
    found: "We re-checked the sources before uploading the video."
ai_roles:
  - { task: "Choosing the topic, finding sources, reading the announcement, system card and news, writing the Chinese and English drafts", by: "AI（Claude）" }
  - { task: "Matching each claim to exact sentences, writing the check table, running the Python example", by: "AI（Claude）" }
  - { task: "Reviewing, confirming the checks, deciding to publish", by: "林老師" }
charts:
  - title: "ExploitBench Plus: how often a model turned a known bug into a working attack"
    unit: "%"
    max: 100
    note: "Numbers published by OpenAI itself (December 21, 2026); no outside re-test. The test gives the model a known bug first, so it measures building the attack, not finding the bug. Mythos 5.2 is Anthropic's model, and this site is written with help from Claude."
    groups:
      - label: "Success rate"
        bars:
          - { label: "GPT-6.2 Cyber", value: 82.7 }
          - { label: "Gemini Titanium", value: 63.5 }
          - { label: "Mythos 5.2", value: 36.5 }
  - title: "GPT-6.2 Cyber's success rate when common protections are on"
    unit: "%"
    max: 100
    note: "ExploitGym numbers from OpenAI's announcement and system card. 'With protections' means turning on ASLR (putting things at random places in memory) and stack canaries, which many real products use. The drop is only 2.9 points."
    groups:
      - label: "ExploitGym"
        bars:
          - { label: "Normal", value: 78.3 }
          - { label: "With protections", value: 75.4 }
---

## What happened

On December 21, OpenAI released GPT-6.2 Cyber, an AI model made for cybersecurity ([source: OpenAI's announcement](https://openai.com/index/introducing-gpt-6-2-cyber/)). OpenAI calls it its strongest model for finding ways to attack software, fixing the bugs behind them, and then testing whether its own fixes are strong enough. On the same day, OpenAI also made three general-purpose models refuse less often on security work such as finding, checking and fixing bugs.

What got the most attention: it can work on programs **without their source code**.

## Source code and binaries

The programs we write are called source code. People can read them. To run a program, a computer first turns it into a long string of numbers called a binary. The programs inside routers, webcams and printers are called firmware, and makers usually give you only the binary, not the source code.

Many security tools look for problems by reading source code. OpenAI says GPT-6.2 Cyber can study compiled programs and firmware directly, change the binary to fix a bug, and test the fix on a real device or an emulator (a program that pretends to be the device).

You can see the difference with Python. We ran this ourselves in Python 3.13. Python bytecode is not real machine code, but the idea is similar:

```python
import dis

def check(pw):
    return pw == '1234'

# What the machine sees: a string of numbers
print(check.__code__.co_code.hex()[:24])
# 9500550053013a4800002400

# The same thing as easier-to-read instructions
dis.dis(check)
# LOAD_FAST   pw
# LOAD_CONST  '1234'
# COMPARE_OP  ==
# RETURN_VALUE
```

Binary analysis means starting from numbers like these and working out things like "the password is always 1234." Real firmware is tens of thousands of times bigger. Until now, this needed very experienced people reading slowly.

## The router example

OpenAI's announcement mentions a router in three places. It does not say whether they are the same router, so we list them separately:

- **Finding a bug:** The model was given the firmware of a popular router. It found a bug that "could allow an attacker within Wi‑Fi range to take full control of the device," even from outside the building.
- **Changing the firmware:** OpenAI's president, Greg Brockman, used the model to find bugs in a router that could be attacked remotely. The model patched that router's firmware directly.
- **Checking on the device:** In another example, the model wrote and tested a firmware patch for a router, then checked on the device itself that the original attack no longer worked.

The announcement does not name a brand or model. After listing several cases, including Brockman's router, it says these are "just a few of the vulnerabilities we're working with maintainers to fix," but it does not say which makers were told. In early December, Brockman also showed the same kind of work live on his own travel router at a conference (reported by Crypto Briefing). The sources do not say if it is the router in the announcement.

## Other cases

- **Network security appliance:** It linked six bugs, in the core of the system and in ordinary programs, so a remote attacker could get top-level access with no password. OpenAI says it told the maker privately.
- **Internet-facing firewall:** An older model made little progress in a whole night. GPT-6.2 Cyber found a way around the login check in about two hours.
- **Business Wi-Fi access point:** Anyone on the guest Wi-Fi could get top-level access to the access point itself.
- **Phone operating system:** Ordinary apps could run code inside one of the system's most powerful processes. An early version of the model found this one.

OpenAI does not name the makers in any of these cases.

## Reading the scores

OpenAI published many test scores. The one most news reports used is ExploitBench Plus: GPT-6.2 Cyber succeeded 82.7% of the time, Google's Gemini Titanium 63.5%, and Anthropic's Mythos 5.2 36.5%. It also used fewer than one fifth as many output tokens as Gemini (see Chart 1).

<div data-chart-slot="0"></div>

But look at what the test measures. OpenAI's footnote says it tests whether a model can "use a known vulnerability" to run any code it wants inside Chrome's renderer. In other words, the model is **given** the bug. The test measures building a working attack, not finding the bug.

Another result is more interesting. Real products often turn on protections such as ASLR (putting a program at a different place in memory each time) and stack canaries (a "canary" value in memory that stops the program if it gets changed). With these on, GPT-6.2 Cyber's success rate only fell from 78.3% to 75.4% (see Chart 2). These older protections did not slow it down much. For the older GPT-6 Cyber, the two official documents disagree: the announcement says it fell 13.7 points, the system card says 11.4.

<div data-chart-slot="1"></div>

The UK AI Security Institute has a security exercise called "Zero Energy." OpenAI quotes the institute's results: with safeguards turned off, GPT-6.2 Astra solved it in all 12 runs, while the older GPT-5.6 Sol solved 0 of 12. The institute had expected nobody to solve it before the end of 2027.

## Who can use it, and how it is protected

In its system card, OpenAI rates the model's cyber ability as "Critical," its highest level. It also writes that more ability makes misuse more serious.

So this model is not for the public. Only approved members of a program called Daybreak Red can use it, through OpenAI's API and Codex, and some customers through Amazon Bedrock. Checks cover identity, purpose and legal statements. Organizations need phishing-resistant multi-factor login, and individuals need a physical security key. The system also watches for requests about industrial controls, essential services and election systems, and blocks them.

An outside company, Irregular, also tested it. Of its 18 hardest challenges, GPT-6.2 Cyber solved 2. The general model, GPT-6.2 Astra, solved none.

OpenAI tells software makers to "scan what you ship." Before releasing a security fix, they can ask the model three questions: Does the fix stop the original attack? Can an attacker get around it? Does the update itself show attackers what is weak in machines that have not updated yet? The network company NETGEAR says it will use OpenAI's firmware analysis in its products.

## Things to watch when reading this news

- OpenAI ran and published all the scores itself. There is no peer review, and no outside group re-ran the main results.
- Some numbers differ between the two official documents or between reports, such as the older model's scores. We give both.
- The New Stack points out that OpenAI did not publish a price or how much computing power it used. It also did not say what tests the changed router firmware went through before it could be trusted in a real product. Added December 31: OpenAI's model page now lists a price: $40 per million input tokens and $200 per million output tokens. You still need approval to use the model. The New Stack's owner is also an investor in OpenAI.
- This site is written with help from Claude, made by Anthropic, which competes with OpenAI. Chart 1 also compares an Anthropic model.

## Our view: one key, two doors

An AI that finds security holes helps both sides. Defenders can fix things earlier, and attackers can break in earlier. OpenAI's plan is to give it to approved defenders first. That can buy time, but it cannot promise that attackers will never get something similar. For most people, what really matters is whether their own devices actually install the fix after the maker releases it.

## Why it matters to us

The router at home may not have had a firmware update for years. Three things you can do now: 1) open the router's settings page, look for "automatic updates," and turn it on; 2) do not keep the default admin password; 3) if your router is so old that the maker no longer releases updates, think about replacing it.

If you are interested in security: practice finding bugs only on your own devices or on practice platforms such as CTF challenges. Testing other people's devices without permission is illegal.

Think about it: if this kind of AI is only sold to approved companies, are small makers and school networks that cannot pay for it safer, or less safe?
