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
Round 12 (2026-11-29, owner request): every sentence ends with a period in the "Where worklogs live", "Security and data" and "Who approves" rows. Short cells stay without one. Replaces the gap idea, which was not built.

## Round 13: guides section with four articles (owner request, 2026-11-29)

Status: draft, waiting on owner yes
Architect: Fable 5.2, 2026-11-29

### Goal
Four answer-first articles on rlc.digital that search engines and AI assistants can quote, each sending readers to the Marketplace listing. They live under a new Guides section linked from the header.

### Data contracts

No Jira calls anywhere in this round (static site, no Forge).

#### URLs
```
/timesheet-management/guides/                                              index
/timesheet-management/guides/approve-timesheets-in-jira/                   A1
/timesheet-management/guides/tempo-timesheets-alternatives/                A2
/timesheet-management/guides/capitalize-software-development-time-jira/    A3
/timesheet-management/guides/free-jira-time-tracking/                      A4
```

#### Head, every new page
Copy the head of `timesheet-management/vs-tempo/index.html` (canonical, OG, Twitter, favicon, stylesheet, the two analytics script tags). `robots` is `index, follow`. `og:type` is `article` on A1 to A4, `website` on the index. OG and Twitter title and description repeat the page's `<title>` and meta description.

#### JSON-LD, A1 to A4 (one script tag per page, two objects in an array)
```ts
type ArticleLd = {
  '@context': 'https://schema.org';
  '@type': 'Article';
  headline: string;            // the h1, word for word
  description: string;         // the meta description
  datePublished: '2026-11-29';
  dateModified: '2026-11-29';
  author: { '@type': 'Organization'; name: 'RLC Digital'; url: 'https://www.rlc.digital/' };
  publisher: { '@type': 'Organization'; name: 'RLC Digital'; url: 'https://www.rlc.digital/' };
  mainEntityOfPage: string;    // the canonical URL
};
type FaqLd = {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: { '@type': 'Question'; name: string; acceptedAnswer: { '@type': 'Answer'; text: string } }[];
  // one entry per question under "Common questions", text word for word. A2 has no FAQ, so no FaqLd.
};
```

#### CTA links
```ts
// Existing contract (round 1): <a data-cta="..."> fires comparison_cta_click and keeps the landing query string.
// New position value: 'article'. analytics.js sends whatever data-cta holds, so confirm it needs no change.
const PRO_LISTING  = 'https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro';
const LITE_LISTING = 'https://marketplace.atlassian.com/apps/2209155450/timesheet-management-lite';
// Article CTAs open in the same tab.
```

#### Page skeleton, A1 to A4
Site header and footer as on vs-tempo. Then `<main><article class="article container">`: h1, byline `<p class="article-meta">By RLC Digital. Updated 29 November 2026.</p>`, lead paragraph `<p class="article-lead">`, then the sections in order. Each "Common questions" entry is an h3 followed by one paragraph. CTA block at the end reuses `.lite-cta` and `.btn.btn-primary`.

### Copy
Word for word. No em or en dash. "user", never "person". Text in backticks is the exact string; `[text](url)` is a link.

#### Index
- title: `Jira time tracking guides | RLC Digital`
- meta description: `Guides to time tracking in Jira Cloud: timesheet approvals, Tempo alternatives, capitalizing development time, and free options for small teams.`
- h1: `Jira time tracking guides`
- subhead: `Practical answers for Jira Cloud admins, from the team behind Timesheet Management.`
- Four cards, each the article h1 as a link plus one line:
  - A1: `Jira has no approval step of its own. Here is how to add one.`
  - A2: `Five apps with timesheet approvals, compared on price and how approvals work.`
  - A3: `Classify the work, measure the time, price it, and close the month.`
  - A4: `What a site with up to 10 users can get without paying.`

#### A1
- title: `How to approve timesheets in Jira Cloud | RLC Digital`
- meta description: `Jira Cloud has no built-in timesheet approval. Set up weekly submit, approve and lock inside Jira with Timesheet Management PRO, free for sites with up to 10 users.`
- h1: `How to approve timesheets in Jira Cloud`
- lead: `Jira Cloud records the time users log on work items, but it has no step where a user submits a week and a manager approves it. To approve timesheets in Jira you need a Marketplace app. This guide shows the setup with Timesheet Management PRO, which runs the whole approval inside Jira and is free for sites with up to 10 users.`

