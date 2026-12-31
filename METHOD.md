# Method

This is how the numbers on the showcase and the buyer brief were produced, and where they stop being true. All figures are frozen at the snapshot **27 December 2026, 06:39:13 Aqaba (03:39 UTC)**. The 22-country answer run was still live, so live counts had moved by the time the page was written.

## 1. The AI-noise answer audit

**Question.** For each business in a queued list, we ask an AI assistant with live web search for the business's phone, website and address — the kind of question a customer asks. The assistant searches the live web and returns what it found, with a source.

**Scoring.** For each answer we compare the phone number in the answer with the business's own listed phone number(s):

| Label | Meaning |
|---|---|
| **correct** | The answer contained the business's listed phone (exact match, or last-7-digit match). |
| **different** | The answer contained a phone number, but not the business's listed phone. |
| **none** | The answer contained no usable phone number. |
| **unreadable** | The answer itself could not be parsed as an answer (1 entry at snapshot). |

"Wrong phone or none" (the noise rate) = (`different` + `none`) / answered. In Jordan: (698 + 193) / 3,817 = 23.34% → **23.3%**. Across 22 countries: (3,436 + 826) / 17,647 = 24.15% → **24.2%**.

**Slices.**

- **Jordan:** 3,817 businesses, all answered. Source: the Jordan answer run counter (`asked.json`, frozen 25 Dec 2026 11:27 CST) and its cross-check in the 22-country live counter.
- **21 other Arab countries:** 69,481 businesses queued (AE, BH, DJ, DZ, EG, IQ, KM, KW, LB, LY, MA, MR, OM, PS, QA, SA, SD, SO, SY, TN, YE). Together with Jordan: **73,298** queued. At snapshot **17,647** had been answered; the run was live.
- **Saved transcripts:** 13,831 markdown answer files were saved in the non-Jordan run at snapshot. `answers.json` held 13,652 scored entries at snapshot (10,328 correct · 2,697 different · 626 none · 1 unreadable). The live counter and the saved JSON are written at different moments, so they differ; the showcase uses the live counter for the 17,647 answer headline and names both saved-file counts explicitly.
- **AI used:** a Codex agent with live web search, model recorded in the run logs as `gpt-6-luna`. Every answer keeps a timestamp; the scorer keeps the phone/site it returned, whether the site matches the business's own, whether a search happened, and the source trace.
- **SHA-256 of the scored snapshot** (`answers.json` at 21:30:13 CST): `a08f61f3227b9af8f9f7a7240b168218527aaf4413110e2503efd6951183d0fd`.

**Limits.**

- This is an operational audit of a queued list, not a representative survey of the Arab world or of Jordanian businesses. The list is drawn from business-directory and web data; categories and countries are unevenly represented.
- The 22-country figures are an incomplete run (17,647 of 73,298). They will move. They are not a final rate.
- Phone matching uses the listed number(s); a business with a changed or shared number, or a legitimate second line, can be mislabelled. The rule (exact or last-7-digit match) is simple, and numbers inside Arabic text can be mis-parsed.
- The AI was asked for a phone, site and address. The judged statistic is the phone. Other fields are kept in the record but are not part of the noise rate.

## 2. The Jordan business-page set

**Build.** Public information about each business (its own website, public listings) is saved and read. Offers, prices, hours, places, brands and named works are extracted only when a quote can be found in the saved text. The page is then generated in Arabic and English, with a mobile and a desktop layout, and a night scene computed for the business's town from Overture Maps light points and SRTM terrain (Terrain Tiles). The page loads no third-party network requests and takes no logo or photograph from the business.

**QA gate.**

- Every quote is re-proven against the saved page text; what cannot be proven is not shown.
- The page is rendered in Arabic and English, on a phone (412 × 892) and a desktop (1440 × 900) and checked for: name/number/links against facts, overlap, cut-off words, letters touching other text or the edge, contrast, empty sections, covered buttons, how high the first owner word stands, whether an offer is on the first screen, text under 14 px, `noindex`, and the preview line.
- A second AI blind-looks at a copy with invented numbers and mails removed and without the brand name; repairs are applied and re-checked. The build is rule-driven and stops on disk, credit and failure thresholds.

