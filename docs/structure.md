# Site structure: j8q labs research

j8q.dev is a research publication first and a tool catalogue second. Its structure follows Social Capital Research (research.socialcapital.com) in the j8q labs branding: deep dives built around one question, a free weekly brief, topic tabs, and one footer that carries the subscribe button. The owner set the promise, the PDF policy and the build tool on 2026-12-05.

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

| URL | Page | Social Capital's equivalent |
|---|---|---|
| `/` | Hero with the promise and Subscribe, the latest post as a large card, recent posts, the four topics, the tools, the sign-up form | Home |
| `/deep-dives/` | Every deep dive, with topic tabs | Deep Dives |
| `/topics/<slug>/` | The deep dives in one topic | The theme tabs |
| `/briefs/` | The weekly brief | What I Read This Week |
| `/p/<slug>/` | One post | `/p/<slug>` |
| `/archive/` | Every post, newest first | Archive |
| `/work-with-us/` | What the lab sells, its practice areas, the contact form | For Institutions |
| `/tools/` | deletionreceipt, Sentinel, ResearcherHub | none |
| `/about/` | The promise, what we publish, who writes it, the disclaimer | About |

The product pages keep their old URLs (`/products/deletionreceipt/`, `/products/researcherhub/`, `/sentinel/`). `/reports/` redirects to `/deep-dives/`, and the report files stay at their old paths under `/reports/`.

**Navigation:** Deep Dives · Briefs · Work with us · Tools (menu) · About · **Subscribe**.

## A post page, top to bottom

1. Label (Deep Dive or Brief) and topic.
2. Title, stated as a claim or a question.
3. One-line summary.
4. Byline: author / date / minutes to read.
5. "Get research like this in your inbox, free," with Subscribe.
6. The public article: two to four paragraphs on the event or question.
7. "What this deep dive covers": one bullet per chapter, taken from the deck's agenda slide.
8. The document card: a cover and a **Download** button. PDFs are linked directly, with no paywall or email gate (owner, 2026-12-05).
9. The disclaimer.
10. The sign-up form, then "Keep reading" with three cards.

## Publishing a post

Add one Markdown file to `src/p/`. The file name becomes the URL.

```yaml
---
title: How Will X Affect Y?
dek: One line under the title.
type: deep-dive            # or brief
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
externalUrl: https://...   # optional: a brief that lives only on Substack
---
The public article, in Markdown.
```

Put the PDF in `src/reports/`. Then run `npm test`, which builds the site and checks every internal link.

## The deep-dive deck

Copy the structure of Social Capital's deck, at the size the owner's hours allow: one question, three or four chapters, about 25 slides, 16:9.

1. **Cover.** The question as the title, on navy (`#151c28`), with a short blue (`#3b82f6`) rule under it.
2. **"What we'll cover."** One row per chapter: number, the chapter's claim, one line on what it covers, page number. These rows become the post's "What this deep dive covers" list.
3. **Chapter dividers.** Navy, the chapter number and claim. The motif is the j8q labs grid from the site's hero and covers, with a blue glow. Don't use Social Capital's 3×3 square grid, which is their signature.
4. **Content slides.** A breadcrumb at the top ("Chapter 2: …"), a headline that states the claim in a full sentence, one key sentence in blue, and a source line at the foot naming each source. Use one of four layouts:
   - text on the left, one chart on the right;
   - three or four stat cards: small caps label, large number, one-line caption, with the key card tinted blue;
   - a table (who / role / what they want);
   - a full-width table of dates.
5. **The closing chapter.** What to watch: signals, the numbers to check each quarter, key dates.
6. **The answer.** One slide, on navy, that answers the cover's question in a sentence with the key phrase in blue.
7. **Disclaimer.**

Type: Inter. Colours: navy and off-white backgrounds, grey for comparison bars, blue as the only accent. No photographs.

## Reference: how Social Capital builds a deep dive

