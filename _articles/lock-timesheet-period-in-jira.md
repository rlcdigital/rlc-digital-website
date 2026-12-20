---
title: The guide to closing timesheet periods in Jira
seo_title: How to lock a timesheet period in Jira
summary: What a lock should stop, when to lock, what holds a week open, and how to close periods in Jira.
description: "Why timesheet periods close, what a period lock should stop, when to lock by hand or on a rule, and what Jira Cloud can and cannot do on its own. A guide for managers and admins."
topic: Jira time tracking
date: 2026-12-06 09:00
modified: 2026-12-20
takeaways:
  - Lock a period before payroll, billing or finance use its hours, so the figures in Jira stay the ones they read.
  - Time waiting for approval or rejected should hold a period open. Time nobody submitted should not.
  - Keep unlocking rare and limited to a few admins, and record why each period was reopened.
preview_image: /assets/articles/lock-timesheet-period-in-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/lock-timesheet-period-in-jira/
---

*The invoice went out on the 3rd. It billed a client for the hours the team logged in the last week of the month.*

*On the 9th someone edited two worklogs in that week. The hours in Jira no longer match the invoice, and nobody can say which number is right.*

A period lock closes a past week or month for changes. Once a period is locked, time in it cannot be added, edited or deleted in the tool that enforces the lock, so the hours that payroll, billing and finance used stay the hours in Jira.

## Why periods close

Jira stores time as worklogs on work items. A user with the right permission can change a worklog on any day, in any week, however old.

That is fine until someone has used the hours:

- Payroll pays users for the hours in a week.
- Billing puts a month of hours on a client invoice.
- Finance reports project cost or [capitalized software cost](/articles/capitalize-software-development-time-jira/) for the month.

After that, a change in Jira leaves two sets of figures that disagree, and only one of them was paid or billed.

## What a lock should stop

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: what a lock should stop" markdown="1">

| Action in a locked period | Stopped? | Why |
|---|---|---|
| Add time | Yes | New time changes a total someone has already paid or billed |
| Edit time | Yes | The hours and the dates must match what was read |
| Delete time | Yes | A deleted worklog makes a paid hour disappear |
| Submit a week | Yes | Review of the period is over |
| Approve or reject | Yes | Decisions belong before the lock, not after it |

</div>

Mistakes still turn up in closed periods. Decide who may unlock one, ask for a reason, and lock it again once the fix is in. Old weeks from before you started locking need a cutoff too: a start date before which no time is accepted.

## When to lock, and what holds a period open

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: ways to decide when a period locks" markdown="1">

| Method | How it works | Verdict |
|---|---|---|
| By hand | An admin checks each period and locks it | Fine for a small team. It depends on someone remembering every week |
| On a fixed date | The period locks on a set day, whatever its state | Predictable, but it can freeze hours nobody has reviewed |
| On a rule | The period locks on a set day once all its submitted time is approved | Predictable, and never locks time still waiting for review. One late approval holds the period open |

</div>

Two kinds of time should hold a period open: time waiting for approval, and time that was rejected and not yet fixed. Time nobody submitted is different. If it blocks the lock, one user who never submits holds the period open for everyone.

A week lock and a month close also do different jobs. Payroll often reads weeks, so the lock stops time changing week by week. Invoices and month-end figures read months, and finance closes a month to freeze the figures it reports, which need not stop anyone logging time.

As an illustration with round numbers, say the rule locks a week on Wednesday once everything in it is approved:

1. Friday: the week ends. Nine users have logged 40 hours each, and the tenth has logged 36.
2. Monday: all ten submit.
3. Tuesday: nine users' weeks are approved. The tenth is rejected with the reason "Wednesday is missing 4 hours".
4. Wednesday morning: the lock is due, but the rejected week holds it open.
5. Wednesday afternoon: the user adds 4 hours and submits again, the approver approves, and the week locks at 400 hours.
6. Thursday: payroll and billing read 400 hours, and any later change needs an unlock.

## How teams handle this today

### A "do not edit" rule and a spreadsheet copy

The team agrees not to touch past weeks, and someone exports the worklogs to a spreadsheet whenever payroll or billing runs. The copy shows what was paid, but Jira can still change, and nobody notices until the totals are compared.

### Jira on its own

Jira has no periods, so it has no lock. The nearest thing is the worklog permissions in each space's permission scheme:

1. Take Edit own worklogs and Delete own worklogs away from users. Atlassian's page on [time tracking permissions](https://support.atlassian.com/jira-cloud-administration/docs/time-tracking-permissions/) lists the five time tracking permissions.
2. Give Edit all worklogs and Delete all worklogs to a small admin group.
3. Ask users to send corrections to that group.

None of the five permissions has a date scope. Users lose the right to fix today's typo along with last month's hours. Work on work items still lets them log new time dated in a past week, and taking it away stops time logging in every week, this one included. There is no way to lock or unlock a single week, because a change to the scheme applies to every date at once. And nothing in Jira marks a week as closed.

### Jira apps with period closing

Timesheet apps add the missing period: a week or month that closes by hand or on a schedule, after which the app refuses changes to time in it. Three examples:

