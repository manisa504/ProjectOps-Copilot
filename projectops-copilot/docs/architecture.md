# Architecture

## Design intent

ProjectOps Copilot separates conversational interaction from deterministic operational data processing.

- **Copilot Studio** provides the conversational interface.
- **Dataverse** stores project-level and activity-level operational records.
- **Power Automate** performs deterministic retrieval, matching, validation, and planned controlled actions.
- **Validation gates** ensure ambiguous parent resolution is not silently accepted.

## Logical architecture

```mermaid
flowchart LR
  PM[Project manager] --> Agent[Copilot Studio agent]
  Agent --> DV[Dataverse]
  DV --> Projects[Projects table]
  DV --> Activities[Project Activity table]
  Projects -->|1:N Project lookup| Activities
  Admin[Manual administrative trigger] --> Flow[Validation / backfill flow]
  Flow --> Projects
  Flow --> Activities
  Flow --> Match[Match on business Project ID]
  Match --> Gate{Exactly one match?}
  Gate -->|Yes| Valid[Build validation output]
  Gate -->|No / multiple| Exception[Build exception output]
```

## Relationship resolution pattern

For each activity with an empty Project lookup:

1. Read its source Project business identifier.
2. Filter the retrieved Projects collection for the same business identifier.
3. Count matching rows.
4. Treat a count of exactly one as a valid unique candidate.
5. Treat zero or multiple matches as exceptions requiring review.

## Identifier roles

- **Dataverse GUID:** identifies a specific row and is used by Dataverse relationship operations.
- **Business Project ID:** a stable business identifier such as a project code; used to match activity records to parent projects.
- **Business Activity ID:** a stable business identifier for activity-level traceability.

## Reliability controls

| Control | State |
|---|---|
| Business-key uniqueness through alternate keys | Demonstrated; both keys reported Active |
| Filter already-linked activities | Implemented in List rows query |
| Exact-one-match gate | Implemented |
| Zero / multiple match exception path | Implemented as diagnostic Compose output |
| Persistent exception table | Planned |
| Aggregate reconciliation counters | Partially configured; final values not validated |
| Full idempotent bulk update | Not completed |
| Approval/audit gate for writes | Planned |
| Solution deployment automation | Planned |

## Flow boundary

The manually triggered lookup validation/backfill flow is an administrative workflow. It should remain distinct from future agent-callable reporting workflows. Agent-callable flows should use an agent trigger and a structured response action, and should be designed for synchronous execution and explicit input/output contracts.
