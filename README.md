# ProjectOps Copilot

**A portfolio case study in project-operations intelligence using Microsoft Copilot Studio, Dataverse, and Power Automate.**

> **Project status:** Prototype / implementation in progress  
> **Documentation snapshot:** 27 November 2026

ProjectOps Copilot explores a conversational interface for project portfolio and schedule information backed by structured Dataverse records. The prototype combines a Copilot Studio agent, a Dataverse Projects / Project Activity data model, a published agent-triggered risk-summary workflow, and a separate administrative workflow for validating Project-to-Activity relationships.

This repository is a **sanitized documentation project**. It does not contain a Power Platform solution export, tenant configuration, credentials, connection references, or business records.

## What the prototype demonstrates

- A Copilot Studio agent created in a development environment.
- Dataverse tables for Projects and Project Activity, including a Project lookup.
- Dataverse alternate keys for business identifiers; both key-index jobs succeeded and both keys were later confirmed Active.
- A separate administrative Power Automate workflow that validates candidate Project-to-Activity matches before any bulk write.
- A published agent-triggered workflow, `GetProjectRiskSummary`, that accepts a Project business ID, retrieves the corresponding Project and Project Activity rows, and returns an AI-generated narrative through a typed `riskSummary` output.
- Registration of `GetProjectRiskSummary` as a tool on the ProjectOps Copilot agent, with saved instructions describing when to invoke it.

## Architecture at a glance

```mermaid
flowchart TD
    U[Project manager] --> C[ProjectOps Copilot\nCopilot Studio - Draft]
    C -->|projectId| F[GetProjectRiskSummary\nPublished workflow]
    F --> P[Projects query\n1 matching row]
    F --> A[Project Activity query\nup to 100 rows]
    P --> N[Workflow Agent\nRisk analysis]
    A --> N
    N --> R[Respond to agent\nriskSummary]
    R --> C

    Admin[Administrator] --> V[ProjectOps - Bulk Activity Lookup Backfill\nManual validation flow]
    V --> DV[(Dataverse)]
```

Dataverse is the operational source of truth. The workflow performs deterministic record retrieval. The workflow Agent produces a narrative interpretation of the retrieved records; it does not update business records.

## Agent-callable risk-summary workflow

`GetProjectRiskSummary` is published and accepts:

| Contract | Value |
|---|---|
| Input | `projectId` (Text), e.g. `PRJ-001` |
| Project query | Projects where `pops_projectid1` equals the supplied business ID; row count 1 |
| Activity query | Project Activity where `pops_projectid` equals the supplied business ID; sorted by `pops_activityid`; row count 100 |
| Output | `riskSummary` (Text), mapped from the workflow Agent's `Agent Response` |

The Projects and Project Activity query result arrays are supplied to the workflow Agent. Its instructions cover project status and metadata, activity status distribution, explicit At Risk statuses, low/zero float, overdue in-progress activities, future actual-finish dates, and activity planned finishes beyond the Project planned end date. It must distinguish stored facts from calculated observations and disclose missing data.

The Project Activity query was individually tested with `PRJ-001` and returned 10 records. This is node-level evidence only. The complete Copilot Preview invocation and response have not yet been verified. The main ProjectOps Copilot agent remained Draft in the latest observed editor state.

The current risk-summary workflow does not retrieve RFIs, submittals, change orders, cost transactions, or a separate risk register. Those data sources must not be represented as available in this version.

## Separate administrative validation workflow

`ProjectOps - Bulk Activity Lookup Backfill` is a manual administrative flow. It filters activities with an empty Project lookup, matches the activity's Project business-ID text field to the Projects business ID, counts matches, and routes exactly-one matches separately from zero/multiple-match exceptions.

A filtered run completed at flow level with 99 loop iterations. Inspected sample iterations returned a match count of one. This does not establish that all candidates matched uniquely. The flow does not constitute a completed bulk lookup backfill.

## Current implementation status

| Capability | Status |
|---|---|
| Copilot Studio agent created | Demonstrated; agent remains Draft |
| Projects and Project Activity tables | Demonstrated |
| Project lookup relationship | Demonstrated; lookup completeness is a separate data-quality issue |
| Project and Activity alternate keys | Active, confirmed by owner |
| Administrative relationship-validation flow | Implemented; 99-iteration run observed, samples inspected |
| Full administrative reconciliation | Not yet established |
| Full lookup backfill | Not completed / not claimed |
| `GetProjectRiskSummary` workflow | Published |
| Project / activity queries in risk workflow | Configured; activity query returned 10 rows in individual `PRJ-001` test |
| Workflow Agent and `riskSummary` response mapping | Configured |
| Workflow registered as ProjectOps Copilot tool | Added; invocation instructions saved |
| End-to-end Copilot Preview test | Pending |
| Production security, monitoring, and ALM | Not demonstrated |

## Documentation

- [Architecture](docs/architecture.md)
- [Dataverse data model](docs/dataverse-model.md)
- [Agent-callable project risk summary](docs/agent-callable-risk-summary.md)
- [Administrative Power Automate validation workflow](docs/flow-validation.md)
- [Demo script](docs/demo-script.md)
- [Implementation status and roadmap](docs/status-and-roadmap.md)
- [Public release and privacy checklist](docs/release-checklist.md)

## Technology

- Microsoft Copilot Studio
- Microsoft Dataverse
- Microsoft Power Automate
- Power Platform Solutions
- GitHub

## Important scope and release note

This is a portfolio case study, not a deployable application package. No tenant-specific solution export is included. Before making the repository public, confirm that any screenshots, names, schema identifiers, or work-product descriptions are approved for public release. Use synthetic records in public demonstrations and do not imply employer endorsement.
