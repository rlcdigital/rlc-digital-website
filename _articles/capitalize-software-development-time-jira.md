---
title: The engineering guide to software capitalization in Jira
seo_title: How to capitalize software development time from Jira
summary: What finance needs from engineering, how to measure it, and how to close the month.
description: "What software capitalization is, which work usually qualifies, how to measure the time from Jira, and how to close the month. A guide for engineering and finance."
topic: Jira time tracking
date: 2026-11-29 10:00
modified: 2026-12-08
takeaways:
  - Finance decides what qualifies. Engineering supplies the evidence.
  - Time can come from approved timesheets or from status history. Pick one basis and write it into the policy.
  - A month that finance has booked must not change without a recorded reason.
preview_image: /assets/articles/capitalize-software-development-time-jira/preview.png
cta: pro
redirect_from:
  - /timesheet-management/guides/capitalize-software-development-time-jira/
---

It is the second day of the month-end close. Finance messages the engineering manager with one question: how much of last month's work went into new features? The answer is somewhere in Jira, spread across boards and sprints, and none of it is on a timesheet. The close will not wait while the team pieces it together.

That question comes from software capitalization. When a company builds software, it can record part of what that work costs as an asset on the balance sheet and expense the rest. Finance owns the accounting. Engineering owns the evidence: what the team worked on, for how long, and what that time cost.

## What software capitalization is, and why finance asks

Most of what a company spends is an operating expense, or OPEX, and goes straight into the income statement for the period. A capital expense, or CAPEX, goes onto the balance sheet as an asset and is spread over the years the asset is used. When a team builds software that the company will use for years, part of the payroll behind that work can be treated the same way.

Two sets of standards decide how. Under US GAAP, software a company builds for its own use falls under [ASC 350-40, Internal-Use Software](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2025/fasb-asu-software-cost-accounting.pdf). Under IFRS, the standard is [IAS 38, Intangible Assets](https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/). IAS 38 expenses research. It treats development as an asset only once specified criteria are met, including that future economic benefits are probable and that the cost can be measured reliably.

The US rules are changing. In September 2025 the FASB issued ASU 2025-06, which removes the project stages from ASC 350-40. Under the update, capitalization starts once management has authorized and committed to funding the project and it is probable that the project will be completed and the software used as intended. That test is not met while significant uncertainty about the software's development remains. The update applies to annual periods beginning after December 15, 2027, and a company may adopt it earlier. KPMG's [summary of ASU 2025-06](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2025/fasb-asu-software-cost-accounting.pdf) covers the detail.

None of this says what your company should capitalize. That is a judgment for your finance team and your auditors, and this article is not accounting advice. Engineering's part is to make the judgment easy to apply and easy to check.

## Which work usually qualifies

The table shows how each kind of work is usually treated. Your policy may differ. Finance and the auditors decide.

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how each type of work is usually treated" markdown="1">

| Type of work | Usual treatment | Why |
|---|---|---|
| New features | Capitalized | Direct development work, once capitalization has started |
| Enhancements that add function | Capitalized | The software can do something it could not do before |
| Planning and research before the project is approved | Expensed | It comes before capitalization starts (ASC 350-40) or falls in the research phase (IAS 38) |
| Bug fixes and maintenance | Expensed | Work that adds no new function counts as maintenance |
| Training and administration | Expensed | Training, general and administrative, and overhead costs are not capitalized |
| Meetings on capitalizable work | Depends on the policy | Time spent directly on the project can count. General administration cannot |

</div>