h2 `What Jira does on its own`
`Jira stores each time entry as a worklog on a work item. A user with permission can add, edit or delete a worklog at any time, including in a week that payroll or billing has already used. Jira has no weekly timesheet, no submit button, no approver and no lock.`

h2 `What an approval workflow adds` (ul)
- `Submit: the user sends a finished week for review.`
- `Approve or reject: an approver signs the week off, or sends it back with a reason.`
- `Lock: an approved week is closed so it cannot be changed afterwards.`
- `History: a record of who approved what, and when.`

h2 `Set it up in five steps` (ol)
1. `Install Timesheet Management PRO from the Atlassian Marketplace. A Jira admin then selects it as the time tracking provider in Jira's time tracking settings, so its Log work action replaces Jira's own.`
2. `Open the app's Settings tab and go to Timesheet Approvals. Choose who approves: the space lead, specific users or groups, or team leads.`
3. `Users log time on the Calendar, then open the Report view and select Submit Week. A submitted week is read only until it is approved, recalled or rejected.`
4. `Approvers open the Approvals view. They can approve the week, reject it with a reason, or forward it to another approver.`
5. `Decide when weeks lock. An admin can lock a fully approved week by hand, or the app can lock it automatically. Only an admin can unlock it.`

h2 `When an approver is away`
`Approvals stall when one approver is on leave. PRO covers this in three ways. An approver can name an alternate who approves alongside them. An approver can forward one user's week to someone else. And with team lead approvals, a team with no active lead passes its timesheets up to the parent team's leads, then to the space lead.`

h2 `If someone changes approved time`
`Approval keeps a snapshot of the worklogs as they were approved. The app refuses changes to a submitted or approved week made on its own screens. It cannot block a change made directly in Jira, through the REST API or another app, so it checks for those afterwards and flags the week for reapproval.`

h2 `What it costs`
`PRO is free for sites with up to 10 users. From 11 users it is paid per user. A site with 100 users pays $800 a year at the Atlassian Marketplace list price.`

h2 `Common questions`
- `Can Jira approve timesheets without an app?` / `No. Jira Cloud has worklogs and permissions, but no submit, approve or lock step.`
- `Can more than one user approve the same team's time?` / `Yes. A team can have several leads, and each of them can approve.`
- `Are the hours still normal Jira worklogs?` / `Yes. PRO writes Jira's own worklogs with the user as the author, so Jira reports and JQL still see them.`
- `Does timesheet data leave Atlassian?` / `No. PRO runs on Atlassian's Forge platform and stores its data there.`

CTA (`data-cta="article"`, PRO_LISTING): `Try PRO free on the Atlassian Marketplace`
Below it, `.about-body`: `Comparing apps? See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).`

#### A2
- title: `Tempo Timesheets alternatives for Jira Cloud | RLC Digital`
- meta description: `Five Jira Cloud apps with timesheet approvals, compared with Timesheets by Tempo on price, how approvals work and where time data is stored.`
- h1: `5 Tempo Timesheets alternatives for Jira Cloud`
- lead: `Timesheets by Tempo is the most installed time tracking app for Jira Cloud. At $5.99 per user per month for 11 to 100 users, it is also the most expensive app in this comparison. Five other Jira Cloud apps offer timesheet approvals for $0.80 to $2.50 per user. This guide compares them on price and on how approvals work. We make one of them, Timesheet Management PRO.`

h2 `At a glance`. `.compare-table` with four columns. Header cells: blank, `Per user per month, 11 to 100 users`, `Up to 10 users`, `Approvals`. Do not apply the tinted second column here (add a modifier class such as `.compare-table.plain`).

