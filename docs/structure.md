# Site structure: J8Q Labs Research

j8q.dev is a research publication. Its parts are deep dives built around one question, sorted into topics, and a page on the lab's expertise. Email subscription and a weekly brief are left for later pull requests, so the site has no sign-up form, Subscribe button or Briefs page yet. The brand is always written "J8Q Labs". The owner set the promise, the PDF policy and the build tool on 2026-12-05.

## The promise

The headline stays general enough to cover every subject the lab might research: **"Research on building AI that companies own."** Four topics sit under it, defined in `src/_data/topics.json`:

| Topic | What it covers |
|---|---|
| AI Platforms | Compute, GPU scheduling, data layers; on-prem, cloud and hybrid |
| Agents in Production | Why agents fail once real users and money depend on them |
| Vertical Integration | Which layers of the AI stack a company should own |
| Data & Compliance | Governance, lineage, erasure and audit evidence in regulated industries |

Add a topic by adding an entry to that file. A topic gets a tab and a page at `/topics/<slug>/` only once it has a post, so the site never shows an empty topic as if it had content.

## Pages

| URL | Page |
|---|---|
| `/` | Hero with the promise, the latest post as a large card, recent posts, the four topics |
| `/deep-dives/` | Every deep dive, with topic tabs |
| `/topics/<slug>/` | The deep dives in one topic |
| `/p/<slug>/` | One post |
| `/archive/` | Every post, newest first |
| `/expertise/` | Six areas of expertise, and the contact form |
| `/about/` | The home page's headline and summary, the four topics, what J8Q Labs publishes, who writes it, the disclaimer |

The product pages for deletionreceipt, ResearcherHub and Sentinel stay live at their old URLs (`/products/deletionreceipt/`, `/products/researcherhub/`, `/sentinel/`), but the navigation no longer links to them. A tools section is left for a later pull request. `/reports/` redirects to `/deep-dives/`, and the report files stay at their old paths under `/reports/`.

**Navigation:** Deep Dives · Expertise · About.

**Footer:** Deep Dives and About, then the LinkedIn and email icons. X and GitHub links are left for later.

## A post page, top to bottom

1. Label (Deep Dive) and topic.
2. Title, stated as a claim or a question.
3. One-line summary.
4. Byline: author / date / minutes to read.
5. The public article: two to four paragraphs on the event or question.
6. "What this deep dive covers": one bullet per chapter, taken from the deck's agenda slide.
7. The document card: a cover and a **Download** button. PDFs are linked directly, with no paywall or email gate (owner, 2026-12-05).
8. The disclaimer.
9. "Keep reading" with three cards.

## Publishing a post

Add one Markdown file to `src/p/`. The file name becomes the URL.

```yaml
---
title: How Will X Affect Y?
dek: One line under the title.
type: deep-dive
topic: ai-platforms        # a slug from src/_data/topics.json
date: 2027-01-15
readFrom: reports/x.md     # optional: time the read on this document, not the post
covers:                    # optional: one entry per chapter
  - title: Chapter claim
    text: One sentence on what the chapter shows.
document:                  # optional: the deck or report
  title: Deck title
  href: /reports/x.pdf
  format: PDF
  cta: Download the deep dive (PDF)
  download: true
---
The public article, in Markdown.
```

Put the PDF in `src/reports/`. Then run `npm test`, which builds the site and checks every internal link.

## The deep-dive deck

A deep dive is a PDF deck that answers one question. It runs to three or four chapters and about 25 slides in 16:9, a size that fits 10 to 15 hours of work a week.

1. **Cover.** The question as the title, on navy (`#151c28`), with a short blue (`#3b82f6`) rule under it and the small "J8Q Labs" wordmark in one corner.
2. **"What this deck covers."** One row per chapter: number, the chapter's claim, one line on what it covers, page number. Each chapter title is a claim with a number in it, so the titles read in order summarise the whole argument. These rows become the post's "What this deep dive covers" list.
3. **Chapter dividers.** Navy, the chapter number and claim, and the J8Q Labs motif: the grid from the site's hero and covers, with a blue glow.
4. **Content slides.** A breadcrumb at the top ("Chapter 2: …"), a headline that states the slide's claim in a full sentence, one key sentence in blue, and a source line at the foot naming each source as a link. Use one of four layouts:
   - text on the left, one chart on the right, the chart titled in a full sentence with its own source note;
   - three or four stat cards: small caps label, large number, one-line caption, with the card that matters most tinted blue;
   - a table (who / role / what they want, or concern / what is true / the fix);
   - a full-width table of dated events.
5. **The closing chapter.** What to watch: scenarios, signals ("when you see X, check Y, it signals Z"), the numbers to check each quarter, key dates.
6. **The answer.** One slide, on navy, that answers the cover's question in a sentence, with the key phrase in blue.
7. **Disclaimer.**

**How the deck argues:**

- Make big numbers concrete by comparing them with something the reader knows, such as homes powered or a famous public project.
- Separate fact from reasoning. Say which part of a scenario follows a named forecaster and which is the author's own reasoning, and flag where sources disagree.
- Define each technical term in the sentence that first uses it.

**How it looks:** Inter throughout. Navy and off-white backgrounds, grey for comparison bars, blue as the only accent, used sparingly. No photographs, only charts, tables and stat cards. The wordmark stays small and in one fixed place, on the cover and the dividers, so the brand shows through the colour and the motif rather than a large logo.

## Voice and byline

Research reads as one person's considered view, with the lab vouching for it. Every post carries the author's byline, and a post may end with a short personal sign-off. A named author earns trust that an unnamed lab doesn't get. The author's name lives in `src/_data/site.json`.

The site, the decks and the LinkedIn page never say "we", "our" or "us" for J8Q Labs. J8Q Labs is one person, so "we" would suggest a team that doesn't exist. Name J8Q Labs or the author where a subject is needed, or write headings that need no pronoun ("Four topics", "Expertise"). A reader's own voice, as in a question the reader asks, can still say "we".

## What the site leaves out

The site leaves out a paid membership, a reader count, community perks such as a group chat or events, and "most popular" lists. Each needs a number or a product that doesn't exist yet. [GAPS.md](../GAPS.md) lists what would unblock each one.

## How it builds and deploys

- Eleventy 3 builds `src/` into `_site/` (`npm run build`). `npm start` serves it with live reload.
- `npm test` builds the site and runs `scripts/check-links.mjs`. The script fails on any broken internal link, and on any page without exactly one `<h1>` or without a `<title>`.
- `.github/workflows/deploy.yml` runs `npm test` on every pull request and deploys `_site/` to GitHub Pages on every push to `main`. The repository's Pages source must be set to **GitHub Actions** before the first merge.
