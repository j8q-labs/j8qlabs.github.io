# GAPS.md — sections the reference IA has that this site deliberately does not

The redesign borrows the information architecture of a staffed consultancy site
(ravl.io). j8q labs is a one-person lab with no named clients, so several of the
reference site's trust-building sections cannot be filled honestly today. Each is
omitted on purpose, marked with a `<!-- GAP: ... -->` comment at the exact place
it would render, and tracked here with what would unblock it.

The research restructure of 2026-12-05 (see `docs/structure.md`) moved the
site's model to Social Capital Research. Its own omissions are listed there.

Rule applied throughout: no invented content, no lorem ipsum, no decorative empty
states that read as real. A section either has verifiable substance or it does not
exist.

---

## 1. Client testimonials / employee quotes

- **Reference site puts here:** quote-glyph cards with italicized client and
  employee quotes plus an attribution line (name, title, company), used on the
  home page and careers page as social proof.
- **Why we can't:** no attributable quote from any client, user, or employee
  exists anywhere in this repo or in public. Fabricating one would be the single
  fastest way to destroy trust with the exact audience this site targets
  (engineers in regulated industries).
- **What would unblock it:** at least **two** quotes, each with the quoted
  person's name, title, company, and their **written consent** to publish.
  A single quote reads as an outlier; two is the floor.
- **Placeholder comment:** `src/work-with-us/index.njk`, after the practice
  areas, where the reference site's testimonial band sits.

## 2. Client logo wall

- **Reference site puts here:** a strip of client logos directly under the hero.
- **Why we can't:** j8q labs has no publishable named clients. Logos also carry
  trademark weight — displaying one without permission is a legal problem, not
  just an honesty problem.
- **What would unblock it:** ≥3 clients who have (a) completed a real engagement
  and (b) given written permission to display their name/logo. Fewer than 3 looks
  worse than none.
- **Placeholder comment:** none since the research restructure (2026-12-05).
  The home page now leads with posts, so a logo wall would go on
  `src/work-with-us/index.njk` once it exists.

## 3. Partner badges (AWS Advanced Tier, Microsoft Solutions Partner, Databricks Partner, …)

- **Reference site puts here:** vendor partner-program badges and dedicated
  `/partners/{aws,azure,databricks,...}` pages.
- **Why we can't:** j8q labs holds none of these certifications. Vendor logos on
  a marketing page imply a formal endorsement that does not exist. Note the
  distinction already practiced on the deletionreceipt page: naming Apache
  Iceberg as the tech a tool targets is fine **with** the ASF trademark
  disclaimer; badge-styled vendor logos are not.
- **What would unblock it:** actually enrolling in and earning a partner tier,
  with the partnership verifiable on the vendor's own partner directory. Until
  then, a plain-text "built on / works with" tech list (no logos) is the ceiling —
  the capability grid already names Run:AI, KAI Scheduler, Slurm, and Iceberg in
  exactly that spirit.
- **Placeholder comment:** `src/work-with-us/index.njk`, end of the practice-areas grid.

## 4. Case studies with metrics

- **Reference site puts here:** `/our-work/:slug` pages — title, discipline tag
  pills, four oversized metrics with caption sentences, client background,
  challenges list, "what we did" list. Also embedded into service detail pages.
- **Why we can't:** no publishable client engagement exists, and therefore no
  verified numbers. Metrics are the part of a case study that gets fact-checked;
  publishing unverifiable ones is worse than publishing none.
- **What would unblock it:** one completed engagement where the client agrees in
  writing to (a) being named or being described anonymously-but-truthfully, and
  (b) the specific numbers published. Metrics must come from the client's own
  measurements, not our estimates.
- **Placeholder comments:** `src/work-with-us/index.njk` (after "How we can help"),
  `src/tools/index.njk` (end of the tools), `src/products/deletionreceipt/index.html`
  and `src/sentinel/index.html`
  (where the reference embeds case studies into detail pages).

## 5. Leadership / team grid

- **Reference site puts here:** a grid of flip cards — photo on the front; bio,
  "what's it like to work here" Q&A, and LinkedIn on the back.
- **Why we can't (fully):** j8q labs is one person and the current site names
  nobody. A "team grid" of one is a flip card of one, and inventing colleagues,
  titles, or tenure is fabrication.
- **What was done instead:** an honest first-person "Who's behind this" block on
  `about/index.html` — one engineer, background stated in the same terms the site
  already uses ("built hybrid ML platforms in regulated enterprise"), no invented
  headcount, no title theater, LinkedIn link included.
- **What would unblock the full version:** the founder deciding to publish their
  name/photo/bio, and/or additional team members actually existing.
- **Status since the research restructure (2026-12-05):** posts carry the
  author's byline and the About page names the author, following the content
  playbook in j8q-content-lab, where every piece is signed by the owner. A grid
  is still omitted, because the team is one person. No placeholder comment.

## 6. Careers + benefits grid

- **Reference site puts here:** a benefits grid of icon cards, employee
  testimonials, and a closing "join us" CTA on a dedicated `/careers` page.
- **Why we can't:** j8q labs is not hiring and has no benefits program. A careers
  page for a company of one is set dressing.
- **What would unblock it:** an actual open role with a real job description, and
  benefits that exist. Until then, even a "no openings right now" page adds
  nothing a visitor needs.
- **Placeholder comment:** none since the research restructure (2026-12-05).

## 7. Headline stat counters

- **Reference site puts here:** oversized animated counters (projects delivered,
  years of experience, etc.) near the hero.
- **Why we can't:** nothing countable is verified. GitHub stars: deletionreceipt
  has 0 (created 2026-08-31). Downloads: the package is not on PyPI. Clients,
  deployments, subscribers: no verifiable public number.
- **What would unblock it:** any metric that is (a) nonzero, (b) meaningful to a
  platform engineer, and (c) independently checkable — e.g. PyPI downloads after
  release, GitHub stars once organic, published report downloads if measured.
  Vanity thresholds matter: a counter reading "1" is worse than no counter.
- **Placeholder comment:** `src/index.njk`, inside the hero, as the subscriber
  count the reference publication shows ("Join 3,000+ investors and founders").

---

## Finding the placeholders

The placeholder comments carry no line numbers, because templates shift.
`grep -rn "GAP:" src` finds every anchor.
