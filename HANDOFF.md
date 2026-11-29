# HANDOFF: Tempo comparison page + site analytics

Status: complete
Architect: Fable 5.2, 2026-11-28
Round 4 (2026-11-28, owner request): Tempo cells for "Team with no active lead" and "Who approves" reworded from Tempo's submitting docs; fifth source link added.
Round 5 (2026-11-28, owner decision): footnote removed (price date, trademark line and source links). Architect advised keeping a one-line version; owner chose full removal.
Round 6 (2026-11-29, owner request): PRO cell of "Who approves" reworded to say an admin chooses the approver mode and that approvers can forward a week or name an alternate.
Round 7 (2026-11-29, owner request): "87% less" and "83% less" pills and the .saving CSS rule removed; "automatically" added to the PRO cell of "Team with no active lead".
Round 8 (2026-11-29, owner request): "Team with no active lead" row removed; its two cells moved into "Who approves" as a second line each, and the Tempo cell now says the submitter "manually" picks the reviewer.
Round 9 (2026-11-29, owner request): PRO cell of "Weekly approvals" reworded to "Submit, approve and lock weeks, all inside Jira" ("forward" now sits in "Who approves").
Round 10 (2026-11-29, owner decision): h1 changed from "A simpler, lower-cost alternative to Tempo Timesheets" to "A lower-cost alternative to Tempo Timesheets, with more advanced approvals". Architect recommended "more flexible approvals"; owner chose "more advanced".
Round 11 (2026-11-29, owner request): PRO cell of "Who approves": the no-active-lead roll-up sentence removed from the table (it stays in the "Automatic roll-up" bullet), and "Approvers can forward a week or name an alternate" moved to its own second line.

## Round 3: cost, security, approver choice, cover (owner request, 2026-11-28)

Rounds 1 and 2 below are built and live (`a133b98`). This round changes `timesheet-management/vs-tempo/index.html` and adds one small CSS rule. Everything else stands. Copy is word for word; no em or en dash; "user", never "person".

### Copy changes

1. Comparison table, price rows. Remove the rows `11 to 100 users` and `25 users, billed yearly`. The price rows become these three, in this order, at the top of the table:

   | Row label | PRO | Tempo |
   |---|---|---|
   | Sites with up to 10 users | Free | $10 per month |
   | 100 users, per year | $800 `[87% less]` | $5,990 |
   | 1,000 users, per year | $4,700 `[83% less]` | $27,230 |

   `[87% less]` and `[83% less]` are a `<span class="saving">` after the price in the PRO cell, text exactly `87% less` and `83% less`.

2. Comparison table, new row directly after `Where worklogs live`:

   | Row label | PRO | Tempo |
   |---|---|---|
   | Security and data | Runs on Atlassian. Hosted on Atlassian's Forge platform, and timesheet data never leaves Atlassian | Cloud Fortified, SOC 2 Type II and ISO 27001. Timesheet data is stored in Tempo's own database |

3. Comparison table, row `Who approves a team's time`: relabel to `Who approves` and replace the PRO cell.
   - PRO: `Your choice: each space's lead, named users or groups, or team leads. A team can have several leads`
   - Tempo: unchanged (`One reviewer per timesheet`)

4. Section `Approvals that follow your org chart`:
   - Add a bullet after `Several approvers`: `Space leads stay in the picture: with team approvals on, the space lead is the backstop when no team lead can approve. Or let space leads approve everything.`
   - Remove the bullet `Cover built in: ...` (the new section below replaces it).

5. New section directly after `Approvals that follow your org chart`, `.section-alt`. Flip the bands below it so they keep alternating (`Choose PRO if` plain, `Choose Tempo if` `.section-alt`, closing CTA plain). h2 `Cover when an approver is away`, `.section-header.accent-blue`. One `.about-body` paragraph, then two sub-blocks, each an h3 followed by a `.feature-list.accent-blue`.
   - Paragraph: `Timesheets should not wait because one approver is on leave. PRO gives approvers two ways to hand off, and neither needs an admin.`
   - h3 `Alternate approvers`
     - `Name a backup for one space you approve, or for all of them.`
     - `The alternate gets the same approve rights as you, alongside you.`
     - `Set it to run until a date, or leave it on.`
     - `Any approver can set this up for themselves.`
   - h3 `Forward a week`
     - `Send one user's week in one space to another approver, with a note.`
     - `The delegate can approve or unapprove that week only. Nothing else changes hands.`
     - `It appears in their queue the next time they open Approvals.`
     - `Every forward is recorded in the approval history.`

6. Footnote: add a fourth source link, `Tempo on the Atlassian Marketplace`, to `https://marketplace.atlassian.com/apps/6572/tempo-timesheets-jira-time-tracking`. Keep the "Sources: A, B, C and D." list form.