Sources for the US treatment: the KPMG summary above and Forvis Mazars on [ASU 2025-06 and internal-use software](https://forvismazars.us/forsights/2025/12/fasb-s-improvements-to-accounting-for-internal-use-software).

Even on a work item that clearly qualifies, some time goes to stand-ups and other meetings that a policy may treat as expensed. The worked example below shows one way to handle that.

Record the date the project was approved and funded somewhere the team can point to, for example on the epic. Under US GAAP, capitalization does not start before that date. Also agree with finance what happens to work that has no classification yet.

## Two ways to measure the time

Once the work is classified, finance needs the time spent on it. There are two common ways to measure it.

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: two ways to measure the time" markdown="1">

| Basis | What it reads | Effort for developers | Good at | Weak at |
|---|---|---|---|---|
| Logged and approved timesheets | Hours users log on each work item, once an approver signs off | Users log their time every week | Direct evidence tied to a user and a work item | Only as complete as the logging |
| Status time | How long each work item sat in the statuses you count, such as In Progress | None beyond moving work items through the workflow | Uses data Jira already keeps | Measures time in a status, not effort |

</div>

Approved timesheets are the stronger evidence, because a user said how long they spent and someone checked it. They also cost more effort. Status time is a proxy: a work item can sit in In Progress while its assignee works on something else. It works best when teams keep their boards current.

Whichever you choose, write it into the capitalization policy and use it every month. Compare the two bases now and then. If they drift far apart, find out why before the auditors ask.

### From hours to a number

Finance turns the hours into money with an hourly cost rate. A policy can add a burden, a percentage on top of the rate for payroll taxes and benefits. It can also set an expensed share: a documented percentage of capitalizable time that counts as meetings and other expensed time.

Here is an illustration with round numbers:

- 400 hours on capitalizable work in the month, at a cost rate of $60 an hour.
- A 25% burden makes the loaded rate $75, so the cost is 400 × $75 = $30,000.
- An expensed share of 10% moves 40 of those hours, or $3,000, to expense.
- Capitalized: $27,000. Moved to expense: $3,000.

Each step in that calculation is something an auditor will want to trace.

## What an auditor asks for

An auditor wants to rebuild the capitalized figure from evidence. Expect requests like these:

1. One classification rule, applied the same way every month. If the rule changed, when and why.
2. Time that traces to a work item and a user, so a sample can be checked line by line.
3. The cost rate that was in force in that month, not today's rate.
4. Figures that were frozen at close. The number finance booked has to match the report a year later.
5. A log of who changed what and why: settings, rates, and every reopening of a closed month.

Live Jira data cannot meet the fourth point on its own. Users edit worklogs, work items change status and fields get reclassified, so a report rebuilt later drifts away from the figure on the books. The fix is to save each month at close and show later changes as a difference, not as a new total.

## How teams handle this today

### A spreadsheet built from Jira exports

Each month someone exports work items and worklogs, tags the rows by hand, applies rates and sends the file to finance. It is flexible and costs nothing extra. It also depends on one user's process, and nothing stops last month's file from being edited.

### Jira on its own

Jira has no capitalization report, but you can get part of the way with what it has:

1. Add a single-select custom field, for example "Capitalization", with the values finance agrees, such as Capitalizable and Expensed. Set it on each epic.
2. Add an [Automation rule](https://support.atlassian.com/automation/kb/automation-copy-custom-field-values-between-subtasks-and-parents/) that copies the value from the epic to each new child work item.
3. Save a filter for capitalizable work items with time logged last month, then export it: `Capitalization = Capitalizable AND worklogDate >= startOfMonth("-1") AND worklogDate <= endOfMonth("-1")`.

That is where it stops. The filter [finds work items](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) that had work logged in the month, and the export shows each one's total time, not last month's hours. The rule skips sub-tasks and work items that already existed, so set those by hand. Nothing prices the time or freezes the month, and the field shows today's value, not the one the month was booked under.

### Jira apps with financial accounts

Several Jira time tracking apps handle this at the worklog. Each worklog is tagged with an account or category for CAPEX or OPEX, and a report totals the hours by tag. [Tempo Timesheets](https://help.tempo.io/timesheets/latest/capex-opex-split) does it with accounts, [ActivityTimeline](https://activitytimeline.com/blog/capex-vs-opex-in-it-projects) with worklog categories and [Worklog360](https://docs.worklog360.com/worklog360-docs/organizing-data-using-worklog360-accounts) with accounts. All of them depend on logged time.

Pricing can sit in a second app. [Tempo Financial Manager](https://help.tempo.io/financialmanager/latest/tracking-capex-opex-accounts) costs the logged hours and reports CAPEX against OPEX. It counts all logged hours, approved or not, and it does not move a work item's cost from OPEX to CAPEX automatically when its Jira status changes, though Tempo's page lists ways to do that, such as Jira Automation.

### Engineering analytics platforms

These are separate products that read data from engineering tools.

- [Swarmia](https://help.swarmia.com/features/capitalize-software-development-costs) reads Git and issue tracker data, classifies work with rules you set, and lets finance export monthly or yearly reports. It counts only work linked to issues, so a pull request with no issue cannot be capitalized.
- [DX](https://getdx.com/software-capitalization/) categorizes R&D work from project management tools with rules you configure, and builds reports for finance and auditors from CPA-reviewed formulas.

## Software capitalization inside Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app with a Capitalization option.

An admin picks one Jira field and maps each of its values to capitalizable or not. Every work item is classified by the same rule.

PRO supports both bases. Status time never counts weekend days, and a setting decides whether time with no assignee counts. Approved timesheets counts only the hours approved in Approvals. The audit pack puts the two side by side for each month.

Cost rates are set by team role or by user, with a default for everyone else, plus a burden percent. PRO applies the rate in force on the first day of the month.

PRO calls the expensed share the non-capitalizable share. Set it from 0 to 100 percent, based on a documented time study.

An admin or a Capitalization admin closes a past month, and its figures are frozen. A later change in Jira shows as a difference. Reopening a month needs a reason.

For finance and the auditors, export the audit pack: one Excel file with the monthly figures, the classification each month used, the cost rates, and a change log of every settings change, close and reopen.

### How PRO differs from the tools above

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: how Timesheet Management PRO differs from the tools above" markdown="1">

| Need | The other tools | Timesheet Management PRO |
|---|---|---|
| Counting only approved time | Tempo Financial Manager counts all logged hours and does not currently require them to be approved | The approved timesheets basis counts only approved hours |
| Teams that do not log time | Tempo Financial Manager costs logged hours. Swarmia builds its figures from Git and issue tracker activity | Status time gives figures with no timesheets, inside Jira |
| A month that stays fixed | A spreadsheet can be edited after it is sent. Swarmia lets you regenerate a month and override its snapshot | Close month freezes the figures. A later change in Jira shows as a difference, and reopening needs a reason |
| Where it runs | Swarmia and DX are separate platforms that read work data from issue trackers and project management tools | A Jira app, on Jira's own worklogs and status history |

</div>

See [how PRO compares with Tempo Timesheets](/timesheet-management/vs-tempo/).

<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/capitalize-software-development-time-jira/close-month.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/capitalize-software-development-time-jira/close-month.gif" alt="The Capitalization dashboard for December 2026. The user opens Month, picks November 2026 and clicks Close month. In the Close November 2026 dialog they type a note and confirm. The line now reads November figures are final, closed by Jenny K on December 8, 2026, with a Closed label and a Reopen button. The user then opens Export, which offers Export CSV, Export Excel and Export audit pack." width="1200" height="448" loading="lazy">
  </picture>
  <figcaption>Closing November 2026 on the Capitalization dashboard, then opening Export to get the audit pack.</figcaption>
</figure>

Capitalization is part of Timesheet Management PRO, which is free for sites with up to 10 users. A site with 100 users pays $800 a year at the Atlassian Marketplace list price.

## Common questions

### Does Jira have a capitalization report?

No. Jira keeps the status history and the worklogs, but it has no report that classifies, prices and freezes them by month.

### Do developers have to log time?

Not if the policy uses status time, which reads how long work items spent in the statuses you count. If the policy uses approved timesheets, they do, and the figures are only as complete as the logging.

### Can bug fixes be capitalized?

Usually not. Under US GAAP, work that adds no new function counts as maintenance and is expensed. Finance and the auditors decide where the line falls for your company.

### What if a work item is only partly capitalizable?

When classification is by a field on the work item, each work item gets one treatment. Where the split is large, break the work into separate work items, one for each treatment. For the routine share that goes to meetings and similar time, use a documented percentage agreed with finance.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Jira have a capitalization report?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Jira keeps the status history and the worklogs, but it has no report that classifies, prices and freezes them by month."
      }
    },
    {
      "@type": "Question",
      "name": "Do developers have to log time?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not if the policy uses status time, which reads how long work items spent in the statuses you count. If the policy uses approved timesheets, they do, and the figures are only as complete as the logging."
      }
    },
    {
      "@type": "Question",
      "name": "Can bug fixes be capitalized?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Usually not. Under US GAAP, work that adds no new function counts as maintenance and is expensed. Finance and the auditors decide where the line falls for your company."
      }
    },
    {
      "@type": "Question",
      "name": "What if a work item is only partly capitalizable?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When classification is by a field on the work item, each work item gets one treatment. Where the split is large, break the work into separate work items, one for each treatment. For the routine share that goes to meetings and similar time, use a documented percentage agreed with finance."
      }
    }
  ]
}
</script>
