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

## Round 22: new clip for "Log the week in one place" on the PRO page (owner request, 2026-12-23)

Status: complete
Architect: Fable 5.2, 2026-12-23
Known flaw the owner accepted: the clip's first frame shows Tuesday's column shaded by a hover.

### Goal
The owner wants this section's clip to show the dialog and the result on the calendar. The architect recorded a new clip on the demo site (week of Dec 13, 2026). It replaces the figure on the PRO page only. The two articles that use `/assets/articles/log-a-week-of-time-in-jira/log-week.gif` keep it.

Owner rule from this round: no clip shows the app's top-level tab row (Timesheet, Time in status, Teams, Capitalization, Planning, Settings).

### Data contracts
```text
Copy (do not edit the images):
  (second take, owner asked for a tighter recording: no Recent Work Items panel, so no click on Fill from status)
  /private/tmp/claude-502/s/504040067607/scratchpad/clip3/log-week.gif  ->  assets/pro/log-week.gif   (1200 x 616, overwrite)
  /private/tmp/claude-502/s/504040067607/scratchpad/clip3/log-week.png  ->  assets/pro/log-week.png   (1200 x 616, the result frame, overwrite)

timesheet-management/pro/index.html, section #log, the existing <figure class="article-figure">:
  <source srcset>  /assets/pro/log-week.png
  <img src>        /assets/pro/log-week.gif   width="1200" height="616"
  alt:      The Calendar in Timesheet Management PRO, Monday December 14 to Friday December 18, 2026. The Log time from status history dialog opens and proposes five worklogs for one work item, each from 1:00 PM to 5:00 PM. The user clicks Create 5 worklogs, and the five entries appear on the calendar with a week total of 27 hours.
  caption:  Fill from status proposes time from each work item's status history. The user creates the rows, and they appear on the calendar.
Nothing else in the section changes.
```

### Task list for builder/implementer
1. [x] Copy the two files and update the figure.
2. [x] Build and check the section at 375px and 1280px. Do not commit or push.
3. [x] Second take: overwrite the two files from `clip3`, set height 616 and the new alt. Build and check again. Do not commit or push.

### Acceptance criteria
- The PRO page's #log figure plays the new clip, 720px wide at most, with no horizontal overflow at 375px.
- With reduced motion, the still shows.
- The two articles still reference the old clip.

### Copy check
Alt text and caption checked with the `ai-writing-signs` rules on 2026-12-23: no signs.

### Open questions / risks
- On the demo site the calendar did not refresh by itself after the dialog created the worklogs. The last frame was captured after changing week and back. The owner knows.

## Round 21: PRO video on the PRO page (owner go-ahead, 2026-12-23)