### CSS
- `.saving`: small pill after the price (existing blue accent as text or tint, existing font, no new colour). Must not wrap away from its price at 375px.
- h3 inside the new section: use an existing heading style if one fits; otherwise one rule sized between `.about-body` and the h2.

### Task list for builder/implementer (round 3)
1. [x] Re-fetch both Marketplace pricing API records. Check the yearly `items` (`monthsValid: 12`) at `unitCount` 100 and 1000: PRO 800 and 4700, Tempo 5990 and 27230, and the 10-user monthly items (0 and 10). If any differs, stop and report.
2. [x] Apply copy changes 1 to 6 and the CSS.
3. [x] Re-run the local check (CTA hrefs, `dataLayer`, no horizontal scroll at 375px). Save fresh 375px and 1280px screenshots and look at both.
4. [x] Commit as RLC Digital, push `main`, confirm the live page shows `Cover when an approver is away`.

### Acceptance criteria (round 3)
- Three price rows only, with `87% less` and `83% less` beside the PRO prices.
- A `Security and data` row; `Who approves` shows the three approver choices.
- `Cover when an approver is away` section with two h3 blocks of four bullets each.
- Rounds 1 and 2 criteria still pass.

### Open questions / risks (round 3)
- Percentages: 1 minus 800/5990 is 86.6%, 1 minus 4700/27230 is 82.7%, rounded to whole numbers. They change whenever either list price changes.
- Tempo's SOC 2 and ISO 27001 claims are from its listing and site as read on 2026-10-17; Cloud Fortified was confirmed on the listing on 2026-11-28. PRO's "never leaves Atlassian" rests on the manifest having no `external:` block and the listing's Runs on Atlassian badge.
- "Space lead along with team approval" is written as the README describes it: the approver mode is one choice per site, and in team mode the space lead is the fallback after parent team leads. If the owner means space leads and team leads both approve the same week, this copy needs changing before build.

---

## Round 2: teams and team-managed approvals (owner request, 2026-11-28)

Round 1 below is built and live (`c3c57ad`). This round changes copy on `timesheet-management/vs-tempo/index.html` only, plus any CSS the new section needs from existing classes. Everything else in the round 1 contract stands.

### Copy changes (word for word, no em or en dash)

1. Hero subhead becomes:
   `Timesheet Management PRO gives Jira Cloud teams time logging and weekly approvals that follow your team structure, all inside Jira. Free for sites with up to 10 users.`

2. Comparison table: replace the `Weekly approvals` row with these three rows, in this position.

   | Row label | PRO | Tempo |
   |---|---|---|
   | Weekly approvals | Submit, approve, forward and lock, inside Jira | Submit, approve and lock periods |
   | Who approves a team's time | Any lead of the team. A team can have several leads | One reviewer per timesheet |
   | Team with no active lead | Approval moves up to the parent team's leads, then to the space lead | Not covered in Tempo's approval docs |

3. New section between the table section and `Choose PRO if`. Plain section (not `.section-alt`); make `Choose PRO if` `.section-alt` and `Choose Tempo if` plain so the bands keep alternating. h2 `Approvals that follow your org chart`, `.section-header.accent-blue`, then one `.about-body` paragraph and a `.feature-list.accent-blue`.
   - Paragraph: `PRO has its own Teams page. Build your teams once, nest them under parent teams, and timesheet approvals follow that structure.`
   - `Org chart: see every team and its parent in one view, and drag a team to move it.`
   - `Several approvers: every lead of a team can approve that team's time, so one absence does not block the week.`
   - `Automatic roll-up: if a team has no active lead, its timesheets go to the parent team's leads, then to the space lead.`
   - `Cover built in: an approver can forward a week to someone else or name an alternate approver.`

4. `Choose PRO if` list: replace the second bullet and add a fifth.
   - Second bullet becomes: `You need weekly submit and approve with an approval history.`
   - New last bullet: `Your teams have more than one lead, or sit under parent teams, and approvals should follow that.`

5. Footnote: add a third source link, `Tempo on timesheet approvals`, to `https://help.tempo.io/timesheets/latest/timesheet-approvals`.

6. Meta description becomes:
   `Compare Timesheet Management PRO with Timesheets by Tempo: price, where worklogs live, and approvals that follow your team structure. PRO is free for sites with up to 10 users.`

### Task list for builder/implementer (round 2)
1. [x] Apply copy changes 1 to 6 to `timesheet-management/vs-tempo/index.html`. Update the mobile labels on the new table rows the same way as the existing rows.
2. [x] Bump the page's `lastmod` in `sitemap.xml` only if the date has changed.
3. [x] Re-run the round 1 local check (CTA hrefs, `dataLayer`, no horizontal scroll at 375px) and save fresh 375px and 1280px screenshots.
4. [x] Commit as RLC Digital, push `main`, confirm the live page shows the new h2.

