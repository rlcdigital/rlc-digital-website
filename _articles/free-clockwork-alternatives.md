---
title: Free Clockwork alternatives for Jira Cloud
seo_title: Free Clockwork alternatives for Jira Cloud
summary: Two ways to track time in Jira Cloud that stay free above 10 users, compared with Clockwork Lite and Clockwork Pro.
description: "Clockwork Lite and Clockwork Pro are free up to 10 users and paid above. Of the Jira Cloud time tracking options compared here, two stay free at any size. We compare them on price and on what each one does."
topic: Jira time tracking
date: 2026-12-06 12:00
modified: 2026-12-20
takeaways:
  - Clockwork Lite and Clockwork Pro are free for sites with up to 10 users, then list at $0.40 and $1.30 per user per month for 11 to 100 users.
  - "Of the options compared here, two stay free above 10 users: Jira's built-in time tracking and Timesheet Management LITE."
  - Neither free option has timesheet approvals or period locks. Above 10 users, those come with a paid app.
preview_image: /assets/articles/jira-time-tracking-report-by-user/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/free-clockwork-alternatives/
---

*Your Jira site adds its eleventh user, and the Clockwork bill starts.*

Of the options compared here, two stay free above 10 users: Jira's built-in time tracking and Timesheet Management LITE. Jira's own [Free plan](https://www.atlassian.com/software/jira/pricing) covers up to 10 users, so larger sites pay for Jira, and these two add nothing to that bill. Both Clockwork editions are free up to 10 users and paid above. HeroCoders' documentation dates the change to January 13, 2025, when Clockwork Free became Clockwork Lite, a paid app. We make Timesheet Management LITE and PRO.

## At a glance

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: free Clockwork alternatives compared" markdown="1">

| Option | Up to 10 users | Per user per month, 11 to 100 users | Where the time is kept | Approvals and period locks |
|---|---|---|---|---|
| Jira's built-in time tracking | Included in Jira | Included in Jira | Jira worklogs | No |
| Timesheet Management LITE | Free | Free | Jira worklogs | No |
| Clockwork Lite | Free | $0.40 | Jira worklogs, synced by Clockwork | No |
| Clockwork Pro | Free | $1.30 | Jira worklogs, synced by Clockwork | Approvals per user and period, and billing periods that lock a chosen timeframe |
| Timesheet Management PRO | Free | $0.80 | Jira worklogs | Weekly approvals and week locks |

</div>

Prices are Atlassian Marketplace list prices for Jira Cloud, in US dollars with monthly billing. Prices and feature notes, which come from each vendor's Marketplace listing and documentation, were read on December 8, 2026. Product names are trademarks of their owners. RLC Digital makes Timesheet Management LITE and PRO and is not affiliated with the other vendors.

The Marketplace lists other free time tracking apps, some tied to an outside service, that this article does not cover. Clockify, listed here before, now limits its Free plan to 5 users.

## Jira's built-in time tracking

Time tracking comes with Jira Cloud and is on by default. Users log time on one work item at a time, from More actions and then Log work, or from the Time tracking field. Jira compares time spent with the estimate.

Jira has no screen that shows a user's week or their hours per day, and a work item's Time spent is its total, not one user's week. Worklog permissions apply to every date at once, so there is no way to approve a week or close a past period.

## Timesheet Management LITE

LITE is a free Marketplace app at every site size, and its Calendar and Report open from Apps. In the Calendar, each user sees their own week and clicks a day, or drags in a work item from Recent Work Items, to log time. Repeat logs the same time on several days. Fill from status proposes worklogs from the time the user's work items spent in a status and saves nothing until the user creates them. Once a Jira admin makes LITE the time tracking provider, work items get its Log work action and a Work log LITE tab with a timer.

The Report is a weekly grid of users and work items by day, with totals. It filters by space and user, saves views that can be shared by link, and exports to CSV or Excel. Everything is a normal Jira worklog.

LITE has no approvals and no period locks. It does not start or stop a timer by itself when a status changes, and its Report shows one week at a time with no team filter.

## Clockwork Lite and Clockwork Pro

Clockwork, from HeroCoders, has two Marketplace listings. A site can switch between them without losing worklog data.

Clockwork Lite has automatic timers, which record the time an assignee has a work item in an active status, plus manual timers and manual worklogs. In Lite, the timer mode and working hours are set for the whole site only. Its My Work view has a timesheet and a calendar, without copy and paste, repeat worklogs, calendar integrations or dragging in recent work items. Timesheet filters leave out custom fields, worklog attributes and teams, and export covers worklogs only.

Clockwork Pro adds those calendar features, saved reports, cost and revenue tracking, logging work for other users, timer modes per space, and working hours per space and per user. Approvals and billing periods are only in Clockwork Pro. Once a Jira admin enables approvals, a reviewer approves each user's period or asks for an update. A billing period stops users adding, editing or removing worklogs in a chosen timeframe and needs Clockwork Pro as the time tracking provider. It locks on a date or by hand and can be reopened, and Global Exemptions let chosen users still edit. HeroCoders' documentation says both locks hold only inside Clockwork: the Jira REST API and the Jira mobile app can get past them.

## When Clockwork is still the right choice

Clockwork's automatic timers log time from workflow status with no action from the user, in Lite as well as Pro. Jira has nothing like it, and LITE's Fill from status proposes time only when the user asks, for the user to confirm.

Clockwork Lite has the lowest list price of the paid apps in the table. Clockwork Pro also lets chosen users log work for their team, which Timesheet Management PRO does not.

## How to choose

If someone has to approve the time or freeze a past period, neither free option will do.

Should time be recorded without users entering it? Of the options here, only Clockwork's automatic timers do that. With Jira or LITE, users log their own time.

Jira has no week view, so users who want to see their week in one place need LITE, PRO or one of the Clockwork editions.

Then price the shortlist at your real user count, because Marketplace apps charge for every Jira user on the site. For 50 users, Clockwork Lite lists at $20 a month, Timesheet Management PRO at $40 and Clockwork Pro at $65, and Jira's time tracking and LITE at $0. Each comes on top of your Jira plan.

## Timesheet Management PRO for teams that need approvals

Timesheet Management PRO has the same Calendar and Report as LITE and writes the same Jira worklogs. Users submit a week, and approvers approve it, reject it with a reason or forward it to another user. An admin chooses who approves: the space lead, named users or groups, an approver per space, or the team lead on the work item. The Report adds a team filter and, once a team or space is picked, lists users with no time logged that week, based mainly on what the viewer can see in Jira. PRO is paid above 10 users, so it is not one of the free options here.

A week can be locked by hand, or automatically on a chosen day once every submitted timesheet in it is approved. In PRO, nobody can change, submit or approve time in a locked week. PRO cannot block a change made directly in Jira, through the REST API or by another app. When such a change reaches an approved week, PRO sends it back for approval and records "Needs re-approval" in Approval history. PRO also has a Capitalization report that splits time into CAPEX and OPEX, and Close month to freeze a past month's figures.

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/jira-time-tracking-report-by-user/report-by-user.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/jira-time-tracking-report-by-user/report-by-user.gif" alt="The Report in Timesheet Management PRO filtered to one space for the week of Dec 6. Each row is a user and a work item with hours per day and a total, and three users show No time logged. With Only users with no time ticked, only those three users remain." width="1200" height="498" loading="lazy">
  </picture>
  <figcaption>PRO's Report for one space: a week by user, then only the users with no time in that space.</figcaption>
</figure>

## Common questions

### Is Clockwork still free?

For sites with up to 10 users, yes: Clockwork Lite and Clockwork Pro both cost nothing. From 11 to 100 users, Clockwork Lite lists at $0.40 per user per month and Clockwork Pro at $1.30. HeroCoders says sites still on the old Clockwork Free can keep using it, with timesheets limited to 45 days and no new features, and that updating or reinstalling it moves them to a paid license.

### Which Jira time tracking options stay free above 10 users?

Of the options compared here, two: Jira's built-in time tracking, which comes with your Jira plan, and Timesheet Management LITE. Both keep time as Jira worklogs, and neither has approvals or period locks.

### Can I get timesheet approvals for free?

Among the apps compared here, only on a site with up to 10 users, where Clockwork Pro and Timesheet Management PRO are both free. Jira's built-in time tracking, Timesheet Management LITE and Clockwork Lite have no approvals.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Clockwork still free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For sites with up to 10 users, yes: Clockwork Lite and Clockwork Pro both cost nothing. From 11 to 100 users, Clockwork Lite lists at $0.40 per user per month and Clockwork Pro at $1.30. HeroCoders says sites still on the old Clockwork Free can keep using it, with timesheets limited to 45 days and no new features, and that updating or reinstalling it moves them to a paid license."
      }
    },
    {
      "@type": "Question",
      "name": "Which Jira time tracking options stay free above 10 users?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Of the options compared here, two: Jira's built-in time tracking, which comes with your Jira plan, and Timesheet Management LITE. Both keep time as Jira worklogs, and neither has approvals or period locks."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get timesheet approvals for free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Among the apps compared here, only on a site with up to 10 users, where Clockwork Pro and Timesheet Management PRO are both free. Jira's built-in time tracking, Timesheet Management LITE and Clockwork Lite have no approvals."
      }
    }
  ]
}
</script>
