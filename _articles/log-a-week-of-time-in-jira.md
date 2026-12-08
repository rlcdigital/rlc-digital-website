---
title: The guide to weekly time logging in Jira
seo_title: How to log a week of time in Jira in one place
summary: Why time logged on Friday drifts, four ways to capture it, habits that keep a week right, and how to log a week in Jira.
description: "Why time logged at the end of the week drifts, four ways to capture time compared, habits that keep a week accurate, and what Jira Cloud can do on its own. A guide for users and managers."
topic: Jira time tracking
date: 2026-12-06 11:00
modified: 2026-12-08
takeaways:
  - Log time every day, even roughly. A week rebuilt from memory on Friday loses short tasks and bends the hours to fit the total.
  - Time proposed from a record, such as status history, is a draft. The user corrects it before it is saved.
  - Before the week goes to anyone, compare each day's total with the hours actually worked.
preview_image: /assets/articles/log-a-week-of-time-in-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/log-a-week-of-time-in-jira/
---

*It is four o'clock on Friday. A developer opens Jira to log her week and finds nothing logged since Monday.*

*She rebuilds the days from her calendar, browser history and commit messages. Tuesday morning is blank, so she splits it between two work items that seem about right.*

Weekly time logging means filling in one timesheet for the whole week instead of logging time one work item at a time. Done well, the week is recorded as it happens and checked once at the end.

## Why end-of-week logging goes wrong

Logged from memory on a Friday, a week of time goes wrong in three ways:

- Short tasks vanish. A half-hour review leaves no trace, so its time lands on whatever the user remembers best.
- The hours bend to fit the total. A user who knows the week was 40 hours spreads 40 across whatever work items come to mind.
- Questions come too late. When a manager asks about Tuesday, the answer is a guess.

Those hours feed payroll, invoices, cost reports and [timesheet approvals](/articles/approve-timesheets-in-jira/), so a Friday guess becomes a number others rely on.

## Four ways to capture time

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: four ways to capture time" markdown="1">

| Method | Good at | Weak at | Verdict |
|---|---|---|---|
| Timer as you work | Exact time on long tasks | Timers get left running, and nobody times a five-minute question | Good for long tasks, poor as the only source |
| End of day | The day is still fresh | Takes a few minutes every day | The best default for most teams |
| End of week | One sitting | Built from memory, and short tasks are lost | Only with notes or a record to work from |
| Proposed from status history | Fast, and based on a record | A status shows when a work item was open, not when someone worked on it. Meetings have no status | A first draft that the user must correct |

</div>

Status history records when each work item moved between statuses such as To Do, In Progress and Done. A tool can turn the time a user's work items sat in progress into proposed worklogs, which are wrong wherever status and work diverged. They need a review before anything is saved.

## A weekly routine that keeps time accurate

1. Before the week starts, give recurring work such as meetings a work item, so short tasks have somewhere to go.
2. Each day, log the day's time, even roughly. A rough entry is easier to fix than a blank.
3. Enter work that repeats, such as a daily stand-up, once for all its days.
4. When time is proposed for you, check each entry against what you did before you save it.
5. On the last day, compare each day's total with the hours you worked and fix the gaps.

As an illustration, take one developer's made-up week of five 8-hour days. Status history proposes 24 hours for ABC-101, in progress Monday to Wednesday, and 16 for ABC-102, in progress Thursday and Friday. The 40-hour draft looks complete. She corrects it:

- On Tuesday morning she spent 3 hours reviewing ABC-103. ABC-101 drops to 21 hours and ABC-103 gets 3.
- On Friday afternoon, while ABC-102 waited for review, she spent 2 hours in a planning meeting, logged to the team's meetings work item, and 2 on bug ABC-104. ABC-102 drops to 12 hours.

The week still totals 40 hours (21 + 12 + 3 + 2 + 2) and now matches what she did.

## How teams handle this today

### Notes or a spreadsheet

Users keep a list of tasks and hours in a spreadsheet or a notes app and copy it into Jira on Friday. Notes beat memory, but copying is a second round of data entry, and Jira still gets the week late.

### Jira on its own

Jira Cloud logs time on one work item at a time. Atlassian's page on [logging time on a work item](https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue/) gives the steps, and a search finds the work items:

1. Search for your work items updated this week: `assignee = currentUser() AND updated >= startOfWeek()`. Both functions are on Atlassian's [JQL functions](https://support.atlassian.com/jira-software-cloud/docs/jql-functions/) page. By default `startOfWeek()` starts the week on Sunday.
2. Open each work item and select More actions, then Log work, or select the Time tracking field. Enter the time, such as `2h 30m`, and select Save.
3. To check, read your entries in the Work log section of each work item's activity.

An admin has to turn time tracking on, and you need the Work on work items permission. The recipe has limits:

