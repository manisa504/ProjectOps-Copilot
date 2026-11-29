# Architecture

## Design intent

ProjectOps Copilot separates conversational interaction from deterministic operational data retrieval and processing.

- **Copilot Studio** provides the conversational interface and decides when to invoke the project risk workflow.
- **Dataverse** stores project-level and activity-level operational records.
- **Agent-triggered Power Automate workflow** retrieves the requested Project and its Project Activity records using a supplied business ID, then returns a risk summary.
- **Administrative validation workflow** separately identifies unlinked activities and classifies candidate parent matches. It is not the same workflow as the agent-callable risk summary and does not imply a completed bulk backfill.
- **Agent analysis** generates a narrative from the retrieved rows; Dataverse remains the system of record.

## Logical architecture

```mermaid
flowchart TD
  PM[Project manager] --> Agent[ProjectOps Copilot\nCopilot Studio]
  Agent -->|projectId| RiskFlow[GetProjectRiskSummary\nAgent-triggered workflow]
  RiskFlow --> ProjectsQuery[List rows: Projects]
  RiskFlow --> ActivitiesQuery[List rows 2: Project Activity]
  ProjectsQuery --> Source[(Dataverse)]
  ActivitiesQuery --> Source
  ProjectsQuery --> Analysis[Workflow Agent\nRisk analysis]
  ActivitiesQuery --> Analysis
  Analysis -->|Agent Response| Return[Respond to the agent\nriskSummary]
  Return --> Agent

  Admin[Administrator] --> Backfill[ProjectOps - Bulk Activity Lookup Backfill\nManual validation workflow]
  Backfill --> Source
```

## Agent-callable risk-summary path

1. The user asks ProjectOps Copilot for risk, schedule, or delivery-health information and supplies a Project business ID.
2. ProjectOps Copilot invokes `GetProjectRiskSummary` with the `projectId` Text input.
3. The workflow retrieves one Project row using `pops_projectid1`.
4. The workflow retrieves up to 100 Project Activity rows using the activity text field `pops_projectid`.
5. The workflow Agent receives both result arrays and prepares a fact-versus-inference risk narrative.
6. `Respond to the agent` returns the Agent's text as the `riskSummary` Text output.
7. ProjectOps Copilot presents the returned summary to the user.

The workflow is published and added as a tool to the ProjectOps Copilot agent.

## Administrative relationship-validation path

The separately named `ProjectOps - Bulk Activity Lookup Backfill` workflow uses a manual trigger to identify Project Activity rows with an empty Project lookup, match their text Project business ID against Projects, and classify exact-one matches versus zero/multiple-match exceptions. It is a validation flow and makes no changes to Dataverse rows.

## Identifier roles

- **Dataverse GUID:** identifies a specific row and is used by Dataverse relationship operations.
- **Project business ID:** a stable business identifier such as a project code; used by the agent-callable queries and relationship matching.
- **Activity business ID:** a stable activity identifier used for sorting and activity-level traceability.

## Reliability controls

| Control | State |
|---|---|
| Business-key uniqueness through alternate keys | Both keys Active |
| Separate agent-triggered reporting workflow | Published |
| Project query constrained to one row | Configured |
| Activity query constrained by Project business ID | Configured; 10-row sample returned for `PRJ-001` |
| Agent receives Projects and Project Activity arrays | Configured |
| Typed `riskSummary` response mapping | Configured |
| ProjectOps Copilot tool registration | Added |
| Filter already-linked activities in validation flow | Implemented in List rows query |
| Exact-one-match gate in validation flow | Implemented |
| Zero / multiple match exception path | Implemented |

## Flow boundary

The reporting workflow is read-only and agent-triggered. The relationship-validation workflow is manually triggered and kept separate from conversational reporting.
