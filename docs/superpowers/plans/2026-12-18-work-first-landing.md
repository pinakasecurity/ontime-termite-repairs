# Work-first Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current template-styled landing page with a work-first trade-journal page that leads with real repair photos and has no card/shadow styling.

**Architecture:** One static `index.html` is fully rewritten. A single TypeScript assertion script reads that file and pins the design tokens, section order, real image URLs, contact facts, and copy rules. Publishing is via the existing GitHub Pages repo; no framework, package manager, or build step is introduced.

**Tech Stack:** Static HTML/CSS, Google Fonts (`Barlow Condensed`, `Inter`), Bun for the local check script, GitHub Pages for hosting.

**Spec:** `docs/superpowers/specs/2026-12-18-work-first-landing-design.md`

## Global Constraints

- Heading type: `Barlow Condensed` 700; body type: `Inter` 400/500/600; no `Fraunces`.
- Paper `#f4f0e8`, ink `#141614`, accent `#b4471f`, hairline `#d5cfc4`.
- No `box-shadow`, no rounded cards, no em dashes (`—`) in page copy.
- Container ~1280px, left-aligned content, 24px gutters; 1px section rules instead of colour blocks.
- Reuse only the eight real image URLs listed in the spec; no new or generated imagery.
- Facts: `0417 750 663` / `+61 417 750 663`, QBCC `511959`, ABN `21 089 540 301`, Calamvale QLD 4116, Brisbane + South East Queensland.
- Quote form keeps `action="mailto:albert@ontimeconstructions.com.au" method="post" enctype="text/plain"`.
- No fabricated testimonials, review counts, or claims about specific jobs.

## Review Focus

- **An external image URL disappears or is mistyped** → check script asserts all eight exact URLs are present; a curl check asserts each returns HTTP 200.
- **Fonts fail to load** → font stacks include system fallbacks after `Barlow Condensed` and `Inter`; check script asserts the fallback tokens exist.
- **A quote on a phone cannot reach Albert** → check script asserts the `tel:` link, the `mailto:` form action, and that the phone number appears in the header, hero, contact section, and footer.
- **The FAQ silently becomes a custom script** → check script asserts native `<details>` and `<summary>` are used and that no accordion `<script>` is added.
- **Copy drifts back into template language** → check script asserts no `Fraunces`, no `box-shadow`, and no em dash anywhere in the file.

---

### Task 1: Rewrite the page and add the static check

**Files:**
- Modify: `index.html` (full replacement)
- Create: `scripts/check-page.ts`

**Interfaces:**
- Consumes: the eight image URLs, business facts, and section list from the spec.
- Produces: `index.html` with anchors `#work`, `#about`, `#areas`, `#faq`, `#contact`; `scripts/check-page.ts` runnable with `bun scripts/check-page.ts`, exiting non-zero on any failed assertion.

- [ ] **Step 1: Write the failing check**

Create `scripts/check-page.ts` importing `assert` from `node:assert`, reading `index.html` from the repo root, and asserting:

```ts
const required = [
  "--paper: #f4f0e8", "--ink: #141614", "--accent: #b4471f", "--hairline: #d5cfc4",
  "Barlow Condensed", "Inter", "-apple-system",
  "Logo-A.png", "albert.jpg", "44-DSC_0264-451x316.jpg",
  "original_1024163458-451x316.jpg", "35-IMG_3430-451x316.jpg",
  "original_719818573-451x316.jpg", "47-DSC_0426-451x316.jpg",
  "original_119843548-451x316.jpg",
  "tel:+61417750663", "mailto:albert@ontimeconstructions.com.au",
  "511959", "21 089 540 301", "0417 750 663",
  "<details>", "<summary>", 'href="#work"', 'href="#contact"',
];
for (const token of required) assert.ok(html.includes(token), `missing: ${token}`);
assert.ok(!html.includes("Fraunces"), "Fraunces still present");
assert.ok(!html.includes("box-shadow"), "card shadow still present");
assert.ok(!html.includes("—"), "em dash present in copy");
const order = ["hero", "work", "what-we-do", "next-steps", "about", "areas", "faq", "contact"];
let at = -1;
for (const id of order) {
  const next = html.indexOf(`id="${id}"`);
  assert.ok(next > at, `section out of order: ${id}`);
  at = next;
}
```

- [ ] **Step 2: Run the check to verify it fails**

