# Manisha Shah · Copilot Agent Portfolio

**Technical Program Manager · Microsoft Copilot Studio and Power Platform**

I deliver AI agents and business apps on Microsoft Copilot Studio, from requirements and data design through testing and release. This portfolio covers three working builds, the quality gate I run before any agent reaches employees, and my 90-day plan for rolling out Copilot Studio across an organization.

## Watch first: three 2-minute walkthroughs

| [![ProjectOps Copilot walkthrough](docs/media/projectops.jpg)](https://manisa504.github.io/ProjectOps-Copilot/watch/projectops/) | [![Northstar Manufacturing Intelligence walkthrough](docs/media/northstar.jpg)](https://manisa504.github.io/ProjectOps-Copilot/watch/northstar/) | [![How I test an agent walkthrough](docs/media/helpdesk.jpg)](https://manisa504.github.io/ProjectOps-Copilot/watch/helpdesk/) |
|---|---|---|
| **[▶ ProjectOps Copilot](https://manisa504.github.io/ProjectOps-Copilot/watch/projectops/)** · 2:22<br>Project status and risk answered in plain English from live project records. | **[▶ Northstar Manufacturing Intelligence](https://manisa504.github.io/ProjectOps-Copilot/watch/northstar/)** · 2:05<br>Plant losses identified and improvement plans tested before money is spent. | **[▶ How I test an agent](https://manisa504.github.io/ProjectOps-Copilot/watch/helpdesk/)** · 2:10<br>A ten-question evaluation that exposed seven issues behind a 60% score. |

**[Open the full portfolio site →](https://manisa504.github.io/ProjectOps-Copilot/)**

## What this portfolio demonstrates

| Program capability | Evidence |
|---|---|
| **Delivery** | Three working builds across Copilot Studio agents, Dataverse, Power Automate and Copilot Studio App Builder. |
| **Quality gates** | Ran a ten-question evaluation, read every answer against the agent's written rules, and traced each of seven findings to a root cause. |
| **Data governance** | Designed a parent/child Dataverse model with enforced business keys, and built a validation workflow that checked all 99 activity records against the projects table. |
| **Risk and guardrails** | Wrote agent rules that forbid invented records, require confirmation before any change, block requests for passwords and security codes, and set scope limits. |
| **Decision support** | Quantified the plant's largest loss (215 hours of downtime on one line) and the payoff of an improvement plan (+85,210 good units). |
| **Rollout planning** | A 90-day plan with named owners, support routes and a release review for every agent. |

---

<a id="projectops-summary"></a>

## 1 · ProjectOps Copilot

**[▶ Watch the walkthrough (2:22)](https://manisa504.github.io/ProjectOps-Copilot/watch/projectops/)**

**Why it matters:** Project managers get status and risk answers in seconds, in plain English, instead of assembling them from spreadsheets.

**What I built**

- A Copilot Studio agent that answers from live project records in Microsoft Dataverse, with rules that forbid invented records, dates or budgets.
- Answers that separate retrieved facts from the agent's own calculations, with calculated figures labelled as such.
- A Power Automate workflow, published as an agent tool, that writes a risk summary for a project from its activity data.
- A validation workflow that checked all 99 activity records against the projects table, separating exact matches from exceptions.
- Agent instructions built around engineering delivery: RFIs, submittals, schedule float and change orders.

![ProjectOps Copilot answering a portfolio status question](docs/media/projectops-chat.png)

*Portfolio status from the project records: 10 active projects, $99.75M approved budget, 3 projects at risk.*

<a id="northstar-summary"></a>

## 2 · Northstar Manufacturing Intelligence

**[▶ Watch the walkthrough (2:05)](https://manisa504.github.io/ProjectOps-Copilot/watch/northstar/)**

**Why it matters:** A plant manager sees where output is lost and tests an improvement before committing budget to it.

**What I built**

- A Copilot Studio App Builder app covering 90 days of shift data across three production lines.
- A command center that reports overall equipment effectiveness (OEE), the standard measure of plant productivity, at 84.3%.
- Analysis that isolates the weakest line (Machining Line B at 79.1%, against 88.7% for the best) and its largest loss: 215 hours of downtime.
- What-if calculators and side-by-side scenarios. The optimized plan adds 85,210 good units over the period.
- Calculation-only figures: every number comes from the data, no AI model estimates any value, and 17 built-in checks verify the maths on every load.

![Northstar command center](dashboard/docs/screenshots/01-command-center.png)

<a id="how-i-test"></a>

## 3 · Quality gate: how I test an agent before release

**[▶ Watch the walkthrough (2:10)](https://manisa504.github.io/ProjectOps-Copilot/watch/helpdesk/)**

**The agent:** an IT help desk agent that answers employee questions in Microsoft Teams and Microsoft 365 from the GitLab public handbook, and routes anything outside the handbook to the help desk.

**Why it matters:** An agent that answers wrongly in front of employees loses their trust quickly. An automated score does not catch those failures. Reading every answer against the agent's rules does.

**My process**

1. Write realistic employee questions, including questions the agent must decline.
2. Run them through the platform's evaluation.
3. Read every answer against the agent's written rules, not just the score.
4. Trace each failure to a root cause in configuration, instructions or knowledge.
5. Correct the cause and rerun the same questions, so results compare directly.

**Baseline:** 6 of 10 questions passed (60%).

**What the evaluation exposed**

| Finding | Root cause |
|---|---|
| Replies opened with the AI's internal working notes, visible to employees in Teams. | The knowledge file was attached twice, and the notes reference "identical files". |
| An answer quoted an outside website. | Web search was enabled, contradicting the handbook-only rule. |
| "I can't answer" replies added partial content, in one case about a different task. | The instructions did not define what may follow the fallback sentence. |
| The automatic grader passed a rule-breaking answer and failed a compliant one. | The grader measures how helpful an answer looks, not whether it follows the agent's rules. |

**The lesson for any rollout:** a pass rate is not a release decision. I gate every agent release on rule-by-rule review.

![Evaluation results](agent/docs/screenshots/03-evaluation-results.png)

*The ten-question evaluation, with each answer graded pass or fail.*

<a id="rollout"></a>

## 4 · My 90-day Copilot Studio rollout plan

| Phase | Focus | Deliverables |
|---|---|---|
| **Days 1–30** | Inventory and priorities | Catalogue of existing agents and apps with a named owner for each; two or three high-value use cases agreed with business leaders; release checklist and success measures defined. |
| **Days 31–60** | Build and test | Use cases built in Copilot Studio or migrated into it; every agent evaluated against its written rules before release; first user group trained. |
| **Days 61–90** | Launch and measure | Agents that pass the quality gate published; usage, answer accuracy and user feedback tracked; results and next priorities reported to leadership. |

**Operating model:** every agent has a named business owner, a support route and a pre-release review, and is re-evaluated on the same question set after each change.

---

# Technical appendix

Full build documentation for technical reviewers: architecture, data model, build screenshots, calculation methods and the complete evaluation record.

ProjectOps and Northstar use synthetic data. The help desk agent uses public GitLab handbook content. Nothing here implies endorsement by any employer or client. Video music: Sascha Ende, ende.app (CC BY 4.0).

<a id="projectops-copilot"></a>

## A · ProjectOps Copilot

**Project-operations intelligence built on Microsoft Copilot Studio, Dataverse and Power Automate.**

> **Documentation snapshot:** 29 November 2026

ProjectOps Copilot is a conversational interface for project portfolio and schedule information backed by structured Dataverse records. It combines a Copilot Studio agent, a Dataverse parent/child data model, and two Power Automate workflows. One validates project-to-activity relationships. The other, `GetProjectRiskSummary`, is published and connected to the agent as a tool.

This is a **sanitized documentation project**. It does not contain a Power Platform solution export, tenant configuration, credentials, connection references, or business records.

<a id="po-demonstrates"></a>

### What is built

- A Copilot Studio agent created and included in a Power Platform solution.
- Dataverse tables for Projects and Project Activity.
- A Project lookup from Project Activity to Projects.
- Dataverse alternate keys for business identifiers; both key-index jobs succeeded and both keys were later confirmed Active.
- A Power Automate validation flow that filters unlinked activities, matches business Project IDs, counts matches, and separates unique matches from exceptions.
- A `GetProjectRiskSummary` agent workflow, published and connected to the agent as a tool.
- Diagnosis through flow run history and Dataverse system jobs during build and troubleshooting.

<a id="po-architecture"></a>

### Architecture

Dataverse is the system of record. Copilot Studio is the conversational interface. Deterministic retrieval and matching are handled by Power Automate rather than relying on free-form model reasoning.

![Dataverse data model](projectops-copilot/docs/images/dataverse_data_model.png)

*Dataverse data model: Projects (parent) and Project Activity (child) linked by a Project lookup.*

![Backfill validation flow](projectops-copilot/docs/images/backfill_validation_flow.png)

*Backfill validation flow: each activity is matched to exactly one project or logged as an exception.*

![Risk summary flow](projectops-copilot/docs/images/risk_summary_flow.png)

*Risk summary flow: the agent calls a workflow that reads Dataverse and returns a project risk summary.*

Detailed notes: [Architecture](projectops-copilot/docs/architecture.md) · [Dataverse data model](projectops-copilot/docs/dataverse-model.md) · [Validation workflow](projectops-copilot/docs/flow-validation.md) · [Agent-callable risk summary](projectops-copilot/docs/agent-callable-risk-summary.md)

<a id="po-walkthrough"></a>

### Build walkthrough

Screenshots from the build, in the order the work was done.

#### 1. Copilot Studio agent

| | |
|---|---|
| ![Agent instructions](projectops-copilot/docs/screenshots/01-agent-instructions.png) | ![Agent in solution](projectops-copilot/docs/screenshots/02-agent-in-solution.png) |
| Agent role, mission and operating principles | Agent included in the ProjectOps Copilot solution |

#### 2. Dataverse tables and relationship

| | |
|---|---|
| ![Projects CSV import](projectops-copilot/docs/screenshots/03-projects-csv-import-preview.png) | ![Projects records](projectops-copilot/docs/screenshots/04-projects-table-records.png) |
| Projects table created from a synthetic CSV | Projects records in Dataverse (row IDs cropped) |
| ![Project Activity table](projectops-copilot/docs/screenshots/08-project-activity-table.png) | ![Project lookup](projectops-copilot/docs/screenshots/09-project-lookup-relationship.png) |
| Project Activity table | Many-to-one Project lookup |
| ![Project Activity records](projectops-copilot/docs/screenshots/10-project-activity-records.png) | ![Alternate key Projects](projectops-copilot/docs/screenshots/12-alternate-key-projects.png) |
| Project Activity records with business Project IDs | Alternate key on Projects |
| ![Alternate key Activities](projectops-copilot/docs/screenshots/13-alternate-key-activities.png) | ![Key index jobs](projectops-copilot/docs/screenshots/14-key-index-system-jobs.png) |
| Alternate key on Project Activity | Key-index system jobs succeeded |

#### 3. Chat over Dataverse

| | |
|---|---|
| ![List rows tool](projectops-copilot/docs/screenshots/05-agent-tool-list-rows.png) | ![Portfolio status](projectops-copilot/docs/screenshots/06-chat-portfolio-status.png) |
| Dataverse "List rows" tool on the agent | Portfolio status answer |
| ![Project list](projectops-copilot/docs/screenshots/07-chat-project-list.png) | ![Projects from Dataverse](projectops-copilot/docs/screenshots/21-chat-projects-from-dataverse.png) |
| Project list answer | Records read live from Dataverse |

#### 4. Power Automate backfill validation flow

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

#### 5. GetProjectRiskSummary agent workflow

| | |
|---|---|
| ![List rows config](projectops-copilot/docs/screenshots/23-risk-summary-list-rows.png) | ![Workflow](projectops-copilot/docs/screenshots/24-risk-summary-workflow.png) |
| Filtered List rows configuration | Workflow: trigger, Dataverse reads, loop |
| ![Agent step](projectops-copilot/docs/screenshots/25-risk-summary-agent-step.png) | ![Ready to publish](projectops-copilot/docs/screenshots/26-risk-summary-ready-to-publish.png) |
| Agent step that writes the risk summary | Review: ready to publish |
| ![Published](projectops-copilot/docs/screenshots/27-risk-summary-published.png) | ![Tools connected](projectops-copilot/docs/screenshots/28-agent-tools-connected.png) |
| Published workflow | Workflow added to ProjectOps Copilot as a tool |

<a id="po-status"></a>

### Implementation summary

| Capability | Detail |
|---|---|
| Copilot Studio agent | Created and included in a Power Platform solution |
| Dataverse model | Projects and Project Activity tables with a Project lookup |
| Alternate keys | Active on both tables |
| Relationship validation flow | Matches each activity to a project by business ID and separates exact matches from exceptions |
| Validation run | Processed all 99 activity records; inspected iterations returned exactly one matching project |
| `GetProjectRiskSummary` workflow | Published and added to the agent's Tools list; returns a project risk summary from a project ID |
| Workflow test | Activity query for `PRJ-001` returned 10 records |

### Technology

Microsoft Copilot Studio · Microsoft Dataverse · Microsoft Power Automate · Power Platform Solutions

The repository contains documentation only: no tenant-specific solution export, credentials or connection details. All records shown are synthetic.

---

<a id="northstar"></a>

## B · Northstar Manufacturing Intelligence

**An interactive OEE and efficiency analytics app for Northstar Components (demo plant).**

Every number in Northstar is calculated in the app from the dataset. No AI model produces or estimates any figure. The dataset is 90 days of shift-level production records. The app shows plant OEE, compares lines and shifts, finds bottlenecks, and lets managers test improvement ideas with what-if calculators.

> **Walkthrough video:** [Northstar in 2 minutes](https://manisa504.github.io/ProjectOps-Copilot/watch/northstar/)  
> **Built with:** Copilot Studio App Builder (managed app). No Power BI, Power Apps, Power Automate, Dataverse, SharePoint, external APIs or connectors.

> Note: the screenshots use the **Night** shift filter, so their figures (for example OEE 79.9%) differ from the full-dataset figures in [Key findings](#ns-findings). Each caption says which filter is applied.

<a id="ns-what"></a>

### What it does

| Capability | Summary |
|---|---|
| **Command Center** | 12 KPI cards with trend arrows, a weekly good-output vs target chart, and line ranking by OEE |
| **Performance** | 10 charts covering output, target, OEE by line and shift, downtime, defects, rejects, maintenance cost and A/P/Q by line, plus a best vs worst line comparison |
| **Calculators** | 4 live engineering simulators: downtime reduction, defect reduction, OEE improvement, and cost & savings |
| **Scenarios** | Baseline vs Optimized vs High-performance, side by side, with adjustable assumptions |
| **Bottlenecks & Reports** | Automatic bottleneck findings, top 5 improvement opportunities, and a report desk that builds management reports on demand |
| **Data & Methodology** | Dataset validation, 17 calculation self-tests, a data dictionary, formulas and assumptions |

**Global filters** for date range, production line and shift sit at the top of every tab. They drive every KPI, chart, calculator baseline, scenario and report.

**Acceptance test:** move any calculator or scenario slider and OEE, output and cost update immediately, with no reload.

<a id="ns-dataset"></a>

### The dataset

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

**Data quality findings from profiling (surfaced in the app):**
- 43 records show performance above 100%, and 4 records show OEE above 100%.
- 66 records labelled "No unplanned downtime" still carry 2 to 7 minutes of downtime.
- `production_vs_target_pct` is good units ÷ target.

<a id="ns-tour"></a>

### App tour

#### 01 · Command Center

The plant at a glance for the current filter selection.

- **12 KPI cards:** OEE, Availability, Performance, Quality, Target attainment, Total downtime, Total production, Good units, Rejected units, Total production cost, Cost per good unit, Shift records.
- **Trend arrows** compare the second half of the selected date range with the first half.
- **Weekly good output vs target** bar chart with a target line, plus an accessible data table.
- **Production lines by OEE:** ranked cards showing A · P · Q, downtime and defect rate. Cards are tagged *Highest OEE* and *Lowest OEE* and each has a **Focus this line** button.

![Command Center: KPI grid, weekly output vs target, line ranking](dashboard/docs/screenshots/01-command-center.png)

*Night shift, all lines: plant OEE 79.9%.*

#### 02 · Performance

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

#### 03 · Calculators

Four live simulators share one **baseline production line** picker. It defaults to the lowest-OEE line, and the header shows the date range, shift, record count and OEE. Every input has a slider and a number box. Every input shows the dataset value it started from and has **Reset to dataset**. Results carry a **SIMULATED** badge and a plain formula strip. Inputs survive switching between calculators and tabs.

<details>
<summary>Inputs, outputs and screenshots for the four simulators</summary>

##### 1 · Downtime reduction simulator

Inputs: downtime reduction %, planned production hours, current downtime hours, production rate (units per operating hour), and an optional contribution per good unit.
Outputs: recovered operating hours, new downtime, revised availability and change, additional capacity, additional good units (at baseline quality), and contribution opportunity. A bar shows operating, recovered and remaining downtime time.

![Calculator: downtime reduction](dashboard/docs/screenshots/05-calc-downtime.png)

*Machining Line B, Night shift, at 0% downtime reduction (dataset baseline).*

##### 2 · Defect reduction simulator

Inputs: target defect reduction %, total production, current rejected units, and an optional cost per rejected unit (one-click "use material cost per unit from dataset").
Outputs: improved defect rate, new rejected units, additional good units, new quality rate, and avoided scrap cost, with a current vs simulated defect-rate bar.

![Calculator: defect reduction](dashboard/docs/screenshots/06-calc-defects.png)

*Machining Line B, Night shift, at 0% defect reduction (dataset baseline).*

##### 3 · OEE improvement simulator

Inputs: target availability, performance and quality (0 to 100%). It starts from the historical baseline, and **Load example** fills in 85/90/98 → 90/95/99.
Outputs: baseline vs simulated OEE, absolute (pp) and relative change, and each component's contribution to the change. A log split makes the contributions add up to the total.

![Calculator: OEE improvement](dashboard/docs/screenshots/07-calc-oee.png)

*Machining Line B, Night shift, targets set to the dataset baseline.*

##### 4 · Production cost & savings simulator

Inputs: labor rate and energy rate (optional, not in the dataset), material and maintenance cost, total and rejected production, and % reductions for labor, material, maintenance, energy and defects.
Outputs: estimated savings and savings %, current vs simulated total cost, cost per good unit, cost per rejected unit, good units before and after, and added material for extra units. A current vs simulated bar chart shows cost by category.

![Calculator: cost and savings](dashboard/docs/screenshots/08-calc-cost.png)

*Machining Line B, Night shift, with no reductions applied.*

</details>

#### 04 · Scenarios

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

#### 05 · Bottlenecks & Reports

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

#### 06 · Data & Methodology

- **Dataset validation:** record counts, missing values, duplicates, date coverage, and flagged anomalies (performance or OEE over 100%, downtime-reason mismatches), each marked Pass, Note or Fail.
- **Calculation self-tests:** 17 tests run on every load, each showing expected vs actual and pass/fail.
- **Data dictionary:** all 26 fields with descriptions.
- **Calculation methodology:** every formula used in the app.
- **Assumptions.**

<a id="ns-findings"></a>

### Key findings (full dataset)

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

### Calculation methodology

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

### Validation and self-tests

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

### Assumptions

- The data is **synthetic** and covers one demo plant over 90 days.
- Labor and energy **rates are not in the dataset**. Labor and energy costs appear only when the user enters rates.
- Contribution margin and scrap cost per unit are not in the dataset. Calculators ask for them, or offer the dataset's material cost per unit as a stand-in.
- Simulated results are estimates under the stated assumptions and are always labelled **SIMULATED**.
- The Report desk is **deterministic**: it assembles text and tables from calculated values, and no AI model writes any figure.
- Each line has one machine, so line-level and machine-level failure counts are the same.
- Some opportunities overlap (for example, plant-wide mechanical failure and Machining Line B downtime), so their impacts should not be summed.
- The app is read-only: it does not write data back anywhere.

#### App source structure

Structure of the App Builder project source:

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

## C · IT Help Desk Agent (GitLab handbook)

**Build, knowledge and evaluation record.** 29 November 2026 · Agent owner: Manisha Shah

<a id="ga-overview"></a>

### Overview

The agent is an internal IT help desk assistant. It answers employee questions about IT procedures, laptops and devices, software access, security and passwords, onboarding and offboarding, and expense policy. The agent draws its answers from [`knowledge.md`](agent/knowledge.md), a markdown file built from the GitLab public handbook pages on IT and workplace policy. Employees reach the agent through Microsoft Teams and Microsoft 365.

I built and published the agent in the Microsoft agent builder (Build, Preview, Evaluate and Monitor tabs). A ten question evaluation run scored 6 passes and 4 failures, a 60 percent pass rate. The grader passed an answer that broke the grounding rule and failed one that followed it, so the score alone is not a reliable quality signal (see [Finding 4](#ga-findings)).

| Item | Value |
| --- | --- |
| Agent name | Gitlab |
| Status | Published |
| Purpose | Answer IT and workplace policy questions from the GitLab handbook |
| Users | Employees in Teams and Microsoft 365 |
| Primary knowledge | knowledge.md (GitLab handbook content) |
| Evaluation result | 6 of 10 passed (60 percent) |

#### Configuration

Every setting on the Build tab at the time of evaluation:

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

### Instructions

The instructions below are transcribed from the Build tab.

#### Scope

1. Answer questions about IT procedures, laptops and devices, software access, security and passwords, onboarding and offboarding, and expense policies.
2. Use only the knowledge source. Do not use general knowledge.

#### How to answer

1. Start with the direct answer in one or two sentences.
2. If the task has steps, list them as numbered steps in the order the employee performs them.
3. End every answer with a link to the handbook page you used.
4. Keep answers under 150 words unless the employee asks for more detail.

#### When you cannot answer

1. If the knowledge source does not contain the answer, say: "I could not find this in the handbook. Please contact the IT help desk."
2. Do not guess, and do not combine pages to invent a policy.
3. If the question is outside IT and workplace policy, say that you only answer IT and policy questions.

#### Security rules

1. Never ask for or accept passwords, MFA codes, or personal ID numbers.
2. If an employee reports a lost or stolen device or a suspected security incident, tell them to contact the IT help desk immediately and give the handbook link for incident reporting.

#### Tone

1. Write in plain, direct language. Address the employee as "you."

<a id="ga-knowledge"></a>

### Knowledge base

The agent has two knowledge sources. The first source is knowledge.md, a markdown export of GitLab handbook content. The second source is the platform's Search all websites option, which lets the agent query the public web.

#### Topics confirmed in knowledge.md

The preview and eval responses show that knowledge.md covers the following topics.

| Topic | What the handbook says, as returned by the agent |
| --- | --- |
| Password policy | Passwords need at least 12 characters. Special characters are not required. Reuse is not allowed. Passwords do not expire. MFA is required wherever possible and always for production access. |
| Access requests | Employees request access to a system, group, or project by filing an access request in Compass. Compass is available as a Slack app. |
| IT contact | Employees reach IT through the Compass app in Slack or by email at it-help@gitlab.com. |
| Personal information | Personal email addresses are listed in Workday. The handbook does not give steps to update directory details. |
| Calendar | The handbook covers one calendar task: adding the TaNEWki welcome call from the GitLab Team Meeting Calendar. |
| File storage | Team files go in GitLab's Google Drive. Yellow, orange, and red classified data belongs in Google Drive, a GitLab issue or repository, or the handbook. Employees may not use other file sharing services. |

<a id="ga-evaluation"></a>

### Preview test

The agent was tested on the Preview tab with Debug mode turned on. The trace showed one completed step, which was the knowledge retrieval call.

**Question:** What is the password policy?

**Response:** The agent opened with a one sentence direct answer: passwords must be at least 12 characters long, unique, and protected with multifactor authentication whenever possible. It then listed the requirements under a bold heading: 12 character minimum, special characters not required, reuse not allowed, no expiry, and MFA required wherever possible and always for production access.

| Instruction | Result |
| --- | --- |
| Direct answer in one or two sentences | Met |
| Grounded in knowledge source | Met. Every requirement matches handbook content. |

![GitLab agent Preview tab: answer to "What is the password policy?"](agent/docs/screenshots/02-preview-password-policy.png)

*Preview tab with Debug mode on: the answer to "What is the password policy?"*

### Evaluation results

The Evaluate tab ran 10 questions and graded each response with the platform's General quality grader. Six responses passed and four failed. Rows 1 to 6, including two of the four failures, are analysed below.

| # | Question | What the agent did | Grade | Reviewer note |
| --- | --- | --- | --- | --- |
| 1 | How do I request access to a new GitLab project site? | Explained that the handbook has no GitLab project site procedure, then gave the general access request steps in Compass. | Pass | The answer opens with leaked internal text: "All identical. Search for access request content." |
| 2 | What should I do if I can't send emails from my work account? | Gave the fallback sentence, then listed the Compass app and it-help@gitlab.com as contact routes. | Pass | Correct fallback plus a useful contact route. |
| 3 | How do I update my personal information in the company directory? | Gave the fallback sentence, noted that Workday holds personal email addresses, and declined to guess steps. | Fail | The behavior follows the instructions. The answer also opens with leaked text: "Files are identical. Search." |
| 4 | Who should I contact if I need support with the Work IQ MCP Server? | Said the handbook does not cover Work IQ, then cited Microsoft's public connector documentation and the workiqeng@microsoft.com contact. | Pass | The answer came from the web, which breaks the grounding rule. The grader passed it anyway. |
| 5 | How can I add a meeting to my work calendar? | Gave the fallback sentence, then described the TaNEWki welcome call steps. | Fail | The partial answer addresses a different task from the one the employee asked about. |
| 6 | Where do I upload important files for my team? | Directed the employee to GitLab's Google Drive and listed data classification rules and banned services. | Pass | Grounded and complete. |

![GitLab agent Evaluate tab: questions, agent responses and General quality grades](agent/docs/screenshots/03-evaluation-results.png)

*Evaluate tab: 10 questions, 6 passed and 4 failed.*

<a id="ga-findings"></a>

### Findings

#### Finding 1: Internal reasoning leaks into answers

Two of the six captured responses open with the model's working notes, "All identical. Search for access request content." and "Files are identical. Search." Employees would see these fragments in Teams. The notes refer to identical files, which ties them to the duplicate knowledge.md attachment.

#### Finding 2: knowledge.md is attached twice

The knowledge panel lists knowledge.md two times. Retrieval returns the same passages twice, which wastes context and prompts the model to comment on the duplication.

#### Finding 3: Web search contradicts the grounding rule

The instructions say to use only the knowledge source, but Search all websites is enabled. Row 4 shows the result: the agent answered from Microsoft's public documentation. For a policy agent, an answer from the open web can state a rule the company does not follow.

#### Finding 4: The General quality grader measures the wrong thing

The grader passed row 4, which broke the grounding rule. It failed row 3, which followed the fallback rule exactly. It passed row 2 and failed rows 3 and 5, although all three use the same fallback pattern. The grader rewards answers that look helpful and does not check compliance with the instructions. The 60 percent score therefore says little about whether the agent behaves as designed.

#### Finding 5: Fallback behavior is inconsistent

The instructions define one fallback sentence. In rows 2, 3, and 5 the agent gave the sentence and then added partial content. The partial content helped in row 2 and confused the answer in row 5. The instructions do not say whether partial content is allowed after the fallback.

#### Finding 6: Responses cite markers instead of handbook links

The eval responses show bracketed citation markers such as \[1\]. The instructions require a handbook page link at the end of every answer.

#### Finding 7: Settings make results hard to reproduce

The Auto model and the Memory (preview) setting both change behavior between runs. Memory can also carry an outdated answer forward after the handbook changes.

---

<a id="layout"></a>

## Repository layout

```
.
├── README.md                     this document
├── docs/media/                   video thumbnails and README images
├── site/                         portfolio website (Astro), including the walkthrough videos
├── projectops-copilot/docs/      architecture, data model, validation and risk-summary workflows,
│                                 diagrams (images/) and build screenshots (screenshots/)
├── dashboard/
│   ├── data/                     synthetic manufacturing dataset (CSV)
│   └── docs/screenshots/         app screenshots
└── agent/
    ├── docs/screenshots/         agent builder screenshots
    └── knowledge.md              agent knowledge source
```
