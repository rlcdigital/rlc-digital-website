---
title: The guide to timesheet approvals in Jira
seo_title: How to approve timesheets in Jira Cloud
summary: Who submits, who approves, when a week locks, and how to run it in Jira.
description: "What a timesheet approval is, who should approve, a weekly rhythm that holds up, and how to run submit, approve and lock in Jira Cloud. A guide for managers and admins."
topic: Jira time tracking
date: 2026-11-29 12:00
modified: 2026-12-08
takeaways:
  - An approval has three steps, submit, review and lock. Without the lock, the approval does not hold.
  - Pick approvers who know the work, and name a backup before anyone goes on leave.
  - Keep the same weekly rhythm so payroll and billing always read approved hours.
preview_image: /assets/articles/approve-timesheets-in-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/approve-timesheets-in-jira/
---

*Payroll runs on Friday. On Thursday a manager compares the hours in Jira with the spreadsheet the team signed off on Monday, and they do not match.*

*Someone changed a worklog after sign-off. Nobody knows who did it, or whether payroll should use the old number or the new one.*

A timesheet approval closes that gap. A user submits a finished week, an approver reviews it and approves or rejects it, and the approved week is locked. The hours payroll reads are then the hours someone approved.

## What a timesheet approval is, and who needs one

Jira stores each time entry as a worklog on a work item. A user with the right permission can add, edit or delete a worklog at any time, including in a week that payroll or billing has already used. Jira has no weekly timesheet, no submit button, no approver and no lock.

This matters once money depends on the hours:

- Payroll, when users are paid by the hour.
- Client billing, when an invoice lists hours.
- Cost reporting, when hours become project cost or [capitalized software cost](/articles/capitalize-software-development-time-jira/).

In each case someone outside the team relies on the figure later. They need a week that a named user checked and that does not change afterwards.

## The four parts of an approval

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: the four parts of an approval" markdown="1">

| Part | What it does | What goes wrong without it |
|---|---|---|
| Submit | The user says the week is complete and sends it for review | The approver cannot tell a finished week from one the user is still filling in |
| Approve or reject | An approver signs the week off, or sends it back with a reason | Mistakes reach payroll, or get fixed where nobody records it |
| Lock | Approved time can no longer be changed | The approved figure and the figure in Jira drift apart |
| History | A record of who submitted, approved, rejected or reopened the week, and when | Nobody can show an auditor or a client who signed off |

</div>

The lock is the part teams leave out most often. Without it, an approval only says the hours were right on the day someone looked.

## Who should approve

Three choices are common.

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: who should approve, with a verdict on each" markdown="1">

| Approver | Good at | Weak at | Verdict |
|---|---|---|---|
| The lead of each space | Already set in Jira, and knows the work in the space | A user who works in five spaces sends one week to five leads. The lead of a large space reviews everyone | Fits small sites where each team works in its own space |
| The user's team lead | Knows the user and what their week should look like | Teams must be kept current, and a team with no lead stalls | Fits teams that work across several spaces |
| Named approvers, such as a manager or a payroll group | One place to look and one rule for every space | They may not know the work behind the hours | Fits sites where approval is mainly a payroll check |

</div>

Whichever you choose, plan for the week the approver is away. Name a backup before the leave starts, with an end date. Let an approver hand one user's week to someone else. If approvals follow teams, decide where a team's time goes when it has no lead, for example to the lead of the team above it. And decide whether an approver may approve their own week.

## A weekly rhythm that holds up

Approvals work best on a fixed schedule:

1. Users log time every day.
2. By Monday noon, each user checks last week's total and submits the week.
3. On Tuesday, approvers review each week. They approve it, or reject it with a reason that says what to fix.
4. Users fix a rejected week the same day and submit it again.
5. On Wednesday, the week is locked once every timesheet in it is approved.
6. Payroll and billing read the locked week on Thursday or Friday.

An illustration with round numbers: a team of eight users logs 40 hours each, 320 hours in all. By Monday noon seven weeks are submitted. The eighth has no time on Friday, so the approver rejects it on Tuesday with the reason "Friday is empty". The user adds the 8 hours and submits again, and the approver approves it that afternoon. On Wednesday all eight weeks are approved and the week locks at 320 hours, the figure payroll reads on Friday.

## How teams handle this today

### Spreadsheet sign-off

Someone exports last week's worklogs, each manager initials the rows, and the file goes to payroll. It costs nothing extra, but the spreadsheet is a copy, and Jira can still change after the sign-off.

### Jira on its own

Jira's own features give you a review, not an approval:

1. Save a filter for each space or team that finds work items with time logged last week: `space = "ABC" AND worklogDate >= startOfWeek("-1") AND worklogDate < startOfWeek()`. Both are documented in Atlassian's [JQL fields](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) and [JQL functions](https://support.atlassian.com/jira-software-cloud/docs/jql-functions/) pages.
2. [Subscribe the manager to the filter](https://support.atlassian.com/jira-software-cloud/docs/manage-filters/), so Jira emails the results every Monday.
3. The manager opens the Work log of each work item and checks the user, date and hours of each entry.
4. In the space's permission scheme, give Edit all worklogs and Delete all worklogs to managers only, and decide whether users keep Edit own worklogs and Delete own worklogs. Atlassian's page on [time tracking permissions](https://support.atlassian.com/jira-cloud-administration/docs/time-tracking-permissions/) lists all five worklog permissions.

The recipe stops there. Users have no way to submit, so the manager cannot tell a finished week from a half-logged one. There is no reject either: the manager can only comment or edit the worklog. The worklog permissions apply to every date, so you choose between users who can still change last week and users who cannot fix any week at all. The filter returns work items, not hours, and an export shows each work item's total time, not last week's. Subscription emails carry only the first 200 results, and JQL searches only the most recent 1,000 worklogs on a work item. Jira also keeps no record of who reviewed which week.

### Jira apps with approvals

Timesheet apps for Jira add some or all of the missing steps: a way to submit, an approver who reviews the time, and a lock on time under review or approved. They differ in what gets approved, who approves, and what happens to changes made outside the app. Three examples:

- Timesheets by Tempo approves a period at a time. The user submits it to one reviewer from their team, and after that they can no longer log or edit time in the period. A rejected timesheet goes back to Open for changes. Admins or finance close periods so no more changes can be made.
- Clockwork Pro has users submit their time for a period to a reviewer, who is either picked by the submitter or always the team manager. The reviewer approves or asks for an update with an explanation. Clockwork locks the worklogs for the submitter, but only inside Clockwork: the Jira REST API or the Jira mobile app can bypass the lock.
- ActivityTimeline approves single worklogs rather than a period, and has no separate reject action. Approved worklogs are locked, and a closed reporting period blocks new and changed time. It cannot stop changes made through Jira's own time tracking or another app.

## Timesheet approvals inside Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app that runs all three steps, submit, approve and lock, inside Jira.

An admin picks who approves in Settings: each space's lead, which is the default, specific users or groups, a chosen approver for each space, or the team lead of the team set on the work item. A team can have several leads, and each of them can approve. An admin also decides whether approvers may approve their own week.

Users log time on the Calendar, then open the Report and click Submit Week. A submitted week is read only until it is approved, recalled or rejected.

Approvers work in the Approvals view, one row per user, space and week. They approve, reject with a reason that the user sees in a banner on their week, or forward the row to another user. History shows every step the week has taken.

When an approver is away, they can name an alternate who approves alongside them, forever or until a date, when approvals are routed by space. With team lead approvals, a team with no active lead passes its timesheets up to the parent team's leads, then to the space lead.

An admin can lock a week by hand, or have PRO lock it on a chosen day once every timesheet in it is approved. Nobody can log, edit, delete, submit or approve time in a locked week. Only an admin can unlock it.

Approval keeps a snapshot of the worklogs as they were approved. PRO refuses changes to a submitted or approved week on its own screens. It cannot block a change made directly in Jira, through the REST API or by another app, so it checks for those afterwards and sends the week back to Pending Approval marked "Needs re-approval".

The hours stay Jira's own worklogs, with the user as the author.

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| What gets approved | Tempo and Clockwork Pro approve a user's time for a period. ActivityTimeline approves single worklogs | A week per user and space. Each row in Approvals is one user, one space and one week |
| Who approves | In Tempo the user picks one reviewer from their team. In Clockwork Pro the submitter picks the reviewer, or it is always the team manager | An admin picks one rule for the site: space lead, named users or groups, an approver per space, or the team lead on the work item |
| Sending a week back | Tempo returns a rejected timesheet to Open. Clockwork Pro asks for an update with an explanation. ActivityTimeline has no separate reject action | Reject sends the week back with a reason the user sees on their week |
| Changes made outside the app | Clockwork Pro and ActivityTimeline say changes through Jira itself or other tools can get past their lock | PRO cannot block them either. It finds them afterwards and marks the week "Needs re-approval" |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/approve-timesheets-in-jira/submit-approve.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/approve-timesheets-in-jira/submit-approve.gif" alt="The Calendar for the week of November 29 with draft time. The user clicks Submit Week, types a note for the approver in the Submit week for approval dialog and confirms. The status line now reads Submitted, awaiting review. The approver opens Approvals, opens the Action menu on a row under Pending Approval and picks Approve from Approve, Reject, Forward and History. The row moves to the Approved list." width="1200" height="428" loading="lazy">
  </picture>
  <figcaption>A user submits a week from the Calendar, and an approver approves it in Approvals.</figcaption>
</figure>

## Common questions

### Can Jira approve timesheets without an app?

No. Jira Cloud has worklogs and worklog permissions, but no submit, approve or lock step. A saved filter and tighter permissions give a manager a review, not an approval.

### Can more than one user approve the same team's time?

Yes, and it helps when one approver is away. A team can have two leads, or an approver can name a backup. Agree who decides if the two disagree.

### Are the hours still normal Jira worklogs?

That depends on the app. With Timesheet Management PRO they are: it writes Jira's own worklogs with the user as the author, so Jira reports and JQL still see them.

### What happens if approved time is changed?

A lock stops changes in the tool that enforces it. A change made through Jira itself or its REST API can still get through, so the approval should keep a copy of the hours as approved. Then the change shows up and the week goes back for approval.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Jira approve timesheets without an app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Jira Cloud has worklogs and worklog permissions, but no submit, approve or lock step. A saved filter and tighter permissions give a manager a review, not an approval."
      }
    },
    {
      "@type": "Question",
      "name": "Can more than one user approve the same team’s time?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, and it helps when one approver is away. A team can have two leads, or an approver can name a backup. Agree who decides if the two disagree."
      }
    },
    {
      "@type": "Question",
      "name": "Are the hours still normal Jira worklogs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "That depends on the app. With Timesheet Management PRO they are: it writes Jira’s own worklogs with the user as the author, so Jira reports and JQL still see them."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if approved time is changed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A lock stops changes in the tool that enforces it. A change made through Jira itself or its REST API can still get through, so the approval should keep a copy of the hours as approved. Then the change shows up and the week goes back for approval."
      }
    }
  ]
}
</script>