| App | Per user per month | Up to 10 users | Approvals |
|---|---|---|---|
| Timesheets by Tempo | $5.99 | $10 per month | One reviewer per timesheet, picked by the submitter |
| Timesheet Management PRO | $0.80 | Free | Space lead, specific users or groups, or team leads. Approvers can forward a week or name an alternate |
| Clockwork Pro | $1.30 | Free | Per user per period. A selected user or the team manager approves |
| TeamBoard TimePlanner | $1.75 | Free | Approve, reject with a comment, or approve in bulk. The submitter picks the approver |
| WorklogPRO | $2.00 | Free | Set per project, with bulk approve |
| ActivityTimeline | $2.50 | $10 per month | Approve or unapprove. No reject action |

h2 `Timesheet Management PRO`
`PRO writes Jira's own worklogs with the user as the author, and runs on Atlassian's Forge platform. Approvals can follow a team hierarchy: every lead of a team can approve, and a team with no active lead passes its timesheets up to the parent team. Approvers can forward a week or name an alternate. It has no mobile app and no calendar, Slack or IDE integrations.`
`Choose it if you want the lowest price in this list, or approvals that follow your team structure.`

h2 `Clockwork Pro`
`Clockwork Pro, from HeroCoders, is built around automatic time tracking: it starts and stops the clock as work items move through workflow statuses. It added timesheet approvals in May 2026. Worklogs sync to Jira.`
`Choose it if you want time recorded from status changes instead of typed in.`

h2 `TeamBoard TimePlanner`
`TeamBoard TimePlanner, from DevSamurai, combines resource planning with timesheets. Users submit a timesheet and pick the approver from a list. Approvers can approve, reject with a comment, or approve in bulk.`
`Choose it if you want capacity planning and timesheets in one app.`

h2 `WorklogPRO`
`WorklogPRO, from The Starware, is built on Forge, so its data stays in Atlassian's cloud. Approvals are set at project level and can be approved in bulk.`
`Choose it if you want approvals organized by project.`

h2 `ActivityTimeline`
`ActivityTimeline, from Reliex, is a resource planning tool that includes team timesheets and approvals. Approvers can approve or unapprove a timesheet, and its documentation says there is no reject action. Sites with up to 10 users pay $10 a month.`
`Choose it if resource planning is the main need and timesheets come second.`

h2 `When Tempo is still the right choice` (ul)
- `You need a mobile app for logging time.`
- `You want time suggested from your calendar, Slack or IDE.`
- `You already use other Tempo apps and want them connected.`

h2 `How to choose` (ol)
1. `Decide who must approve time. If one manager per team is enough, every app here works. If approvals need to follow a team hierarchy or have a backup approver, check that first.`
2. `Decide where time data should live. Apps that write Jira's own worklogs keep the hours visible to Jira reports and JQL.`
3. `Price it at your real user count. Marketplace apps charge for every Jira user on the site, so a small difference per user adds up.`

CTA (`data-cta="article"`, PRO_LISTING): `Try PRO free on the Atlassian Marketplace`
Below it, `.about-body`: `Want the detail on one pair? See [PRO compared with Tempo Timesheets](/timesheet-management/vs-tempo/).`
`.footnote`: `Prices are Atlassian Marketplace list prices in US dollars, checked on 29 November 2026. Feature notes come from each vendor's public documentation, read in October 2026. Product names are trademarks of their owners. RLC Digital makes Timesheet Management PRO and is not affiliated with the other vendors.`

#### A3
- title: `How to capitalize software development time from Jira | RLC Digital`
- meta description: `Capitalize software development time from Jira: classify work items, measure the time, apply cost rates and close the month. With Timesheet Management PRO.`
- h1: `How to capitalize software development time from Jira`
- lead: `To capitalize software development time from Jira you need three things: a field that marks each work item as capitalizable or not, a measure of the time spent on those work items, and a cost rate that turns the time into money. Finance records the capitalizable cost as an asset (CAPEX) and expenses the rest (OPEX). This guide covers each step and shows how Timesheet Management PRO produces the monthly figures inside Jira.`

h2 `Why finance asks for this`
`Accounting standards such as ASC 350-40 under US GAAP and IAS 38 under IFRS let a company record some of the cost of building software as an asset. The rest is expensed. Which work qualifies is a decision for your finance team and auditors. Engineering supplies the evidence: what was worked on, for how long, and at what cost.`

