# Ontime Termite Repairs — Work-first landing page design

Date: 2026-12-18
Status: design approved by principal; spec awaiting review

## Why this exists

The current landing page at `index.html` has been tuned three times (spacing, gutters, width) and still reads as a generic premium template. The problem is the design language, not the spacing: cream + sage palette, Fraunces serif headings, a centred 1440px container, and soft-shadow cards. The principal asked for a completely different unified proposal and then a rebuild. Direction **A — Work-first / trade journal** was chosen over a plain/local utility version and a bold billboard version.

## Goal

A single-page site that leads with real repair work and feels like a local tradesman made it: premium through restraint, practical through clarity. The primary actions are calling Albert and requesting a quote.

## Non-goals

- No fabricated testimonials, star ratings, review counts, or claims about specific jobs.
- No new or generated imagery — only the real images already on the source site.
- No JavaScript dependency. No framework. One static `index.html`.
- No rewriting of the underlying business facts.

## Design system

| Token | Value |
|---|---|
| Heading type | `Barlow Condensed` 700, tight leading, uppercase treatment for section titles |
| Body type | `Inter` 400/500/600 |
| Serif | none — `Fraunces` is removed entirely |
| Paper | `#f4f0e8` |
| Ink | `#141614` |
| Accent | `#b4471f` (rust); single variable, swappable to the existing sage `#6f7c5c` |
| Hairline | `#d5cfc4` |
| Corner radius | 0–2px |
| Shadows | none |
| Container | ~1280px, left-aligned content, 24px gutters |
| Separators | 1px rules between sections, not colour blocks or cards |

Fonts load from Google Fonts with system-sans fallbacks so the page still renders if fonts fail.

## Page structure

1. **Header** — logo left; phone number and "Get a quote" right; small anchor nav (Work, About, Areas, Contact). Phone remains visible when scrolling on mobile.
2. **Hero** — full-width real work photo, dark overlay, one giant condensed headline and a short subline, with two buttons: call Albert and open the quote form. No split-card layout.
3. **Work** — the spine of the page. All eight real photos in an uneven grid with short factual captions describing the type of work, not a specific unverified job. Hairline dividers, no cards.
4. **What we do** — plain numbered rows: termite damage restoration, structural and carpentry repairs, plastering/walls/ceilings, kitchen/bathroom/laundry repairs, insurance and storm related repairs.
5. **What happens next** — 3–4 steps as large numbers beside short text; no boxes.
6. **About Albert** — real portrait, short plain paragraph, and business details listed without styling flourishes.
7. **Areas** — Brisbane focused, wider South East Queensland coverage, as a simple wrapped list of suburbs. No card grid.
8. **FAQ** — native `<details>`/`<summary>` accordion with the four existing questions: live termites, types of repairable damage, related renovation work, how to get a quote.
9. **Contact** — plain form on the paper background (no floating card), fields carried over from the current form: full name, phone number, suburb, service select, details textarea. Large phone number and licence in the footer.

## Content rules

- Business: Ontime Termite Repairs, owner/operator Albert Robinson, Calamvale QLD 4116.
- Phone: `0417 750 663` / `+61 417 750 663`.
- QBCC licence `511959`; ABN `21 089 540 301`.
- Service area: Brisbane focused, wider South East Queensland.
- Source site: `https://ontimetermiterepairs.com.au/`; related site `https://ontimeconstructions.com.au/`.
- Google Maps place link: `https://maps.app.goo.gl/ydZ29BtJR2qx5jkq7?g_st=ac`.
- Quotes must not claim a specific job, suburb, outcome, or customer that cannot be verified.
- No em dashes in copy.

## Assets

Reuse these existing source-site URLs unchanged:

- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/Logo-A.png`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/albert.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/44-DSC_0264-451x316.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/original_1024163458-451x316.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/35-IMG_3430-451x316.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/original_719818573-451x316.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/47-DSC_0426-451x316.jpg`
- `https://ontimetermiterepairs.com.au/wp-content/uploads/2018/11/original_119843548-451x316.jpg`

## Behaviour

- Mobile-first: single column; work grid goes from one column to two on wider screens.
- Sticky phone action on narrow viewports.
- Native `<details>` for FAQ; no custom accordion script.
- Quote form keeps the current `mailto:` submission to `albert@ontimeconstructions.com.au`. This address is a related-site candidate and is not verified for the termite-repairs domain; it stays as-is until the principal supplies a verified address.
- Accessibility: labelled form fields, meaningful alt text describing each photo, visible focus states, sufficient contrast with the rust accent.

## Verification

- Static check of the generated HTML for the design tokens, section order, real image URLs, no Fraunces, no card-shadow rules, no em dashes.
- Commit and push to `master`; trigger and confirm a successful GitHub Pages build for the new commit.
- Confirm the published HTML contains the new tokens.
- Browser screenshot verification is attempted; if the browser engine is unavailable in this environment, that gap is stated explicitly rather than claimed as verified.

## Open items

- Work captions will be factual work-type descriptions rather than claims about specific jobs; principal to review before final sign-off.
- Quote-form destination email is unverified for this domain; principal to confirm or replace.
