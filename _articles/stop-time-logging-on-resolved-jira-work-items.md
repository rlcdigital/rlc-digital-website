---
title: The guide to keeping time off resolved Jira work items
seo_title: How to stop time logging on resolved Jira work items
summary: Why late time matters, blocking it by status or by date, and finding the late entries already in Jira.
description: "What time logged after a work item was resolved costs, how blocking by status compares with blocking by date, what Jira Cloud can do on its own, and how to find late entries that already exist. A guide for managers and admins."
topic: Jira time tracking
date: 2026-12-06 13:00
modified: 2026-12-08
takeaways:
  - Time dated after a work item was resolved is usually a mistake, and it raises the cost of work that is already finished.
  - A date rule refuses time dated after resolution and still accepts hours worked before it. A status rule refuses both.
  - Blocking new late time does not fix the entries already in Jira. Find them, send each one to the user who logged it, and set a cutoff date for old history.
preview_image: /assets/articles/stop-time-logging-on-resolved-jira-work-items/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/stop-time-logging-on-resolved-jira-work-items/
---

*A feature shipped in March. In May, its cost in the project report is still going up.*

*Someone opens the work item and finds worklogs from April and May on a work item that was resolved weeks ago. Some belong to other work. A few are real hours that a user entered late.*

Late time is a worklog dated after the day its work item was resolved. Keeping time off resolved work items means stopping new late time where you can, and finding the late time that got through, so the cost of finished work stops moving.

## Why late time matters

Most late time is a mistake. A user picks the wrong work item from a list of recent ones, or keeps logging on a work item that should have been reopened, or follow-up work never got a work item of its own.

Each mistake costs something:

- The finished work item looks more expensive than it was, and the work that really took the hours looks cheaper.
- If finance capitalizes development time, hours on a feature that already shipped can land in the wrong month's figures. See [the guide to software capitalization in Jira](/articles/capitalize-software-development-time-jira/).
- The entries are hard to find later. Jira has no report that lists time dated after a work item was resolved.

Some late time is honest, though. A user who worked on Monday and logs it on Tuesday, after the work item was resolved Monday night, is entering real hours late. A good rule refuses the first kind and lets the second through.

## Two ways to block it: by status or by date

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: blocking late time by status or by date" markdown="1">

| Method | What it refuses | Verdict |
|---|---|---|
| By status | Any new time while the work item is in a blocked status, whatever date the time carries | Simple, and Jira can do it alone. It also refuses real hours entered a day late |
| By date | Time dated after the day the work item was resolved | Accepts earlier work entered late and refuses the rest. Jira cannot block by date on its own |

</div>

As an illustration, take one work item and one user:

1. Monday: the user spends 3 hours on the work item.
2. Monday night: a teammate resolves it, and it moves to Done.
3. Tuesday: the user logs the 3 hours, dated Monday.

With a status rule on Done, the worklog is refused, though the hours are real and were worked before the work item was resolved. With a date rule, Monday is not after the resolution date, so the worklog is accepted. The same date rule would refuse an hour dated Tuesday.

## Blocking by status in Jira

Jira Cloud has a workflow property for this. Atlassian's page on [workflow properties](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) lists `jira.permission.work.denied`, which turns off work logging while a work item is in a given status. To add it:

1. In a company-managed space, open Settings, then Work items, then Workflows, and edit the workflow. In a team-managed space, open Space settings, then Work types, pick a work type and choose Edit workflow.
2. Select the status where logging should stop, such as Done.
3. Next to Properties, add a new property with the key `jira.permission.work.denied`.
4. Save, then choose Update workflow.

It has four limits:

- An admin sets it status by status, in every workflow that needs it, and a change to a workflow applies to every space that uses it.
- It blocks by status, not by date, and for all users. It refuses the Monday hours in the example above.
- It stops new time only. It does not list the late entries that already exist.
- Atlassian warns that some workflow properties may cause bugs, and suggests removing a property if something breaks.

## Finding the late entries that already exist

A block only works from the day it starts. Entries made before it, and entries made through a route the block does not cover, stay in the figures until someone finds them.

Finding them means comparing each worklog's date with the resolution date of its work item. Jira does not make that comparison for you, so it usually ends up in an export. However the list is built, a few habits keep it short:

- Send each entry to the user who logged it. They know whether the hours belong on another work item, need an earlier date, or should go.
- Give admins a view of every user's entries, so nothing waits on one user.
- Pick a cutoff date. History from before the rule is rarely worth fixing, and flagging it buries the new entries.
- Check often. A short reminder on working days finds a mistake while the user still remembers the work.

## How teams handle this today

### A team rule and periodic clean-up