- You log and check one work item at a time. Jira has no screen that shows your week or your hours per day.
- The search finds work items assigned to you. A review on a teammate's work item, or a meeting, does not show up.
- A work item's Time spent is its total, not your week. Searching by `worklogDate`, on the [JQL fields](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) page, finds work items where anyone logged work on those dates, and JQL searches only the most recent 1,000 worklogs on a work item.

### Jira time tracking apps

Time tracking apps for Jira give each user a week view, as a calendar, a grid of work items by day, or both. Most add timers, and some propose entries from other records. Three examples:

- Timesheets by Tempo shows the week in My Work as a calendar, where a user drags across a day to log time or drags work items in from a side panel. Connected calendars, Jira and code editors feed it activities, which are suggestions, not logged time. The user logs them one at a time or with Log All Activities, which logs completed activities and opens a form for incomplete ones.
- Clockwork Pro has a timesheet and a calendar in My Work. Its calendar lets users drag and copy worklogs and repeat one daily or weekly, which needs working hours set up in Clockwork's settings. Its automatic timers record the time an assignee has a work item in an active status, and log it without the user taking any action.
- ActivityTimeline has a My Logged Hours table for entering hours per work item and day, and a timer whose time the user converts into a worklog. If an admin enables it, its Administrators, Managers and Team Leads can log time for other users.

## Weekly time logging in Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app whose Timesheet tab opens on the Calendar: the user's own week as a grid of days, where each block is one worklog. A user clicks a day or drags across the hours worked, picks the work item and saves. Each day shows its total.

Beside the Calendar, Recent Work Items lists work items to drag onto a day, so the user need not search for them.

For work that repeats, the user ticks Repeat when adding time and picks every day, weekdays only or custom days. One entry becomes up to 20 worklogs.

Fill from status, at the top of Recent Work Items, proposes worklogs from the time the user's work items spent in an In Progress status this week while assigned to them. Filters can bring in other statuses. The user ticks the rows to keep and creates them, and nothing is logged before that. It is off in a locked week.

On the Calendar, a user drags a block to move it, drags its edge to resize it, or clicks it to change or delete it. A submitted week cannot be changed in PRO until it is recalled or rejected, and an approved week stays read only.

When a Jira admin makes PRO the site's time tracking provider, each work item gets a Work log PRO tab with Start timer. Stop logs the time that passed, and a running timer shows on the Calendar.

To check the week, pills above the Calendar show how much of it is Approved, Submitted, Draft or Rejected, and the Report shows it as a grid with a row per work item, a column per day and totals.

Every entry is a Jira worklog under the user's own account, so Jira reports and JQL still see it. PRO cannot log time for another user.

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| Where proposed time comes from | Tempo: activities from connected calendars, Jira and code editors. Clockwork Pro: automatic timers that run while an assigned work item is in an active status | Status history of the user's work items for the week |
| What happens before time is saved | Tempo: the user logs each activity, or uses Log All Activities, which logs completed ones and opens a form for the rest. Clockwork Pro: automatic timers log the work without the user taking any action | Each proposed worklog is a row the user ticks or clears. Nothing is logged until the user creates the rows |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/log-a-week-of-time-in-jira/log-week.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/log-a-week-of-time-in-jira/log-week.gif" alt="ALT_TBD" width="WIDTH_TBD" height="HEIGHT_TBD" loading="lazy">
  </picture>
  <figcaption>CAPTION_TBD</figcaption>
</figure>

## Common questions

### Does Jira have a weekly timesheet without an app?

No. Jira Cloud logs time on one work item at a time. A search can list the work items, but you open each one to log or check its time.

### Are the hours still normal Jira worklogs?

That depends on the app. With Timesheet Management PRO they are: it writes Jira's own worklogs under the user's own account, so Jira reports and JQL still see them.

### Can I log time for another user?

Some apps allow it: ActivityTimeline lets its Administrators, Managers and Team Leads do it if an admin enables it. Timesheet Management PRO does not.

### How do I check my total for the week?

Compare each day's total with the hours you worked. In Jira alone you add up your entries in each work item's Work log, since Time spent is the work item's total, not your week. In PRO, the Calendar shows each day's total and the Report shows the week with totals.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Jira have a weekly timesheet without an app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Jira Cloud logs time on one work item at a time. A search can list the work items, but you open each one to log or check its time."
      }
    },
    {
      "@type": "Question",
      "name": "Are the hours still normal Jira worklogs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "That depends on the app. With Timesheet Management PRO they are: it writes Jira’s own worklogs under the user’s own account, so Jira reports and JQL still see them."
      }
    },
    {
      "@type": "Question",
      "name": "Can I log time for another user?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some apps allow it: ActivityTimeline lets its Administrators, Managers and Team Leads do it if an admin enables it. Timesheet Management PRO does not."
      }
    },
    {
      "@type": "Question",
      "name": "How do I check my total for the week?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Compare each day’s total with the hours you worked. In Jira alone you add up your entries in each work item’s Work log, since Time spent is the work item’s total, not your week. In PRO, the Calendar shows each day’s total and the Report shows the week with totals."
      }
    }
  ]
}
</script>