h2 `Step 1: classify the work`
`Pick one Jira field that says whether a work item is capitalizable, and agree its values with finance. In PRO, an admin picks that field and maps each of its values to capitalizable or not.`

h2 `Step 2: measure the time`
`There are two ways to measure, and PRO supports both.` (ul)
- `Status time: how long each work item sat in the statuses you count, such as In Progress. Nobody fills in a timesheet.`
- `Approved timesheets: only the hours that users logged and an approver signed off.`
`PRO's audit pack puts the two side by side for each month, so finance can see how far they differ.`

h2 `Step 3: price the time`
`Set an hourly cost rate by team role or by user, with a default for everyone else. PRO applies the rate in force on the first day of the month, and can add a burden percent for payroll taxes and benefits.`

h2 `Step 4: close the month`
`Finance needs a figure that does not move after it is booked. In PRO, an admin closes a past month and its figures are frozen. A later change in Jira shows as a difference and does not rewrite the month. Reopening a month needs a reason.`

h2 `Step 5: give finance the evidence`
`Export the audit pack: one Excel file with the monthly figures, the classification each month used, the cost rates, and a change log of every settings change, close and reopen.`

h2 `Meetings and other time that cannot be capitalized`
`Part of the time on a capitalizable work item goes to meetings and planning. PRO has a non-capitalizable share, from 0 to 100 percent, that reports this part as expensed. Set it from a documented time study.`

h2 `Common questions`
- `Does Jira have a capitalization report?` / `No. Jira holds the status history and the worklogs, but it has no report that classifies, prices and freezes them by month.`
- `Do developers have to log time?` / `Not on the status time basis. It uses the time work items spent in the statuses you count.`
- `What does it cost?` / `Capitalization is part of Timesheet Management PRO, which is free for sites with up to 10 users. A site with 100 users pays $800 a year at the Atlassian Marketplace list price.`

`.footnote`: `This guide explains how to gather the figures. It is not accounting advice.`
CTA (`data-cta="article"`, PRO_LISTING): `Try PRO free on the Atlassian Marketplace`

#### A4
- title: `Free time tracking for Jira Cloud, up to 10 users | RLC Digital`
- meta description: `Three free ways to track time on a Jira Cloud site with up to 10 users: Jira's built-in tracking, Timesheet Management LITE, and PRO with approvals at no cost.`
- h1: `Free time tracking for Jira Cloud teams of up to 10 users`
- lead: `A Jira Cloud site with up to 10 users can track time for free in three ways: Jira's built-in time tracking, a free Marketplace app such as Timesheet Management LITE, or a paid app that costs nothing at that size. Timesheet Management PRO is one of those. Sites with up to 10 users get weekly timesheet approvals at no cost.`

h2 `Option 1: Jira's built-in time tracking`
`Time tracking is part of Jira Cloud. Users log work on a work item, and Jira adds up the time spent and the time remaining. It has no weekly timesheet, no calendar view and no approval step.`

h2 `Option 2: Timesheet Management LITE`
`LITE is a free Marketplace app. It adds:` (ul)
- `A Calendar: a week grid where a user clicks a day to log time.`
- `A weekly Report with saved filters and export to CSV and Excel.`
- `Its own Log work action and Work log tab on every work item.`
- `An optional rule that blocks time logged after a work item was resolved.`
`The hours are Jira's own worklogs, logged as the user.`

h2 `Option 3: Timesheet Management PRO, free up to 10 users`
`PRO has everything in LITE and adds weekly submit, approve and lock, a Teams page, a time in status report and a capitalization report. It is free while the site has 10 users or fewer. From 11 users it is paid for every user, at $0.80 per user per month for 11 to 100 users.`

h2 `What other apps charge at this size`
`Most Jira time tracking apps on the Marketplace are free for up to 10 users. Timesheets by Tempo and ActivityTimeline charge a flat $10 a month. At this size most options cost the same, so compare what each one does.`