The team agrees not to log time on resolved work items, and someone reviews the project's time every month or quarter. It costs nothing to start. The rule depends on memory, and the clean-up finds mistakes weeks after the hours were reported.

### Jira on its own

Teams set the workflow property above on their closed statuses. It refuses new time in those statuses, honest late entries included, and leaves the late time already logged for someone to find.

### Jira time tracking apps

Time tracking apps for Jira cover this in two ways. Some document Jira's own workflow property for their users, and some add a setting of their own that works by status. Three examples:

- The knowledge base for Timesheets by Tempo gives the workflow property recipe for the closed status, plus a second property, `jira.permission.worklogeditown.denied`, that stops users changing their worklogs there.
- Clockwork Pro's documentation gives the same `jira.permission.work.denied` property for stopping time on closed work items. Its automatic timers do not record time in Done unless that status is marked as active.
- ActivityTimeline has a setting, "Allow to log worked hours to already Closed / Resolved issues". It is on by default. Turned off, users cannot log time on closed or resolved work items. A separate list sets which statuses it treats as resolved, Done and Closed by default.

## Keeping time off resolved work items, with Timesheet Management PRO

Timesheet Management PRO is a Jira app that blocks late time by date. Its rule is called Resolution date enforcement. An admin turns it on in Settings, then Timesheet Approvals, then General, by selecting "Prevent logging work after a work item's resolution date".

With the rule on, PRO refuses any worklog dated after the day the work item was resolved. Time dated on or before that day is still accepted, so the Monday hours in the example go through. A user whose worklog is refused is told the day the work item was resolved.

The check runs on PRO's own screens: the Calendar, the Report and Fill from status. When a Jira admin makes PRO the site's time tracking provider, its Log Work PRO action replaces Jira's own Log work on the work item, and the same check runs there.

PRO cannot block time logged directly through Jira's REST API or by another app. It finds those entries afterwards, along with late time from before the rule was on.

The Corrections view is where they go. It appears for any user who has late time to fix, and lists the work item, the worklog date and the resolution date, with Edit and Delete for each entry. Admins can view every user's corrections and export them to CSV. The setting "Don't flag worklogs before" is the cutoff: PRO never flags a worklog logged before that date. An optional weekday email goes to the users affected and to PRO's admins.

Hours logged in PRO are Jira's own worklogs, with the user as the author.

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| What the rule reads | The work item's status. Tempo's and Clockwork Pro's documentation set Jira's workflow property on each status to block. ActivityTimeline blocks closed or resolved work items, using its own list of statuses it treats as resolved | The work item's resolution date |
| Hours worked before resolution, logged after it | Jira's workflow property refuses them while the work item is in a blocked status. With ActivityTimeline's setting off, users cannot log time on closed or resolved work items | Accepted when dated on or before the resolution date |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/stop-time-logging-on-resolved-jira-work-items/late-time.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/stop-time-logging-on-resolved-jira-work-items/late-time.gif" alt="ALT_TBD: a refused worklog, then the Corrections view" width="1200" height="HEIGHT_TBD" loading="lazy">
  </picture>
  <figcaption>CAPTION_TBD</figcaption>
</figure>

## Common questions

### Can Jira block time on resolved work items without an app?

Partly. A workflow property blocks new time while a work item is in a chosen status, in each workflow where an admin adds it. It cannot block by date, and it does not find late time that already exists.

### Can a user still enter late time for work done before resolution?

With a date rule, yes. Time dated on or before the resolution date is accepted. A status rule refuses it once the work item is in the blocked status.

### What happens to late entries that already exist?

A block does not touch them. Someone has to find them by comparing each worklog's date with its work item's resolution date. In PRO they appear in the Corrections view, unless they were logged before the "Don't flag worklogs before" date.

### Are the hours still normal Jira worklogs?

Yes. A rule about late time decides when time can be logged, not where it is stored. PRO writes Jira's own worklogs with the user as the author.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Jira block time on resolved work items without an app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Partly. A workflow property blocks new time while a work item is in a chosen status, in each workflow where an admin adds it. It cannot block by date, and it does not find late time that already exists."
      }
    },
    {
      "@type": "Question",
      "name": "Can a user still enter late time for work done before resolution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With a date rule, yes. Time dated on or before the resolution date is accepted. A status rule refuses it once the work item is in the blocked status."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to late entries that already exist?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A block does not touch them. Someone has to find them by comparing each worklog’s date with its work item’s resolution date. In PRO they appear in the Corrections view, unless they were logged before the “Don’t flag worklogs before” date."
      }
    },
    {
      "@type": "Question",
      "name": "Are the hours still normal Jira worklogs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. A rule about late time decides when time can be logged, not where it is stored. PRO writes Jira’s own worklogs with the user as the author."
      }
    }
  ]
}
</script>
