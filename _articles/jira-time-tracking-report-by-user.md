---
title: The guide to time reports by user in Jira
seo_title: Jira time tracking report by user
summary: What a report of time by user should show, who can see whose time, how far Jira gets on its own, and how teams build one.
description: "What a time report by user is for, what it has to show, who can see another user's time, and how to build one in Jira Cloud with JQL and its limits. A guide for managers and admins."
topic: Jira time tracking
date: 2026-12-06 10:00
modified: 2026-12-08
takeaways:
  - A report by user totals worklogs per user per day. A work item's total cannot tell you who logged the time, or when.
  - Look for the users who logged nothing, not only at the hours that are there. A report built from worklogs alone never lists them.
  - Jira permissions decide whose time a report can show, so two users can run the same report and get different totals.
preview_image: /assets/articles/jira-time-tracking-report-by-user/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/jira-time-tracking-report-by-user/
---

*It is Friday afternoon. A manager has to send payroll the hours each user on the team worked this week, and a client has asked who worked on their project.*

*Jira shows a total on each work item. It does not show who logged that time, or on which day.*

A time report by user totals worklogs per user per day. Each worklog in Jira already holds the user, date and hours, so the report only regroups data Jira has.

## What a report by user is for

Teams use this report for three jobs:

- Payroll, when users are paid for the hours they log, usually from approved time only.
- Client invoices, when a bill lists who worked and for how long.
- Finding missing time. An empty Wednesday is easier to ask about on Thursday than a month later.

The third is the hard one. A user who logged nothing leaves no worklog, so a report built only from worklogs never lists them.

## What the report has to show

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: what a report by user has to show" markdown="1">

| Part | What it shows | Why it matters |
|---|---|---|
| Time per user per day | A row per user and work item, a column per day | Payroll and invoices count hours by day |
| Totals | A total per row, per day and for the period | The week checks against the hours worked at a glance |
| Users with no time | Users in a team or space who logged nothing | Missing time is found while the week is fresh |
| Filters | User, team, space and the status of the time, such as draft or approved | Payroll reads approved time; a team lead reads one team, perhaps with its sub-teams |
| Period | A week, or a range of dates | A weekly check and a monthly invoice need different ranges |
| Saved views | A set of filters kept under a name and shared | Everyone reads the same report every week |
| Export | A file such as CSV or Excel | Payroll and billing systems take files |

</div>

## Who can see whose time

In Jira, a user sees a worklog when they can see its work item. Atlassian's [REST documentation for worklogs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-worklogs/) lists the conditions: permission to browse the work item's space, permission to view the work item where issue-level security is set, and, if the worklog is restricted to a group or role, membership in it.

So two managers can run the same search and get different totals. Apps can add rules of their own, such as a permission to see other users' worklogs. Before payroll gets a total, check that whoever ran the report can see every space the team works in.

## Building the report in Jira alone

Jira Cloud has no screen that totals time by user. The time tracking report on Atlassian's page on [logging time](https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue/) compares estimates, a different question. A search gets you part of the way:

1. Search with JQL for the work items with time logged this week: `space = ABC AND worklogDate >= startOfWeek()`. Atlassian's [JQL fields](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) page says `worklogDate` finds work items where someone logged work on those dates. By default `startOfWeek()` starts the week on Sunday when ISO8601 for the date picker is turned off in Look and feel settings.
2. Open the Work log in each work item's activity section and note the user, date and hours of each entry from this week.
3. Add the entries up per user per day in a spreadsheet.

The search returns work items, not hours: each one once, whoever logged on it, with its worklogs from other weeks. The Cloud JQL fields page lists two worklog fields, `worklogDate` and `worklogComment`, and neither picks out who logged the time. If a work item has more than 1,000 worklogs, JQL searches only the most recent ones. And the search shows only what the user running it can see.

Take a made-up team of three: Ana, Ben and Cara. The search returns ABC-101 and ABC-102. ABC-101 holds 10 hours of worklogs in all, 3 of them from last month. Counting the Work logs by hand gives this:

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: hours per user per day in the example" markdown="1">

| User | Mon | Tue | Wed | Thu | Fri | Total |
|---|---|---|---|---|---|---|
| Ana | 2 (ABC-101) | 1 (ABC-101) | | | 5 (ABC-102) | 8 |
| Ben | | | 4 (ABC-101) | 2 (ABC-102) | | 6 |
| Cara | | | | | | 0 |

</div>

The week holds 14 hours, 7 on each work item. Only the Work log of ABC-101 separates this week's 7 hours from last month's 3. Cara is on the list only because the manager knew to look for her. The search alone never shows her.

## How teams handle this today

### Export and pivot

Someone copies the week's worklogs into a spreadsheet, by hand from the search above or through Jira's REST API, which returns a work item's worklogs, and pivots them into users by days. Teams with a BI tool feed it the same way. The sheet is rebuilt every week, and a pivot of worklogs still has no row for a user who logged nothing.