Run: `bun scripts/check-page.ts`
Expected: fails with `missing: --paper: #f4f0e8` (the old page does not have the new tokens).

- [ ] **Step 3: Rewrite `index.html`**

Replace the file with a single static page implementing the spec. Concretely:

- `:root` defines exactly the four colour tokens above plus `--max: 1280px` and `--gutter: 24px`.
- `@import`/`<link>` loads `Barlow Condensed:700` and `Inter:400;500;600` from Google Fonts; both stacks end in system fallbacks.
- Global reset: `box-sizing: border-box`, `margin: 0`, no shadows, `border-radius: 0`, `h1`–`h6` use `Barlow Condensed`, all other text `Inter`.
- Header with logo, `tel:` link, `#contact` button, and anchors to `#work`, `#about`, `#areas`, `#faq`.
- `<section class="hero" id="hero">`: full-width real work photo with dark overlay, one condensed headline, short subline, `tel:` and `#contact` buttons.
- `<section id="work">`: all eight real images in an uneven CSS grid with short factual captions describing work type only; hairline dividers; no cards. Captions are factual work-type labels, not job claims; principal reviews them before final sign-off.
- `<section id="what-we-do">` and `<section id="next-steps">`: plain numbered rows/columns with hairline dividers.
- `<section id="about">`: `albert.jpg`, short paragraph, licence and ABN listed plainly.
- `<section id="areas">`: Brisbane-focused, wider SEQ suburb list as wrapped plain text.
- `<section id="faq">`: native `<details>`/`<summary>` with the four existing questions.
- `<section id="contact">`: plain form with the five carried-over fields, exact `mailto:` action from Global Constraints, large `tel:` number, and licence in the footer.
- Mobile single column with a sticky phone action; `@media (min-width: 700px)` and `(min-width: 980px)` widen the work grid; `prefers-reduced-motion` disables smooth scroll.
- Descriptive `alt` text on all eight images; `aria-label` on the primary nav; visible `:focus-visible` outlines.

- [ ] **Step 4: Run the check to verify it passes**

Run: `bun scripts/check-page.ts`
Expected: no output, exit 0.

- [ ] **Step 5: Verify image URLs still resolve**

Run: `bun -e 'const s=["44-DSC_0264-451x316.jpg","original_1024163458-451x316.jpg","35-IMG_3430-451x316.jpg","original_719818573-451x316.jpg","47-DSC_0426-451x316.jpg","original_119843548-451x316.jpg","albert.jpg","Logo-A.png"]; for (const f of s) { const r = await fetch("https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/"+f, {method:"HEAD"}); console.log(r.status, f); if (!r.ok) process.exitCode = 1; }'`
Expected: eight lines, each starting with `200`.

- [ ] **Step 6: Commit**

```bash
git add index.html scripts/check-page.ts
git commit -m "Rebuild landing page as work-first trade journal"
```

---

### Task 2: Publish and verify the live page

**Files:**
- No source files; this task uses the commit from Task 1.

**Interfaces:**
- Consumes: commit SHA from Task 1 Step 6.
- Produces: a published GitHub Pages build whose HTML matches the local `index.html` tokens.

- [ ] **Step 1: Push**

Run: `git push origin master`
Expected: `master -> master` showing the Task 1 commit.

- [ ] **Step 2: Trigger a Pages build and wait for it**

Run: `gh api -X POST repos/pinakasecurity/ontime-termite-repairs/pages/builds >/dev/null && sleep 45 && gh api repos/pinakasecurity/ontime-termite-repairs/pages/builds --jq '.[0] | {status,commit}'`
Expected: `status: "built"` and `commit` equal to the pushed SHA.

- [ ] **Step 3: Verify the published HTML**

Run: `curl -s https://pinakasecurity.github.io/ontime-termite-repairs/ | rg -n -- "--paper: #f4f0e8|Barlow Condensed|Fraunces|box-shadow|id=\"work\""`
Expected: lines showing `--paper: #f4f0e8`, `Barlow Condensed`, and `id="work"`; no `Fraunces` and no `box-shadow`.

- [ ] **Step 4: Attempt browser verification and report the gap honestly**

Open `https://pinakasecurity.github.io/ontime-termite-repairs/` in the browser tool and capture a screenshot. If the browser engine is unavailable, state that explicitly in the final report and do not claim visual verification.

- [ ] **Step 5: Report**

Report the live URL, the commit SHA, the Pages build status, and any verification gap. No commit needed.