**Counts.**

- **1,222** output folders contain `index.html` plus `phone.jpg` and `desk.jpg`.
- **1,221** are marked `lit=1` in `state.db` (the "finished / passed" flag). One folder is written but not lit and is not counted as finished.
- Each preview carries a visible line: "معاينة من SteadyWrk، مش الموقع الرسمي" / "Preview by SteadyWrk, not the official site", plus `<meta name="robots" content="noindex,nofollow,noarchive">` and `referrer=no-referrer`. The buttons use the business's public phone/WhatsApp/mail/social links only.
- None of the pages is published here. They belong with their owners.

**Limits.**

- The program does not prove a business fact; it proves that the fact is in the saved public page text. Public pages can be wrong or out of date, and translations can be imperfect. Native-Arabic phone QA remains a next step for the wider set.
- A preview is not the business's official site and does not replace it. It is a worked example built from public information.
- An owner can ask for their page, for a correction or for its removal; see [LICENSE.md](LICENSE.md).

## 3. The Jordan-at-night film series

**Counts.** **78** MP4 files in the final set, **78 / 78** present and readable. All are **1080 × 1920**, **23.684–24.658 s** (average 24.1 s), **2,664,913,052 bytes** (2.66 GB) in total, **0** empty files, and all 78 passed `ffprobe`. The 24-second timing line on the site is rounded from the playlist's ~24 s format.

**Content.** Each film draws the lights of one town on a map of Jordan, states the town's name in Arabic and English, and carries a map-check line about web addresses the map gives for that town. The Aqaba line — "Around Aqaba the map gives 307 web addresses. 49 of them do not exist." — is read directly from the Aqaba film; the Jerash, Irbid and Madaba frames carry their own town-specific lines. The films have original music made with AI.

**Credit.** Lights and land: EOXCloudless (cloudless.eox.at) by EOX, modified Copernicus Sentinel data 2017, CC BY 4.0.

**Status.** Off air. No broadcast, sponsor or distribution deal is claimed. Licensing is by agreement. The 13-second MP4 in this repository is a cut of the Aqaba master; the 78 masters are not published here. All 78 films can be watched at <https://yousofalali.github.io/jordan-at-night/>.

## 4. Jordanian Arabic speech

**Status at snapshot: 0 field recordings.** The first sample is planned — **5 hours**, **10 adult speakers**, natural pairs, adults only, written consent before recording, each speaker on their own phone with a separate channel, transcripts drafted and corrected by a person, word-error rate measured, no sensitive topics, rights retained, non-exclusive licensing. The consent sheet is a **draft and not open for signing**. Speaker pay (same-day) is an internal planning figure, not a buyer price.

The 1,260 audio files under `tool/check-round-*` in the speech workspace are **checker test fixtures**, not field recordings and not a speech sample. No audio is offered for sale today.

**What is needed from buyers:** the five questions in the buyer brief — listen to 10 minutes when available; dialect mix and setting; format (mono WAV per speaker at 48 kHz, metadata, word-level transcripts); volume/quality that justifies a paid pilot; consent and provenance fields required by procurement.

## 5. Snapshot receipt

Frozen at **27 December 2026, 06:39:13 Aqaba** (26 December 2026, 21:39:13 CST) from:

- the page builder's `state.db` (pages, state counts, `lit` flags) and `out/` directory (1,222 folders with `index.html`)
- the answer audit's `out/` transcript directory (13,831 `.md` files at snapshot), `answers.json` (13,652 scored entries, SHA-256 above) and `list.json` (69,481 businesses across 21 countries)
- the Jordan answer counter `asked.json` (3,817 asked · 2,926 correct · 698 different · 193 none) and the 22-country live counter `arab.json` (17,647 asked · 13,385 correct · 3,436 different · 826 none)
- the final 78-film directory (78 MP4s, probed with ffprobe)
- the speech workspace (0 field recordings; consent draft; 1,260 QA checker fixtures)

No private business data, customer records, credentials or personal information was used in this repository. The previews use public business information only.

**Contact / corrections:** <https://github.com/Yousofalali/jordan-ai-noise/issues>
