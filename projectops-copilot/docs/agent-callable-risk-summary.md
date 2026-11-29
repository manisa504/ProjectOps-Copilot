# Agent-callable project risk summary

## Purpose

`GetProjectRiskSummary` is a published, agent-triggered Power Automate workflow used by ProjectOps Copilot to retrieve one Project record and its Project Activity records, then return an AI-generated risk narrative to the calling agent.

This is a read-only reporting path. It does not update Dataverse rows or backfill Project lookups.

## Workflow contract

| Element | Configuration |
|---|---|
| Workflow | `GetProjectRiskSummary` |
| Trigger | `When an agent calls the flow` |
| Input | `projectId` (Text); the Project business ID, for example `PRJ-001` |
| Output | `riskSummary` (Text) |
| Response mapping | `riskSummary` is populated from the Agent node's `Agent Response` text |
| Publication state | Workflow published in the development environment |

## Execution sequence

```mermaid
flowchart TD
    T[When an agent calls the flow\nprojectId: Text] --> P[List rows: Projects]
    P --> A[List rows 2: Project Activity]
    A --> N[Agent: project risk analysis]
    N --> R[Respond to the agent\nriskSummary = Agent Response]
```

The two Dataverse query actions execute sequentially. The Project Activity query is outside an `Apply to each` container; it returns an array of all matching activities rather than executing once per Project row.

## Dataverse retrieval

### 1. Projects query

- Table: `Projects`.
- Filter: `pops_projectid1 eq '<projectId>'`.
- `pops_projectid1` is the Project business ID field in the observed environment.
- Sort: `pops_projectid1 asc`.
- Row count: `1`.

### 2. Project Activity query

- Table: `Project Activity`.
- Filter: `pops_projectid eq '<projectId>'`.
- `pops_projectid` is the Project business ID text value stored on the activity row; it is not the Projects table's primary GUID field.
- Sort: `pops_activityid asc`.
- Row count: `100`.

Both filters use the workflow's incoming `projectId` dynamic input, enclosed in single quotation marks in the OData text filter. The Project Activity retrieval was individually tested with `PRJ-001` and returned 10 rows. This is node-level evidence, not an end-to-end agent test.

## Agent inputs and analysis instructions

The workflow Agent node receives the `Value` array from the Projects query and the `Value` array from the Project Activity query. Its instructions direct it to:

- use Dataverse records as the source of truth;
- summarize project identity, status, manager, budget, and planned end date;
- summarize activity count and status distribution;
- identify activities explicitly marked At Risk;
- identify zero- or low-float activities;
- identify overdue activities still marked In Progress;
- identify Completed activities with actual finish dates later than the current date;
- identify activities scheduled beyond the Project planned end date;
- distinguish stored facts from calculations;
- identify missing information and data-quality inconsistencies; and
- provide follow-up recommendations without changing business records.

The analysis must not infer values that are absent from the supplied records. In particular, the current workflow does not retrieve RFIs, submittals, change orders, cost transactions, or a separate risk register. Those areas must be reported as unavailable unless another approved data source is connected.

## ProjectOps Copilot integration

The published `GetProjectRiskSummary` workflow was added to the **Tools** section of the `ProjectOps Copilot` agent. The agent's saved instructions direct it to call this workflow for project risk, schedule risk, or delivery-health requests; pass the requested Project business ID as `projectId`; and base its response on the returned `riskSummary`.

The main `ProjectOps Copilot` agent was still marked **Draft** in the latest observed editor state. Its publication and the complete Preview test remain outstanding. The workflow being published does not by itself mean the Copilot agent is published.

## Verification status and limitations

### Verified from the observed build

- `GetProjectRiskSummary` has an agent-call trigger and a typed Text input named `projectId`.
- The Projects query is configured with the business-ID filter and a one-row limit.
- The Project Activity query is configured with the business-ID filter, Activity ID sort, and a 100-row limit.
- The Project Activity query returned 10 records when tested individually with `PRJ-001`.
- The workflow Agent receives both query `Value` arrays.
- `Respond to the agent` maps `Agent Response` to the Text output `riskSummary`.
- The workflow passed its Review check and was published.
- The workflow was added to ProjectOps Copilot's Tools list, and the invocation instructions were saved.

### Not yet verified

- End-to-end execution from ProjectOps Copilot Preview through the workflow and back to the agent.
- Accuracy and completeness of the generated risk narrative against an independently reviewed expected result.
- Behavior for unknown Project IDs, missing fields, empty activity sets, and more than 100 activities.
- Production readiness, security-role review, monitoring, and deployment to another environment.

## Operational cautions

- The workflow is read-only; it must not be described as updating or repairing Project-to-Activity relationships.
- The activity query uses the activity's Project business-ID text column. It does not rely on the Project lookup column, which was found to be blank on many records during the data review.
- The 100-row limit is a current configuration constraint. Projects with more than 100 activities require pagination or a deliberate limit strategy before production use.
- Treat `riskSummary` as an AI-generated interpretation of retrieved records. Preserve source IDs and dates in the output so users can verify material findings.