### Acceptance criteria (round 2)
- The live page shows the three approval rows, the `Approvals that follow your org chart` section with four bullets, and five `Choose PRO if` bullets.
- The phrase `second team structure` no longer appears (PRO has its own team list too, so the old bullet was misleading).
- No em or en dash; round 1 criteria still pass.

### Open questions / risks (round 2)
- The Tempo cell `Not covered in Tempo's approval docs` is as far as the evidence goes. Architect has not found a Tempo statement on what happens when a team has no reviewer. If the owner prefers, drop that row.
- PRO claims come from `timesheet-management-pro/README.md` (Teams, team-lead approver mode, Forward, alternate approvers). The roll-up applies in the team-lead approver mode.

---

# Round 1 (complete)

Replaces the parked redirect design in `HANDOFF-parked-2026-11-05-ga-redirect.md`. The `/pro` redirect is dropped. The shared `analytics.js` idea carries over.

## Goal
Google Ads clicks on competitor searches (mostly Tempo) land on a page that compares Timesheet Management PRO with Timesheets by Tempo, then send the visitor to the Marketplace listing. The site gets the GA4 tag so those visits and the click through to the Marketplace can be counted.

## Data contracts

### GA4 tag: `analytics.js` (repo root, loaded by every page)
```html
<!-- immediately before </head> on every .html page -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YCW1F4Q44K"></script>
<script src="/analytics.js"></script>
```
```js
// analytics.js holds the id once. G-YCW1F4Q44K is the same GA4 stream the PRO
// Marketplace listing already reports to, so site and listing share one property.
// Contents: dataLayer bootstrap, gtag('js', new Date()), gtag('config', ID),
// and the click handler below. No other code.
```
No Jira calls anywhere in this round (static site, no Forge).

### Event `comparison_cta_click`
```ts
// Fired on click of any <a data-cta="..."> on the site. One event per click.
type ComparisonCtaClick = {
  name: 'comparison_cta_click';
  params: {
    page: string;              // location.pathname, e.g. '/timesheet-management/vs-tempo/'
    position: 'hero' | 'table' | 'footer' | 'product-page'; // the data-cta value
    destination: string;       // the link's final href
    transport_type: 'beacon';
  };
};
// The link is a normal anchor. Do not preventDefault and do not delay navigation.
```

### Marketplace links carry the landing query string
```ts
// On DOMContentLoaded, for every <a data-cta>: if location.search is non-empty,
// append it to the href (the hrefs below have no query string of their own).
//   page:  /timesheet-management/vs-tempo/?gclid=abc&utm_source=google
//   href:  https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro?gclid=abc&utm_source=google
const PRO_LISTING = 'https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro';
// CTAs open in the same tab (no target="_blank") on the comparison page.
```

### Page `/timesheet-management/vs-tempo/index.html`
Head: copy the pattern of `timesheet-management/index.html` (canonical, OG, Twitter, favicon, stylesheet). `robots` is `index, follow`. No JSON-LD.

- `<title>`: `Tempo Timesheets alternative for Jira Cloud | RLC Digital`
- meta description: `Compare Timesheet Management PRO with Timesheets by Tempo: price, where worklogs live, and weekly approvals. PRO is free for sites with up to 10 users.`

Copy, in order. Use it word for word. No em dash or en dash anywhere.

1. Hero (`.hero`)
   - h1: `A simpler, lower-cost alternative to Tempo Timesheets`
   - subhead: `Timesheet Management PRO gives Jira Cloud teams time logging and weekly approvals that stay inside Jira. Free for sites with up to 10 users.`
   - CTA (`data-cta="hero"`, `.btn.btn-primary`): `Try PRO free on the Atlassian Marketplace`

2. Comparison table (`.section-alt`, h2 `How they compare`). Three columns: blank, `Timesheet Management PRO`, `Timesheets by Tempo`.

   | Row label | PRO | Tempo |
   |---|---|---|
   | Sites with up to 10 users | Free | $10 per month |
   | 11 to 100 users | $0.80 per user per month | $5.99 per user per month |
   | 25 users, billed yearly | $200 per year | $1,497.50 per year |
   | 100 users, billed yearly | $800 per year | $5,990 per year |
   | Where worklogs live | Jira's own worklogs, logged as the user | Tempo's own database. In Jira the worklog author shows as the Tempo app |
   | Weekly approvals | Submit, approve, forward and lock, inside Jira | Submit, approve and lock periods. Approvals need Tempo Teams, with one reviewer per timesheet |
   | Mobile app | No | Yes |
   | Calendar, Slack and IDE integrations | No | Yes |

   Under the table, CTA (`data-cta="table"`): `See PRO pricing on the Marketplace`