These notes come from reading Social Capital's deep dive "How Will the Midterms Affect the U.S. Data Center Buildout?" (December 2026) and its post page. The PDF itself is not kept here, because it is their copyrighted work. The notes record its format, not its content.

**The deck (51 slides, 16:9, 1920×1080):**

- **The cover asks one question.** The last content slide answers it in one sentence, so the reader knows from slide 1 what they'll get.
- **Slide 2, "What We'll Cover," lists seven chapters.** Each chapter title is a claim with a number in it (the pattern is "Nine Pause States Hold 41% of the Pipeline"), followed by a one-line description and a page number. Read in order, the chapter titles summarise the whole argument.
- **Each chapter opens on a dark divider slide** with its title and the brand motif. About 5 to 8 content slides follow.
- **Every content slide has the same frame:** a small breadcrumb at the top naming the chapter, a headline stating the slide's claim, body text with one key sentence in the accent colour, and a source line at the bottom right naming each source as a link.
- **Four layouts carry almost every slide:**
  - text on the left with one chart on the right, the chart titled in a full sentence and given its own source note;
  - a row of three or four stat cards (small caps label, large number, one-line caption), with the card that matters most tinted in the accent colour;
  - a multi-column table (who, role, what they want; or concern, what is true, the fix);
  - a full-width table of dated events.
- **Comparisons make big numbers concrete.** A gigawatt becomes a count of homes, and a spending total sits beside the Interstate Highway System and the Apollo program.
- **The deck separates fact from reasoning.** Scenario slides say which part follows a named forecaster and which is the authors' own reasoning, and they flag where a source is disputed.
- **The final chapter makes the deck useful later:** three scenarios, "signals to watch" (when you see X, check Y, it signals Z), four numbers to check each quarter, and a table of key dates.
- **The deck closes with the answer slide, then a disclaimer.**
- **The visual system is restrained:** near-black, off-white and grey, one accent colour, a sans-serif face, charts in the accent colour with grey for comparisons, and no photographs.

**The post that carries the deck:**

1. Title (the deck's question), byline, date.
2. A one-line subscribe prompt.
3. Two or three short paragraphs on the event, with one or two images.
4. A bulleted list of what the deck covers, one bullet per chapter.
5. A sign-off from the author.
6. A disclaimer.
7. The deck, which for them sits behind a paid membership.
8. "Keep Reading" with three cards, then the footer.

**Their site:** navigation of Home, Deep Dives, What I Read This Week, For Institutions, About and Subscribe. Deep Dives has theme tabs (Technology, Markets, AI, World Affairs). Cards show a thumbnail, a "Deep Dive" label, the title, a one-line summary, the date and the minutes to read. The About page states the cadence and the hours spent on each report. The site runs on beehiiv.

**What j8q labs takes and changes:**

- The deck shape stays: one question, chapter claims, the four layouts, sources on every slide, the "what to watch" chapter, the answer slide.
- The size shrinks to three or four chapters and about 25 slides, to fit 10 to 15 hours a week.
- The PDF is free and linked directly from the post, with no paywall (owner, 2026-12-05).
- The brand motif is the j8q labs grid with a blue glow, never Social Capital's 3×3 squares.

## What the site leaves out

These parts of Social Capital's site are left out on purpose: the paid membership, the reader count ("Join 3,000+ investors"), the group chat, AMAs and events, and "most popular" lists. Each needs a number or a product that doesn't exist yet. [GAPS.md](../GAPS.md) lists what would unblock each one.

## How it builds and deploys

- Eleventy 3 builds `src/` into `_site/` (`npm run build`). `npm start` serves it with live reload.
- `npm test` builds the site and runs `scripts/check-links.mjs`. The script fails on any broken internal link, and on any page without exactly one `<h1>` or without a `<title>`.
- `.github/workflows/deploy.yml` runs `npm test` on every pull request and deploys `_site/` to GitHub Pages on every push to `main`. The repository's Pages source must be set to **GitHub Actions** before the first merge.
