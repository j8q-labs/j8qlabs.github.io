# GAPS.md — sections the reference IA has that this site deliberately does not

The redesign borrows the information architecture of a staffed consultancy site
(ravl.io). j8q labs is a one-person lab with no named clients, so several of the
reference site's trust-building sections cannot be filled honestly today. Each is
omitted on purpose, marked with a `<!-- GAP: ... -->` comment at the exact place
it would render, and tracked here with what would unblock it.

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
- **Placeholder comment:** `index.html:323` (between the "who this is for" list
  and the newsletter section — where the reference site's testimonial band sits).

## 2. Client logo wall

- **Reference site puts here:** a strip of client logos directly under the hero.
- **Why we can't:** j8q labs has no publishable named clients. Logos also carry
  trademark weight — displaying one without permission is a legal problem, not
  just an honesty problem.
- **What would unblock it:** ≥3 clients who have (a) completed a real engagement
  and (b) given written permission to display their name/logo. Fewer than 3 looks
  worse than none.
- **Placeholder comment:** `index.html:129` (immediately after the hero).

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
- **Placeholder comment:** `index.html:164` (end of the capability-grid section).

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
- **Placeholder comments:** `index.html:259` (end of the products section),
  `products/deletionreceipt/index.html:363` and `sentinel/index.html:295`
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
- **Placeholder comment:** `about/index.html:200` (inside the "Who's behind
  this" section, where the grid would go).

## 6. Careers + benefits grid

- **Reference site puts here:** a benefits grid of icon cards, employee
  testimonials, and a closing "join us" CTA on a dedicated `/careers` page.
- **Why we can't:** j8q labs is not hiring and has no benefits program. A careers
  page for a company of one is set dressing.
- **What would unblock it:** an actual open role with a real job description, and
  benefits that exist. Until then, even a "no openings right now" page adds
  nothing a visitor needs.
- **Placeholder comment:** `about/index.html:207` (end of the about page, where
  a careers teaser would sit).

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
- **Placeholder comment:** `index.html:123` (inside the hero, after the CTAs).

---

## Line-number note for reviewers

The `Placeholder comment` line numbers above are correct as of the commit that
adds this file. If the HTML shifts, `grep -rn "GAP:" --include="*.html" .` finds
every anchor.
