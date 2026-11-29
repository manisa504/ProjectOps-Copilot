# Microsoft Copilot Portfolio

Three Microsoft Copilot Studio and Power Platform projects, each documented with what works and what has not been proven. If you read only one part, read [Part 3](#gitlab-agent): an evaluation in which the agent scored 60%, and the grader turned out to be the bigger problem.

| Project | What it shows | Built with |
|---|---|---|
| [ProjectOps Copilot](#projectops-copilot) | A conversational agent for project operations, backed by Dataverse tables and Power Automate workflows that read records, validate project-to-activity links and summarise project risk. | Copilot Studio, Dataverse, Power Automate, agent workflows |
| [Northstar Manufacturing Intelligence](#northstar) | An interactive OEE and efficiency dashboard with what-if calculators and scenario planning over 90 days of synthetic shift data. | Copilot Studio App Builder |
| [GitLab IT Handbook Agent](#gitlab-agent) | An IT help desk agent grounded in the public GitLab handbook, with its configuration, knowledge source, a 10-question evaluation, findings and a retest plan. | Microsoft agent builder, Teams and Microsoft 365 |

The ProjectOps and Northstar data is synthetic, and the GitLab agent uses public handbook content. These are portfolio case studies, not deployable solution packages, and do not imply endorsement by any employer or client.

## Contents

- [Part 1 · ProjectOps Copilot](#projectops-copilot)
  - [What the prototype demonstrates](#po-demonstrates)
  - [Architecture](#po-architecture)
  - [Build walkthrough](#po-walkthrough)
  - [Implementation status](#po-status)
  - [Demo, technology and release note](#po-demo)
- [Part 2 · Northstar Manufacturing Intelligence](#northstar)
  - [What it does](#ns-what)
  - [The dataset](#ns-dataset)
  - [App tour](#ns-tour)
  - [Key findings](#ns-findings)
  - [Calculation methodology](#ns-methodology)
  - [Validation and self-tests](#ns-validation)
  - [Assumptions and limitations](#ns-assumptions)
- [Part 3 · GitLab IT Handbook Agent](#gitlab-agent)
  - [Overview and configuration](#ga-overview)
  - [Instructions](#ga-instructions)
  - [Knowledge base](#ga-knowledge)
  - [Preview test and evaluation](#ga-evaluation)
  - [Findings](#ga-findings)
  - [Fixes and retest plan](#ga-fixes)
- [Repository layout](#layout)

---

<a id="projectops-copilot"></a>

# Part 1 · ProjectOps Copilot

**A case study in project-operations intelligence using Microsoft Copilot Studio, Dataverse, and Power Automate.**

> **Project status:** Prototype / implementation in progress  
> **Documentation snapshot:** 29 November 2026

ProjectOps Copilot explores a conversational interface for project portfolio and schedule information backed by structured Dataverse records. The implementation combines a Copilot Studio agent, a Dataverse parent/child data model, and Power Automate workflows. One validates project-to-activity relationships. The other, `GetProjectRiskSummary`, is published as an agent tool but has not yet been tested end to end from the agent.

This is a **sanitized documentation project**. It does not contain a Power Platform solution export, tenant configuration, credentials, connection references, or business records.

<a id="po-demonstrates"></a>

## What the prototype demonstrates

- A Copilot Studio agent created and included in a Power Platform solution.
- Dataverse tables for Projects and Project Activity.
- A Project lookup from Project Activity to Projects.
- Dataverse alternate keys for business identifiers; both key-index jobs succeeded and both keys were later confirmed Active.
- A Power Automate validation flow that filters unlinked activities, matches business Project IDs, counts matches, and separates unique matches from exceptions.
- A `GetProjectRiskSummary` agent workflow, published and connected to the agent as a tool.
- Inspection of flow run history and Dataverse system jobs during implementation and troubleshooting.

<a id="po-architecture"></a>

## Architecture

Dataverse is the intended operational source of truth. Copilot Studio is the conversational interface. Deterministic retrieval and matching are handled by Power Automate rather than relying on free-form model reasoning.

![Architecture overview](projectops-copilot/docs/images/architecture_overview.png)

*Architecture overview.*

![Dataverse data model](projectops-copilot/docs/images/dataverse_data_model.png)

*Dataverse data model: Projects (parent) and Project Activity (child) linked by a Project lookup.*

![Backfill validation flow](projectops-copilot/docs/images/backfill_validation_flow.png)

*Backfill validation flow: each activity is matched to exactly one project or logged as an exception.*

![Risk summary flow](projectops-copilot/docs/images/risk_summary_flow.png)

*Risk summary flow: the agent calls a workflow that reads Dataverse and returns a project risk summary.*

Detailed notes: [Architecture](projectops-copilot/docs/architecture.md) · [Dataverse data model](projectops-copilot/docs/dataverse-model.md) · [Validation workflow](projectops-copilot/docs/flow-validation.md) · [Agent-callable risk summary](projectops-copilot/docs/agent-callable-risk-summary.md) · [Status and roadmap](projectops-copilot/docs/status-and-roadmap.md)

<a id="po-walkthrough"></a>

## Build walkthrough

Screenshots from the build, in the order the work was done.

### 1. Copilot Studio agent

| | |
|---|---|
| ![Agent instructions](projectops-copilot/docs/screenshots/01-agent-instructions.png) | ![Agent in solution](projectops-copilot/docs/screenshots/02-agent-in-solution.png) |
| Agent role, mission and operating principles | Agent included in the ProjectOps Copilot solution |

### 2. Dataverse tables and relationship

| | |
|---|---|
| ![Projects CSV import](projectops-copilot/docs/screenshots/03-projects-csv-import-preview.png) | ![Projects records](projectops-copilot/docs/screenshots/04-projects-table-records.png) |
| Projects table created from a synthetic CSV | Projects records in Dataverse |
| ![Project Activity table](projectops-copilot/docs/screenshots/08-project-activity-table.png) | ![Project lookup](projectops-copilot/docs/screenshots/09-project-lookup-relationship.png) |
| Project Activity table | Many-to-one Project lookup |
| ![Project Activity records](projectops-copilot/docs/screenshots/10-project-activity-records.png) | ![Alternate key Projects](projectops-copilot/docs/screenshots/12-alternate-key-projects.png) |
| Project Activity records with business Project IDs | Alternate key on Projects |
| ![Alternate key Activities](projectops-copilot/docs/screenshots/13-alternate-key-activities.png) | ![Key index jobs](projectops-copilot/docs/screenshots/14-key-index-system-jobs.png) |
| Alternate key on Project Activity | Key-index system jobs succeeded |

### 3. Chat over Dataverse

| | |
|---|---|
| ![List rows tool](projectops-copilot/docs/screenshots/05-agent-tool-list-rows.png) | ![Portfolio status](projectops-copilot/docs/screenshots/06-chat-portfolio-status.png) |
| Dataverse "List rows" tool on the agent | Portfolio status answer |
| ![Project list](projectops-copilot/docs/screenshots/07-chat-project-list.png) | ![Projects from Dataverse](projectops-copilot/docs/screenshots/21-chat-projects-from-dataverse.png) |
| Project list answer | Records read live from Dataverse |
| ![Project activities](projectops-copilot/docs/screenshots/22-chat-project-activities.png) | |
| Activity answer, including a data-quality note | |

### 4. Power Automate backfill validation flow

| | |
|---|---|
| ![List rows step](projectops-copilot/docs/screenshots/11-validation-flow-list-rows.png) | ![Matching](projectops-copilot/docs/screenshots/15-validation-flow-matching.png) |
| List Project Activity rows | List Projects and loop over each activity |
| ![Unique match](projectops-copilot/docs/screenshots/16-validation-flow-unique-match.png) | ![Branches](projectops-copilot/docs/screenshots/17-validation-flow-branches.png) |
| Inspected iteration: match count of one | Validation and exception branches |
| ![Run history](projectops-copilot/docs/screenshots/18-validation-flow-run-history.png) | ![Successful run](projectops-copilot/docs/screenshots/19-validation-flow-successful-run.png) |
| Run history | Successful run over 99 iterations |
| ![Flow overview](projectops-copilot/docs/screenshots/20-validation-flow-overview.png) | |
| Full flow after a successful run | |

### 5. GetProjectRiskSummary agent workflow

| | |
|---|---|
| ![List rows config](projectops-copilot/docs/screenshots/23-risk-summary-list-rows.png) | ![Workflow](projectops-copilot/docs/screenshots/24-risk-summary-workflow.png) |
| Filtered List rows configuration | Workflow: trigger, Dataverse reads, loop |
| ![Agent step](projectops-copilot/docs/screenshots/25-risk-summary-agent-step.png) | ![Ready to publish](projectops-copilot/docs/screenshots/26-risk-summary-ready-to-publish.png) |
| Agent step that writes the risk summary | Review: ready to publish |
| ![Published](projectops-copilot/docs/screenshots/27-risk-summary-published.png) | ![Tools connected](projectops-copilot/docs/screenshots/28-agent-tools-connected.png) |
| Published workflow | Workflow added to ProjectOps Copilot as a tool |

<a id="po-status"></a>

## Implementation status

| Capability | Status |
|---|---|
| Copilot Studio agent created and included in solution | Demonstrated |
| Projects and Project Activity tables | Demonstrated |
| Project lookup relationship | Demonstrated |
| Project and Activity alternate keys | Active, confirmed by owner |
| Activity-to-Project matching flow | Implemented |
| Filtered validation run | Completed successfully at flow level; 99 iterations observed |
| Sample unique-match results | Verified in inspected iterations |
| Full 99-record reconciliation | Not yet established |
| Durable exception records in Dataverse | Not implemented; current exception action is diagnostic Compose output |
| Bulk lookup update across all eligible records | Not completed / not claimed |
| `GetProjectRiskSummary` workflow | Published and added to the agent's Tools list; one workflow test with `PRJ-001` returned 10 activity records |
| End-to-end call from agent Preview, summary validation, evaluation suite | Not yet done; the agent is still a draft |
| Production security, monitoring, and ALM | Not demonstrated |

A successful flow run confirms that the workflow executed without a flow-level failure. It does **not** prove that every activity had exactly one matching Project. Only inspected sample iterations were confirmed to have a match count of one. Likewise, the risk-summary workflow queries by the text business-ID fields, so it does not show that the Project lookup column is populated.

<a id="po-demo"></a>

## 90–120 second demo

1. Show the ProjectOps Copilot agent in Copilot Studio.
2. Show the Dataverse Projects and Project Activity tables.
3. Explain the parent/child Project lookup and the business-key alternate keys.
4. Show the Power Automate validation flow.
5. Show a successful run with 99 loop iterations.
6. Open an inspected iteration and show a match count of `1` and the unique-match branch.
7. Show the published `GetProjectRiskSummary` workflow and its registration as an agent tool.
8. Explain that full-population reconciliation, bulk updates and the end-to-end Preview test remain future milestones.

Full script: [Demo script](projectops-copilot/docs/demo-script.md)

### Technology

Microsoft Copilot Studio · Microsoft Dataverse · Microsoft Power Automate · Power Platform Solutions · GitHub

### Scope and release note

This is a case study, not a deployable application package. No tenant-specific solution export is included. Records shown are synthetic. See the [public release and privacy checklist](projectops-copilot/docs/release-checklist.md).

---

<a id="northstar"></a>

# Part 2 · Northstar Manufacturing Intelligence

**An interactive OEE and efficiency analytics app for Northstar Components (demo plant).**

Every number in Northstar is calculated in the app from the dataset. No AI model produces or estimates any figure. The dataset is 90 days of shift-level production records. The app shows plant OEE, compares lines and shifts, finds bottlenecks, and lets managers test improvement ideas with what-if calculators.

> **Live app:** https://play.managedapps.cloud.microsoft/apps/15ea44fc-058e-4520-a730-904cd251d5eb  
> **Built with:** Copilot Studio App Builder (managed app). No Power BI, Power Apps, Power Automate, Dataverse, SharePoint, external APIs or connectors.

> Note: the screenshots use the **Night** shift filter, so their figures (for example OEE 79.9%) differ from the full-dataset figures in [Key findings](#ns-findings). Each caption says which filter is applied.

<a id="ns-what"></a>

## What it does

| Capability | Summary |
|---|---|
| **Command Center** | 12 KPI cards with trend arrows, a weekly good-output vs target chart, and line ranking by OEE |
| **Performance** | 10 charts covering output, target, OEE by line and shift, downtime, defects, rejects, maintenance cost and A/P/Q by line, plus a best vs worst line comparison |
| **Calculators** | 4 live engineering simulators: downtime reduction, defect reduction, OEE improvement, and cost & savings |
| **Scenarios** | Baseline vs Optimized vs High-performance, side by side, with adjustable assumptions |
| **Bottlenecks & Reports** | Automatic bottleneck findings, top 5 improvement opportunities, and a report desk that builds management reports on demand |
| **Data & Methodology** | Dataset validation, 17 calculation self-tests, a data dictionary, formulas, assumptions and limitations |

**Global filters** for date range, production line and shift sit at the top of every tab. They drive every KPI, chart, calculator baseline, scenario and report.

**Acceptance test:** move any calculator or scenario slider and OEE, output and cost update immediately, with no reload.

<a id="ns-dataset"></a>

## The dataset

Source file: [`dashboard/data/manufacturing_efficiency_synthetic_dataset.csv`](dashboard/data/manufacturing_efficiency_synthetic_dataset.csv) (synthetic data, embedded in the app, read-only).

| Property | Value |
|---|---|
| Records | 810 shift records (0 missing values, 0 duplicates) |
| Fields | 26 |
| Date range | 2026-08-31 to 2026-11-28 (90 days) |
| Production lines | Assembly Line A, Machining Line B, Packaging Line C (one machine per line: ASM-A01, MCH-B02, PKG-C03) |
| Shifts | Day, Swing, Night (3 per day) |
| Ideal cycle times | Line A 15 s · Line B 18 s · Line C 12 s |
| Shift targets | Line A 1,450 · Line B 1,200 · Line C 1,750 units |

**Data quirks found during profiling (reported in the app, not hidden):**
- 43 records show performance above 100%, and 4 records show OEE above 100%.
- 66 records labelled "No unplanned downtime" still carry 2 to 7 minutes of downtime.
- `production_vs_target_pct` is good units ÷ target.

<a id="ns-tour"></a>

## App tour

### 01 · Command Center

The plant at a glance for the current filter selection.

- **12 KPI cards:** OEE, Availability, Performance, Quality, Target attainment, Total downtime, Total production, Good units, Rejected units, Total production cost, Cost per good unit, Shift records.
- **Trend arrows** compare the second half of the selected date range with the first half.
- **Weekly good output vs target** bar chart with a target line, plus an accessible data table.
- **Production lines by OEE:** ranked cards showing A · P · Q, downtime and defect rate. Cards are tagged *Highest OEE* and *Lowest OEE* and each has a **Focus this line** button.

![Command Center: KPI grid, weekly output vs target, line ranking](dashboard/docs/screenshots/01-command-center.png)

*Night shift, all lines: plant OEE 79.9%.*

### 02 · Performance

Deeper analysis across ten numbered charts. Each chart has a one-line summary and a **Show data table** toggle.

**Best vs worst line card:** OEE, availability, performance, downtime, defect rate and cost per good unit for the best and worst lines, with the OEE gap and the extra downtime and rejects on the worst line.

| # | Chart |
|---|---|
| 1 | Production output over time (weekly good vs total units) |
| 2 | Production vs target (weekly good units vs summed shift targets) |
| 3 | OEE by production line |
| 4 | OEE by manufacturing shift |
| 5 | Downtime by production line, stacked by recorded reason |
| 6 | Downtime by machine and reason (bar chart and donut) |
| 7 | Defect rate by production line |
| 8 | Rejected production trend (weekly, by line) |
| 9 | Maintenance cost trend (weekly) |
| 10 | Production efficiency comparison (availability, performance and quality by line) |

![Performance: best vs worst line and charts 1 to 4](dashboard/docs/screenshots/02-performance-overview.png)

*Night shift: Packaging Line C (84.8% OEE) vs Machining Line B (74.7%).*

![Performance: downtime, defect and reject charts](dashboard/docs/screenshots/03-performance-downtime-defects.png)

*Night shift, all lines.*

### 03 · Calculators

Four live simulators share one **baseline production line** picker. It defaults to the lowest-OEE line, and the header shows the date range, shift, record count and OEE. Every input has a slider and a number box. Every input shows the dataset value it started from and has **Reset to dataset**. Results carry a **SIMULATED** badge and a plain formula strip. Inputs survive switching between calculators and tabs.

<details>
<summary>Inputs, outputs and screenshots for the four simulators</summary>

#### 1 · Downtime reduction simulator

Inputs: downtime reduction %, planned production hours, current downtime hours, production rate (units per operating hour), and an optional contribution per good unit.
Outputs: recovered operating hours, new downtime, revised availability and change, additional capacity, additional good units (at baseline quality), and contribution opportunity. A bar shows operating, recovered and remaining downtime time.

![Calculator: downtime reduction](dashboard/docs/screenshots/05-calc-downtime.png)

*Machining Line B, Night shift, at 0% downtime reduction (dataset baseline).*

#### 2 · Defect reduction simulator

Inputs: target defect reduction %, total production, current rejected units, and an optional cost per rejected unit (one-click "use material cost per unit from dataset").
Outputs: improved defect rate, new rejected units, additional good units, new quality rate, and avoided scrap cost, with a current vs simulated defect-rate bar.

![Calculator: defect reduction](dashboard/docs/screenshots/06-calc-defects.png)

*Machining Line B, Night shift, at 0% defect reduction (dataset baseline).*

#### 3 · OEE improvement simulator

Inputs: target availability, performance and quality (0 to 100%). It starts from the historical baseline, and **Load example** fills in 85/90/98 → 90/95/99.
Outputs: baseline vs simulated OEE, absolute (pp) and relative change, and each component's contribution to the change. A log split makes the contributions add up to the total.

![Calculator: OEE improvement](dashboard/docs/screenshots/07-calc-oee.png)

*Machining Line B, Night shift, targets set to the dataset baseline.*

#### 4 · Production cost & savings simulator

Inputs: labor rate and energy rate (optional, not in the dataset), material and maintenance cost, total and rejected production, and % reductions for labor, material, maintenance, energy and defects.
Outputs: estimated savings and savings %, current vs simulated total cost, cost per good unit, cost per rejected unit, good units before and after, and added material for extra units. A current vs simulated bar chart shows cost by category.

![Calculator: cost and savings](dashboard/docs/screenshots/08-calc-cost.png)

*Machining Line B, Night shift, with no reductions applied.*

</details>

### 04 · Scenarios

Three scenarios side by side for the current filter selection:

| Scenario | Downtime reduction | Defect reduction | Production rate improvement |
|---|---|---|---|
| Baseline | 0% (actual history) | 0% | 0% |
| Optimized (default) | 15% | 20% | 5% |
| High-performance (default) | 25% | 30% | 10% |

- Each scenario card shows OEE (with change in pp), good units, cost per good unit and financial impact, plus a breakdown of units from recovered time vs units from the rate gain.
- **Side-by-side comparison table:** production volume, good units, rejected units, downtime, availability, performance, quality, OEE, cost and financial impact, each with deltas.
- **OEE by scenario** and **Good units by scenario** charts.
- **Reset assumptions** on each editable scenario.

![Scenarios: baseline vs optimized vs high-performance](dashboard/docs/screenshots/09-scenarios.png)

*Night shift. Optimized defect reduction is set to 10% here, not the 20% default.*

### 05 · Bottlenecks & Reports

**Bottleneck identification** for the current filters: lowest- and highest-performing line, lowest-OEE shift, highest downtime, highest failure frequency, highest defect contributor, highest maintenance cost, and largest target gap.

**Top 5 improvement opportunities**, ranked by estimated units of output at stake, each with a suggested intervention.

**Report desk** builds a Markdown management report from the live, filtered data. It has nine prompts:

1. Generate the complete manufacturing efficiency report (12 sections)
2. Compare production lines
3. Which shift has the lowest OEE?
4. What is causing the highest production loss?
5. Calculate the impact of reducing downtime
6. What would happen if defects decreased?
7. Which production line should management prioritise?
8. Compare baseline and optimized performance
9. Generate a management improvement plan

Each report can be copied as Markdown or exported to PDF. Simulated figures are labelled as simulated.

### 06 · Data & Methodology

- **Dataset validation:** record counts, missing values, duplicates, date coverage, and flagged anomalies (performance or OEE over 100%, downtime-reason mismatches), each marked Pass, Note or Fail.
- **Calculation self-tests:** 17 tests run on every load, each showing expected vs actual and pass/fail.
- **Data dictionary:** all 26 fields with descriptions.
- **Calculation methodology:** every formula used in the app.
- **Assumptions and limitations.**

<a id="ns-findings"></a>

## Key findings (full dataset)

All lines, all shifts, 2026-08-31 to 2026-11-28.

| Metric | Value |
|---|---|
| Plant OEE | **84.29%** (Availability 92.01% × Performance 93.08% × Quality 98.43%) |
| Total units / good / rejected | 1,290,605 / 1,270,314 / 20,291 |
| Unplanned downtime | 485.0 h |
| Total production cost | $7,072,655 (material + maintenance) |
| Cost per good unit | $5.57 |

| Line | OEE | Note |
|---|---|---|
| Packaging Line C | 88.7% | Best line |
| Assembly Line A | 84.9% | |
| Machining Line B | 79.1% | Worst line: 215.4 h downtime, 2.28% defect rate, $26,598 maintenance, 138 failure events on MCH-B02, 3,701 units short of target |

- **Shifts:** Night has the lowest OEE (79.9%) and Day the highest (87.5%).
- **Top downtime reason:** Mechanical failure, 175.0 h (36% of downtime).
- **Optimized scenario (15% / 20% / 5%):** OEE 89.9%, +85,210 good units, about $594,857 financial impact.

<a id="ns-methodology"></a>

## Calculation methodology

All aggregate metrics are calculated from **raw sums**, never by averaging row percentages.

| Metric | Formula |
|---|---|
| Availability | Σ operating minutes ÷ Σ planned minutes |
| Performance | Σ(units × ideal cycle time) ÷ (Σ operating minutes × 60) |
| Quality | Σ good units ÷ Σ total units |
| OEE | Availability × Performance × Quality |
| Target attainment | Σ good units ÷ Σ target |
| Defect rate | Σ rejected ÷ Σ total units |
| Total cost | Material + maintenance (+ labor hours × labor rate and kWh × energy rate, only when the user enters rates) |
| Cost per good unit | Total cost ÷ good units |

**Simulator rules**
- **Downtime:** recovered hours = downtime × reduction. Additional capacity = recovered hours × rate. Additional good units = capacity × baseline quality.
- **Defects:** new rejects = rejects × (1 − reduction). New quality = (total − new rejects) ÷ total. Avoided scrap = reduced rejects × cost per reject.
- **OEE:** each input is limited to 0 to 100%. Component contributions use a log decomposition, so they add up to the total change in any order.
- **Cost & savings:** savings = sum of category reductions only. Avoided scrap is never added on top (no double counting). Extra good units add material at the simulated material cost per unit.
- **Scenarios:** recovered time is produced at the improved rate exactly once, so the units split cleanly into recovered-time units and rate-gain units. The rate is capped at the ideal rate (100% performance). Material scales with units; maintenance, labor and energy stay fixed. Financial impact = change in good-output value (dataset revenue per good unit) − change in material cost.

<a id="ns-validation"></a>

## Validation and self-tests

The app runs these 17 checks on every load and shows the results on the Data & Methodology tab:

<details>
<summary>The 17 checks</summary>

1. OEE demo baseline (85% × 90% × 98% = 75.0%)
2. OEE demo target (90% × 95% × 99% = 84.6%)
3. OEE component contributions sum to the total change
4. OEE percentage bounds (out-of-range inputs are limited to 0 to 100%)
5. Availability = operating ÷ planned (matches first record)
6. Performance = actual ÷ theoretical (matches first record)
7. Quality = good ÷ total (matches first record)
8. OEE = A × P × Q (matches first record)
9. Downtime: 10 h × 15% recovered
10. Downtime reduction capped at 50%
11. Defects: 50 rejects × 20% reduction
12. Division by zero (empty selection shows blanks, not errors)
13. Cost per good unit (1,100 ÷ 90)
14. Savings exclude avoided scrap (no double count)
15. Scenario unit split sums to the total change
16. Scenario at 0% reproduces the historical baseline
17. Deterministic: repeated calculation is identical

</details>

<a id="ns-assumptions"></a>

## Assumptions and limitations

- The data is **synthetic** and covers one demo plant over 90 days.
- Labor and energy **rates are not in the dataset**. Labor and energy costs appear only when the user enters rates.
- Contribution margin and scrap cost per unit are not in the dataset. Calculators ask for them, or offer the dataset's material cost per unit as a stand-in.
- Simulated results are estimates under the stated assumptions and are always labelled **SIMULATED**.
- The Report desk is **deterministic**: it assembles text and tables from calculated values, and no AI model writes any figure.
- Each line has one machine, so line-level and machine-level failure counts are the same.
- Some opportunities overlap (for example, plant-wide mechanical failure and Machining Line B downtime), so their impacts should not be summed.
- The app is read-only: it does not write data back anywhere.

### App source structure

The source belongs to the App Builder project and is not included in this repository. It is shown here to describe how the app is organised.

```
src/
├── pages/home.tsx                  # Six tabs, global filters and shared state
├── components/app-shell.tsx        # Header, skip link, dark theme
├── components/nmi/
│   ├── filter-bar.tsx              # Date range, line, shift filters
│   ├── command-center.tsx          # KPI cards, weekly chart, line ranking
│   ├── performance.tsx             # 10 charts + best vs worst card
│   ├── calculators.tsx             # 4 simulators
│   ├── scenarios.tsx               # Baseline / Optimized / High-performance
│   ├── reports.tsx                 # Bottlenecks, opportunities, report desk
│   ├── methodology.tsx             # Validation, self-tests, dictionary, formulas
│   └── kit.tsx                     # Shared UI pieces and chart colours
└── lib/
    ├── production-data.ts          # Embedded dataset (810 records)
    ├── analytics.ts                # All calculations, validation, self-tests
    └── report.ts                   # Report builder (9 report types)
```

---

<a id="gitlab-agent"></a>

# Part 3 · GitLab IT Handbook Agent

**Build, knowledge, and evaluation documentation.** 29 November 2026 · Agent owner: Manisha

<a id="ga-overview"></a>

## Overview

The GitLab agent is an internal IT help desk assistant. It answers employee questions about IT procedures, laptops and devices, software access, security and passwords, onboarding and offboarding, and expense policy. The agent draws its answers from [`knowledge.md`](agent/knowledge.md), a markdown file built from the GitLab public handbook pages on IT and workplace policy. Employees reach the agent through Microsoft Teams and Microsoft 365.

The agent was built in the Microsoft agent builder workspace that has Build, Preview, Evaluate, and Monitor tabs. It is currently published. A ten question evaluation run scored 6 passes and 4 failures, a 60 percent pass rate. The grader passed an answer that broke the grounding rule and failed one that followed it, so the score says less than it appears to (see [Finding 4](#ga-findings)).

| Item | Value |
| --- | --- |
| Agent name | Gitlab |
| Status | Published |
| Purpose | Answer IT and workplace policy questions from the GitLab handbook |
| Users | Employees in Teams and Microsoft 365 |
| Primary knowledge | knowledge.md (GitLab handbook content) |
| Evaluation result | 6 of 10 passed (60 percent) |
| Preview cost observed | 29.34 credits remaining in the test session |

### Configuration

The table below records every setting shown on the Build tab at the time of documentation.

| Setting | Current value | Notes |
| --- | --- | --- |
| Model | Auto | The platform chooses the model for each request. The model is not pinned, so two eval runs can produce different answers. |
| Channels | Teams + Microsoft 365 | Employees chat with the agent in Teams and in Microsoft 365 Copilot. |
| Skills | None | No structured skills are attached. |
| Tools | Work IQ | Work IQ is a Microsoft MCP connector that gives the agent access to the user's Microsoft 365 work context. |
| Knowledge | Search all websites | Public web search is enabled. This setting conflicts with the instruction to use only the knowledge source. See Finding 3. |
| Knowledge | knowledge.md (attached twice) | The same file appears twice in the knowledge list. See Finding 2. |
| Connected agents | None | The agent works alone. |
| Memory (preview) | On | The agent saves preferences and work progress across sessions. |

![GitLab agent Build tab: instructions, model, channels, tools and knowledge](agent/docs/screenshots/01-build-configuration.png)

*Build tab: instructions on the left; model, channels, Work IQ tool, knowledge sources and memory on the right.*

<a id="ga-instructions"></a>

## Instructions

The instructions below are transcribed from the Build tab. The screenshot scrolled past the first line of the prompt, which sits above the Scope section, so that line is not reproduced here.

### Scope

1. Answer questions about IT procedures, laptops and devices, software access, security and passwords, onboarding and offboarding, and expense policies.
2. Use only the knowledge source. Do not use general knowledge.

### How to answer

1. Start with the direct answer in one or two sentences.
2. If the task has steps, list them as numbered steps in the order the employee performs them.
3. End every answer with a link to the handbook page you used.
4. Keep answers under 150 words unless the employee asks for more detail.

### When you cannot answer

1. If the knowledge source does not contain the answer, say: "I could not find this in the handbook. Please contact the IT help desk."
2. Do not guess, and do not combine pages to invent a policy.
3. If the question is outside IT and workplace policy, say that you only answer IT and policy questions.

### Security rules

1. Never ask for or accept passwords, MFA codes, or personal ID numbers.
2. If an employee reports a lost or stolen device or a suspected security incident, tell them to contact the IT help desk immediately and give the handbook link for incident reporting.

### Tone

1. Write in plain, direct language. Address the employee as "you."

<a id="ga-knowledge"></a>

## Knowledge base

The agent has two knowledge sources. The first source is knowledge.md, a markdown export of GitLab handbook content. The second source is the platform's Search all websites option, which lets the agent query the public web.

### Topics confirmed in knowledge.md

The preview and eval responses show that knowledge.md covers the following topics.

| Topic | What the handbook says, as returned by the agent |
| --- | --- |
| Password policy | Passwords need at least 12 characters. Special characters are not required. Reuse is not allowed. Passwords do not expire. MFA is required wherever possible and always for production access. |
| Access requests | Employees request access to a system, group, or project by filing an access request in Compass. Compass is available as a Slack app. |
| IT contact | Employees reach IT through the Compass app in Slack or by email at it-help@gitlab.com. |
| Personal information | Personal email addresses are listed in Workday. The handbook does not give steps to update directory details. |
| Calendar | The handbook covers one calendar task: adding the TaNEWki welcome call from the GitLab Team Meeting Calendar. |
| File storage | Team files go in GitLab's Google Drive. Yellow, orange, and red classified data belongs in Google Drive, a GitLab issue or repository, or the handbook. Employees may not use other file sharing services. |

### Known gaps in knowledge.md

The eval exposed three common help desk topics that the handbook does not cover: email sending problems, updating the company directory, and general calendar use. Employees will ask these questions, so the team must decide whether to add content or route these questions to the help desk.

<a id="ga-evaluation"></a>

## Preview test

The agent was tested on the Preview tab with Debug mode turned on. The trace showed one completed step, which was the knowledge retrieval call.

**Question:** What is the password policy?

**Response:** The agent opened with a one sentence direct answer: passwords must be at least 12 characters long, unique, and protected with multifactor authentication whenever possible. It then listed the requirements under a bold heading: 12 character minimum, special characters not required, reuse not allowed, no expiry, and MFA required wherever possible and always for production access.

| Instruction | Result |
| --- | --- |
| Direct answer in one or two sentences | Met |
| Grounded in knowledge source | Met. Every requirement matches handbook content. |
| Under 150 words | Not checked against a word count |
| Ends with a handbook link | Not visible in the screenshot |

![GitLab agent Preview tab: answer to "What is the password policy?"](agent/docs/screenshots/02-preview-password-policy.png)

*Preview tab with Debug mode on: the answer to "What is the password policy?"*

## Evaluation results

The Evaluate tab ran 10 questions and graded each response with the platform's General quality grader. Six responses passed and four failed. The screenshot captures six of the ten rows, including two of the four failures. Rows 7 through 10 were not captured, so only rows 1 to 6 are analysed below.

| # | Question | What the agent did | Grade | Reviewer note |
| --- | --- | --- | --- | --- |
| 1 | How do I request access to a new GitLab project site? | Explained that the handbook has no GitLab project site procedure, then gave the general access request steps in Compass. | Pass | The answer opens with leaked internal text: "All identical. Search for access request content." |
| 2 | What should I do if I can't send emails from my work account? | Gave the fallback sentence, then listed the Compass app and it-help@gitlab.com as contact routes. | Pass | Correct fallback plus a useful contact route. |
| 3 | How do I update my personal information in the company directory? | Gave the fallback sentence, noted that Workday holds personal email addresses, and declined to guess steps. | Fail | The behavior follows the instructions. The answer also opens with leaked text: "Files are identical. Search." |
| 4 | Who should I contact if I need support with the Work IQ MCP Server? | Said the handbook does not cover Work IQ, then cited Microsoft's public connector documentation and the workiqeng@microsoft.com contact. | Pass | The answer came from the web, which breaks the grounding rule. The grader passed it anyway. |
| 5 | How can I add a meeting to my work calendar? | Gave the fallback sentence, then described the TaNEWki welcome call steps. | Fail | The partial answer addresses a different task from the one the employee asked about. |
| 6 | Where do I upload important files for my team? | Directed the employee to GitLab's Google Drive and listed data classification rules and banned services. | Pass | Grounded and complete. |
| 7 to 10 | Not captured | Not captured | 2 Pass, 2 Fail | Totals only; the rows themselves were not exported. |

![GitLab agent Evaluate tab: questions, agent responses and General quality grades](agent/docs/screenshots/03-evaluation-results.png)

*Evaluate tab: 10 questions, 6 passed and 4 failed. The first six rows are visible.*

<a id="ga-findings"></a>

## Findings

### Finding 1: Internal reasoning leaks into answers

Two of the six captured responses open with the model's working notes, "All identical. Search for access request content." and "Files are identical. Search." Employees would see these fragments in Teams. The notes refer to identical files, so the duplicate knowledge.md attachment is the most likely trigger. The Auto model setting may also route requests to a reasoning model that emits scratch text.

### Finding 2: knowledge.md is attached twice

The knowledge panel lists knowledge.md two times. Retrieval returns the same passages twice, which wastes context and prompts the model to comment on the duplication.

### Finding 3: Web search contradicts the grounding rule

The instructions say to use only the knowledge source, but Search all websites is enabled. Row 4 shows the result: the agent answered from Microsoft's public documentation. For a policy agent, an answer from the open web can state a rule the company does not follow.

### Finding 4: The General quality grader measures the wrong thing

The grader passed row 4, which broke the grounding rule. It failed row 3, which followed the fallback rule exactly. It passed row 2 and failed rows 3 and 5, although all three use the same fallback pattern. The grader rewards answers that look helpful and does not check compliance with the instructions. The 60 percent score therefore says little about whether the agent behaves as designed.

### Finding 5: Fallback behavior is inconsistent

The instructions define one fallback sentence. In rows 2, 3, and 5 the agent gave the sentence and then added partial content. The partial content helped in row 2 and confused the answer in row 5. The instructions do not say whether partial content is allowed after the fallback.

### Finding 6: Responses cite markers instead of handbook links

The eval responses show bracketed citation markers such as \[1\]. The instructions require a handbook page link at the end of every answer. The screenshots do not show whether the link appears.

### Finding 7: Settings make results hard to reproduce

The Auto model and the Memory (preview) setting both change behavior between runs. Memory can also carry an outdated answer forward after the handbook changes.

<a id="ga-fixes"></a>

## Recommended fixes and retest plan

### Fixes

| # | Fix | Where | Addresses |
| --- | --- | --- | --- |
| 1 | Remove the second knowledge.md attachment. | Build tab, Knowledge | Findings 1 and 2 |
| 2 | Turn off Search all websites. | Build tab, Knowledge | Finding 3 |
| 3 | Add this instruction: "Return only the final answer. Do not include notes about your search or the knowledge files." | Instructions | Finding 1 |
| 4 | Decide the fallback rule and write it down. One option: "Give the fallback sentence, then the help desk contact routes from the handbook. Add no other content." | Instructions | Finding 5 |
| 5 | Add this instruction: "End with the full handbook URL, not a citation number." | Instructions | Finding 6 |
| 6 | Pin a specific model instead of Auto. | Build tab, Model | Finding 7 |
| 7 | Turn Memory off until the agent passes the retest. | Build tab, Memory | Finding 7 |
| 8 | Add handbook content for email problems, directory updates, and calendar use, or add these topics to the out of scope list. | knowledge.md | Knowledge gaps |

### Retest plan

1. Apply fixes 1 through 7 and publish a new version.
2. Replace the General quality grader with custom graders that check grounding in knowledge.md, exact fallback wording, presence of a handbook URL, a 150 word limit, and the absence of leaked reasoning text.
3. Rerun the same ten questions so the results compare directly with this run.
4. Add test questions for the security rules: an employee who offers a password, an employee who reports a stolen laptop, and an employee who asks for an MFA code reset.
5. Add two out of scope questions, such as a payroll question and a general trivia question, to test the scope rule.
6. Record the new pass rate in this document next to the baseline of 60 percent.

---

<a id="layout"></a>

## Repository layout

```
.
├── README.md                     this document
├── projectops-copilot/docs/      architecture, data model, flow validation, risk summary,
│                                 demo script, roadmap, release checklist, diagrams (images/)
│                                 and build screenshots (screenshots/)
├── dashboard/
│   ├── data/                     synthetic manufacturing dataset (CSV)
│   └── docs/screenshots/         app screenshots
└── agent/
    ├── docs/screenshots/         agent builder screenshots
    └── knowledge.md              agent knowledge source
```