### Jira on its own

This is the recipe above: one search, each Work log read by hand, and the limits that come with it.

### Jira time tracking apps

Time tracking apps for Jira add a view that groups logged time by user, with filters, an export and their own rules for who sees other users' time. Three examples:

- Timesheets by Tempo has a Logged Time report that filters by users and Tempo teams, groups by User or Team and exports to CSV, Excel, PDF or raw data. Seeing other users' worklogs in a space needs the View All Worklogs permission, and a saved report shared with named users shows each of them only what they may view.
- Clockwork's Timesheet tab shows all users' time, or a manager's own team when the view is restricted, and its Permissions decide who can open the tab. It filters by user, breaks time down by users, groups by days, weeks, months or quarters and exports to Excel or CSV. Its Clockwork Teams filter (Pro version only) can also show users without any worklogs.
- ActivityTimeline's Timesheets module shows logged time for a chosen period, filtered by team or users, approval status and more depending on configuration, and grouped by levels such as User, Project, Jira issue. Its Progress view shows whether users have completed their expected time reporting. It exports to Excel, and what each user sees depends on their ActivityTimeline role and permissions.

## Time reports by user in Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app whose Timesheet tab has a Report view: one week as a grid, with a row for each user and work item, a column for each day, and a total for each row, each day and the week.

The Filter pill picks spaces or teams, and Include sub-teams adds every team beneath a picked team, up to 10 picked teams. A Status filter narrows the grid to Draft, Submitted or Approved time, and a User filter to chosen users. Four pills show the hours that are Approved, Submitted, Draft or Rejected.

With a team or space picked, users who logged nothing that week show as No time logged rows, and Only users with no time keeps just those rows. The check covers up to 100 users at a time and is off while a Status filter is set. When it rests only on the work items the viewer can see in Jira, PRO says so under the grid.

Saved views keep a set of filters under a name. Sharing a view gives it a link to send. Export downloads the week on screen as a CSV or Excel file.

For other systems, PRO has a read-only REST API that returns approved timesheets to Timesheet Management admins.

The Report shows one week at a time, not a custom range of dates.

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | Tempo, Clockwork and ActivityTimeline | Timesheet Management PRO |
|---|---|---|
| Period of the report | Tempo: a predefined period or a custom range of days. Clockwork: a predefined option or a range set on the calendar. ActivityTimeline: a custom start and end date or a predefined period | One week at a time |
| Sharing a saved report | Tempo: shared with named users, who see only what they have permission to view. ActivityTimeline: a saved dashboard, shared with users or teams depending on permissions | A shared view gets a link to send |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/jira-time-tracking-report-by-user/report-by-user.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/jira-time-tracking-report-by-user/report-by-user.gif" alt="ALT_TBD" width="WIDTH_TBD" height="HEIGHT_TBD" loading="lazy">
  </picture>
  <figcaption>CAPTION_TBD</figcaption>
</figure>

## Common questions

### Does Jira have a time report by user?

No. Each worklog holds the user, date and hours, but Jira Cloud has no screen that totals them by user. A JQL search finds the work items with time logged, and you count the hours per user by hand from each Work log.

### Can I see which users logged no time?

Not from a Jira search: a user who logged nothing has no worklog for it to find. You need a list of who should have logged time, such as a team, to compare against. In Timesheet Management PRO, pick a team or space on the Report and users who logged nothing show as No time logged rows.

### Who can see another user's time?

In Jira, any user who can see the work item: that takes the permission to browse its space and, where issue-level security is set, to view the work item. A worklog restricted to a group or role shows only to its members. Apps can add rules of their own.

### Can the report be exported?

Jira alone has no report by user to export. The spreadsheet you build from the Work logs is the file. The three apps named above export theirs to Excel, and Tempo and Clockwork to CSV as well.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Jira have a time report by user?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Each worklog holds the user, date and hours, but Jira Cloud has no screen that totals them by user. A JQL search finds the work items with time logged, and you count the hours per user by hand from each Work log."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see which users logged no time?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not from a Jira search: a user who logged nothing has no worklog for it to find. You need a list of who should have logged time, such as a team, to compare against. In Timesheet Management PRO, pick a team or space on the Report and users who logged nothing show as No time logged rows."
      }
    },
    {
      "@type": "Question",
      "name": "Who can see another user’s time?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Jira, any user who can see the work item: that takes the permission to browse its space and, where issue-level security is set, to view the work item. A worklog restricted to a group or role shows only to its members. Apps can add rules of their own."
      }
    },
    {
      "@type": "Question",
      "name": "Can the report be exported?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jira alone has no report by user to export. The spreadsheet you build from the Work logs is the file. The three apps named above export theirs to Excel, and Tempo and Clockwork to CSV as well."
      }
    }
  ]
}
</script>