h2 `Which one to pick` (ul)
- `Jira's built-in tracking, if you only need totals per work item.`
- `LITE, if you want a calendar and a weekly timesheet with export.`
- `PRO, if anyone needs to approve time.`
`Install LITE or PRO, not both. Jira allows one time tracking provider per site.`

h2 `Common questions`
- `Is Jira time tracking free?` / `Yes. It is part of Jira Cloud.`
- `What happens when my site reaches 11 users?` / `LITE stays free. PRO becomes paid for every user on the site.`
- `Can I move from LITE to PRO later?` / `Yes. Both write Jira's own worklogs, so the time already logged stays where it is.`

Two CTAs side by side: `Get LITE on the Atlassian Marketplace` (`data-cta="article"`, LITE_LISTING) and `Try PRO free on the Atlassian Marketplace` (`data-cta="article"`, PRO_LISTING).
`.footnote`: `Prices are Atlassian Marketplace list prices in US dollars, checked on 29 November 2026.`

### Manifest changes
None (static site on GitHub Pages).

### Module/component breakdown
- `timesheet-management/guides/index.html`: guides index with four cards.
- `timesheet-management/guides/<slug>/index.html` x4: the articles.
- `styles.css`: `.article` (720px reading column), `.article-meta`, `.article-lead`, article h2, h3, p, ul and ol spacing, `.guide-card` list, `.compare-table.plain`. Existing tokens only, no new colours or fonts.
- `index.html`, `timesheet-management/index.html`, `timesheet-management/vs-tempo/index.html`: add `<li><a href="/timesheet-management/guides/">Guides</a></li>` to the header nav. Nothing else on these pages.
- `sitemap.xml`: five new URLs, `lastmod` 2026-11-29, priority 0.7 (index 0.6).

### Task list for builder/implementer (round 13)
1. [ ] Fetch `https://marketplace.atlassian.com/rest/2/addons/{key}/pricing/cloud/live` for PRO (`com.rlcdigital.timesheet-management-pro`), Tempo (`is.origo.jira.tempo-plugin`), Clockwork Pro (`clockwork-cloud`), and the keys of TeamBoard TimePlanner (listing 1224927), WorklogPRO and ActivityTimeline (listing 1220860). Check each price in A1 to A4 against it: the 11 to 100 monthly per-user rate, the up to 10 users price, and PRO's $800 yearly at 100 users. If any differs, stop and report. Do not edit the numbers yourself.
2. [ ] Confirm the LITE listing is free at every user tier. If not, stop and report.
3. [ ] Add the CSS and build the index and the four articles from the copy above, with the head tags and JSON-LD.
4. [ ] Add the Guides nav link to the three existing pages and the five sitemap entries.
5. [ ] Check locally with `python3 -m http.server`: every new page at 375px (no horizontal scroll, table readable) and 1280px with a screenshot of each looked at; every internal link resolves; each `data-cta` link keeps `?gclid=test1`; JSON-LD parses as JSON; no em or en dash and no "person" or "people" in any new page.
6. [ ] Commit as RLC Digital, push `main`, confirm all five URLs return 200 on www.rlc.digital.

### Acceptance criteria (round 13)
- The five URLs are live with the copy word for word.
- Header nav on every page shows Home, Timesheet Management, Guides.
- A1, A3 and A4 carry Article and FAQPage JSON-LD; A2 carries Article only.
- No horizontal scroll at 375px on any new page; existing pages look unchanged apart from the nav link.

### Open questions / risks (round 13)
- A2 names five competitors. Feature notes are from vendor docs read on 2026-10-17 and were not re-read today; prices are rechecked in task 1. Clockwork's "May 2026" approvals date is from the October research.
- A2 and A4 carry a dated price footnote. The owner removed the footnote from vs-tempo in round 5; architect recommends keeping it here because the articles quote five vendors' prices.
- The approver choices are written as three (space lead, specific users or groups, team leads) to match vs-tempo. The app also has a per-space approvers mode.
- A3 names ASC 350-40 and IAS 38 only as the standards finance works from, and says the guide is not accounting advice.
- A4 says LITE is free at any size; task 2 checks it.
- Existing `index.html` copy contains em dashes ("LITE — free forever"). Not in this round.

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