Status: complete (built and published 2026-12-23 on the owner's go-ahead)
Architect: Fable 5.2, 2026-12-23

Changed after the first build, on the owner's go-ahead: the play button sits at `top: 82%`, below the thumbnail's wording, and `video.js` leaves modifier clicks and non-main-button clicks to the browser. Known limit: at 320px wide the button overlaps the thumbnail's label row by about 3px.

### Goal
Show the owner's PRO video (YouTube id `3piOmBYcWUg`, "Timesheet Management PRO", RLC Digital channel, 109 seconds, public, embeddable, published 2026-11-19) on the PRO page without loading YouTube's player until a visitor presses play.

### Data contracts
#### Placement and markup (`timesheet-management/pro/index.html`)
```text
A new <section id="video"> directly after the hero and before <section id="log">. No h2 (the page keeps ten h2).
It is not a jump-link target. Backgrounds still alternate down the page: re-assign `section-alt` on later sections as needed.

Inside .container:
  <figure class="video-figure">
    <a class="video-facade" href="https://www.youtube.com/watch?v=3piOmBYcWUg"
       data-video-id="3piOmBYcWUg" aria-label="Play video: Timesheet Management PRO">
      <img src="/assets/pro/video-thumbnail.<ext>" alt="" width=".." height=".." loading="lazy">
      <span class="video-play" aria-hidden="true"></span>     (a CSS play button, no icon font, no new image)
    </a>
    <figcaption>Timesheet Management PRO in under two minutes.</figcaption>
  </figure>
The link has no target attribute and no data-cta.
```

#### Behaviour (`video.js`, new file at the repo root, loaded with `defer` on this page only)
```text
On click of a.video-facade (and on Enter, which a link gives for free): prevent the navigation and replace the link with
  <iframe src="https://www.youtube-nocookie.com/embed/3piOmBYcWUg?autoplay=1&rel=0"
          title="Timesheet Management PRO" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen loading="lazy"></iframe>
sized to the same 16:9 box, then move focus to the iframe.
Without JavaScript the link opens the video on YouTube.
Before the click the page makes no request to any youtube.com, youtube-nocookie.com, ytimg.com or google.com video host.
If window.gtag exists, send one event on play: gtag('event', 'video_play', { video_title: 'Timesheet Management PRO' }).
No other tracking, no cookies, no storage.
```

#### Thumbnail
```text
Source:  /Users/derricklim/Developer/Jira/marketing/pro-marketplace-assets/video/youtube-thumbnail.png (read-only, in the workspace repo)
Copy to: assets/pro/video-thumbnail.<ext> in this repo. If the PNG is over 250 KB, save a JPEG at about 1280px wide instead.
Report the final format, pixel size and file size.
```

#### Style (`styles.css`)
```text
.video-figure: max-width 720px, centred, same vertical margins as the page's other figures.
.video-facade: a 16:9 box (aspect-ratio), image covers it, rounded corners matching .article-figure images,
               a centred round play button that reads clearly on the thumbnail, visible focus outline on the link.
figcaption: styled like .article-figure figcaption.
New rules must not match anything on other pages.
```

#### Structured data (second JSON-LD block on the PRO page)
```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Timesheet Management PRO",
  "description": "Timesheets and weekly approvals inside Jira Cloud. Approvals follow your teams and approved weeks lock. Every entry stays a Jira worklog.",
  "thumbnailUrl": "https://www.rlc.digital/assets/pro/video-thumbnail.<ext>",
  "uploadDate": "2026-11-19T00:27:24-08:00",
  "duration": "PT1M49S",
  "embedUrl": "https://www.youtube-nocookie.com/embed/3piOmBYcWUg"
}
```

### Manifest changes
None.

### Module/component breakdown
- `timesheet-management/pro/index.html`: the section, the script tag, the JSON-LD block.
- `video.js`: click-to-load.
- `styles.css`: the block's styles.
- `assets/pro/video-thumbnail.<ext>`: the thumbnail.

### Task list for builder/implementer
1. [x] Thumbnail, section, styles.
2. [x] `video.js` and the JSON-LD block.
3. [x] Build and check at 375px and 1280px: before click, after click, keyboard, and with JavaScript off.
4. [x] Do not commit or push. Report with screenshots.

### Acceptance criteria
- Before any click, the page's network log has no request to a YouTube or ytimg host.
- After a click, the iframe loads from `www.youtube-nocookie.com` in the same box, with no layout jump.
- With JavaScript off, the link goes to the YouTube watch page.
- The link is reachable by keyboard and has a visible focus outline.
- The page still has one h1, ten h2, two Marketplace buttons and eight jump links, alternating backgrounds, and no horizontal overflow.
- Both JSON-LD blocks parse as JSON.
- No em dash, no en dash, no "person" or "people". LITE is not named.

### Copy check
New visible copy is one caption and one label. Checked with the `ai-writing-signs` skill rules on 2026-12-23: no signs.

### Open questions / risks
- The architect has not watched the video. If the thumbnail shows wording that is out of date, stop and report.
- The video shows the product as it was on 2026-11-19.

## Round 20: on-page SEO fixes from the 2026-12-23 audit (owner go-ahead, 2026-12-23)

Status: complete (built and published 2026-12-23 on the owner's go-ahead)
Architect: Fable 5.2, 2026-12-23

### Goal
The audit (workspace repo, `marketing/seo/seo-audit-2026-12-23.md`) found that one page links to the PRO page, three articles have one inbound link, and several titles and descriptions are too long. Fix those. Article h1 text stays as Round 17 set it.

### Data contracts
#### Titles and descriptions (verbatim; a description goes in every place the page repeats it: meta, og, twitter, JSON-LD)
```text
timesheet-management/pro/index.html   <title> and og/twitter title:
  Timesheet Management PRO: Jira Timesheet Approvals | RLC Digital

articles index page   <title>:        Jira time tracking and timesheet guides | RLC Digital
articles index page   description:    Guides to logging time, approving timesheets, locking periods, reporting and capitalization in Jira Cloud, from the makers of Timesheet Management.
  (the visible h1 "Articles" does not change)

timesheet-management/vs-tempo/index.html   description:
  Compare Timesheet Management PRO with Timesheets by Tempo on price, where worklogs live and approvals. PRO is free for sites with up to 10 users.

_articles front matter, `description:` only (keep the quotes; change nothing else in front matter, and do not touch `modified`):
  approve-timesheets-in-jira:                    What a timesheet approval is, who should approve, a weekly rhythm that holds up, and how to submit, approve and lock a week in Jira Cloud.
  capitalize-software-development-time-jira:     What software capitalization is, which work usually qualifies, how to measure the time from Jira, and how to close the month.
  free-clockwork-alternatives:                   Clockwork Lite and Pro are free up to 10 users and paid above. Two Jira Cloud time tracking options stay free at any size. We compare price and features.
  free-jira-time-tracking:                       A Jira Cloud site with up to 10 users can track time for free. We compare Jira's own tracking, LITE, PRO and four other apps, and what changes at 11 users.
  jira-time-tracking-report-by-user:             What a time report by user has to show, who can see another user's time, and how to build one in Jira Cloud with JQL and its limits.
  lock-timesheet-period-in-jira:                 Why timesheet periods close, what a period lock should stop, when to lock by hand or on a rule, and what Jira Cloud can and cannot do on its own.
  log-a-week-of-time-in-jira:                    Why time logged at the end of the week drifts, four ways to capture time, habits that keep a week accurate, and what Jira Cloud can do on its own.
  stop-time-logging-on-resolved-jira-work-items: What time logged after a work item was resolved costs, blocking by status or by date, what Jira Cloud can do on its own, and how to find late entries.
  tempo-timesheets-alternatives:                 Timesheets by Tempo against five Jira Cloud apps with timesheet approvals: list prices for 11 to 100 users, what up to 10 users pay, and who approves what.
```

#### New internal links
```text
_layouts/article.html, `cta: pro` block: add inside the same .lite-cta div, after the Marketplace button:
  <a href="/timesheet-management/pro/" class="btn btn-secondary">See what PRO does</a>
  (the existing two-button gap rule in styles.css then applies; no new CSS expected)

index.html (home), products section: next to the existing "See Timesheet Management" button (line ~89), add:
  <a href="/timesheet-management/pro/" class="btn btn-secondary">See what PRO does</a>
  Give the two buttons the same gap as elsewhere. If they do not sit inside a .lite-cta div, stop and report the markup instead of inventing CSS.

timesheet-management/vs-tempo/index.html, final CTA section: after the Marketplace button, add the same "See what PRO does" link.

timesheet-management/pro/index.html: one line at the end of each of these sections, as <p class="about-body"> holding a single link:
  #log             <a href="/articles/log-a-week-of-time-in-jira/">Read the guide to weekly time logging in Jira.</a>
  #approve         <a href="/articles/approve-timesheets-in-jira/">Read the guide to timesheet approvals in Jira.</a>
  #lock            <a href="/articles/lock-timesheet-period-in-jira/">Read the guide to closing timesheet periods in Jira.</a>
  #capitalization  <a href="/articles/capitalize-software-development-time-jira/">Read the engineering guide to software capitalization in Jira.</a>
  #reports         <a href="/articles/jira-time-tracking-report-by-user/">Read the guide to time reports by user in Jira.</a>
```

#### Related articles rotation (`_layouts/article.html`)
```text
Today: the three newest articles of the same topic. Older articles get almost no inbound links.
New:   order the same-topic articles by date (newest first), find the current article's position, and show the next
       three after it, wrapping round to the start. Every article then shows three others and is shown by three.
       Same markup and classes. With fewer than four articles in a topic, show all the others.
```

### Manifest changes
None. `sitemap.xml`: no change.

### Module/component breakdown
- `_layouts/article.html`: PRO link in the closing block, related rotation.
- `_articles/*.md`: nine descriptions.
- `index.html`, `articles/` index page, `timesheet-management/vs-tempo/index.html`, `timesheet-management/pro/index.html`: titles, descriptions, links as above.

### Task list for builder/implementer
1. [x] Titles and descriptions.
2. [x] New internal links.
3. [x] Related rotation.
4. [x] Build, then check the pages named below at 375px and 1280px.
5. [x] Do not commit or push. Report with the inbound-link count for every sitemap page.

### Acceptance criteria
- Every description on the site is 160 characters or fewer, and the PRO title is 64.
- `/timesheet-management/pro/` is linked from the home page, vs-tempo, the overview and all nine articles.
- Every article is linked from at least four other pages (articles index plus three related lists).
- Each article shows three related articles, never itself.
- No em dash, no en dash, no "person" or "people" in any changed text. The PRO page still does not name LITE.
- Two-button blocks have a visible gap at 375px and 1280px. No horizontal overflow.

### Copy check
Checked with the `ai-writing-signs` skill on 2026-12-23 (Wikipedia revision 1392949432): no new signs. The descriptions are the existing ones, shortened.

### Open questions / risks
- The audit also flagged that six article h1s ("The guide to...") drop the search phrase the title uses. Not changed: Round 17 chose those h1s. Owner decision if it should change.
- The home page still targets consulting in its title and h1. Not changed: what the home page sells is an owner decision.

## Round 19: teams, planning and capitalization on the PRO page (owner request, 2026-12-23)

Status: complete (built and published 2026-12-23 on the owner's go-ahead)
Architect: Fable 5.2, 2026-12-23

### Goal
The PRO page names capitalization in one bullet and says nothing about the team chart or planning, though the overview page lists all three. Add one short section for each. Facts come from the PRO guides (Teams, Planning, Reports, Settings) in the workspace repo.

### Data contracts
#### New sections in `timesheet-management/pro/index.html` (copy verbatim)
```text
Insert after SECTION id="lock" and before SECTION id="reports", in this order.
Section backgrounds keep alternating by position down the whole page; move `section-alt` on later sections as needed.

SECTION id="chart"   h2: Teams on one chart                        [accent-blue]
  li: See every team on the site on one chart, with each team under its parent.
  li: Each team has members and one or more leads. Leads can edit the teams they lead.
  li: Change many teams at once by importing a file.

SECTION id="planning"   h2: Plan work against capacity             [accent-blue]
  li: Compare the hours each user logged with their capacity, week by week.
  li: Capacity is the site's weekly hours minus holidays and time off.
  li: For a sprint or a week of a board, see each user's assigned work beside their capacity.
  li: Plan work items by user and day, then publish the assignee and dates to Jira.

SECTION id="capitalization"   h2: Capitalize time for the monthly close   [accent-blue]
  li: The report splits each month's time into CAPEX and OPEX by rules an admin sets, and shows the cost.
  li: Base it on approved timesheets, or on the time work items spent in each status.
  li: A dashboard shows capitalized and expensed time and cost, month by month.
  li: Close a month to freeze its figures.
  figure: close-month (copy the <figure class="article-figure"> block whole from _articles/capitalize-software-development-time-jira.md)
```

#### Jump links (owner go-ahead, 2026-12-23; chosen over tabs so every section stays visible and no script is needed)
```text
Where:   inside the hero, directly under the Marketplace button.
Markup:  <nav class="jump-links" aria-label="On this page"> holding plain <a href="#id"> links. No data-cta, no script.
Links, in order (label -> target):
  Log time -> #log
  Approvals -> #approve
  Lock weeks -> #lock
  Teams -> #chart
  Planning -> #planning
  Capitalization -> #capitalization
  Reports -> #reports
  Your data -> #data
Style:   small text links in the site's existing link colour, centred, wrapping onto more lines on narrow screens with
         a visible gap between links (each link at least 24px tall for touch). Visible focus style as on other links.
Offset:  each target section gets scroll-margin-top equal to the sticky header's height, so the h2 is not hidden under
         the header after a jump. Scope the CSS to this page's sections or to a class; do not change other pages.
```

#### Changed line in SECTION id="reports"
```text
old li: Report on time in status, capitalization (CAPEX and OPEX) and billable time.
new li: Report on time in status and on billable time.
```

### Manifest changes
None. `sitemap.xml`: set this page's lastmod to the build date.

### Module/component breakdown
- `timesheet-management/pro/index.html`: three new sections, one changed line.
- `sitemap.xml`: lastmod.

### Task list for builder/implementer
1. [x] Add the three sections and change the reports line.
2. [x] Copy the close-month figure block.
3. [x] Build, then check at 375px and 1280px: alternation, no overflow, figure at 720px max.
4. [x] Do not commit or push. Report with a screenshot of each width.

### Acceptance criteria
- One h1, ten h2, two Marketplace buttons.
- Eight jump links under the top button. Each one scrolls to its section with the h2 fully visible below the header, at 375px and 1280px.
- No em dash, no en dash, no "person" or "people", LITE not named.
- No two adjacent sections share a background.

### Copy check
Checked with the `ai-writing-signs` skill on 2026-12-23: no signs found.

### Open questions / risks
- No clip exists for the team chart or planning. Those two sections are text only until one is recorded.
- The page grows to ten sections. If it reads long, the planning section is the first to cut.

## Round 18: PRO pitch page for paid search clicks (owner request, 2026-12-23)

Status: complete (built and published 2026-12-23 on the owner's go-ahead; a 16px gap rule for two-button `.lite-cta` blocks was added in the same round)
Architect: Fable 5.2, 2026-12-23

### Goal
A page about PRO only, at `/timesheet-management/pro/`, that a Google Ads click can land on. The overview page at `/timesheet-management/` covers LITE and PRO and shows LITE first, so it stays as it is. Reasons for a page on this domain: Google disapproved the business name on ads that land on the Marketplace listing ("Business Information - Name Prominence"), and this site already carries GA4 and passes the landing query string on to Marketplace links.

### Data contracts
#### Page address and head
```text
File:       timesheet-management/pro/index.html   (static HTML, same pattern as timesheet-management/vs-tempo/index.html)
Canonical:  https://www.rlc.digital/timesheet-management/pro/
<title>:    Timesheet Management PRO: Timesheets and Approvals for Jira | RLC Digital
Description (meta, og, twitter, JSON-LD): Timesheets and weekly approvals inside Jira Cloud. Approvals follow your teams and approved weeks lock. Every entry stays a Jira worklog.
JSON-LD:    SoftwareApplication, name "Timesheet Management PRO", same fields as the overview page, one Offer with the description
            "Free for sites with up to 10 users. $0.80 per user per month for 11 to 100 users."
Scripts:    the gtag.js tag and /analytics.js, exactly as on the vs-tempo page
Header/footer/nav: copied from the vs-tempo page. No nav item is added for this page. No aria-current on any nav link.
```

#### Marketplace links
```text
href:      https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro
data-cta:  "hero" (top button), "footer" (last button)
No target="_blank". analytics.js appends the landing query string (gclid, utm_*) to every a[data-cta]; do not add tags by hand.
```

#### Page copy (use verbatim; each block is one <section>, alternating plain and class="section-alt", starting plain after the hero)
```text
HERO (class="hero")
  h1:      Timesheets and weekly approvals, inside Jira Cloud
  subhead: Users log time, submit the week and get it approved without leaving Jira. Every entry stays a Jira worklog under the user who logged it.
  button:  Get PRO on the Atlassian Marketplace            [btn btn-primary, data-cta="hero"]

SECTION id="log"   h2: Log the week in one place
  p (about-body): Log time on a weekly calendar. Click a day, or drag a work item onto it. PRO can also log from a timer or from the time a work item spent in a status.
  figure: log-week (from _articles/log-a-week-of-time-in-jira.md)

SECTION id="approve"   h2: Submit and approve each week        [accent-blue]
  li: Users submit each week. An approver approves it, rejects it with a reason or forwards it to another user.
  li: PRO keeps a copy of the worklogs as they were approved.
  li: If approved time is later edited or deleted in Jira, the week goes back for approval.
  figure: submit-approve (from _articles/approve-timesheets-in-jira.md)

SECTION id="teams"   h2: Approvals that follow your teams          [accent-blue]
  li: An admin chooses who approves: the space lead, specific users or groups, an approver for each space, or team leads.
  li: A team can have several leads, so one absence does not block the week.
  li: If a team has no active lead, its timesheets go to the parent team's leads.
  li: An approver who is away can forward a week, or name an alternate when approvals are routed by space.

SECTION id="lock"   h2: Lock weeks once they are approved          [accent-blue]
  p (about-body): An admin can lock a past week, or PRO can lock it on a chosen weekday once all its submitted time is approved. Only a Timesheet Management admin can unlock it.
  figure: lock-week (from _articles/lock-timesheet-period-in-jira.md)

SECTION id="reports"   h2: Reports from the same worklogs           [accent-blue]
  li: See a week of time by user and work item, and export it to CSV or Excel.
  li: Report on time in status, capitalization (CAPEX and OPEX) and billable time.
  figure: report-by-user (from _articles/jira-time-tracking-report-by-user.md)

SECTION id="data"   h2: Your data stays in Jira                     [accent-blue]
  li: Time is kept as Jira's own worklogs, with each user as the author.
  li: PRO runs on Atlassian's Forge platform, and timesheet data never leaves Atlassian.
  li: Once a Jira admin makes PRO the site's time tracking provider, it replaces Jira's Log work action and Work log tab.
  p (about-body): <a href="/timesheet-management/vs-tempo/">See PRO beside Tempo Timesheets.</a>

SECTION id="cta"   h2: Try it on your own Jira site
  p (contact-body): Sites with up to 10 users pay nothing. From 11 users, the list price is $0.80 per user per month for up to 100 users.
  button: Get PRO on the Atlassian Marketplace            [btn btn-primary, data-cta="footer"]
```

#### Figures
```html
<!-- Copy each <figure class="article-figure"> block whole from the named article: same src, srcset, alt, width, height, figcaption.
     No new image files. Keep loading="lazy" on every one. -->
```

### Manifest changes
None. Other files that change:
```text
sitemap.xml                       add https://www.rlc.digital/timesheet-management/pro/  lastmod 2026-12-23, monthly, priority 0.8
timesheet-management/index.html   in section id="pro", after the Marketplace button, add a second link inside the same .lite-cta div:
                                  <a href="/timesheet-management/pro/" class="btn btn-secondary">See what PRO does</a>
styles.css                        only if a figure needs a width rule outside the article layout; reuse .article-figure first
```

### Module/component breakdown
- `timesheet-management/pro/index.html`: the new page.
- `sitemap.xml`: one new entry.
- `timesheet-management/index.html`: one new link to the page.

### Task list for builder/implementer
1. [x] Create `timesheet-management/pro/index.html` from the vs-tempo page's shell (head, header, footer) with the head values and copy above.
2. [x] Copy the four figure blocks from the named articles.
3. [x] Add the sitemap entry and the "See what PRO does" link.
4. [x] `bundle exec jekyll build`, open `_site/timesheet-management/pro/index.html` through a local server, and check it at 375px and 1280px wide.
5. [x] Open the local page with `?utm_source=google&utm_medium=cpc&utm_campaign=relaunch-q1&gclid=test` and confirm both buttons carry that query string.
6. [x] Do not commit or push. Report back with a screenshot of each width.

### Acceptance criteria
- The page has one h1, seven h2 and two Marketplace buttons, the first above the first h2.
- The page text has no em dash, no en dash, and never the word "person" or "people".
- LITE is not named anywhere on the page.
- With a query string on the page address, both buttons' href end with that query string. With none, both carry `utm_source=rlc.digital&utm_medium=referral&utm_campaign=pro`.
- "RLC Digital" shows in the header on every width.
- `/timesheet-management/` and `/timesheet-management/vs-tempo/` are unchanged apart from the one new link.

### Copy check
Copy checked with the `ai-writing-signs` skill on 2026-12-23 against Wikipedia revision 1392949432: weak signs only (repeated groups of three). One heading and the description were reworded for it. Any later copy change goes through the same check before build (owner, 2026-12-23).

### Open questions / risks
- Not verified that a page on this domain clears Google's business name and logo checks. It is the kind of page that check looks for; the result is known only after Google reviews the ads.
- The ads keep pointing at the Marketplace listing until the owner says to switch them. Changing the final URL in Google Ads is its own step and sends the four ads back through review.
- One more click sits between the ad and the install button. Compare installs per click before and after if the ads are switched.
- The figures were recorded for articles. If one reads poorly at page width, stop and report; do not re-record.

## Round 17: articles rewritten as guides that teach first and show PRO last (owner request, 2026-12-07 and 2026-12-08)

Status: in-progress (pilot published 2026-12-08; rewritten shorter with an italic scenario lead and republished the same day at cc8d920, about 1,850 words; outlines for the other eight are written below and wait for the owner's approval)
Architect: Fable 5.2, 2026-12-08
Owner changes, 2026-12-08: 'This article covers' list removed (duplicated 'On this page'); `preview_image` added; one Hatica sentence cut. Review fixes, same day (038d124): the Tempo sentence now says costs do not move "automatically" and that Tempo's page lists ways to do it; two table cells reworded so they hold under both the current rules and ASU 2025-06.
Later the same day, on the owner's word (commits ec760e8, 80e73d1, b5c4383, 278d6a0, fcb1cd3): heading "Jira apps with financial accounts"; "Capitalization option"; the "How PRO differs from the tools above" table (four rows after review); a Jira-alone recipe with its limits under "Jira on its own"; the worked example "From hours to a number"; the approval date and unclassified work sentences; the fourth common question is now "What if a work item is only partly capitalizable?". The pilot outline below is the original plan and is not kept in step with these; the article file is the reference for the other eight. Review finding to carry forward: PRO counts unassigned status time by default (code), so no article may say status time counts only assigned time by default; the PRO guide's Settings page reads the other way and needs a check.

### Goal
Today all nine articles open on the app. The owner wants them to read like a vendor guide that earns the product mention: "Talk about industry and best practice, competitors, then dive into how pro can do what it needs", "the articles are specific to the app from the start", model: https://www.tempo.io/guides/prod-dev-capacity-planning (shape only, no text reused). The app is shown with animated GIFs, not video or still screenshots. All nine end on PRO ("pro only").

### Approaches considered
1. One pilot article in the new shape, owner approves it, then the other eight follow the same contract. Chosen: the shape is a taste decision and one article is cheap to redo.
2. All nine at once. Rejected, nine rewrites to redo if the shape is wrong.
3. Keep the nine how-to articles and add new guide articles beside them. Rejected, the owner asked for the existing articles to change.

### Article shape (contract for all nine)
Order is fixed. Section titles are written per article.

| # | Part | Rule |
|---|---|---|
| 1 | Lead | Two or three short paragraphs. Opens on a scenario a reader has lived, then a plain definition of the practice. No product, no app name. No invented numbers or statistics |
| 2 | `takeaways` | Three bullets in front matter. About the practice. None names PRO |
| 3 | Teaching sections | 3 to 4 `h2` sections, product-neutral: the practice, the rules that govern it, the methods compared with a verdict on each. At least one table and one numbered process across them. At least one outside source linked (standard setter, Atlassian documentation). Include a do-it-yourself recipe for Jira alone with its limits, and one worked example with round numbers labelled as an illustration (owner, 2026-12-08, after comparing with Atlassian Community articles) |
| 4 | "How teams handle this today" | One `h2`. Spreadsheet, Jira on its own, then named apps by family. One or two sentences each: what it does, and where it stops only when the vendor's own page says so (owner, 2026-12-08). A vendor whose only source is an old blog post is left out (Hatica was dropped from the pilot for this). Every claim about a named vendor was read on the vendor's own page on the build date. The article does not link to competitor sites (owner, 2026-12-08: "don't add links to other competitors sites"); the source address for each claim is kept in this file instead. No claim from memory or from the October research notes without a re-read. No price for a competitor unless the article is a price comparison |
| 5 | PRO section | One `h2` whose title names Timesheet Management PRO. Starts no earlier than 60% of the way through the body. Each paragraph answers a need set up in parts 3 and 4. After the paragraphs, a short table, 'How PRO differs from the tools above': one row per need, only differences the vendors' own pages support (read on the build date), each row fair to every tool it names, no prices, then a link to the vs-tempo page where it fits (owner request, 2026-12-08). Then the GIF and the PRO button (`cta: pro`). No price line and no pricing anywhere in the article (owner, 2026-12-08: "don't sell") |
| 6 | FAQ | `h2` "Common questions", four `h3` questions about the practice, at most one about PRO. Matching FAQPage JSON-LD at the end of the body |

- Length: 1,600 to 2,200 words of body; aim for 2,050 words or fewer, the owner wants it easy to read.
- Voice: plain, teaching. "user" never "person". No em or en dashes. Run the text through the `humanizer` skill.
- Style (owner, 2026-12-08, all articles; full text in `WRITING.md`, "Style"): no stock phrases ("in today's digital age", "it's worth noting", "delve", "empower"), no rigid "first, second, finally" lists, no formulaic wrap-up; varied sentence lengths, active voice, no filler transitions; facts and examples stay intact and only the framing changes. A style pass never drops a condition, a limit or a competitor's capability, and is reviewed against the text before it.
- Every PRO claim must match the current PRO user guide (`~/Developer/Jira/guides/pro/pages/`) or the article's current text, which the owner approved. Nothing new is claimed about PRO.
- `cta: pro` on all nine, including the four that are `cta: lite` today.
- Addresses do not change. `redirect_from`, `date` and `topic` are kept. `modified` is set to the build date.
- `title` may change. Where it does, `seo_title` keeps the search title in use today, so the browser title does not move.
- The files become Markdown (`_articles/<slug>.md`, same file name), so the owner can edit them like any new article. Architect's call.

### Animated GIF (contract)
- One per article, in part 5. Recorded from the PRO development build on the demo site with test data only. No real names, no real customer data.
- File: `/assets/articles/<slug>/<name>.gif`, plus a still as `<name>.png` (the frame that shows the result, not the first frame). The clip is cropped to the app's own content: no Jira top bar, no app tab row, no "LITE is also installed" notice.
- At most 1200 px wide, 15 seconds, 3 MB. Report the size in the build report.
- Markup, so users who ask for reduced motion get the still:
```html
<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/<slug>/<name>.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/<slug>/<name>.gif" alt="<what the clip shows, step by step>" width="<w>" height="<h>" loading="lazy">
  </picture>
  <figcaption><one line></figcaption>
</figure>
```
- `preview_image` in front matter is set to the still, so link previews show the app. It is not shown on the page; `image` is left unset.

### Pilot: `capitalize-software-development-time-jira`
```yaml
title: The engineering guide to software capitalization in Jira
seo_title: How to capitalize software development time from Jira   # today's title, kept for search
summary: What finance needs from engineering, how to measure it, and how to close the month.
cta: pro
```
Outline. The builder writes the text; the points are fixed.

1. **Lead.** Scenario: day two of the month-end close, finance asks the engineering manager how much of last month's work was new features, and the answer is spread across Jira boards and nobody's timesheet. Definition: software capitalization records part of the cost of building software as an asset and expenses the rest.
2. **Takeaways.** (a) Finance decides what qualifies; engineering supplies the evidence. (b) Time can come from timesheets or from status history; pick one and document it. (c) A month that finance has booked must not change afterwards.
3. **`h2` What software capitalization is, and why finance asks.** CAPEX and OPEX. ASC 350-40 (US GAAP) and IAS 38 (IFRS), linked. The 2025 FASB update (ASU 2025-06) that replaces project stages with a "probable to complete" test: state it and its effective date only as read from FASB's own page on the build date; leave it out if it cannot be confirmed. The "not accounting advice" line lives here.
4. **`h2` Which work usually qualifies.** Table: type of work, usual treatment, why. Rows: new features, enhancements that add function, planning and research before a project is approved, bug fixes and maintenance, training and administration, meetings on capitalizable work (leads to the non-capitalizable share later). Header says "usual treatment"; the text says finance and the auditors decide.
5. **`h2` Two ways to measure the time.** Table: logged and approved timesheets against status time. Columns: what it reads, effort for developers, what it is good at, where it is weak. Verdict on each. Practice: choose one basis, write it in the policy, compare the two now and then.
6. **`h2` What an auditor asks for.** Numbered list of five: one classification rule applied the same way each month; time that traces to a work item and a user; the cost rate that was in force that month; figures that are frozen at close; a log of who changed what and why.
7. **`h2` How teams handle this today.** Spreadsheet built from Jira exports. Jira on its own (holds status history and worklogs, no report that classifies, prices and freezes them). Timesheet apps that tag each worklog with a capitalized or operational account (Tempo Timesheets with Financial Manager). Engineering analytics platforms outside Jira that model effort from activity (Swarmia, Hatica, DX). Starting points for the re-read: `~/Developer/Jira/reports/Capitalization Marketplace competitors.md` and `Capitalization dashboard competitor features table.md` (October, PRO rows are out of date and must not be used).
8. **`h2` Software capitalization inside Jira, with Timesheet Management PRO.** In the order of the needs above: classify by one Jira field mapped by an admin; both bases, side by side in the audit pack; cost rates by team role or user with a burden percent, the rate in force on the first day of the month; non-capitalizable share from a time study; **Close month** freezes the figures, a later change shows as a difference, reopening needs a reason; audit pack export in Excel. GIF. Price line as in today's article (free up to 10 users; $800 a year for 100 users at Marketplace list price), re-read from the listing on the build date.
9. **Common questions.** Does Jira have a capitalization report? Do developers have to log time? Can bug fixes be capitalized? How often should the classification be reviewed? (Today's "What does it cost?" moves into the price line of part 8.)

GIF for the pilot, `close-month`, as recorded: **Dashboard** for December 2026, open **Month**, pick November 2026, click **Close month**, type a note in the "Close November 2026" dialog, confirm, the line reads "November figures are final. Closed by Jenny K on December 8, 2026." with a **Closed** label and a **Reopen** button, then **Export** opens with **Export CSV**, **Export Excel** and **Export audit pack**. Alt text and caption must describe exactly this. "Past reports" is not in the clip.

### Outlines for the other eight articles (architect, 2026-12-08; waiting for the owner's approval)

Carried over from the pilot as published (cc8d920), in addition to the shape contract above:
- The scenario paragraphs of the lead are in italics. The definition paragraph is not.
- Length: aim for 1,550 to 1,650 words of body. The owner asked for the pilot to be shorter after seeing 2,050, and for the approvals article to be shorter after seeing 1,900 (2026-12-08).
- Part 4 describes each family of tools in general terms, then names two or three apps as examples. Never one app alone.
- No links to competitor sites, no price line. Source addresses for competitor claims go in this file.
- Shortening must not drop a condition of a rule, a limit of a recipe or a competitor's capability (review of bbd962f).
- PRO facts below come from each article's current text and the PRO guide. The builder re-reads the guide and stops if they disagree.
- Named apps below are candidates. Each is kept only if its vendor's own page, read on the build date, supports the sentence.

Group 1, guide shape, PRO only (five articles):

**A. `approve-timesheets-in-jira`.** `title: The guide to timesheet approvals in Jira`, `seo_title: How to approve timesheets in Jira Cloud`.
1. Lead: payroll runs on Friday and a manager finds hours that changed after the week was signed off in a spreadsheet. Definition: an approval is submit, review, lock.
2. Teaching `h2`s: what an approval workflow is and who needs one (payroll, client billing, cost reporting); its four parts as a table (submit, approve or reject, lock, history: what each does, what goes wrong without it); who should approve as a table with a verdict on each (space lead, team lead, named approvers) and what to do when an approver is away; a weekly rhythm as a numbered process with one illustration (eight users, submit by Monday, approve by Tuesday, lock on Wednesday). Outside source: Atlassian's page on worklog permissions.
3. Today: spreadsheet sign-off; Jira on its own (recipe: a saved filter per user that a manager reviews, plus worklog permissions; limits: no submit, no reject, no lock for one week); Jira apps with approvals (candidates: Timesheets by Tempo, Clockwork Pro, ActivityTimeline).
4. PRO: who approves (space lead, users or groups, team leads); Submit Week; approve, reject with a reason, forward; alternates; a team with no active lead passes up the tree; locking; the snapshot and the flag for reapproval when time changes in Jira; hours stay Jira worklogs. Table rows: who can approve, approver away, rejecting a week, changes after approval.
5. GIF: a user submits a week, an approver approves it. FAQ: Can Jira approve timesheets without an app? Can more than one user approve the same team's time? Are the hours still normal Jira worklogs? What happens if approved time is changed?

**B. `lock-timesheet-period-in-jira`.** `title: The guide to closing timesheet periods in Jira`, `seo_title: How to lock a timesheet period in Jira`.
1. Lead: the invoice went out on the 3rd and the hours behind it changed on the 9th. Definition: a period lock freezes a past week or month.
2. Teaching: why periods close (payroll, billing, month-end figures); what a lock should stop, as a table (add, edit, delete, submit, approve); when to lock, by hand or on a rule, as a table with verdicts; what should hold a period open (time waiting for approval, rejected time); week lock against month close; one illustration as a timeline. Outside source: Atlassian's worklog permissions page.
3. Today: a "do not edit" rule and a spreadsheet copy; Jira on its own (recipe: remove the edit and delete worklog permissions; limits: it applies to every date, not to one period, and there is no unlock for a single week); Jira apps with period management (candidates: Timesheets by Tempo, Clockwork Pro, WorklogPRO).
4. PRO: a period is one week; Periods table of the last 12 weeks, Lock and Unlock by admins; the automatic rule "Lock when all approved and on the day of"; what stops a lock; the start date setting; changes made in Jira after a lock are counted per week; month close for capitalization is separate (link to the pilot). Table rows: locking by rule, what holds a week open, changes after the lock, who can unlock.
5. GIF: locking a week in Periods and the message a user then sees. FAQ: Can Jira lock a time period without an app? Who should be able to unlock a period? Does a week have to be approved before it locks? Is locking a week the same as closing a month?

**C. `jira-time-tracking-report-by-user`.** `title: The guide to time reports by user in Jira`, `seo_title: Jira time tracking report by user`.
1. Lead: it is Friday and a manager needs to know who logged what this week; Jira shows a total per work item. Definition: a by-user report totals worklogs per user per day.
2. Teaching: what the report is for (payroll, client invoices, finding missing time); what it has to show, as a table (per user per day, totals, users with no time, filters, export); who may see whose time (Jira permissions decide); the JQL recipe `worklogAuthor = currentUser() AND worklogDate >= startOfWeek()` as a numbered process with its limit, shown by one illustration (a work item with 10 hours in total where the user logged 3 this week still shows 10). Outside source: Atlassian's JQL fields page.
3. Today: a CSV export and a pivot table; Jira on its own (the recipe above); Jira time tracking apps with a by-user report (candidates: Timesheets by Tempo, Clockwork Pro, Worklogs by SolDevelo); BI tools fed through an API.
4. PRO: the weekly Report grid (row per work item per user, column per day, totals); User and Space filters; Team filter with sub-teams; draft, submitted and approved filter; "Only users with no time"; saved views shared by link; CSV and Excel export; the read-only REST API; the stated limit that the Report shows one week at a time. Table rows: users with no time, filtering by team, sharing a view, loading into a BI tool.
5. GIF: the Report filtered to a team, then "Only users with no time". FAQ: Does Jira have a time report by user? Can I see which users logged no time? Who can see another user's time? Can the report be exported?
6. The built table has two rows, not four: Clockwork Pro's Teams filter also shows users without worklogs and Tempo's pages say nothing on it; all three apps filter by team; who sees whose time in PRO is left out (the old article's "nothing else" disagrees with the code's E11 rows for admins and team leads); the REST API row has no like-for-like vendor claim. It keeps period of the report and users with no time logged (Clockwork only: Tempo's and ActivityTimeline's pages are silent on it). Sharing a saved report was dropped as three ways of sharing, not a like-for-like difference (2026-12-08 review).

**D. `log-a-week-of-time-in-jira`.** `title: The guide to weekly time logging in Jira`, `seo_title: How to log a week of time in Jira in one place`.
1. Lead: Friday afternoon, rebuilding the week from memory and browser history. Definition: weekly time logging is filling one timesheet for the week instead of one work item at a time.
2. Teaching: why end-of-week logging goes wrong; four ways to capture time as a table with a verdict on each (timer as you work, end of day, end of week, proposed from status history); habits that keep it accurate, as a numbered process; one illustration of a week filled from status history and then corrected. Outside source: Atlassian's page on logging work.
3. Today: a personal spreadsheet or notes; Jira on its own (recipe: the JQL for work items you touched, then Log work on each; limits: no week view, no daily totals); timesheet apps with a week grid (candidates: Timesheets by Tempo, Clockwork Pro, Worklogs by SolDevelo); separate trackers (candidate: Clockify).
4. PRO: the Calendar week grid, click or drag to log; Recent Work Items; Repeat (up to 20 entries); Fill from status, which proposes and the user confirms; move and resize; the Report to check totals; timers when the app is the time tracking provider; hours are Jira worklogs under the user's own account. Table rows: seeing the whole week, filling repeated work, proposing time from status, user review before time is saved.
5. GIF: Fill from status on the Calendar. FAQ: Does Jira have a weekly timesheet without an app? Are the hours still normal Jira worklogs? Can I log time for another user? How do I check my total for the week?
6. The built table has two rows, not four: all three named apps show the week and Clockwork Pro repeats worklogs, so those rows showed no difference. It keeps the two rows on proposed time (2026-12-08 review).

**E. `stop-time-logging-on-resolved-jira-work-items`.** `title: The guide to keeping time off resolved Jira work items`, `seo_title: How to stop time logging on resolved Jira work items`.
1. Lead: a feature shipped in March and its cost is still rising in May. Definition: late time is a worklog dated after the work item was resolved.
2. Teaching: why late time matters (cost of finished work, capitalized figures, hard to find); two ways to block it as a table (by status, by date) with a verdict; the Jira recipe as a numbered process (`jira.permission.work.denied` on a status, Atlassian's page linked) with its three limits; one illustration (work done Monday, resolved Monday night, user logs it Tuesday: the status rule refuses it, a date rule accepts it); finding the late entries that already exist.
3. Today: a team rule and periodic clean-up; Jira on its own (the recipe); Jira time tracking apps with a rule for closed work items (candidates found by the builder; if no vendor page supports a sentence, this family is described without names and the owner is told).
4. PRO: Resolution date enforcement and its setting text; where it is in Settings; "Don't flag worklogs before"; what the user sees; the checks run on the Calendar, the Report, Fill from status and Log work; the Corrections view with Edit and Delete, admin view and CSV export, the optional weekday email; it cannot block the REST API and finds those entries afterwards. Table rows: block by date, late entry of earlier work, finding existing entries, entries made outside the app.
5. GIF: a refused worklog, then the Corrections view. FAQ: Can Jira block time on resolved work items without an app? Can a user still enter late time for work done before resolution? What happens to late entries that already exist? Are the hours still normal Jira worklogs?

Group 2, comparison articles (three articles; owner chose the architect's recommendation on 2026-12-08: they stay price comparisons with their prices and LITE, lose the "What it costs" sales lines and end on PRO; outlines follow after Group 1):
`free-jira-time-tracking`, `free-clockwork-alternatives` and `tempo-timesheets-alternatives` answer a price search. Their tables are prices, two of them recommend LITE, and one is about tools that stay free above 10 users, which PRO does not. "No pricing anywhere" and "PRO only" cannot both hold for them without changing what they are. Architect's recommendation: keep them as comparison articles with their prices (the contract already allows prices in a price comparison), remove the "What it costs" sales lines, keep LITE where it is the honest free answer, and end each on PRO. They are not built until the owner decides.

Group 2 shape (architect, 2026-12-08; the owner said "Write and publish remaining articles" the same day, so these go to build and are published after review with no further ask). A comparison article keeps its search intent, so its shape differs from Group 1 in these points only; every other rule above holds (style, "user", no dashes, no competitor links, sources in this file, humanizer, FAQPage JSON-LD, `.md`, `seo_title` = old title, `redirect_from`, `modified`, `preview_image`):
- Lead: one or two italic scenario sentences, then a plain paragraph that answers the search in the first two sentences and keeps the disclosure that we make Timesheet Management LITE and PRO. Product names and prices are allowed from the lead on.
- Three `takeaways` that state the answer (prices allowed).
- Prices: Atlassian Marketplace list price per user per month for 11 to 100 users, and what a site with up to 10 users pays, each read on the vendor's Marketplace listing or pricing page on the build date. A price that cannot be read that day is left out and reported. Never from memory, never from the old article.
- Body order: the comparison table first ("At a glance"), then one short section per option with what it does and its real limit, in neutral sentences the vendor's page supports, then "When <the named competitor> is still the right choice" kept and fair, then a decision section ("Which one to pick" or "How to choose") written as short paragraphs, not a rigid list.
- LITE stays where it is the honest free answer. No "What it costs" sales line, no "Try" call to action in the body, no superlatives about our apps.
- Ends on PRO: the last `h2` before "Common questions" names Timesheet Management PRO and says in two or three short paragraphs what it adds over the options above (approvals, period locks, capitalization: only what the PRO guide supports) and its price on the same basis as the table. `cta: pro`. Then "See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/)." then the figure.
- Figure: reuse a clip already published for another article by its existing path (no new recording): `free-jira-time-tracking` uses `/assets/articles/log-a-week-of-time-in-jira/log-week.gif`, `free-clockwork-alternatives` uses `/assets/articles/jira-time-tracking-report-by-user/report-by-user.gif`, `tempo-timesheets-alternatives` uses `/assets/articles/approve-timesheets-in-jira/submit-approve.gif`; same alt, sizes and still as the source article, new caption. `preview_image` is the source article's `preview.png`.
- "Common questions": three or four `h3`s; keep the old article's questions where it has them.
- Length: 900 to 1,200 words of rendered body. These answer a price search and are short today (422, 506 and 738 words); do not pad.
- Order: `tempo-timesheets-alternatives`, `free-clockwork-alternatives`, `free-jira-time-tracking`.

Build plan once approved: one article at a time, in the order A, B, E, D, C. Per article: architect records the GIF on the demo site, `builder` writes the article (competitor facts need vendor pages read), `reviewer` reviews, owner sees a local preview, publish on the owner's word.

### Pilot: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo Timesheets, worklog tagged to an account: https://help.tempo.io/timesheets/latest/capex-opex-split
- Tempo Financial Manager, costs logged hours, approval not required, no automatic move on status change, ways to do it: https://help.tempo.io/financialmanager/latest/tracking-capex-opex-accounts
- Tempo Financial Manager, scope per project from a Jira filter, structure, spaces or epics (not in the article): https://help.tempo.io/financialmanager/latest/creating-a-financial-manager-project
- ActivityTimeline, worklog categories for CAPEX and OPEX: https://activitytimeline.com/blog/capex-vs-opex-in-it-projects and https://help.activitytimeline.com/at/worklog-categories
- Worklog360, accounts with a Capitalized or Operational type: https://docs.worklog360.com/worklog360-docs/organizing-data-using-worklog360-accounts
- Swarmia, Git and issue tracker data, monthly reports, snapshot override, only work linked to issues: https://help.swarmia.com/features/capitalize-software-development-costs
- DX, categorizes R&D work from project management tools: https://getdx.com/software-capitalization/
- PRO site restriction (one admin JQL clause) is from the PRO code and Settings screen, not from the user guide.

### approve-timesheets-in-jira: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo, approves a period, no logging or editing once submitted, rejected goes back to Open, finance or a Tempo administrator closes periods: https://help.tempo.io/timesheets/latest/timesheet-approvals
- Tempo, user picks one reviewer (Team Leads, or Other Reviewers with the Approve Timesheets permission), any team member with that permission can approve: https://help.tempo.io/timesheets/latest/submitting-timesheets-for-approval
- Tempo, approve or reject from email, My Work or Teams (not in the article beyond approve and reject): https://help.tempo.io/timesheets/latest/approving-or-rejecting-timesheets
- Clockwork Pro, submit a period to a reviewer, a Jira admin sets a selected user or always the team manager, approve or request an update with an explanation, worklogs locked for the submitter, lock enforced only inside Clockwork (REST API and mobile app bypass it): https://docs.herocoders.com/clockwork/approvals
- ActivityTimeline, approves single worklogs, no separate Reject action, approved worklogs locked, closed periods block changes, full control needs it as the time tracking provider, cannot prevent changes made through Jira time tracking or another app: https://help.activitytimeline.com/at/timesheet-approval-and-period-closure
- ActivityTimeline, approver roles (Administrator, Manager, Power Team Lead, Team Lead), "Update approved worklogs if changed in Jira" off by default: https://help.activitytimeline.com/at/timesheet-approval-settings

### lock-timesheet-period-in-jira: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo, two ways to close (Scheduler automatic, Period Management manual and monthly only): https://help.tempo.io/kb/latest/scheduler-vs-period-management
- Tempo Scheduler, weekly, bi-weekly or monthly, closes a set number of calendar days after the end date, does not depend on approval: the page's example freezes weeks while approvals run monthly (table row "Locking on a rule", "close on their date whether or not the time is approved"): https://help.tempo.io/timesheets/latest/configuring-the-scheduler-for-email-reminders-and-
- Tempo Period Management, monthly periods only, Tempo Administrator permission to close and open, closed for all: nobody logs or edits, approvers can still approve: https://help.tempo.io/timesheets/latest/closing-and-opening-timesheet-periods-manually
- Tempo, closing a period stops logging and editing (no word on REST API or Jira time tracking, hence "Tempo's period pages do not cover them"), reviewers can still approve or reject timesheets submitted before the close: https://help.tempo.io/timesheets/latest/timesheet-approvals
- Clockwork Pro, billing periods weekly, bi-weekly, monthly or other, Auto close at a date and time or close by hand, no add, edit or delete, Global Exemptions, needs Clockwork Pro as time tracking provider, REST API and Jira mobile app bypass, page says nothing on approval so the table makes no approval claim for it (rows "Locking on a rule", "Changes made outside the app"): https://docs.herocoders.com/clockwork/billing-periods
- ActivityTimeline, weekly or monthly reporting periods close when the optional grace period ends, no add, edit or delete after, pending worklogs not approved at close and become Closed Rejected, no longer changeable, closing restricts changes regardless of approval status, cannot prevent changes through Jira time tracking or another app, time tracking provider for full control (rows "Locking on a rule", "Changes made outside the app"): https://help.activitytimeline.com/at/timesheet-approval-and-period-closure
- Jira recipe: https://support.atlassian.com/jira-cloud-administration/docs/time-tracking-permissions/ (five time tracking permissions, no date scope).

### stop-time-logging-on-resolved-jira-work-items: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo, knowledge base recipe: `jira.permission.work.denied` on the closed status to block new worklogs, `jira.permission.worklogeditown.denied` to block users modifying worklogs, no Tempo setting named (bullet, table row "How the block is set"): https://help.tempo.io/kb/latest/prevent-logging-time-on-closed-issues
- Clockwork Pro, documentation gives `jira.permission.work.denied` on a status for "preventing users from logging time on closed work items", no Clockwork setting named (bullet, table row "How the block is set"): https://docs.herocoders.com/clockwork/block-time-logging-on-a-specific-status
- Clockwork Pro, automatic timers do not record time in Done "as long as that status is not marked as active" (HeroCoders blog, 2026-02-02): https://www.herocoders.com/blog/jira-time-tracking-use-case---block-time-tracking-on-done-work-items
- ActivityTimeline, "Allow to log worked hours to already Closed / Resolved issues", enabled by default, "If disabled, users cannot log time on closed or resolved issues" (bullet, both table rows; the article does not say what the setting reads): https://help.activitytimeline.com/at/timesheet-config
- ActivityTimeline's "Issue Statuses to Mark as Resolved" page is no longer used: nothing ties it to the logging setting.
- WorklogPRO dropped: its Cloud Project Permissions page has no rule about resolved or closed work items (https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/2492760100/Project+Permissions).
- Jira recipe: https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/ (property, "for all users and groups", bug warning) and https://support.atlassian.com/jira-cloud-administration/docs/add-a-workflow-property/ (steps, linked at the numbered list; change applies to every space using the workflow). The empty value comes from the use-workflow-properties table row for `jira.permission.work.denied`. The old article's link is a Data Center knowledge base article.

### log-a-week-of-time-in-jira: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo, My Work Calendar view shows the week, drag from a start time to an end time, drag work items from the Work Items side panel: https://help.tempo.io/timesheets/latest/logging-time-in-my-work
- Tempo, activities from connected calendars, Jira and code editors are suggestions, not logged time; log one activity, a day's with Log Activities, or the whole period with Log All Activities (completed ones logged, incomplete ones open a form) (bullet, table rows "Records time entries are built from" and "What happens before time is saved"): https://help.tempo.io/timesheets/latest/logging-time-to-your-activities
- Clockwork Pro, My Work timesheet and Calendar view; Pro unlocks copy/paste, repeatable worklogs, calendar integrations, drag and drop: https://docs.herocoders.com/clockwork/my-work-timesheet-calendar-views
- Clockwork Pro, repeat daily or weekly to an end date, needs Working hours configured; drag to move, drag the border to resize; copy; Pro only, Google and Outlook calendar events on the Calendar open a worklog dialog with date and time pre-populated (table row "Records time entries are built from"): https://docs.herocoders.com/clockwork/creating-and-editing-worklogs
- Clockwork, when automatic timers are enabled, they run while a work item has an assignee and is in an active status, set by a Jira administrator globally or per space; "all work is logged without users having to take any action" (bullet, both table rows; the page does not say which edition, so the article says "Clockwork's automatic timers"): https://docs.herocoders.com/clockwork/automatic-timers
- ActivityTimeline, My Logged Hours table per work item and day, Timer converted into a worklog, Administrators, Managers or Team Leads log for other users if enabled (FAQ "Can I log time for another user?"); administrators define whether Bookings or external calendar events are treated as worklogs (table row "Records time entries are built from"; the page does not say what the user does first, so ActivityTimeline is not in the "What happens before time is saved" row): https://help.activitytimeline.com/at/log-work-in-workspace
- Clockify (outline candidate) dropped: a family needs two or three named apps and no second separate tracker was read; the family is left out.
- Jira recipe: https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue/ (More actions, Log work or Time tracking field, Save; Work on work items; app admin enables time tracking; Work log section), https://support.atlassian.com/jira-software-cloud/docs/jql-functions/ (`currentUser()` on Assignee, `startOfWeek()` on Updated, Sunday by default), https://support.atlassian.com/jira-software-cloud/docs/jql-fields/ (`worklogDate` finds work items where someone logged work; if a work item has more than 1,000 worklogs, JQL searches only the most recent ones), https://support.atlassian.com/jira-cloud-administration/docs/time-tracking-permissions/ (Browse spaces is needed alongside Work on work items). The Cloud JQL fields page does not list `worklogAuthor`, so the recipe does not use it.

### jira-time-tracking-report-by-user: sources for competitor claims (read 2026-12-08, not linked in the article)
- Tempo, Logged Time report, logged time for a team or an individual user; View Worklogs and Browse Projects to see team members' worklogs, View All Worklogs for other users in a space: https://help.tempo.io/timesheets/latest/logged-time-reports
- Tempo, filter by Users and by Tempo teams: https://help.tempo.io/timesheets/latest/filtering-the-data-in-reports
- Tempo, group by User or Team at any level: https://help.tempo.io/timesheets/latest/grouping-and-sorting-data-in-reports
- Tempo, export to CSV, Excel (XLS) or PDF, raw data to CSV or Excel (PNG and Printable View not in the article; FAQ "Can the report be exported?" says CSV and Excel among its formats): https://help.tempo.io/timesheets/latest/exporting-reports
- Tempo, predefined period or custom range of days (table row "Period of the report"): https://help.tempo.io/timesheets/latest/selecting-a-reporting-period
- Tempo, saved report shared with named users, who see only what they have permission to view (bullet only): https://help.tempo.io/timesheets/latest/sharing-reports
- Clockwork, Timesheet tab shows all users or a manager's own team when restricted, access set in Permissions; date range by predefined option or calendar (table row "Period of the report"); User filter, Users breakdown, group by days, weeks, months or quarters, Excel/CSV export (bullet and FAQ); Clockwork Teams filter, Pro version only, can display users without worklogs (table row "Users with no time logged"): https://docs.herocoders.com/clockwork/timesheets
- ActivityTimeline, Timesheets module: chosen period (custom start and end date or predefined, table row "Period of the report"), filters incl. Team/People and approval status depending on configuration, grouping such as User, Project, Jira Issue, Progress view, Export to Excel (bullet and FAQ), access by role and permissions; saved dashboard sharing not in the article; nothing on users without worklogs, so not in the "Users with no time logged" row: https://help.activitytimeline.com/at/team-timesheets
- Jira recipe: https://support.atlassian.com/jira-software-cloud/docs/jql-fields/ (`worklogDate` finds work items where someone logged work; `space`; only `worklogDate` and `worklogComment` as worklog fields; 1,000 worklog limit; `worklogAuthor` also works in searches though the page leaves it out, as PRO's code and the earlier owner-approved article use it, and it too returns work items), https://support.atlassian.com/jira-software-cloud/docs/jql-functions/ (`startOfWeek()` Sunday by default when ISO8601 for the date picker is off; linked at step 1), https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue/ (Work log in the activity section; time tracking report compares estimates), https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-worklogs/ (worklog visibility: Browse projects, issue-level security, group or role restriction; Get issue worklogs).

### tempo-timesheets-alternatives: sources for prices and competitor claims (read 2026-12-08, not linked in the article)
- Prices, all six (monthly billing, Standard edition; 1 to 10 users flat, 11 to 100 per user): the `monthlyPricingPlan` in each listing's pricing tab (`?tab=pricing&hosting=cloud`, server-rendered page state), cross-checked with `https://marketplace.atlassian.com/rest/2/addons/<key>/pricing/cloud/live` (10-user monthly item and the 100-user `perUnitItems` entry); both agree. Tempo `is.origo.jira.tempo-plugin` https://marketplace.atlassian.com/apps/6572/timesheets-by-tempo-jira-time-tracking ($10, $5.99); PRO `com.rlcdigital.timesheet-management-pro` https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro-time-tracking-approvals-for-jira ($0, $0.80); Clockwork Pro `clockwork-cloud` https://marketplace.atlassian.com/apps/1219213/clockwork-pro-for-jira-time-tracking-and-timesheets ($0, $1.30); TeamBoard TimePlanner `com.devsamurai.plugin.jira.tb-timesheet` https://marketplace.atlassian.com/apps/1224927/timesheets-time-tracking-capacity-resource-planning ($0, $1.75); WorklogPRO `com.deniz.jira.worklog` https://marketplace.atlassian.com/apps/1212626/worklogpro-timesheets-and-cost-tracker-for-jira ($0, $2.00); ActivityTimeline `com.reliex.activitytimeline.cloud.atlassian.connect` https://marketplace.atlassian.com/apps/1220860/activity-timeline-resource-capacity-planning-time-tracking (Standard $10, $2.50; Advanced $15, $3.50, listing says Advanced adds Finances). The REST API returns only the Standard plan.
- "Most Marketplace installs of the six": each listing's header, "installed this app in at least N active instances": Tempo 25,522; Clockwork Pro 4,486; ActivityTimeline 3,376; TeamBoard 1,205; WorklogPRO 785; PRO 3. Not verified against all Jira Cloud apps, so the old "most installed time tracking app for Jira Cloud" was dropped.
- Tempo, timesheet for a period, one reviewer per timesheet, Project Time Approval when enabled, team lead or approver can reopen; once submitted, users can no longer log time or edit worklogs in that period; periods close: https://help.tempo.io/timesheets/latest/timesheet-approvals
- Tempo, project time approval only with Tempo Financial Manager (table cell, "When Tempo", "How to choose"): "If you have Financial Manager with Project Time Approval enabled", https://help.tempo.io/timesheets/latest/submitting-timesheets-for-approval ; Project Time Approval is documented under Financial Manager, https://help.tempo.io/financialmanager/latest/approving-project-hours ; Financial Manager is its own paid listing, https://marketplace.atlassian.com/apps/1221748/financial-manager-jira-project-cost-tracking-tempo
- Tempo, user picks one reviewer (Team Leads, or Other Reviewers with Approve Timesheets), any team member with that permission can approve: https://help.tempo.io/timesheets/latest/submitting-timesheets-for-approval
- Tempo, connects to calendar, Slack, IDE and mobile; one-click logging from suggestions; Rovo agent logs time from any Jira page; approvals at the timesheet, project or both; "Lock periods before they reach payroll or invoicing" ("periods can be locked"); Financial Manager (hours become project cost, CapEx vs. OpEx) and Capacity Planner (workload) sold alongside: Tempo listing above, overview tab.
- Tempo, activities from Google Calendar, Microsoft 365 Calendar, VS Code, JetBrains, GitHub are suggestions, not logged time: https://help.tempo.io/timesheets/latest/logging-time-to-your-activities
- Clockwork Pro, approvals in Clockwork Pro only, per user per period, Jira admin sets selected user or team manager, approve or request an update with an explanation, locked for the submitter while Submitted or Approved, REST API and Jira mobile app can bypass; feature "only available in Clockwork Pro" ("not in Clockwork Lite"); Billing Periods lock past time without a review step; My Work Approvals tab lists "past timesheets that require submission or revoke" (FAQ): https://docs.herocoders.com/clockwork/approvals
- Clockwork Pro, automatic time tracking from workflow transitions, timer, manual, costs and billing reports; "locked billing periods": Clockwork listing above, overview tab.
- TeamBoard TimePlanner, daily or weekly timesheet, user types the approver's name, default approver can be fixed by an admin, Timesheet Approval permission, no direct edit after submit, "If the timesheet has been Approved, direct edits are not allowed", recall while not reviewed, approved timesheet changed via recall request and revoke, then Open: https://docs.devsamurai.com/teamboard-timeplanner/submit-timesheets
- TeamBoard TimePlanner, approve or reject with optional notes, bulk, Timesheet Approver permission, recall and Revoke: https://docs.devsamurai.com/teamboard-timeplanner/timesheet-approval
- TeamBoard TimePlanner, capacity planning, leave workflow, budgets: TeamBoard listing above, overview tab.
- WorklogPRO Cloud, approval off by default, periods and project permissions needed, period and project based: https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/3207823371 ; Can Approve and Requires timesheet approval are per project: https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/3209166919 ; Bulk Approve / Bulk Reject: https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/3209199735 ; Admin Settings, Approval: "Allow edit submitted timesheets" (off: no worklog can be added to a submitted timesheet), "Allow revoke approved timesheets", "Allow self-approval", all in the page's text table, not only its screenshot (re-read 2026-12-08 via the page body): https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/3209134162 ; admin creates periods: https://thestarware.atlassian.net/wiki/spaces/WorklogPROC/pages/3208904859
- WorklogPRO, Forge, vendor has no access to worklogs or issues, Cloud and Server/DC versions: WorklogPRO listing above, overview tab.
- ActivityTimeline, single worklogs, no separate Reject, unapprove before change, approved worklogs locked, weekly or monthly reporting periods, cannot prevent changes through Jira time tracking or another app, time tracking provider for full control; unapprove so changes can be made while the reporting period is still open, closed period adds restrictions: https://help.activitytimeline.com/at/timesheet-approval-and-period-closure
- ActivityTimeline, approver roles (Administrator, Manager, Power Team Lead, Team Lead), workflow off by default; "Update approved worklogs if changed in Jira" off by default, so a change in Jira does not affect the approved record: https://help.activitytimeline.com/at/timesheet-approval-settings
- ActivityTimeline, resource planning, leave, CapEx/OpEx reports, Standard and Advanced editions: ActivityTimeline listing above, overview tab. Advanced adds Finances, Alignment, Security Log and Premium Support (pricing tab; article says "finances and other features").
- PRO, "PRO cannot block a change made directly in Jira, through the REST API or by another app": the published `approve-timesheets-in-jira` article. No mobile app and no calendar, Slack or IDE integrations: the owner-approved earlier article (`29412fd`).
- Dropped from the old article as not re-confirmed: Clockwork "added approvals in May 2026"; Data Center advice for ActivityTimeline; the "Choose it if" lines.

### free-clockwork-alternatives: sources for prices and competitor claims (read 2026-12-08, not linked in the article)
- Prices (monthly billing; 1 to 10 users flat, 11 to 100 per user): the `monthlyPricingPlan` in each listing's pricing tab (`?tab=pricing&hosting=cloud`), cross-checked with `https://marketplace.atlassian.com/rest/2/addons/<key>/pricing/cloud/live` (10-user monthly item and the 100-user `perUnitItems` entry); both agree. Clockwork Lite `clockwork-free-cloud` https://marketplace.atlassian.com/apps/1220750/clockwork-lite-time-tracker-time-tracking-and-timesheets ($0, $0.40); Clockwork Pro `clockwork-cloud` https://marketplace.atlassian.com/apps/1219213/clockwork-pro-for-jira-time-tracking-and-timesheets ($0, $1.30); PRO `com.rlcdigital.timesheet-management-pro` https://marketplace.atlassian.com/apps/1225575046/timesheet-management-pro-time-tracking-approvals-for-jira ($0, $0.80); LITE https://marketplace.atlassian.com/apps/2209155450/timesheet-management-lite (`paymentModel` FREE, "Free app"; the pricing REST endpoint has no entry for a free app).
- Clockwork Free became Clockwork Lite on 13 January 2025, move to a paid model; legacy Free keeps working with timesheets limited to 45 days and no new development; upgrading or reinstalling moves to paid licensing (FAQ "Is Clockwork still free?"). The page's own Lite price table ($0.35) is older than the listing and is not used: https://docs.herocoders.com/clockwork/introducing-clockwork-lite-a-new-chapter
- Clockwork, move between Lite and Pro without losing worklogs, both free at 10 users or fewer: https://docs.herocoders.com/clockwork/upgrading-and-downgrading-between-clockwork-apps-f
- Clockwork Lite against Pro (check and cross marks read from the page's image alt text): "Worklogs in Clockwork are synchronized with native Jira worklogs." (table column "Where the time is kept": "Jira worklogs, synced by Clockwork"); automatic and manual timers in both; Lite calendar without copy-paste, repeat worklogs, calendar integrations, drag and drop of recent work items; no Lite filtering or breakdown by custom fields, worklog attributes, teams; Lite export worklogs only; timer modes and working hours global only in Lite; Pro sets timer modes globally or per space and working hours at global, space or user level ("Global, Project or User Level"); Pro only: calendar events, log work for others, saved reports, costs and revenue, timesheet approvals, billing periods: https://docs.herocoders.com/clockwork/clockwork-pro-vs-clockwork-lite
- Clockwork automatic timers, assignee and active status, no user action: https://docs.herocoders.com/clockwork/automatic-timers
- Clockwork Pro approvals, only in Clockwork Pro, must first be enabled by a Jira admin (Clockwork Configuration, Time approval), per user and period, approve or ask for an update, lock enforced inside Clockwork, Jira REST API and Jira mobile app can bypass: https://docs.herocoders.com/clockwork/approvals
- Clockwork Pro billing periods, only in Clockwork Pro, configure a timeframe after which users cannot add, edit or remove worklogs in it (table cell "lock a chosen timeframe"), close automatically at a date and time or by hand, lock and unlock by hand, Global Exemptions let chosen users log, edit or delete in a locked period, needs Clockwork Pro as time tracking provider, REST API and mobile bypass: https://docs.herocoders.com/clockwork/billing-periods
- Jira built-in: wording and sources reused from `log-a-week-of-time-in-jira` and `jira-time-tracking-report-by-user` above (log-time-on-an-issue, jql-fields, time-tracking-permissions with no date scope).
- Jira built-in, "It's enabled by default in Jira" ("comes with Jira Cloud and is on by default"): https://support.atlassian.com/jira-cloud-administration/docs/configure-time-tracking/
- Jira's own Free plan, "Free forever for 10 users" (lead: a larger site pays for Jira; 50-user paragraph: each figure on top of the Jira plan). Atlassian page, linked in the lead: https://www.atlassian.com/software/jira/pricing
- Clockify, Free plan "For up to 5 users" ("now limits its Free plan to 5 users"; the earlier version of this article listed it): https://clockify.me/pricing
- LITE: the Calendar and Report open from Apps; setting LITE as time tracking provider adds the Log work button and Work log LITE tab on work items: `~/Developer/Jira/guides/lite/pages/1-user-guide.md` (opening the app from Apps; choosing the provider).
- Scope: the article compares five options and says so in the description, takeaway, lead, L71, both FAQ answers that make a only/two claim, and a sentence after the table that other free Marketplace time tracking apps, some tied to an outside service, are not covered (no app named).
- LITE: `~/Developer/Jira/guides/lite/pages/` (Calendar, Repeat, Fill from status, Start timer, Report filtered by Space and User, saved views with Share, CSV and Excel export, Corrections, no approval step), PRODUCT.md (paid gating only on approvals). No team filter and no "No time logged" rows in LITE: LITE code has neither string. "Does not start or stop a clock by itself": the owner-approved old article.
- PRO: the published `tempo-timesheets-alternatives` and `jira-time-tracking-report-by-user` articles; "does not log time for other users": `log-a-week-of-time-in-jira`.
- Clockify dropped: https://clockify.me/pricing lists the Free plan "For up to 5 users" (its FAQ says "invite up to 4 people for free"), so it is not free above 10 users. Its Marketplace listing `clockify-timesheets-time-tracking-reports` still says "FREE for unlimited number of users"; the vendor's own pricing page governs. https://clockify.me/jira-time-tracking (Clockify workspace and account needed, entries saved in Clockify, Jira time log on stop) not used.

### free-jira-time-tracking: sources for prices and competitor claims (read 2026-12-08, not linked in the article)
- Prices, all seven (monthly billing; 1 to 10 users flat, 11 to 100 per user): `https://marketplace.atlassian.com/rest/2/addons/<key>/pricing/cloud/live` (10-user monthly item, 100-user `perUnitItems` entry), cross-checked with the `monthlyPricingPlan` tiers in each listing's pricing tab (`?tab=pricing&hosting=cloud`); both agree, and match the two lists above. PRO `com.rlcdigital.timesheet-management-pro` ($0, $0.80); Clockwork Lite `clockwork-free-cloud` ($0, $0.40); Clockwork Pro `clockwork-cloud` ($0, $1.30); TeamBoard TimePlanner `com.devsamurai.plugin.jira.tb-timesheet` ($0, $1.75); WorklogPRO `com.deniz.jira.worklog` ($0, $2.00); ActivityTimeline `com.reliex.activitytimeline.cloud.atlassian.connect` (Standard $10, $2.50); Tempo `is.origo.jira.tempo-plugin` ($10, $5.99). LITE: listing `paymentModel` FREE. Listing addresses as in the two lists above. FAQ "$8.80 a month at 11 users" is 11 x $0.80, confirmed 2026-12-08 on the PRO listing's pricing tab (`marketplace.atlassian.com/apps/1225575046/...?tab=pricing&hosting=cloud`): its calculator shows USD 8.80 a month for 11 users, and its Pricing FAQ says monthly subscriptions with more than 10 users "are billed per user, starting at the first user". Same basis for "paid for every user" (takeaway 2, PRO section, FAQ) and the 50-user figures in the two published articles. https://support.atlassian.com/subscriptions-and-billing/docs/understand-billing-for-cloud-apps/ says apps are priced on the site's user count but does not state the per-user rule.
- Jira Free plan, "Free forever for 10 users" (lead, "How to choose", FAQ): https://www.atlassian.com/software/jira/pricing (linked in the lead).
- Jira time tracking "enabled by default in Jira": https://support.atlassian.com/jira-cloud-administration/docs/configure-time-tracking/ ; the rest of the Jira section reuses `free-clockwork-alternatives` and its sources.
- Free at this size (summary, description, takeaways 1 and 3, lead, sentence before the second table): the seven prices above; four of the six other apps list $0 for up to 10 users. ActivityTimeline's $10 is its Standard edition.
- "What gets approved" column, named as in `tempo-timesheets-alternatives`; Tempo's cell is that article's cell verbatim (Tempo Financial Manager sources there). Tempo, Clockwork Pro, TeamBoard TimePlanner, WorklogPRO, ActivityTimeline cells reuse the `tempo-timesheets-alternatives` sources above; Clockwork Lite "No approvals" from https://docs.herocoders.com/clockwork/clockwork-pro-vs-clockwork-lite and https://docs.herocoders.com/clockwork/approvals ("only available in Clockwork Pro").
- "an admin turns approvals on first": Clockwork Pro (approvals page above), WorklogPRO (approval off by default, page 3207823371 above), ActivityTimeline (workflow off by default, timesheet-approval-settings above). Not claimed for Tempo, TeamBoard or PRO.
- "can stop edits inside the app once time is submitted or approved": the `tempo-timesheets-alternatives` sources (WorklogPRO only with "Allow edit submitted timesheets" off, hence "can").
- Period locks: Tempo (listing, period pages), Clockwork Pro (billing-periods: needs Clockwork Pro as the time tracking provider; holds only inside Clockwork, as in `free-clockwork-alternatives`), ActivityTimeline (timesheet-approval-and-period-closure), WorklogPRO ("Periods", https://thestarware.atlassian.net/wiki/rest/api/content/2414379010?expand=body.storage, read 2026-12-08: a locked period stops anyone adding, deleting or modifying worklogs, Jira administrators open and close periods, an auto lock period can be set, and "Period restrictions are only enforced when performing operations using WorklogPRO UI"), TeamBoard TimePlanner (https://docs.devsamurai.com/teamboard-timeplanner/period-management, read 2026-12-08: Jira Admin or App Admin opens or locks a period; a locked period stops users adding, editing or deleting time entries; TimePlanner must be the active time tracking provider). The earlier note that the WorklogPRO page could not be read was wrong: the REST address above returns the page body.
- Clockwork automatic timers in both editions, assignee and active status, no user action: https://docs.herocoders.com/clockwork/automatic-timers and the Lite against Pro page. The page says "When automated timers are enabled" without saying who enables them, and `free-clockwork-alternatives` states no condition, so none is added. "Jira's built-in tracking, LITE and PRO have no automatic timer" and the Fill from status sentence: the LITE section above and `free-clockwork-alternatives` L53 and L65; PRO has the same Calendar as LITE (caption).
- LITE: `~/Developer/Jira/guides/lite/pages/1-user-guide.md` (Apps, provider, Log work, Work log LITE) and `2-log-time.md` (Fill from status, Repeat, timer; supports the caption "LITE has it too"); other LITE and PRO sentences reused from `free-clockwork-alternatives`. One provider per site: `~/Developer/Jira/PRODUCT.md`. FAQ "A Jira admin then makes PRO the time tracking provider": PRODUCT.md (one provider per site) and the LITE guide's provider step. "LITE's saved views and settings do not carry over": the LITE guide (`1-user-guide.md`, "The app stores its settings, your saved views...") and LITE code (settings and saved views in `@forge/kvs`, the app's own storage; PRO is a separate app with its own app id, `timesheet-management-pro/src/resolvers/core.js`, and has no import from LITE). PRO free up to 10 users, paid per user from 11: PRODUCT.md and the listing.
- Dropped from the old article: "Most Jira time tracking apps on the Marketplace are free for up to 10 users" (not verified across the Marketplace; now "four of the six other apps named here"); LITE's resolved work item rule, PRO's Teams page and time in status report (cut for length, not wrong).

### Module/component breakdown
- `_articles/capitalize-software-development-time-jira.md` — the pilot (replaces the `.html` file of the same name).
- `assets/articles/capitalize-software-development-time-jira/close-month.gif` and `.png` — the clip and its still.
- `styles.css` — `.article-figure` (figure, caption) and article table rules, only if the article body has none today.
- `WRITING.md` — a short "Shape of a guide article" section and the GIF markup.

### Task list for builder/implementer
1. [x] Architect: recorded `close-month.gif` (1200x448, 12.6 s, 306 KB, 7 frames) and `close-month.png` (the closed-month frame) on the development site, 2026-12-08. Both are in `assets/articles/capitalize-software-development-time-jira/`, uncommitted. November 2026 was closed and reopened three times on the demo site to get it (two failed captures); it is open again.
2. [x] Re-read every outside fact on the build date: FASB and IFRS pages, the named vendors' own pages, the PRO Marketplace price. Keep a list of claim, source address and date in the build report.
3. [x] Write the pilot to the outline and the shape contract. Humanizer pass.
4. [x] Convert to Markdown, front matter as above, FAQPage JSON-LD matching the four questions.
5. [x] Add the figure and table CSS if missing. Update `WRITING.md`.
6. [x] Local build. Check the page at 1280 and 375 px wide, with and without reduced motion.
7. [x] Commit, do not push. The owner reads the pilot locally before publishing.
8. [ ] After the owner approves the pilot: outlines for the other eight, one approval, then build.

### Acceptance criteria
- The pilot follows the six parts in order. Timesheet Management PRO is not named in the body before the PRO section (its title in "On this page" is fine) and the PRO section starts at or after 60% of the body's words.
- Body is 1,600 to 2,200 words. No em or en dash. No "person" or "people".
- Every claim about an accounting standard has a link. Every claim about a named vendor has its source address and read date listed in this file, and the article has no link to a competitor's site.
- Every PRO claim appears in the PRO user guide or in the article's previous text.
- Address, `redirect_from`, `date`, `topic` and the browser title are unchanged. `/articles/` lists the new title and summary.
- The GIF is at most 3 MB and 15 seconds, has `width`, `height`, `alt` and `loading="lazy"`, and a user with reduced motion set sees the still.
- FAQPage JSON-LD parses and matches the four visible questions.
- Nothing else on the site changes.

### Open questions / risks
- Named competitors: the Tempo guide names none; the owner asked for competitors on 2026-12-07. Part 4 names them by family. Owner may say "no competitors" to keep only the spreadsheet and Jira.
- A vendor changes its product after the read date and the article goes stale. Mitigation: no competitor prices, one or two sentences per vendor, source links.
- Accounting wording: the article explains practice and is not advice. It must not say what a company should capitalize.
- GIF weight on mobile data: 3 MB cap and lazy loading. If a clip cannot fit, shorten the flow; do not lower the cap without asking.
- The four LITE articles (`free-jira-time-tracking`, `free-clockwork-alternatives`, `log-a-week-of-time-in-jira`, `jira-time-tracking-report-by-user`: confirm the four from their `cta` values) end on PRO from this round. Their titles promise "free"; PRO is free up to 10 users, and each outline must keep that promise true.
- Builder, 2026-12-08: `image` and `image_alt` left out of the pilot's front matter. The layout shows `image` under the h1, so the article opened on a PRO screenshot above the takeaways, against "teach first, PRO last". Settled the same day: `preview_image` sets the link preview without showing the image on the page.
- Builder, 2026-12-08: FASB pages (fasb.org) refused automated reads (403), so ASC 350-40 and ASU 2025-06 are linked to KPMG's summary, read on the build date. `description` kept from the old article (it names PRO; it is only meta text). Owner accepted KPMG as the source on 2026-12-08 ("Leave it"); no FASB link is needed.
- Builder, 2026-12-08: Markdown tables in the body scroll sideways inside the column at 375 px.

## Round 16: Articles section at /articles/, written in Markdown (owner request, 2026-12-07)

Addendum, 2026-12-08 (owner request, commit 86147d2, published): the author line and every visible date were removed from the article page, the list and the related block. `date` and `author` stay in front matter, JSON-LD and the sitemap. Where this section says the date is "shown", it no longer is.

Status: complete (owner approved on 2026-12-07; published on the owner's word on 2026-12-08, commits 573f04f, c6c3f84, 11c466f, 5328da8; live checks passed)
Architect: Fable 5.2, 2026-12-07

### Goal
Replace the Guides section with an Articles section at `/articles/` that the owner can add to by writing one Markdown file, on any topic. The nine guides move to `/articles/<slug>/` and their old addresses forward. Owner: "guides in rlc.digital should be blogs that i can write about different things", "it should not be exactly the same" (as tempo.io/blog), "Change /guides to /articles", then chose the top-level address.

### Approaches considered
1. `/articles/` at the site root, Markdown posts, guides moved with forwarding pages. Chosen by the owner.
2. `/timesheet-management/articles/`: a rename only. Rejected, every later post would sit under one product.
3. Rename Guides to Blog in place, hand-built HTML. Rejected, no way to write a post without editing HTML, the index and the sitemap.

How it gets built is the architect's call: Jekyll, which GitHub Pages already runs on this repo (Pages build type `legacy`, source `main` at `/`, no `.nojekyll`). No build step for the owner. A Node build script with committed output was dropped because a post could not then be published from a text file alone.

### Data contracts
No Jira calls (static site).

#### Article front matter (`_articles/<slug>.md` or `.html`; the file name is the slug)
```yaml
---
title: How to lock a timesheet period in Jira        # required. h1, <title>, list entry
seo_title: How to lock a timesheet period in Jira     # optional. Replaces title in <title>, og:title and twitter:title only (" | RLC Digital" is still added). The h1, list entry, related entry and JSON-LD headline keep title
summary: Close approved weeks by hand or automatically.   # required. The one line under the title in the list
description: Jira Cloud lets users change worklogs ...    # optional. meta, og, twitter and JSON-LD description. Defaults to summary
topic: Jira time tracking                              # required. One topic, free text. Label on the entry, tab on the list
date: 2026-12-06 09:00                                 # required. Publish date, shown. Newest first. Eastern Time, no offset. An article dated in the future appears at the first push after that date, not on the date itself
modified: 2026-12-06                                   # optional. JSON-LD dateModified and sitemap lastmod only. Never shown
author: RLC Digital                                    # optional. Default RLC Digital
image: /assets/articles/lock-period.png                # optional. Shown under the header. Used as og:image when `preview_image` is not set
image_alt: Periods table with one locked week          # required when image is set
preview_image: /assets/articles/lock-period.png        # optional. og:image only, never shown on the page. Falls back to image
takeaways:                                             # optional. "Key takeaways" box above the body
  - Jira Cloud has no period lock.
cta: pro                                               # optional. pro = the PRO button. lite = the LITE and PRO pair. After the body
redirect_from:                                         # only on the nine moved guides
  - /timesheet-management/guides/lock-timesheet-period-in-jira/
---
```
There is no topic list to maintain. Tabs come from the distinct `topic` values in the articles.

#### `_config.yml`
```yaml
title: RLC Digital
url: https://www.rlc.digital
timezone: America/New_York
future: false
markdown: kramdown
plugins:
  - jekyll-redirect-from
collections:
  articles:
    output: true
    permalink: /articles/:name/
defaults:
  - scope: { path: "", type: articles }
    values: { layout: article, author: RLC Digital }
exclude:
  - "HANDOFF*.md"
  - WRITING.md
  - Gemfile
  - Gemfile.lock
  - vendor
```

#### Pages produced
- `/articles/`: title `Articles | RLC Digital`, h1 `Articles`, subhead `Notes and how-to articles from RLC Digital.`, meta description `Articles from RLC Digital, the team behind Timesheet Management for Jira Cloud.` One column, newest first. Each entry: topic and date on one small line (`JIRA TIME TRACKING · 6 December 2026`), title as an h2 link, summary. The first entry is larger. Topic tabs (`All` plus one per topic) show only when the articles hold two or more topics; the choice lives in the address as `#topic=<slug>` and with scripts off every entry shows.
- `/articles/<slug>/`: head tags as the guides have today (title `<title> | RLC Digital`, description, canonical, robots, og, twitter, favicon, stylesheet, the two analytics tags) plus `og:image` when `image` is set. Article JSON-LD built from the front matter, same fields as today, `mainEntityOfPage` at the new address. Structure: `<article class="article container">` holds, in order, the topic label, h1, byline `By <author>. <date>.`, image, Key takeaways box, then `<div class="article-body">` with the body and nothing else, then the `cta` buttons, then `Related articles` (up to three others with the same topic, newest first; the block is absent when there are none). JSON-LD dates stay in the `2026-12-06` form.
- `On this page`: built by `articles.js` from the h2 headings inside `.article-body` only, placed before the first of them, when there are three or more. A heading with no `id` gets one from its text (lower case, runs of other characters to one hyphen, `-2`, `-3` on repeats). An existing `id` is kept.
- Date format everywhere a date shows: `6 December 2026`.
- `/timesheet-management/guides/` and the nine `/timesheet-management/guides/<slug>/` addresses: forwarding pages made by `jekyll-redirect-from`.
- `sitemap.xml`: becomes a template. The three hand-written entries (home, product page, vs-tempo) stay exactly as they are. `/articles/` and one entry per article are generated, `lastmod` from `modified` or `date`, `changefreq` monthly, priority 0.6 for `/articles/` and 0.7 for an article, as the guides have today. No guides addresses.

### Copy
No em or en dash. "user", never "person".
- Header nav on every page: `Guides` becomes `Articles`, linking to `/articles/`.
- `cta: pro` renders the `lite-cta` block exactly as the lock-period guide has it today (one PRO button). `cta: lite` renders the `lite-cta cta-pair` block exactly as the log-a-week guide has it today (LITE button, then PRO button).
- Headings: `Key takeaways`, `On this page`, `Related articles`.
- The nine articles' text does not change in this round.

### Manifest changes
None (static site on GitHub Pages).

### Module/component breakdown
- `_config.yml`: new, as above.
- `_includes/head.html`, `_includes/header.html`, `_includes/footer.html`: the shared head tags, the icon sprite with the header and nav (`aria-current="page"` on Articles), the footer. Copied from the current guide pages.
- `_layouts/article.html`: one article page.
- `articles/index.html`: the list page, a whole document with `layout: null` and `redirect_from: /timesheet-management/guides/`.
- `articles.js`: the `On this page` list and the topic tabs. Loaded by the two article templates only.
- `_articles/<slug>.html` x9: the nine guides. Front matter, then the old body.
- `sitemap.xml`: template as above.
- `styles.css`: list entries, larger first entry, topic label, tabs, takeaways box, `On this page`, related block, article image. The first paragraph directly inside `.article-body` takes the `.article-lead` look. `.guide-section`, `.guide-list` and `.guide-card` rules removed. Existing tokens only, no new colors or fonts.
- `index.html`, `timesheet-management/index.html`, `timesheet-management/vs-tempo/index.html`: nav link only.
- `WRITING.md`: how to add an article, with a front matter template to copy. Not published.
- `Gemfile`: `github-pages` gem for local builds. Not published.
- `timesheet-management/guides/`: deleted (moved with `git mv`).

### Task list for builder/implementer
1. [x] Get a local build working: `Gemfile` with the `github-pages` gem, installed under `vendor/bundle`, `bundle exec jekyll build`. The system Ruby is 2.6, so install a current Ruby with Homebrew first. Add `vendor`, `_site` and `.jekyll-cache` to `.gitignore`. If a local build cannot be made to work, stop and report. Do not push an untested build.
2. [x] Add `_config.yml`, the three includes, the article layout, `articles/index.html`, `articles.js`.
3. [x] Move each guide to `_articles/<slug>.html`. Front matter: `title` from its h1, `description` from its meta description, `summary` from its card on the current guides index, `topic: Jira time tracking`, `date` and `modified` from its JSON-LD, `redirect_from` its old address. The list is strictly newest first, so the five 6 December articles come before the four 29 November ones. Within one day keep the current guides index order: the article listed first today gets the latest time of that day. The larger first entry is therefore "How to stop time being logged on resolved Jira work items". No `cta`, `takeaways` or `image`.
4. [x] Body of each moved guide: everything inside `<article class="article container">` except the `<h1>` line and the `<p class="article-meta">` line, byte for byte, with one change: every `/timesheet-management/guides/<slug>/` link becomes `/articles/<slug>/`. A guide's FAQPage JSON-LD object moves to the end of its body as its own `<script type="application/ld+json">`, same content, lifted out of the array it shares with the Article object today. Stop and report if any body contains `{{` or `{%`.
5. [x] Turn `sitemap.xml` into the template. Change the nav link on the three hand-built pages. Update `styles.css`.
6. [x] Write `WRITING.md`: where the file goes, the front matter template, how to add an image, that a future date holds an article back, and how to preview locally.
7. [x] Build locally and check, with Playwright at 375px and 1280px: the list page, two article pages (one with a table, one with the code block), one old guide address forwarding. Compare the text of `.article-body` in each of the nine built articles with the old page's `<article>` text less its h1 and byline: they must match. Check `_site/sitemap.xml` parses as XML, that the three hand-built pages in `_site` differ from the repo files only in the nav link, and that opening `/articles/#topic=<slug>` directly shows that topic. Confirm `_site` holds no `HANDOFF` file. Add a throwaway second-topic article to see the tabs, then remove it.
8. [x] Commit as RLC Digital and push `main`. Wait for the Pages build (`gh api repos/rlcdigital/rlc-digital-website/pages/builds/latest`). If the build fails, GitHub keeps serving the old site: revert the commit, push, and report the error.
9. [x] On the live site check: `/articles/` and all nine articles return 200, all ten old addresses forward and each forwarding page names the new address as canonical, `/HANDOFF.md` and `/HANDOFF.html` return 404, `/sitemap.xml` lists the new addresses, home, product and vs-tempo pages look unchanged apart from the nav word.

### Acceptance criteria
- Adding one file `_articles/<slug>.md` with `title`, `summary`, `topic` and `date`, and pushing, publishes `/articles/<slug>/`, adds it to the top of `/articles/` and to `sitemap.xml`, with no other file edited.
- All nine guides read word for word as before at `/articles/<slug>/`, apart from the date in the byline.
- Every old guides address forwards to its new address and its forwarding page names the new address as canonical.
- Topic tabs are absent with one topic and present with two.
- An article with no image, takeaways or `cta` shows no empty box or gap for them.
- No horizontal scroll at 375px on the list page or an article.
- `HANDOFF.md` is no longer served by the site.
- Marketplace links on an article still get `utm_campaign=<slug>` from `analytics.js`, which is not changed.

### Open questions / risks
- The byline gains a publish date (`By RLC Digital. 6 December 2026.`). In Round 15 the owner removed "Updated" dates. This is the publish date, not an updated date, and is the architect's call from the list sketch the owner saw; say if it should go.
- First Jekyll configuration on a live site. Pages keeps the last good build if a build fails, and task 1 requires a local build first.
- The repo is public, so `HANDOFF.md` stays readable on GitHub. The exclude only stops the website serving it at `www.rlc.digital/HANDOFF.md`, which it does today.
- A forwarding page sends the visitor on without the query string, so an ad click that lands on an old guides address loses its `gclid` and utm tags. Before the move the architect lists every Google Ads and Reddit Ads final URL and every Marketplace listing link that points at a guides address, and the owner approves changing each to the new address.
- The article that leads the list changes: today the guides index opens with "How to approve timesheets in Jira Cloud"; newest first puts a 6 December article on top. Architect's call; say if one article should be pinned first.
- Builder, 2026-12-07: the four guides whose `<title>` differed from their h1 were restored through `seo_title`.
- Builder, 2026-12-07: Jekyll 3 lists a future-dated article in `site.articles` even though it does not write its page, so the list, related block and sitemap filter on `date <= site.time`. The `github-pages` gem also writes `/assets/css/style.css` (default theme) and `/redirects.json`; nothing links to either.
- Implementer, 2026-12-07: review fix round done: JSON-LD `</` escaped, topics matched by slug (tabs and related), lead entry follows the visible list, malformed or unknown `#topic=` falls back to All, modified-click on a tab not prevented, empty sitemap `lastmod` dropped, `page.image` escaped, `.article-topic` margin wins, and WRITING.md quoting, topic and `--future` notes. The re-review's four minor notes were also fixed: `og:image` escaped, JSON-LD `<` written as `\u003c`, topic tabs sorted with `sort_natural`, and the `.is-lead h2` indent.
- Not in this round: newsletter, search, read time, RSS, an image on list entries, rewriting the nine articles (Round 17, owner request of 2026-12-07: industry and best practice, then competitors, then how PRO does it; the rewrites show the app with animated GIFs, not video or still screenshots; all nine end on PRO, owner: "pro only").

## Round 15: humanizer pass on the nine guides, "Updated" dates removed (owner request, 2026-12-06)

Status: ready-for-build (owner approved on 2026-12-06; publishing is a separate approval)
Architect: Fable 5.2, 2026-12-06

### Goal
Ten wording changes from a humanizer pass over A1 to A9, and the visible "Updated <date>" removed from every guide (owner: "Remove all info about last updated date").

### Data contracts
No Jira calls (static site). Machine-readable dates stay: JSON-LD `datePublished` stays as is, JSON-LD `dateModified` becomes '2026-12-06' on every page this round changes, and `sitemap.xml` `lastmod` becomes 2026-12-06 for the same pages. Price footnotes ("checked on ...") stay; they date the prices, not the page.

### Copy
Word for word. No em or en dash. "user", never "person". Each row replaces the exact existing text.

#### All nine guides (A1 to A9)
- `<p class="article-meta">By RLC Digital. Updated <date>.</p>` becomes `<p class="article-meta">By RLC Digital.</p>`

#### A1 approve-timesheets-in-jira
- Lead, last sentence. From: `This guide shows the setup with Timesheet Management PRO, which runs the whole approval inside Jira and is free for sites with up to 10 users.` To: `Timesheet Management PRO runs the whole approval inside Jira and is free for sites with up to 10 users. The setup takes five steps.`
- "When an approver is away" paragraph becomes: `Approvals stall when one approver is on leave. An approver can name an alternate who approves alongside them, or forward one user's week to someone else. With team lead approvals, a team with no active lead passes its timesheets up to the parent team's leads, then to the space lead.`

#### A2 tempo-timesheets-alternatives
- Footnote, first two sentences become: `Prices are Atlassian Marketplace list prices in US dollars, checked on 29 November 2026. Feature notes come from each vendor's Marketplace listing and documentation, read in October and December 2026.` The rest of the footnote stays.

#### A5 stop-time-logging-on-resolved-jira-work-items
- First limit bullet. From: `It is set status by status, in every workflow that needs it.` To: `An admin has to add it to each status, in every workflow that needs it.`
- "What users see", first sentence. From: `A user who picks a date after the resolution date is told the day the work item was resolved and asked to pick an earlier date.` To: `The app tells the user which day the work item was resolved and asks for an earlier date.`

#### A6 free-clockwork-alternatives
- Lead, last two sentences. From: `This guide compares them. We make Timesheet Management LITE and PRO.` To: `We make Timesheet Management LITE and PRO, so read the comparison with that in mind.`

#### A7 log-a-week-of-time-in-jira
- Lead, last two sentences. From: `A Marketplace app adds one. This guide uses Timesheet Management LITE, which is free and writes Jira's own worklogs.` To: `Timesheet Management LITE adds one. It is free and writes Jira's own worklogs.`

#### A8 jira-time-tracking-report-by-user
- Lead, last sentence. From: `This guide covers both, using Timesheet Management LITE, which is free.` To: `Timesheet Management LITE is a free app that does this.`

#### A9 lock-timesheet-period-in-jira
- Lead, last sentence. From: `This guide shows the setup in Timesheet Management PRO, which is free for sites with up to 10 users.` To: `Timesheet Management PRO adds a period lock, and is free for sites with up to 10 users.`
- "What a lock does", last sentence. From: `A user who tries is told the week is locked and can no longer be changed.` To: `The app tells a user who tries that the week is locked and can no longer be changed.`

### Manifest changes
None.

### Module/component breakdown
- `timesheet-management/guides/<slug>/index.html` x9: byline; copy rows above on A1, A2, A5, A6, A7, A8, A9.
- `sitemap.xml`: `lastmod` for the nine guides.
- `styles.css`: no change expected.

### Task list for builder/implementer (round 15)
1. [x] Apply the byline change on all nine guides and the copy rows above.
2. [x] Set JSON-LD `dateModified` and sitemap `lastmod` to 2026-12-06 on the nine guides.
3. [x] Search the whole site for any other visible "Updated <date>" or "Last updated" text. Report what you find. Do not change pages outside the guides.
4. [x] Check locally: each guide at 375px and 1280px (byline line still looks right without the date), JSON-LD parses, no em or en dash, no "person" or "people", and none of the "From" strings above remains.
5. [x] Do not commit or push. Report the diff summary and the checks.

### Acceptance criteria (round 15)
- No guide shows "Updated" followed by a date.
- Every "To" string is present word for word and no "From" string remains.
- Nothing else in any guide's copy changed.

### Open questions / risks (round 15)
- Round 13 and 14 specify the dated byline; this round supersedes them.
- The A9 lead says "adds a period lock" where the owner was shown "adds one"; changed for clarity and reported to the owner.

## Round 14: five more guides, A2 "Choose it if" lines reworked (owner request, 2026-12-06)

Status: complete (built and published 2026-12-06, commit 5f7d680)
Architect: Fable 5.2, 2026-12-06

### Goal
Five more answer-first articles, each on a question Jira admins keep asking, plus a fix to A2: its "Choose it if" lines gave competitors reasons that PRO also covers (owner feedback, 2026-12-06). Each line now names something that app does and PRO does not.

### Data contracts

No Jira calls anywhere in this round (static site, no Forge). Everything in round 13's contracts applies unchanged (head, JSON-LD shapes, CTA links, page skeleton) with these values:

#### URLs
```
/timesheet-management/guides/stop-time-logging-on-resolved-jira-work-items/   A5
/timesheet-management/guides/free-clockwork-alternatives/                     A6
/timesheet-management/guides/log-a-week-of-time-in-jira/                      A7
/timesheet-management/guides/jira-time-tracking-report-by-user/               A8
/timesheet-management/guides/lock-timesheet-period-in-jira/                   A9
```

#### Dates
```ts
// A5 to A9: datePublished and dateModified '2026-12-06'. Byline: `By RLC Digital. Updated 6 December 2026.`
// A2: datePublished stays '2026-11-29', dateModified becomes '2026-12-06'. Byline becomes `By RLC Digital. Updated 6 December 2026.`
// A5, A7, A8, A9 carry ArticleLd and FaqLd. A6 has no FAQ, so ArticleLd only (same as A2).
```

#### Links
```ts
// PRO_LISTING and LITE_LISTING as in round 13. Every Marketplace CTA keeps data-cta="article".
// analytics.js (2026-12-06) adds default utm tags to Marketplace links at page load. Do not add utm values in the HTML.
const ATLASSIAN_KB = 'https://support.atlassian.com/jira/kb/how-to-restrict-log-work-on-a-specific-status/'; // A5, opens in a new tab, rel="noopener noreferrer"
```

### Copy
Word for word. No em or en dash. "user", never "person". Text in backticks is the exact string; `[text](url)` is a link. Quoted UI labels keep their straight double quotes.

#### Index (changes)
- meta description (also OG and Twitter): `Guides to time tracking in Jira Cloud: logging a week, reports by user, timesheet approvals, period locks, Tempo and Clockwork alternatives, and capitalizing development time.`
- Five new cards after the existing four, each the article h1 as a link plus one line:
  - A5: `Block it by status in Jira, or by date with a free app.`
  - A6: `Three options that stay free above 10 users.`
  - A7: `Fill in a whole week from one calendar.`
  - A8: `Time per user per day, with totals and export.`
  - A9: `Close approved weeks by hand or automatically.`

#### A2 (changes only; everything else on the page stays)
- Table, Timesheet Management PRO row, Approvals cell: `Space lead, specific users or groups, approvers per space, or team leads. Approvers can forward a week or name an alternate.`
- h2 `Timesheet Management PRO`, first paragraph becomes: `PRO writes Jira's own worklogs with the user as the author, and runs on Atlassian's Forge platform. Approvals can follow a team hierarchy: every lead of a team can approve, and a team with no active lead passes its timesheets up to the parent team. Approvers can forward a week or name an alternate, and approvers can be set for each space. Fill from status proposes worklogs from the time work items spent In Progress, for the user to review. A Planning tab shows each user's capacity, with holidays and time off counted. It has no mobile app and no calendar, Slack or IDE integrations.`
- Clockwork Pro, closing line becomes: `Choose it if you want time recorded automatically, with no step where the user reviews it. PRO proposes time from status history and the user confirms it.`
- TeamBoard TimePlanner, closing line becomes: `Choose it if you want leave requests and budgets in the same app. PRO plans capacity and counts time off, but has no leave approval and no budgets.`
- WorklogPRO, closing line becomes: `Choose it if you are moving from Jira Data Center and already use it there. PRO runs on Jira Cloud only.`
- ActivityTimeline, closing line becomes: `Choose it if you are moving from Jira Data Center, or you want resource planning that is not tied to a Jira board. PRO plans per board, by sprint or by week.`

#### A5
- title: `How to stop time logging on resolved Jira work items | RLC Digital`
- meta description: `Jira Cloud lets users log time on work items that are already resolved. Block it with a workflow property, or by date with Timesheet Management LITE, which is free.`
- h1: `How to stop time being logged on resolved Jira work items`
- lead: `Jira Cloud lets a user log time on a work item long after it was resolved. There are two ways to stop it: a workflow property that blocks logging in chosen statuses, or a Marketplace app that blocks by date. This guide covers both, and shows the date rule in Timesheet Management LITE, which is free.`

h2 `Why it matters`
`Time dated after a work item was resolved is usually a mistake: the wrong work item was picked, or the work item should have been reopened. It inflates the cost of finished work, and it is hard to find later because Jira has no report that lists it.`

h2 `Option 1: a workflow property in Jira`
`Jira has a status property named jira.permission.work.denied. An admin adds it to a status in the workflow editor, and users can no longer log work while a work item is in that status. Atlassian describes it in [Stop users from logging work in Jira based on issue status](ATLASSIAN_KB).`
`It has three limits:` (ul)
- `It is set status by status, in every workflow that needs it.`
- `It blocks by status, not by date. A user who finished the work on Monday cannot enter that time on Tuesday if the work item was resolved in between.`
- `It does not list the late entries that already exist.`

h2 `Option 2: block by date with Timesheet Management`
`Timesheet Management LITE and PRO have a rule called Resolution date enforcement. With it on, the app refuses any worklog dated after the work item's resolution date. Time dated on or before that day is still accepted, so a user can enter late the hours they worked before the work item was resolved.`

h2 `Set it up in four steps` (ol)
1. `Install Timesheet Management LITE from the Atlassian Marketplace. A Jira admin then selects it as the time tracking provider in Jira's time tracking settings, so its Log work action replaces Jira's own.`
2. `Open the app's Settings tab. In LITE the rule is the first section. In PRO it is under Timesheet Approvals, then General.`
3. `Select "Prevent logging work after a work item's resolution date".`
4. `Optional: set "Don't flag worklogs before" to today, so entries from before the rule are ignored.`

h2 `What users see`
`A user who picks a date after the resolution date is told the day the work item was resolved and asked to pick an earlier date. The same check runs on the Calendar, the Report, Fill from status and the Log work action on a work item.`

h2 `Find the entries that slipped through`
`The app cannot block time logged directly through Jira's REST API or by another app. It finds those entries afterwards. A Corrections view appears for any user who has one. It lists the work item, the worklog date and the resolution date, with Edit and Delete. Admins can view every user's corrections and export them to CSV. An optional weekday email goes to the users affected and to the app's admins.`

h2 `What it costs`
`LITE is free. PRO has the same rule and is free for sites with up to 10 users.`

h2 `Common questions`
- `Can Jira block time on resolved work items without an app?` / `Partly. The workflow property blocks logging in a status, in each workflow where an admin adds it. It cannot block by date.`
- `Can a user still enter late time for work done before the work item was resolved?` / `Yes. The rule only refuses time dated after the resolution date.`
- `What happens to late entries that already exist?` / `They show in the Corrections view, unless they were logged before the "Don't flag worklogs before" date.`
- `Are the hours still normal Jira worklogs?` / `Yes. Both apps write Jira's own worklogs with the user as the author.`

Two CTAs side by side: `Get LITE on the Atlassian Marketplace` (LITE_LISTING) and `Try PRO free on the Atlassian Marketplace` (PRO_LISTING).
Below, `.about-body`: `Need to freeze a whole week after approval? See [how to lock a timesheet period in Jira](/timesheet-management/guides/lock-timesheet-period-in-jira/).`

#### A6
- title: `Free Clockwork alternatives for Jira Cloud | RLC Digital`
- meta description: `Clockwork Lite is free up to 10 users and paid above. Three ways to track time in Jira Cloud that stay free at any size, compared with Clockwork Lite and Pro.`
- h1: `Free Clockwork alternatives for Jira Cloud`
- lead: `Clockwork Free became Clockwork Lite on 13 January 2025. Clockwork Lite is free for sites with up to 10 users and costs $0.40 per user per month for 11 to 100 users. Three options stay free at any size: Jira's built-in time tracking, Timesheet Management LITE and Clockify. This guide compares them. We make Timesheet Management LITE and PRO.`

h2 `At a glance`. `.compare-table.plain`, four columns. Header cells: blank, `Up to 10 users`, `Per user per month, 11 to 100 users`, `Where the time is kept`.

| App | Up to 10 users | Per user per month | Where the time is kept |
|---|---|---|---|
| Jira built-in time tracking | Free | Free | Jira worklogs. |
| Timesheet Management LITE | Free | Free | Jira worklogs. |
| Clockify | Free | Free | Clockify. Its newer Jira app also syncs to Jira worklogs. |
| Clockwork Lite | Free | $0.40 | Synced to Jira worklogs. |
| Timesheet Management PRO | Free | $0.80 | Jira worklogs. |
| Clockwork Pro | Free | $1.30 | Synced to Jira worklogs. |

h2 `Jira's built-in time tracking`
`Time tracking is part of Jira Cloud. Users log work on a work item, and Jira adds up the time spent and the time remaining. It has no weekly timesheet and no calendar view.`
`Choose it if you only need totals per work item.`

h2 `Timesheet Management LITE`
`LITE is free at every site size. It adds a week Calendar where a user clicks a day to log time, a weekly Report with saved views and export to CSV and Excel, and a timer on each work item's Work log tab. Fill from status proposes worklogs from the time a user's work items spent In Progress, and the user reviews them before they are created. It does not start or stop a clock by itself when a status changes.`
`Choose it if you want a calendar and a weekly timesheet that stay free as the site grows.`

h2 `Clockify`
`Clockify is a separate time tracker with free Jira apps. Users start a timer from a work item and run reports in Clockify, so each user needs a Clockify account. Its newer Jira app syncs time entries and Jira worklogs in both directions.`
`Choose it if you already use Clockify outside Jira.`

h2 `When Clockwork is still the right choice` (ul)
- `You want the clock to start and stop by itself as work items change status.`
- `Your site has 10 users or fewer, where Clockwork Lite and Clockwork Pro are both free.`
- `$0.40 per user per month is acceptable. A site with 50 users pays $20 a month.`

h2 `If you need approvals`
`None of the free options above has timesheet approvals. Timesheet Management PRO adds weekly submit, approve and lock, and is free for sites with up to 10 users. Clockwork Pro also has approvals.`

Two CTAs side by side: `Get LITE on the Atlassian Marketplace` (LITE_LISTING) and `Try PRO free on the Atlassian Marketplace` (PRO_LISTING).
Below, `.about-body`: `Comparing paid apps? See [5 Tempo Timesheets alternatives for Jira Cloud](/timesheet-management/guides/tempo-timesheets-alternatives/).`
`.footnote`: `Prices are Atlassian Marketplace list prices in US dollars, checked on 6 December 2026. Feature notes come from each vendor's Marketplace listing and documentation, read on 6 December 2026. Product names are trademarks of their owners. RLC Digital makes Timesheet Management LITE and PRO and is not affiliated with the other vendors.`

#### A7
- title: `How to log a week of time in Jira in one place | RLC Digital`
- meta description: `Jira Cloud makes you open each work item to log time. Log a whole week from one calendar with Timesheet Management LITE, a free app that writes Jira's own worklogs.`
- h1: `How to log a week of time in Jira in one place`
- lead: `In Jira Cloud you log time by opening a work item and choosing Log work, one work item at a time. Jira has no screen that shows your week or lets you fill it in. A Marketplace app adds one. This guide uses Timesheet Management LITE, which is free and writes Jira's own worklogs.`

h2 `What Jira does on its own`
`Jira stores each time entry as a worklog on a work item. To log a week you open every work item you touched. To check the week you search for those work items again, and Jira shows the total time on each one, not your hours per day.`

h2 `Log a week in four steps` (ol)
1. `Install Timesheet Management LITE from the Atlassian Marketplace and open it from the Apps menu. The Timesheet tab opens on the Calendar, a grid of the current week.`
2. `Click a day to log time, or drag across the hours you worked. Pick the work item and save.`
3. `Use the Recent Work Items panel beside the Calendar. It lists the work items assigned to you. Drag one onto a day to log time against it.`
4. `Open the Report view to check the week. It shows one row per work item, a column per day, and totals. Select a day cell to add or change time.`

h2 `Three ways to fill a week faster` (ul)
- `Repeat: when adding time, select Repeat and choose every day, weekdays only or custom days. One entry becomes up to 20.`
- `Fill from status: the app proposes worklogs from the time your work items spent In Progress this week. You review the list and create the ones you want.`
- `Move and resize: drag an entry to another day, or drag its edge to change how long it is.`

h2 `Timers`
`When a Jira admin selects LITE as the site's time tracking provider, each work item gets a Work log tab with a Start timer button. The Calendar shows the running timer with Stop and Discard.`

h2 `What it costs`
`LITE is free at every site size. Timesheet Management PRO has the same Calendar, adds weekly approvals, and is free for sites with up to 10 users.`

h2 `Common questions`
- `Does Jira have a weekly timesheet without an app?` / `No. Jira Cloud logs time one work item at a time.`
- `Are the hours still normal Jira worklogs?` / `Yes. LITE writes Jira's own worklogs with you as the author, so Jira reports and JQL still see them.`
- `Can I log time for another user?` / `No. Time is always logged under your own account.`
- `Can I see my total for the week?` / `Yes. The Report shows a total per work item, per day and for the week.`

Two CTAs side by side: `Get LITE on the Atlassian Marketplace` (LITE_LISTING) and `Try PRO free on the Atlassian Marketplace` (PRO_LISTING).
Below, `.about-body`: `Need the same view for a whole team? See [how to get a Jira time tracking report by user](/timesheet-management/guides/jira-time-tracking-report-by-user/).`

#### A8
- title: `Jira time tracking report by user | RLC Digital`
- meta description: `Jira Cloud has no report of time logged per user. Get part of the way with JQL, or use the weekly Report in Timesheet Management LITE, which is free.`
- h1: `How to get a Jira time tracking report by user`
- lead: `Jira Cloud has no built-in report that shows how much time each user logged in a week. You can get part of the way with JQL, or add a Marketplace app that reads the worklogs and totals them by user. This guide covers both, using Timesheet Management LITE, which is free.`

h2 `What you can do with JQL`
`This search lists the work items you logged time on this week:`
Code block (`<pre><code>`): `worklogAuthor = currentUser() AND worklogDate >= startOfWeek()`
`Replace currentUser() with another user to see their work items. The limit is the Time Spent column. It shows all the time on the work item from every user, not the hours that one user logged that week. To get real figures you would have to add up each worklog by hand.`

h2 `Get the report in three steps` (ol)
1. `Install Timesheet Management LITE from the Atlassian Marketplace. Open the Timesheet tab, then Report.`
2. `Pick the week. Use the User filter to choose one user or several, and the Space filter to narrow to a space.`
3. `Read the grid: one row per work item per user, a column per day, a total per row, a total per day and a total for the week.`

h2 `Save and share the view`
`Select Saved views to keep a set of filters under a name. A saved view can be shared with other users or sent as a link. Export CSV and Export Excel download the grid for payroll or a client.`

h2 `Who can see whose time`
`The app does not add its own permissions. A user sees time on the work items they can see in Jira, and nothing else.`

h2 `What PRO adds`
`Timesheet Management PRO adds a Team filter that can include sub-teams, a filter for draft, submitted and approved time, and a checkbox that shows only users with no time for the week. It also has a read only REST API for loading timesheets into a BI tool.`

h2 `What it does not do`
`The Report shows one week at a time, not a custom date range.`

h2 `What it costs`
`LITE is free at every site size. PRO is free for sites with up to 10 users.`

h2 `Common questions`
- `Does Jira have a time report by user?` / `No. Jira Cloud totals time per work item, not per user.`
- `Can I see which users logged no time?` / `In PRO, yes. Select "Only users with no time" on the Report.`
- `Can I export the report?` / `Yes. Both apps export the grid to CSV and Excel.`

Two CTAs side by side: `Get LITE on the Atlassian Marketplace` (LITE_LISTING) and `Try PRO free on the Atlassian Marketplace` (PRO_LISTING).
Below, `.about-body`: `Need someone to sign the hours off? See [how to approve timesheets in Jira Cloud](/timesheet-management/guides/approve-timesheets-in-jira/).`

#### A9
- title: `How to lock a timesheet period in Jira | RLC Digital`
- meta description: `Jira Cloud lets users change worklogs in any past week. Lock approved weeks by hand or automatically with Timesheet Management PRO, free for sites with up to 10 users.`
- h1: `How to lock a timesheet period in Jira`
- lead: `Jira Cloud has no period lock. A user with permission can add, edit or delete a worklog in any past week, including one that payroll or billing has already used. To lock a timesheet period you need a Marketplace app. This guide shows the setup in Timesheet Management PRO, which is free for sites with up to 10 users.`

h2 `What a lock does`
`In PRO a period is one week. A locked week is frozen for everyone: no logging, editing or deleting time, and no submitting, recalling, approving, rejecting or forwarding. A user who tries is told the week is locked and can no longer be changed.`

h2 `Lock a week by hand` (ol)
1. `Open Settings, then Timesheet Approvals, then Periods. Only Timesheet Management admins can lock or unlock a week.`
2. `The Periods table lists the last 12 weeks. Select Lock on the week you want to close.`
3. `To reopen a week, select Unlock on the same row.`

h2 `Lock weeks automatically`
`Under "Automatically lock a period", choose "Lock when all approved and on the day of" and pick a weekday. A week then locks once its submitted time is approved and that weekday has arrived, whichever comes later. The day is evaluated in UTC.`

h2 `What stops a week from locking` (ul)
- `Time that is waiting for approval.`
- `Time that was rejected and not yet resubmitted.`
- `The week is still running. The current week cannot be locked.`
`Time that was never submitted does not stop a lock.`

h2 `Set a start date`
`"Don't allow worklogs before the period containing" sets the earliest week the app accepts. Nothing before that date can be logged, edited or submitted through the app.`

h2 `If someone changes a locked week in Jira`
`The lock applies on the app's own screens. The app cannot block a change made directly through Jira's REST API or by another app. It records those changes, and the Periods table shows how many were made after the lock for each week.`

h2 `Month close for capitalization`
`Locking a week is separate from closing a month. PRO's Capitalization dashboard can close a month, which freezes that month's figures for finance. It does not stop time being logged. See [how to capitalize software development time from Jira](/timesheet-management/guides/capitalize-software-development-time-jira/).`

h2 `What it costs`
`Period locking is part of Timesheet Management PRO, which is free for sites with up to 10 users. From 11 users it is paid per user, at $0.80 per user per month for 11 to 100 users.`

h2 `Common questions`
- `Can Jira lock a time period without an app?` / `No. Jira Cloud has permissions for who can edit worklogs, but nothing that closes a week.`
- `Who can lock and unlock a week?` / `Timesheet Management admins. A Jira admin who is not on that list cannot.`
- `Does a week have to be approved before it locks?` / `Submitted time has to be approved. Time that was never submitted does not hold the week open.`
- `Does LITE have a period lock?` / `No. LITE can block time dated after a work item's resolution date, but it has no week lock.`

CTA (PRO_LISTING): `Try PRO free on the Atlassian Marketplace`
Below, `.about-body`: `Setting up approvals first? See [how to approve timesheets in Jira Cloud](/timesheet-management/guides/approve-timesheets-in-jira/).`

### Manifest changes
None (static site on GitHub Pages).

### Module/component breakdown
- `timesheet-management/guides/<slug>/index.html` x5: the new articles, built from an existing article page.
- `timesheet-management/guides/index.html`: meta description change and five more cards.
- `timesheet-management/guides/tempo-timesheets-alternatives/index.html`: the six A2 copy changes, the byline date, and `dateModified` in its JSON-LD.
- `styles.css`: only if the A8 code block needs a rule (`.article pre`), using existing tokens.
- `sitemap.xml`: five new URLs, `lastmod` 2026-12-06, priority 0.7. `lastmod` of A2 and the guides index becomes 2026-12-06.

### Task list for builder/implementer (round 14)
1. [x] Fetch `https://marketplace.atlassian.com/rest/2/addons/{key}/pricing/cloud/live` for Clockwork Lite (`clockwork-free-cloud`), Clockwork Pro (`clockwork-cloud`) and PRO (`com.rlcdigital.timesheet-management-pro`). Check the up to 10 users price and the 11 to 100 monthly per-user rate against A6 and A9. Confirm the LITE listing and Clockify (`clockify-timesheets-time-tracking-reports`) are free. If any differs, stop and report. Do not edit the numbers yourself.
2. [x] Build A5 to A9 from the copy above with head tags and JSON-LD per round 13's contracts and this round's dates.
3. [x] Apply the A2 changes and the index changes. Add the sitemap entries.
4. [x] Check locally with `python3 -m http.server`: every new and changed page at 375px (no horizontal scroll, A6 table readable, A8 code block does not overflow) and 1280px with a screenshot of each looked at; every internal link resolves; a Marketplace link gets the default utm tags with no landing query and keeps `?gclid=test1` when one is present; JSON-LD parses as JSON; no em or en dash and no "person" or "people" in any new or changed page.
5. [x] Do not commit or push. Report the diff summary and the checks. The owner approves publishing separately.

### Acceptance criteria (round 14)
- A5 to A9 exist with the copy word for word, each with Article JSON-LD; A5, A7, A8 and A9 also carry FAQPage JSON-LD.
- The guides index shows nine cards.
- A2 shows the six changed passages and nothing else changed in its copy.
- No horizontal scroll at 375px on any new or changed page.

### Open questions / risks (round 14)
- Product statements in A5 to A9 come from a read of the LITE, PRO and shared code on 2026-12-06 (tab names, labels, lock rules). The weekly grid is called "Report" in the UI, under the Timesheet tab; the workspace PRODUCT.md still says "Timesheet".
- A5: Atlassian's pages disagree on the value of `jira.permission.work.denied` (one says True, one says denied), so the copy names the property and links to Atlassian without giving a value.
- A5 calls Corrections a "view" because it is a sub-tab under Timesheet, not a top-level tab.
- A6: "Synced to Jira worklogs" for Clockwork Lite repeats the October research on Clockwork Pro and was not re-read for Lite. Clockify notes are from its two Marketplace listings read today. Clockwork Pro's approvals are from the October research.
- A6 says $0.40 for Clockwork Lite (live price today). HeroCoders' 2025 announcement said $0.35.
- A2: "leave requests and budgets" is from TeamBoard TimePlanner's listing tagline. Data Center availability of WorklogPRO and ActivityTimeline is from their Marketplace listings; Atlassian stopped selling Data Center to new customers on 2026-03-30, so the lines say "moving from". "Not tied to a Jira board" for ActivityTimeline is from its vendor site and was not tested.
- A8 states a limit plainly: the Report covers one week, with no custom date range.
- A9: the manual-lock refusal text in the app still mentions spaces "not yet submitted", though never-submitted time does not block a lock. The article follows the behaviour, not that message.

## Round 13: guides section with four articles (owner request, 2026-11-29)

Status: complete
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
| Timesheets by Tempo | $5.99 | $10 per month | One reviewer per timesheet, picked by the submitter. |
| Timesheet Management PRO | $0.80 | Free | Space lead, specific users or groups, or team leads. Approvers can forward a week or name an alternate. |
| Clockwork Pro | $1.30 | Free | Per user per period. A selected user or the team manager approves. |
| TeamBoard TimePlanner | $1.75 | Free | Approve, reject with a comment, or approve in bulk. The submitter picks the approver. |
| WorklogPRO | $2.00 | Free | Set per project, with bulk approve. |
| ActivityTimeline | $2.50 | $10 per month | Approve or unapprove. No reject action. |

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
1. [x] Fetch `https://marketplace.atlassian.com/rest/2/addons/{key}/pricing/cloud/live` for PRO (`com.rlcdigital.timesheet-management-pro`), Tempo (`is.origo.jira.tempo-plugin`), Clockwork Pro (`clockwork-cloud`), and the keys of TeamBoard TimePlanner (listing 1224927), WorklogPRO and ActivityTimeline (listing 1220860). Check each price in A1 to A4 against it: the 11 to 100 monthly per-user rate, the up to 10 users price, and PRO's $800 yearly at 100 users. If any differs, stop and report. Do not edit the numbers yourself.
2. [x] Confirm the LITE listing is free at every user tier. If not, stop and report.
3. [x] Add the CSS and build the index and the four articles from the copy above, with the head tags and JSON-LD.
4. [x] Add the Guides nav link to the three existing pages and the five sitemap entries.
5. [x] Check locally with `python3 -m http.server`: every new page at 375px (no horizontal scroll, table readable) and 1280px with a screenshot of each looked at; every internal link resolves; each `data-cta` link keeps `?gclid=test1`; JSON-LD parses as JSON; no em or en dash and no "person" or "people" in any new page.
6. [x] Commit as RLC Digital, push `main`, confirm all five URLs return 200 on www.rlc.digital.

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
