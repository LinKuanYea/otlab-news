---
title: "Do not open the \"tax review notice\" zip file on LINE: how to spot it, and what to do if you already did"
type: "時事"
date: "2026-12-31"
summary: "On December 29, Taiwan's Administration for Cyber Security warned about zip files on LINE that look like tax notices or inspection lists but hide a Trojan. Getting the message does not mean you are infected. The danger comes from unzipping the file and running what is inside. Here is how to spot it, and what to do if you received it, downloaded it, or already ran it."
tags: ["LINE", "Trojans", "Scams", "Account security"]
draft: false
translated_on: "2026-12-31"
video_differs: []
primary:
  title: "Press release: malware hidden in unknown zip files spreading on LINE, and three ways to protect yourself (in Chinese)"
  authors: "Administration for Cyber Security, Ministry of Digital Affairs, Taiwan"
  url: "https://moda.gov.tw/ACS/press/news/press/21944"
  published: "2026-12-29"
  status: "A government press release."
  disclosures:
    - "This article was written with help from Claude, made by Anthropic."
sources:
  - { title: "Administration for Cyber Security press release (December 29, 2026, in Chinese)", url: "https://moda.gov.tw/ACS/press/news/press/21944", kind: "官方", license: "CC0 (as marked on the site); we only cite what it says", note: "Main source: file names, what sets it off, what can happen, and three pieces of advice." }
  - { title: "LINE Help Center: checking which devices are logged in", url: "https://help.line.me/line/ios/pc?lang=zh-Hant&contentId=20008468", kind: "官方", license: "Not confirmed; we only cite what it says", note: "How to log out other devices from your phone." }
  - { title: "LINE Help Center: preventing and handling illegal logins", url: "https://help.line.me/line/smartphone/?contentId=20000438&lang=zh-Hant", kind: "官方", license: "Not confirmed; we only cite what it says", note: "Where to change your password." }
  - { title: "CNA: tax office on zip files with a Trojan on LINE (December 31, 2026, in Chinese)", url: "https://www.cna.com.tw/news/ahel/202612310166.aspx", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "The tax office for northern Taiwan says it does not send zip files on LINE." }
  - { title: "CNA: do not download the \"2027 tax review notice\" zip file (December 29, 2026, in Chinese)", url: "https://www.cna.com.tw/news/ahel/202612295003.aspx", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Advice from the fact-checking site MyGoPen, what to do if you downloaded it, and the tax office phone number." }
  - { title: "SETN: LINE warns about four kinds of messages (December 30, 2026, in Chinese)", url: "https://www.setn.com/news/1964472", kind: "新聞", license: "Not confirmed; we only cite what it says", note: "Reports a post on LINE Taiwan's Facebook page; we did not read the original post." }
verification:
  checked_on: "2026-12-31"
  reviewed_by: Lin
  method: "We opened the press release and LINE's help pages in a browser, read them in full, and checked each sentence. News reports added what the tax office, MyGoPen and LINE's Facebook page said. The quotes in the table are our English translations."
  read: "In full: the press release and two LINE help pages. Two CNA reports and one SETN report were read as extracted key points and quotes, not word for word. We did not read LINE's original Facebook post, and we did not test any file."
  rows:
    - { line: "Read this first", claim: "The agency warned about zip files with two names on LINE that hide a Trojan", where: "Press release, paragraph 1", result: "正確", note: "in fact hides a Trojan" }
    - { line: "Read this first", claim: "The file name can change; it is not only these two", where: "Press release, paragraph 3", result: "正確", note: "can be given all kinds of names, not only the two above" }
    - { line: "How do you get infected?", claim: "Unzipping the file and running what is inside can set off the Trojan", where: "Press release, paragraph 2", result: "正確", note: "after the user unzips and runs the file on a device, the Trojan may be set off" }
    - { line: "How do you get infected?", claim: "Getting the message does not mean you are infected", where: "CNA, December 29 (MyGoPen)", result: "正確" }
    - { line: "How do you get infected?", claim: "Some people say that tapping the file, without unzipping it, is enough; we found no official source for this", where: "The official pages above", result: "未確認", note: "So our advice is not to tap it at all" }
    - { line: "How do you get infected?", claim: "The agency does not name an operating system; it says \"computers or personal devices\"", where: "Press release, paragraph 1", result: "正確" }
    - { line: "How do you get infected?", claim: "Attackers may control the device, take over accounts, or steal personal data", where: "Press release, paragraphs 1 and 2", result: "正確" }
    - { line: "Why would someone I know send it?", claim: "The Trojan may use an infected person's account to send the file to their contacts", where: "Press release, paragraph 1", result: "正確", note: "may even forward it automatically to contacts through the original account" }
    - { line: "How to spot it", claim: "Warning signs: the name asks you to use a computer, and the file ends in .zip or .exe", where: "Press release, advice 2", result: "正確" }
    - { line: "How to spot it", claim: "Even if it comes from a friend, coworker or boss, check by phone or another way first", where: "Press release, advice 1", result: "正確", note: "by phone or another independent channel" }
    - { line: "How to spot it", claim: "The tax office does not send zip files on LINE", where: "CNA, December 31 (tax office for northern Taiwan)", result: "正確" }
    - { line: "How to spot it", claim: "For tax questions call 0800-000-321; for possible scams call 165", where: "CNA, December 29 and 31", result: "正確" }
    - { line: "How to spot it", claim: "LINE also warned about RAR files, a fake 104 Job Bank app and links to free short dramas", where: "SETN, December 30, on LINE Taiwan's Facebook post", result: "正確" }
    - { line: "How to spot it", claim: "The result of the Python example", where: "We ran it ourselves", result: "新增", note: "It only looks at the file name and does not open any file" }
    - { line: "What to do in your situation", claim: "Not downloaded: delete it or ignore it", where: "Press release, advice 1", result: "正確" }
    - { line: "What to do in your situation", claim: "Downloaded but not opened: do not open it to check; scan it with updated antivirus software", where: "CNA, December 29 (MyGoPen)", result: "正確" }
    - { line: "What to do in your situation", claim: "Already ran it: disconnect, log out of LINE, change your password on a safe device, scan everything, tell your contacts", where: "Press release, advice 3", result: "正確" }
    - { line: "What to do in your situation", claim: "If you gave bank details or see strange payments, call your bank and 165 at once", where: "CNA, December 29", result: "正確" }
    - { line: "What to do in your situation", claim: "Ask an IT person you trust for help", where: "CNA, December 29", result: "正確", note: "From the extracted summary" }
    - { line: "What to do in your situation", claim: "Stay offline until the scan is done; do not check in the same chat; be careful with files nobody told you about", where: "—", result: "觀點", note: "Our advice; the agency does not say this word for word" }
    - { line: "Log out LINE on the computer from your phone", claim: "Home, Settings, Account, Devices, then log out one device or all of them", where: "LINE Help Center, checking which devices are logged in", result: "正確" }
    - { line: "Log out LINE on the computer from your phone", claim: "To change your password: Home, Settings, Account, Password", where: "LINE Help Center, preventing and handling illegal logins", result: "正確" }
    - { line: "Log out LINE on the computer from your phone", claim: "Your phone counts as a safe device only if the file was never opened on it", where: "—", result: "觀點", note: "The agency only says \"a safe device\"; this is our explanation" }
    - { line: "Good habits", claim: "Keep your operating system and antivirus software up to date", where: "Press release, last paragraph", result: "正確" }
    - { line: "Good habits", claim: "Log out of school computers, and do not let shared computers save your password", where: "—", result: "觀點" }
  notes:
    - "This article does not explain how the Trojan works, and it does not say where the file can be downloaded."
    - "Some reports quote an expert's own analysis that the file runs only on certain systems. The agency does not say this, so we did not present it as a conclusion."
ai_roles:
  - { task: "Finding sources, reading the official pages, writing the article and the fact-check table, running the Python example, translating into English", by: "AI (Claude)" }
  - { task: "Choosing the topic, the first round of checking", by: "Mr. Lin" }
  - { task: "Reviewing the draft, confirming the checks, deciding to publish", by: "Mr. Lin" }
---

## Read this first

On December 29, Taiwan's Administration for Cyber Security [gave a warning](https://moda.gov.tw/ACS/press/news/press/21944). People are sending zip files on LINE that look like official documents but hide a **Trojan**: a program that pretends to be a normal file and secretly does harm. It named two files, both in Chinese:

- 2027 年最新稅務審查通告，請電腦查閱.zip ("Latest 2027 tax review notice, please view on a computer")
- 2026年違規違紀人員稽查名單公示，請在電腦端查閱.zip ("2026 list of people who broke the rules, please view on a computer")

The name can change at any time, so do not only remember these two. Remember one sentence: **if you were not waiting for a zip file, do not tap it. Call and ask first.**

## How do you get infected?

Getting the message does not mean you are infected. The agency says the Trojan can be set off when you download the file, **unzip it and run what is inside**.

Some people online say that one tap is enough. We found no official source for that. The safest choice is the same anyway: do not tap it at all.

The agency says "computers or personal devices" can be infected. It does not say which systems are safe. Both file names ask you to "view on a computer", so be extra careful if you use LINE on a computer.

After that, someone may control your computer from far away, take over your LINE account, or steal your personal data.

## Why would someone I know send it?

Because it may not be that person. The agency says the Trojan may use an infected person's account to send the same file to all their contacts.

So "my teacher sent it" or "my boss sent it" is not proof that it is safe. The more people trust an account, the more people will open the file, and the faster it spreads.

## How to spot it

Stop when you see any of these signs:

- The file name asks you to "view on a computer".
- The file name ends in `.zip`, `.rar` or `.exe`.
- The topic makes you nervous: a tax review, a list of rule breakers, a short deadline.
- Nobody told you a file was coming. It just appeared.

The **file extension** is the part after the last dot. It tells the computer what kind of file it is. An `.exe` file is a program, not a document. Watch out for names with two dots:

```python
import os

for name in ["tax-notice.pdf", "tax-notice.zip", "tax-notice.pdf.exe"]:
    print(name, "→", os.path.splitext(name)[1])
```

```text
tax-notice.pdf → .pdf
tax-notice.zip → .zip
tax-notice.pdf.exe → .exe
```

The third one looks like a PDF, but it is a program. The computer only looks at the last dot.

**To check if it is real,** do not use LINE. Call the person who sent it, for example. Do not ask "did you send this?" in the same chat, because the one who answers may not be your friend.

If the message is about tax, the tax office for northern Taiwan [is very clear](https://www.cna.com.tw/news/ahel/202612310166.aspx): it does not send zip files on LINE or any other messaging app. In Taiwan you can call the tax office for free at 0800-000-321, or the anti-scam line at 165.

LINE has also [warned about](https://www.setn.com/news/1964472) other tricks: RAR files, a fake 104 Job Bank app, and links that promise free short dramas.

## What to do in your situation

### You received it but did not download it

1. Do not tap it. Delete the message or ignore it.
2. Call the person who sent it. Their account may have been stolen.
3. Do not forward the file to ask others about it. To warn people, write a message or share this article.

### You downloaded it but did not open it

1. Do not open it to see what it is.
2. Scan it with updated antivirus software, and let the software lock it away or delete it.

### You already unzipped it and ran it

Do these in order, as fast as you can:

1. **Go offline.** Pull out the network cable and turn off Wi-Fi.
2. **Log out of LINE.** Use your phone to log out that computer. The steps are in the next section.
3. **Change your password.** Use another device that never opened the file. Do not use that computer.
4. **Scan everything.** Run a full antivirus scan, and do not go back online until it is done. If it is a school or company computer, tell the IT team right away.
5. **Tell your contacts.** Ask friends and coworkers not to open any file that came from your account.

If you typed bank or credit card details on a strange page, or you see payments you do not know, call your bank at once and call 165.

## Log out LINE on the computer from your phone

These are the steps from the [LINE Help Center](https://help.line.me/line/ios/pc?lang=zh-Hant&contentId=20008468). Use the phone where you normally use LINE:

1. Open LINE. On **Home**, tap the gear at the top right (Settings).
2. Tap **Account**.
3. Tap **Devices**.
4. Find the computer and tap **Log out**. If you are not sure which one it is, choose **Log out from all services**.
5. Go back to **Account**, tap **Password**, and set a new one that you do not use anywhere else.

If you see a device you do not know, log it out too, and then change your password.

## Good habits

- Install updates for your operating system and antivirus software.
- When you use LINE on a school or shared computer, always log out, and do not let the computer save your password.
- Before you send someone an important file, tell them first: "I am going to send you this." If everyone does this, a surprise file is easy to notice.
