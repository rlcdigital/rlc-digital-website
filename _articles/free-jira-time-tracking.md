---
title: Free time tracking for Jira Cloud teams of up to 10 users
seo_title: Free time tracking for Jira Cloud, up to 10 users
summary: What a Jira Cloud site with up to 10 users can use to track time without paying, which apps are free at that size and which charge.
description: "A Jira Cloud site with up to 10 users can track time without paying in Jira itself, Timesheet Management LITE, Timesheet Management PRO and four other Marketplace apps. We compare Jira's tracking, LITE and PRO, list the other apps with their prices and say what changes at 11 users."
topic: Jira time tracking
date: 2026-11-29 09:00
modified: 2026-12-08
takeaways:
  - "Most options here are free on a site with up to 10 users: Jira's built-in time tracking, Timesheet Management LITE, Timesheet Management PRO and four of the six other apps named."
  - Jira's tracking and LITE have no approvals or period locks. PRO adds weekly approvals and week locks, and from 11 users it is paid for every user on the site.
  - Clockwork Lite, Clockwork Pro, TeamBoard TimePlanner and WorklogPRO are also free at this size. Timesheets by Tempo and ActivityTimeline's Standard edition charge $10 a month.
preview_image: /assets/articles/log-a-week-of-time-in-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/free-jira-time-tracking/
---

*A team of eight runs Jira Cloud on the Free plan and wants to track its hours without starting a new bill.*

Most options in this article cost a site with up to 10 users nothing. Jira's built-in time tracking, Timesheet Management LITE and Timesheet Management PRO are free at this size, and so are Clockwork Lite, Clockwork Pro, TeamBoard TimePlanner and WorklogPRO. This article looks closely at three: Jira's own tracking and the two apps we make, LITE and PRO, and lists the rest with their prices. PRO is paid only above 10 users. Jira's own [Free plan](https://www.atlassian.com/software/jira/pricing) covers up to 10 users, so on the Free plan a site this size pays nothing for Jira either.

## At a glance

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: free Jira time tracking options compared" markdown="1">

| Option | Up to 10 users | Per user per month, 11 to 100 users | Week view | Approvals and period locks | Where the time is kept |
|---|---|---|---|---|---|
| Jira's built-in time tracking | Included in Jira | Included in Jira | No | No | Jira worklogs |
| Timesheet Management LITE | Free | Free | Calendar and weekly Report | No | Jira worklogs |
| Timesheet Management PRO | Free | $0.80 | Calendar and weekly Report | Weekly approvals and week locks | Jira worklogs |

</div>

Prices are Atlassian Marketplace list prices for Jira Cloud, in US dollars with monthly billing. Prices and feature notes, which come from each vendor's Marketplace listing and documentation, were read on December 8, 2026. Product names are trademarks of their owners. RLC Digital makes Timesheet Management LITE and PRO and is not affiliated with the other vendors.

The Marketplace lists other free time tracking apps that this article does not cover.

## Jira's built-in time tracking

Time tracking comes with Jira Cloud and is on by default. Users log time on one work item at a time, from More actions and then Log work, or from the Time tracking field. Jira compares time spent with the estimate.

Jira has no screen that shows a user's week or their hours per day, and a work item's Time spent is its total, not one user's week. Worklog permissions apply to every date at once, so there is no way to approve a week or close a past period.

## Timesheet Management LITE

LITE is a free Marketplace app at every site size, and its Calendar and Report open from Apps. In the Calendar, each user sees their own week and clicks a day, or drags in a work item from Recent Work Items, to log time. Repeat logs the same time on several days. Fill from status proposes worklogs from the time the user's work items spent in a status and saves nothing until the user creates them. Once a Jira admin makes LITE the time tracking provider, work items get its Log work action and a Work log LITE tab with a timer.

The Report is a weekly grid of users and work items by day, with totals. It filters by space and user, saves views that can be shared by link, and exports to CSV or Excel. Everything is a normal Jira worklog.

LITE has no approvals and no period locks. It does not start or stop a timer by itself when a status changes, and its Report shows one week at a time with no team filter.

## Other apps at this size

Four of these six apps are free for sites with up to 10 users.

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: what other Jira time tracking apps charge" markdown="1">

| App | Up to 10 users | Per user per month, 11 to 100 users | What gets approved |
|---|---|---|---|
| Clockwork Lite | Free | $0.40 | No approvals |
| Clockwork Pro | Free | $1.30 | A user's time for a period |
| TeamBoard TimePlanner | Free | $1.75 | A daily or weekly timesheet |
| WorklogPRO | Free | $2.00 | A user's time in one project for a period |
| ActivityTimeline (Standard edition) | $10 a month | $2.50 | Single worklogs |
| Timesheets by Tempo | $10 a month | $5.99 | A user's timesheet for a period, and project time with Tempo Financial Manager |