- Timesheets by Tempo closes periods in two ways. Its Scheduler closes them weekly, every two weeks or monthly, a set number of days after each period ends. Period Management closes monthly periods by hand and needs the Tempo Administrator permission. In a period closed for all, nobody can log time or edit worklogs, though approvers can still approve or reject timesheets.
- Clockwork Pro has billing periods, weekly, every two weeks, monthly or another length, that close at a set date and time or by hand. Users cannot add, edit or delete worklogs in a locked period, except users listed under Global Exemptions. Billing periods need Clockwork Pro as the time tracking provider, and the Jira REST API and the Jira mobile app can bypass the lock.
- ActivityTimeline closes weekly or monthly reporting periods when an optional grace period ends, then blocks new, edited and deleted worklogs in them. Pending worklogs are not approved when a period closes. They become Closed Rejected and can no longer be changed. It cannot prevent changes made through Jira time tracking or another app; for full control, its documentation says to make it the time tracking provider.

## Closing timesheet periods inside Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app that locks weeks. In PRO a period is one week, and only Timesheet Management admins can lock or unlock one.

In Settings, then Timesheet Approvals, then Periods, a table lists finished weeks, newest first, 12 at a time. An admin clicks Lock to close a week and Unlock to open it again. The current week is not in the list and cannot be locked until it ends.

PRO refuses a manual lock while any time in the week is waiting for approval or rejected. Time nobody submitted holds neither the manual lock nor the automatic one.

To lock on a rule, an admin chooses "Lock when all approved", then picks a weekday one to four weeks after the period. Each week then locks once all submitted time in it is approved and that day has come, whichever is later. The day follows your Jira site's time zone.

In PRO, nobody can log, edit, delete, submit, recall, approve, reject or forward time in a locked week, and a user who tries is told the week is locked. PRO cannot block a change made directly in Jira, through the REST API or by another app. It records changes that reach approved time, and the Periods table shows how many were made after the lock for each week.

The start date setting, "Don't allow worklogs before the period containing", sets the earliest week PRO accepts. Nothing before it can be logged, edited or submitted in PRO.

Locking a week is separate from closing a month. PRO's Capitalization dashboard can close a month to freeze its figures for finance, and that does not stop time being logged. See [the guide to software capitalization in Jira](/articles/capitalize-software-development-time-jira/).

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| Locking on a rule | Tempo's Scheduler closes a period a set number of days after it ends. Clockwork Pro closes a billing period at a set date and time. ActivityTimeline closes a period when its optional grace period ends. Tempo's Scheduler and ActivityTimeline each close on their date whether or not the time is approved | Locks a week on a chosen weekday, and only once all submitted time in it is approved |
| Changes made outside the app | Clockwork Pro and ActivityTimeline say such changes can get past the lock. Tempo's period pages do not cover them | PRO cannot block them either. The Periods table shows how many changes reached each week after its lock |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/lock-timesheet-period-in-jira/lock-week.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/lock-timesheet-period-in-jira/lock-week.gif" alt="The Periods settings with the automatic rule set to Lock when all approved, 1 week after the period, on Friday. Further down, the Periods table lists finished weeks with their status and a Lock or Unlock button. The admin clicks Lock on two unlocked weeks. December 6 to 12 becomes Locked, with the note Locked by RLC Digital. December 13 to 19 stays Unlocked, with the note Not ready: 3 awaiting approval and 0 rejected." width="1200" height="428" loading="lazy">
  </picture>
  <figcaption>Locking weeks in the Periods table. A week with time still waiting for approval stays open.</figcaption>
</figure>

## Common questions

### Can Jira lock a time period without an app?

No. Jira Cloud has worklog permissions, but they apply to every date. Taking away the edit and delete permissions stops users fixing time in any week, and users can still log new time in a past one.

### Who should be able to unlock a period?

A few admins, not every manager. Ask for a reason with each unlock, and lock the period again once the fix is in.

### Does a week have to be approved before it locks?

If the team uses approvals, yes. Time waiting for approval or rejected should hold the week open. Time nobody submitted should not, or one user can block the lock for everyone.

### Is locking a week the same as closing a month?

No. A week lock stops time changing, so payroll and billing can trust it. A month close freezes the figures finance reports, such as capitalized cost, and need not stop time being logged.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Jira lock a time period without an app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Jira Cloud has worklog permissions, but they apply to every date. Taking away the edit and delete permissions stops users fixing time in any week, and users can still log new time in a past one."
      }
    },
    {
      "@type": "Question",
      "name": "Who should be able to unlock a period?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A few admins, not every manager. Ask for a reason with each unlock, and lock the period again once the fix is in."
      }
    },
    {
      "@type": "Question",
      "name": "Does a week have to be approved before it locks?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If the team uses approvals, yes. Time waiting for approval or rejected should hold the week open. Time nobody submitted should not, or one user can block the lock for everyone."
      }
    },
    {
      "@type": "Question",
      "name": "Is locking a week the same as closing a month?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. A week lock stops time changing, so payroll and billing can trust it. A month close freezes the figures finance reports, such as capitalized cost, and need not stop time being logged."
      }
    }
  ]
}
</script>