3. `Choose PRO if` (h2, `.feature-list.accent-blue`)
   - `You want Jira worklogs to stay real Jira worklogs, with each user as the author.`
   - `You need weekly submit and approve with an approval history, without setting up a second team structure.`
   - `You want one app to replace Jira's Log work action and Work log tab across the site.`
   - `Your site has 10 users or fewer and you do not want to pay for approvals.`

4. `Choose Tempo if` (h2, `.feature-list.accent-amber`, in a `.section-alt`)
   - `You need a mobile app for logging time.`
   - `You want time suggested from your calendar, Slack or IDE.`
   - `You already use other Tempo apps and want them connected.`

5. Closing CTA section
   - h2: `Try it on your own Jira site`
   - body: `The Marketplace trial is free. Sites with up to 10 users stay free.`
   - CTA (`data-cta="footer"`, `.btn.btn-primary`): `Get PRO on the Atlassian Marketplace`

6. Footnote (small text above the site footer)
   `Prices are public Atlassian Marketplace list prices in US dollars, checked on 28 November 2026. Tempo and Timesheets by Tempo are trademarks of Tempo Software. RLC Digital is not affiliated with Tempo Software.`
   With two source links: `Tempo pricing` to `https://www.tempo.io/pricing/jira-time-tracking` and `Tempo on worklog authors` to `https://help.tempo.io/kb/latest/why-do-we-see-timesheets-as-the-worklog-author`.

## Manifest changes
None (static site on GitHub Pages).

## Module/component breakdown
- `analytics.js`: new. GA4 id, bootstrap, CTA click event, query string pass-through.
- `timesheet-management/vs-tempo/index.html`: new comparison page per the contract.
- `index.html`, `timesheet-management/index.html`: add the two script tags. On the product page add `data-cta="product-page"` to the PRO Marketplace button only.
- `styles.css`: add `.compare-table` (full width, header row, PRO column lightly tinted with the existing blue accent, stacks to label-over-values under 600px) and `.footnote`. Reuse existing tokens and classes; no new colours or fonts.
- `sitemap.xml`: add the new URL, `lastmod` 2026-11-28, priority 0.8.
- Header nav: unchanged. The page is reached from ads and search, not the nav.

## Task list for builder/implementer
1. [x] Re-fetch `https://marketplace.atlassian.com/rest/2/addons/{key}/pricing/cloud/live` for `com.rlcdigital.timesheet-management-pro` and `is.origo.jira.tempo-plugin`. If any price in the table differs, stop and report. Do not edit the numbers yourself.
2. [x] Create `analytics.js`; add the two script tags to both existing pages; add `data-cta` to the PRO button.
3. [x] Create the comparison page with the copy above, word for word.
4. [x] Add the two CSS blocks and the sitemap entry.
5. [x] Verify locally with `python3 -m http.server`: open `/timesheet-management/vs-tempo/?gclid=test1&utm_source=google`; confirm each CTA href ends with that query string, `dataLayer` holds `config` and, after a click, `comparison_cta_click`; check the table at 375px and 1280px wide with a screenshot of each.
6. [x] Commit as RLC Digital and push `main` (GitHub Pages deploys from main). Report the live URL once Pages has rebuilt.

## Acceptance criteria
- `https://www.rlc.digital/timesheet-management/vs-tempo/` renders the six blocks with the exact copy, and no em or en dash.
- With `?gclid=x` on the page URL, every CTA lands on the PRO listing with `?gclid=x` kept.
- GA4 Realtime shows the page view and one `comparison_cta_click` per CTA click.
- Both existing pages load the tag and look unchanged.
- No horizontal scroll at 375px.

## Open questions / risks
- Comparative claims are limited to Tempo's own published pricing and docs, dated on the page. Prices must be rechecked whenever either list price changes. Tempo usually raises prices each September.
- Not verified: whether a "Try it free" click on the listing still counts for the ad after the visitor passes through www.rlc.digital. `comparison_cta_click` is the fallback signal. Architect checks GA4 after launch.
- Not in this round, done by architect in Google Ads with the owner's yes for each: a "Tempo alternative" ad group pointing at this page, competitor terms excluded from the two generic ad groups, `comparison_cta_click` imported as a conversion.
- Google may disapprove ad text that names "Tempo". The ad group gets a second ad with no competitor name.
- Clockwork and Activity Timeline searches (4 clicks so far) have no page yet. They stay excluded until one is asked for.
