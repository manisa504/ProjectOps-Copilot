# ProjectOps Copilot

**A portfolio case study in project-operations intelligence using Microsoft Copilot Studio, Dataverse, and Power Automate.**

> **Project status:** Prototype / implementation in progress  
> **Documentation snapshot:** 27 November 2026

ProjectOps Copilot explores a conversational interface for project portfolio and schedule information backed by structured Dataverse records. The implementation combines a Copilot Studio agent, a Dataverse parent/child data model, and Power Automate workflows for reading records and validating project-to-activity relationships.

This repository is a **sanitized documentation project**. It does not contain a Power Platform solution export, tenant configuration, credentials, connection references, or business records.

## What the prototype demonstrates

- A Copilot Studio agent created and included in a Power Platform solution.
- Dataverse tables for Projects and Project Activity.
- A Project lookup from Project Activity to Projects.
- Dataverse alternate keys for business identifiers; both key-index jobs succeeded and both keys were later confirmed Active.
- A Power Automate validation flow that filters unlinked activities, matches business Project IDs, counts matches, and separates unique matches from exceptions.
- Inspection of flow run history and Dataverse system jobs during implementation and troubleshooting.

## Architecture at a glance

```mermaid
flowchart TD
    U[Project manager] --> C[ProjectOps Copilot\nCopilot Studio]
    C --> DV[Dataverse]
    DV --> P[Projects]
    DV --> A[Project Activity]
    P -->|1 to many lookup relationship| A
    Admin[Manual administrative trigger] --> F[Power Automate validation flow]
    F --> A
    F --> P
    F --> M[Match on Project business ID]
    M --> G{Exactly one match?}
    G -->|Yes| V[Build validation output]
    G -->|No or multiple| X[Build exception output]
```

Dataverse is the intended operational source of truth. Copilot Studio is the conversational interface. Deterministic retrieval and matching are handled by Power Automate rather than relying on free-form model reasoning.

## Current implementation status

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
| Agent-callable reporting tools and evaluation suite | Planned / not fully demonstrated |
| Production security, monitoring, and ALM | Not demonstrated |

A successful flow run confirms that the workflow executed without a flow-level failure. It does **not** prove that every activity had exactly one matching Project. Only inspected sample iterations were confirmed to have a match count of one.

## Documentation

- [Architecture](docs/architecture.md)
- [Dataverse data model](docs/dataverse-model.md)
- [Power Automate validation workflow](docs/flow-validation.md)
- [Demo script](docs/demo-script.md)
- [Implementation status and roadmap](docs/status-and-roadmap.md)
- [Public release and privacy checklist](docs/release-checklist.md)

## 60–90 second demo

1. Show the ProjectOps Copilot agent in Copilot Studio.
2. Show the Dataverse Projects and Project Activity tables.
3. Explain the parent/child Project lookup and the business-key alternate keys.
4. Show the Power Automate validation flow.
5. Show a successful run with 99 loop iterations.
6. Open an inspected iteration and show a match count of `1` and the unique-match branch.
7. Explain that full-population reconciliation and bulk updates remain future milestones.

## Technology

- Microsoft Copilot Studio
- Microsoft Dataverse
- Microsoft Power Automate
- Power Platform Solutions
- GitHub

## Important scope and release note

This is a portfolio case study, not a deployable application package. No tenant-specific solution export is included. Before making the repository public, confirm that any screenshots, names, schema identifiers, or work-product descriptions are approved for public release. Use synthetic records in public demonstrations and do not imply employer endorsement.