</div>

Clockwork Lite is the only one of the six without approvals. In Clockwork Pro, WorklogPRO and ActivityTimeline, an admin turns approvals on first. Each app with approvals can stop edits inside the app once time is submitted or approved, and Tempo, Clockwork Pro, TeamBoard TimePlanner, WorklogPRO and ActivityTimeline document period locks as well. Clockwork Pro's billing periods and TeamBoard's locks need that app as the time tracking provider, and the Clockwork Pro and WorklogPRO locks hold only inside the app.

Both Clockwork editions have automatic timers that record the time an assignee has a work item in an active status, with no action from the user. Jira's built-in tracking, LITE and PRO have no automatic timer. Fill from status in LITE and PRO proposes worklogs from status history instead, and saves them only when the user creates them.

## How to choose

Does anyone need to approve the time or freeze a past week? Then Jira's tracking and LITE will not do. PRO, Clockwork Pro, TeamBoard TimePlanner and WorklogPRO all have approvals and cost nothing at this size.

Do users want to see their week in one place? Jira has no week view, so they need LITE, PRO or another app.

Will the site pass 10 users soon? Jira's Free plan stops at 10 users, and the paid apps above then charge for every user on the site. Jira's own tracking and LITE add nothing to that bill.

Install LITE or PRO, not both. Jira allows one time tracking provider per site.

## What Timesheet Management PRO adds for a team of up to 10

Timesheet Management PRO has the same Calendar and Report as LITE and writes the same Jira worklogs. Users submit a week, and approvers approve it, reject it with a reason or forward it to another user. An admin chooses who approves: the space lead, named users or groups, an approver per space, or the team lead on the work item.

A week can be locked by hand, or automatically on a chosen day once every timesheet in it is approved. In PRO, nobody can change, submit or approve time in a locked week. PRO cannot block a change made directly in Jira, through the REST API or by another app. When such a change reaches an approved week, PRO sends it back for approval, marked "Needs re-approval". PRO also has a Capitalization report that splits time into CAPEX and OPEX.

PRO is free only while the site has 10 users or fewer. From 11 users it is paid for every user on the site, at $0.80 per user per month for 11 to 100 users. A team that expects to grow and does not need approvals can stay free on LITE.

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/log-a-week-of-time-in-jira/log-week.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/log-a-week-of-time-in-jira/log-week.gif" alt="The Log time from status history dialog in Timesheet Management PRO. A filter narrows it to one work item, and it proposes five worklogs, one for each weekday from 9:00 AM to 5:00 PM. The user unticks one row and ticks it again, and the button at the bottom reads Create 5 worklogs." width="900" height="660" loading="lazy">
  </picture>
  <figcaption>Fill from status in PRO proposes a week of worklogs from status history. LITE has it too.</figcaption>
</figure>

## Common questions

### Is Jira time tracking free?

Yes. It comes with Jira Cloud and is on by default. On Jira's Free plan, which covers up to 10 users, the site pays nothing for it.

### What happens when my site reaches 11 users?

Jira's Free plan covers up to 10 users, so the site moves to a paid Jira plan, and Jira's time tracking comes with it. LITE stays free. PRO becomes paid for every user on the site, $8.80 a month at 11 users at list price. The other apps named here charge their per-user price for every user too.

### Can I move from LITE to PRO later?

Yes. Both write Jira's own worklogs, so the time already logged stays where it is. A Jira admin then makes PRO the time tracking provider, and LITE's saved views and settings do not carry over.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Jira time tracking free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. It comes with Jira Cloud and is on by default. On Jira's Free plan, which covers up to 10 users, the site pays nothing for it."
      }
    },
    {
      "@type": "Question",
      "name": "What happens when my site reaches 11 users?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jira's Free plan covers up to 10 users, so the site moves to a paid Jira plan, and Jira's time tracking comes with it. LITE stays free. PRO becomes paid for every user on the site, $8.80 a month at 11 users at list price. The other apps named here charge their per-user price for every user too."
      }
    },
    {
      "@type": "Question",
      "name": "Can I move from LITE to PRO later?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Both write Jira's own worklogs, so the time already logged stays where it is. A Jira admin then makes PRO the time tracking provider, and LITE's saved views and settings do not carry over."
      }
    }
  ]
}
</script>
