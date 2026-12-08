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

Even on a work item that clearly qualifies, some of the time goes to stand-ups, planning sessions and other meetings that a policy may treat as expensed. One way to handle this is to set aside a share of capitalizable time as expensed, and to base that share on a documented time study.

## Two ways to measure the time

Once the work is classified, finance needs the time spent on it. There are two common ways to measure it.

<div class="table-scroll" tabindex="0" role="region" aria-label="Table: two ways to measure the time" markdown="1">

| Basis | What it reads | Effort for developers | Good at | Weak at |
|---|---|---|---|---|
| Logged and approved timesheets | Hours users log on each work item, once an approver signs off | Users log their time every week | Direct evidence tied to a user and a work item | Only as complete as the logging |
| Status time | How long each work item sat in the statuses you count, such as In Progress | None beyond moving work items through the workflow | Uses data Jira already keeps | Measures time in a status, not effort |

</div>

Jira holds the raw data for both. When a user [logs time on a work item](https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue/), Jira records it in the work log, and each work item keeps a [history](https://support.atlassian.com/jira-software-cloud/docs/what-are-the-different-types-of-activity-on-an-issue/) of its updates, including every move through the workflow.

Approved timesheets are the stronger evidence, because a user said how long they spent and someone checked it. They also cost the most effort, and a week that nobody logged is a gap in the figures. Status time asks nothing of developers and covers every work item, but it is a proxy. A work item can sit in In Progress while its assignee works on something else. It works best when teams keep their boards current.

Whichever you choose, write it into the capitalization policy and use it every month. Compare the two bases now and then. If they drift far apart, find out why before the auditors ask.

## What an auditor asks for

An auditor wants to see that the capitalized figure can be rebuilt from evidence. Expect requests along these lines:

1. One classification rule, applied the same way every month. If the rule changed, when and why.
2. Time that traces to a work item and a user, so a sample can be checked line by line.
3. The cost rate that was in force in that month, not today's rate.
4. Figures that were frozen at close. The number finance booked has to match the report a year later.
5. A log of who changed what and why: settings, rates, and every reopening of a closed month.

Live Jira data cannot meet the fourth point on its own. It keeps moving after the month ends. Users edit worklogs, work items change status and fields get reclassified. A report rebuilt from it later will drift away from the figure on the books. The fix is to save each month at close and show later changes as a difference, not as a new total.

## How teams handle this today

### A spreadsheet built from Jira exports

Each month someone exports work items and worklogs, tags the rows by hand, applies rates and sends the file to finance. It is flexible and costs nothing extra. It also depends on one user's process, and nothing stops last month's file from being edited.

### Jira on its own

Jira holds the worklogs and the status history. It has no report that classifies that time as capitalizable, prices it and freezes it by month.

### Jira apps with financial accounts

For example, in Tempo each worklog is [tagged to a Tempo account](https://help.tempo.io/timesheets/latest/capex-opex-split). Tempo accounts carry a category such as Capitalized or Operational, and [Tempo Financial Manager](https://help.tempo.io/financialmanager/latest/tracking-capex-opex-accounts) costs the logged hours with the rates set there and reports CAPEX against OPEX. It counts all logged hours, approved or not. It does not move a work item's cost from OPEX to CAPEX automatically when its Jira status changes, and Tempo's page lists ways to do that, such as changing the account by hand or with Jira Automation.

### Engineering analytics platforms

These are separate products that read data from engineering tools.

- [Swarmia](https://help.swarmia.com/features/capitalize-software-development-costs) reads Git and issue tracker data, classifies work with rules you set, and lets finance export monthly or yearly reports. It counts only work linked to issues, so a pull request with no issue cannot be capitalized.
- [DX](https://getdx.com/software-capitalization/) categorizes R&D work from project management tools with rules you configure, and builds reports for finance and auditors from CPA-reviewed formulas.

## Software capitalization inside Jira, with Timesheet Management PRO

Timesheet Management PRO is a Jira app with a Capitalization option.

An admin picks one Jira field and maps each of its values to capitalizable or not. Every work item is classified by the same rule, and the audit pack records the classification each month used.

For time, PRO supports both bases. Status time measures how long a work item sat in each status you count. By default it counts only the time the work item was assigned, and it never counts weekend days. Approved timesheets counts only the hours approved in Approvals. The audit pack puts the two side by side for each month, so finance can see how far they differ.

To price the time, set an hourly cost rate by team role or by user, with a default for everyone else, and add a burden percent for payroll taxes and benefits. PRO applies the rate in force on the first day of the month.

For meetings and other time that cannot be capitalized, a non-capitalizable share, from 0 to 100 percent, reports that part of the capitalized time as expensed. Set it from a documented time study.

When the month is over, an admin or a Capitalization admin closes a past month, and its figures are frozen. A later change in Jira shows as a difference and does not rewrite the month. Reopening a month needs a reason.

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

### How often should the classification be reviewed?

Review it whenever the policy changes or the team takes on a new kind of work, and agree any change with finance before the month it applies to. Record each change and the date it took effect, because an auditor will ask which rule applied to each month.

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
      "name": "How often should the classification be reviewed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Review it whenever the policy changes or the team takes on a new kind of work, and agree any change with finance before the month it applies to. Record each change and the date it took effect, because an auditor will ask which rule applied to each month."
      }
    }
  ]
}
</script>
