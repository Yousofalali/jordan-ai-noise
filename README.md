# Jordan AI Noise

**We asked AI about 3,817 Jordanian businesses. 23.3% of answers gave the wrong phone number — or none. Then we built 1,222 bilingual pages from the businesses' own public words.**

A SteadyWrk project from Aqaba, Jordan. This repository is the public showcase and the Arabic speech & data buyer brief.

- **Live showcase:** <https://yousofalali.github.io/jordan-ai-noise/>
- **Buyer brief (PDF):** <https://yousofalali.github.io/jordan-ai-noise/buyer-sheet.pdf>
- **Buyer brief (HTML):** <https://yousofalali.github.io/jordan-ai-noise/buyer-sheet.html>
- **Buyer brief (Markdown):** <https://yousofalali.github.io/jordan-ai-noise/buyer-sheet.md>
- **Method:** [METHOD.md](METHOD.md) · **Rights:** [LICENSE.md](LICENSE.md)

## What is here

| Path | What it is |
|---|---|
| `index.html`, `ar/index.html` | The finding in English and Arabic: 3,817 lights, one for each business asked about. |
| `buyer-sheet.pdf` / `.html` / `.md` | English + Arabic buyer brief: AI-noise answer corpus, Jordan page set, 78-film series, and the consent-first speech pilot with five buyer questions. |
| `assets/film/` | Three poster frames and a 13-second cut from the 78-film "Jordan at night" series, with source credit. |
| `METHOD.md` | How every number was produced, and the limits. |
| `LICENSE.md` | Rights, licences and corrections. |

## Verified numbers · snapshot 27 Dec 2026, 06:39:13 Aqaba (03:39 UTC)

| Measure | Value | Note |
|---|---|---|
| Jordan pages built | **1,222** | 1,222 output folders contain an `index.html`; **1,221** are marked `lit=1` in `state.db`. One output folder is written but not lit. |
| AI answers collected | **17,647** | Across **22** countries; **73,298** businesses queued. The answer run was live at snapshot. |
| Saved transcripts | **13,831** | Markdown answers saved in the non-Jordan run. **13,652** scored entries in `answers.json` at snapshot. |
| Jordan answers | **3,817** | 2,926 correct phone · 698 different phone · 193 no phone. **23.3%** wrong or missing. |
| 22-country noise | **24.2%** | 4,262 of 17,647: 13,385 correct · 3,436 different · 826 none. |
| Town films | **78 / 78** | 1080 × 1920 · 23.684–24.658 s · 2,664,913,052 bytes (2.66 GB) · 0 empty · 78 ffprobe passes. |
| Jordanian Arabic speech recordings | **0** | Field recordings: none yet. 1,260 files under the checker's `check-round` folders are test fixtures, not speech data. Consent sheet is a draft, not open for signing. |

These are frozen numbers, not live counters. The 22-country answer run continues past the snapshot. Read [METHOD.md](METHOD.md) for definitions and limits.

## What this is not

- **Not a claim that AI is always wrong.** 76.7% of Jordan answers carried the correct phone. The story is the other 23.3%.
- **Not about any single business.** None is named here.
- **Not a speech dataset yet.** Zero real recordings exist. The buyer brief says so and asks five questions before an hour is recorded.
- **Not a revenue claim.** No buyers, bookings, sponsorships, broadcast slots or payments are claimed here.
- **Not a representative survey.** The 22-country figures are an operational audit of a queued business list at one snapshot, not a weighted sample of the Arab world.

## The 1,222 pages

We built a page in Arabic and English for 1,222 of these businesses, from their own public words. They belong with their owners, so none of them is published here.

## Run it locally

The site is plain static files — no build step. From the repository root:

```bash
python -m http.server 8080
# open http://127.0.0.1:8080/
```

GitHub Pages serves the repository root. No tracker, no cookie, no request to anyone else.

## Corrections, removals & licensing

Business owners and buyers: open an issue at <https://github.com/Yousofalali/jordan-ai-noise/issues> (or reply to the person who sent you the sheet). Corrections and removal requests are handled first. Data, page-set, film and speech licensing is by written agreement; there is no public price list. See [LICENSE.md](LICENSE.md).

---

**Snapshot:** 27 December 2026, 06:39:13 Aqaba (03:39 UTC) · **Contact:** <https://github.com/Yousofalali/jordan-ai-noise/issues> · **Brand:** [steadywrk.app](https://steadywrk.app)

---

## More from SteadyWrk

- **Home:** <https://steadywrk.app>
- **More public work:** [Jordan at Night](https://yousofalali.github.io/jordan-at-night/) · [Yansooni demo](https://yousofalali.github.io/yansooni-demo/) · [QAT](https://github.com/Yousofalali/qat) · [GZAL GODLIKE P0](https://github.com/Yousofalali/gzal-godlike/releases/tag/godlike-p0)
