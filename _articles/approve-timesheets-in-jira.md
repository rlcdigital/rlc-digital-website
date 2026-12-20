---
title: The guide to timesheet approvals in Jira
seo_title: How to approve timesheets in Jira Cloud
summary: Who submits, who approves, when a week locks, and how to run it in Jira.
description: "What a timesheet approval is, who should approve, a weekly rhythm that holds up, and how to run submit, approve and lock in Jira Cloud. A guide for managers and admins."
topic: Jira time tracking
date: 2026-11-29 12:00
modified: 2026-12-20
takeaways:
  - "An approval has four parts: submit, approve or reject, lock and a history. Without the lock, the approval does not hold."
  - Pick approvers who know the work, and decide who covers an approver on leave.
  - Keep the same weekly rhythm so payroll and billing always read approved hours.
preview_image: /assets/articles/approve-timesheets-in-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/approve-timesheets-in-jira/
---

*Payroll runs on Friday. On Thursday a manager compares the hours in Jira with the spreadsheet the team signed off on Monday, and they do not match.*

*Someone changed a worklog after sign-off. Nobody knows who did it, or whether payroll should use the old number or the new one.*

A timesheet approval closes that gap. A user submits a finished week, an approver approves or rejects it, and a lock freezes the approved week, so payroll reads hours someone approved.

## What a timesheet approval is, and who needs one

Jira stores each time entry as a worklog on a work item. Any user with the right permission can add, edit or delete one at any time, even in a week payroll or billing has already used.

This matters once money depends on the hours:

- Payroll, when users are paid by the hour.
- Client billing, when an invoice lists hours.
- Cost reporting, when hours become project cost or [capitalized software cost](/articles/capitalize-software-development-time-jira/).

## The four parts of an approval

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: the four parts of an approval" markdown="1">

| Part | What it does | What goes wrong without it |
|---|---|---|
| Submit | The user sends a finished week for review | A finished week looks like one still being filled in |
| Approve or reject | An approver signs the week off, or sends it back with a reason | Mistakes reach payroll, or get fixed where nobody records it |
| Lock | Approved time can no longer be changed | The approved figure and the figure in Jira drift apart |
| History | A record of who submitted, approved, rejected or reopened the week, and when | Nobody can show an auditor or a client who signed off |

</div>

## Who should approve

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: who should approve" markdown="1">

| Approver | Good at | Weak at |
|---|---|---|
| The lead of each space | Already set in Jira, and knows the work in the space | A user who works in five spaces sends one week to five leads. The lead of a large space reviews everyone |
| The user's team lead | Knows the user and what their week should look like | Teams must be kept current, and a team with no lead stalls |
| Named approvers, such as a manager or a payroll group | One place to look and one rule for every space | They may not know the work behind the hours |

</div>

Whichever you pick, decide who covers an approver on leave, where a team's time goes when it has no lead, and whether approvers may approve their own week.

## A weekly rhythm that holds up

Keep the same schedule every week:

1. Users log time every day.
2. By Monday noon, users check last week's total and submit the week.
3. On Tuesday, approvers approve each week or reject it with a reason, and users fix a rejected week and submit it again the same day.
4. On Wednesday, the week is locked once every timesheet in it is approved.
5. Payroll and billing read the locked week on Thursday or Friday.

Say a team of eight users logs 40 hours each, 320 hours in all. On Tuesday the approver rejects one week with the reason "Friday is empty". The user adds the 8 hours and submits again that day. On Wednesday all eight weeks are approved and the week locks at 320 hours.

## How teams handle this today

### Spreadsheet sign-off

Someone exports last week's worklogs, each manager initials the rows, and the file goes to payroll. It costs nothing extra, but the file is a copy and Jira can still change afterwards.

### Jira on its own

Jira has no weekly timesheet, and alone it gives you a review, not an approval:

1. Save a filter for each space or team that finds work items with time logged last week: `space = "ABC" AND worklogDate >= startOfWeek("-1") AND worklogDate < startOfWeek()`. Atlassian documents the `worklogDate` field on its [JQL fields](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) page and the `startOfWeek()` function on its [JQL functions](https://support.atlassian.com/jira-software-cloud/docs/jql-functions/) page.
2. [Subscribe the manager to the filter](https://support.atlassian.com/jira-software-cloud/docs/manage-filters/), so Jira emails the results every Monday.
3. The manager opens the Work log of each work item and checks the user, date and hours of each entry.
4. In the space's permission scheme, give Edit all worklogs and Delete all worklogs to managers only, and decide whether users keep Edit own worklogs and Delete own worklogs. Atlassian's page on [time tracking permissions](https://support.atlassian.com/jira-cloud-administration/docs/time-tracking-permissions/) lists all five worklog permissions.

With no way for users to submit, the manager cannot tell a finished week from a half-logged one. Nor is there a reject: the manager can only comment or edit the worklog. The worklog permissions apply to every date. Take away Edit own and Delete own worklogs and users cannot fix time in any week, yet Work on work items still lets them log new time dated last week, so even that setting does not freeze a week. The filter returns work items, not hours, and its Time Spent column shows each work item's total time rather than last week's. Subscription emails carry only the first 200 results, and JQL searches only the most recent 1,000 worklogs on a work item. And Jira keeps no record of who reviewed which week.

### Jira apps with approvals

Timesheet apps add some or all of the missing steps. Three examples:

- Timesheets by Tempo approves a period at a time. Once it is submitted, the user can no longer log or edit time in the period. A rejected timesheet goes back to Open, and finance or a Tempo administrator closes periods to stop further changes.
- Clockwork Pro has users submit their time for a period to a reviewer, who approves or asks for an update with an explanation. Clockwork locks the worklogs for the submitter, but only inside Clockwork: the Jira REST API or the Jira mobile app can bypass the lock.
- ActivityTimeline approves single worklogs rather than a period, and has no separate reject action. Approved worklogs are locked, and a closed reporting period blocks new and changed time. For full control, its documentation says to make it the time tracking provider, because it cannot prevent changes to time logged or edited through Jira's own time tracking or another app. A setting, off by default, decides whether such a change updates the approved record.

## Timesheet approvals inside Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app that runs submit, approve or reject, and lock inside Jira.

An admin picks who approves in Settings: each space's lead (the default), specific users or groups, a chosen approver for each space, or the team lead of the team set on the work item. A team can have several leads, and each can approve. An admin also decides whether approvers may approve their own week.

Users log time on the Calendar and click Submit Week there or on the Report. From then on the week cannot be changed in PRO until it is recalled or rejected, and once approved it stays read only.

The Approvals view gives approvers one row per user, space and week. They approve, reject with a reason the user sees in a banner on their week, or forward the row to another user. History shows every step the week has taken.

An approver who is away can name an alternate who approves alongside them, forever or until a date. Alternates exist only when approvals are routed by space. With team lead approvals, a team with no active lead passes its timesheets up to the parent team's leads, then to the leads of the user's own team, then to the space lead.

An admin can lock a week by hand once none of its time is waiting for approval or rejected. Time nobody submitted does not block the lock. The current week cannot be locked until it ends. PRO can also lock a week on a chosen day once every submitted timesheet in it is approved. In PRO, nobody can change, submit or approve time in a locked week, and only an admin can unlock it.

Approval keeps a snapshot of the worklogs as approved. PRO cannot block a change made directly in Jira, through the REST API or by another app. When such a change reaches an approved week, PRO finds it afterwards and sends the week back to Pending Approval. Approval history records it as "Needs re-approval".

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| What gets approved | Tempo and Clockwork Pro: a user's time for a period. ActivityTimeline: single worklogs | A week per user and space, one row in Approvals |
| Who approves | Tempo: the user picks one reviewer, usually a team lead. Any team member with the Approve Timesheets permission can approve. Clockwork Pro: a selected user or always the team manager, as a Jira admin sets. ActivityTimeline: Administrators, Managers, Power Team Leads and Team Leads | One rule for the site, set by an admin: space lead, named users or groups, an approver per space, or the team lead on the work item |
| Changes made outside the app | Tempo's approval pages do not cover them. Clockwork Pro and ActivityTimeline say such changes can get past the lock | PRO cannot block them either. It sends a changed approved week back for approval and records "Needs re-approval" in Approval history |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/approve-timesheets-in-jira/submit-approve.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/approve-timesheets-in-jira/submit-approve.gif" alt="The Calendar for the week of December 6 to 12 with 32 hours of draft time. The user clicks Submit Week, types a note for the approver in the Submit week for approval dialog and confirms. The status line now reads Submitted, awaiting review by your Team Lead. In Approvals, an approver opens the Action menu on another user's row under Pending Approval, for December 13 to 19, and picks Approve from Approve, Reject, Forward and History. The row moves to the Approved list." width="1200" height="428" loading="lazy">
  </picture>
  <figcaption>A user submits a week from the Calendar. Then, in Approvals, an approver approves another user's week.</figcaption>
</figure>

## Common questions

### Can Jira approve timesheets without an app?

No. Jira Cloud has worklogs and worklog permissions, but no submit, approve or lock step. A saved filter and tighter permissions give a manager a review, not an approval.

### Can more than one user approve the same team's time?

Yes. A team can have two leads, or an approver can name a backup.

### Are the hours still normal Jira worklogs?

That depends on the app. With Timesheet Management PRO they are: it writes Jira's own worklogs with the user as the author, so Jira reports and JQL still see them.

### What happens if approved time is changed?

A lock stops changes only in the tool that enforces it. Jira itself and its REST API can still change the hours, so the approval should keep a copy of them as approved and send the week back when the two differ.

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
        "text": "Yes. A team can have two leads, or an approver can name a backup."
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
        "text": "A lock stops changes only in the tool that enforces it. Jira itself and its REST API can still change the hours, so the approval should keep a copy of them as approved and send the week back when the two differ."
      }
    }
  ]
}
</script>
