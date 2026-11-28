# Implementation status and roadmap

## Demonstrated / configured

- Copilot Studio agent `ProjectOps Copilot` created in the development environment.
- Projects and Project Activity Dataverse tables configured.
- Project lookup relationship exists on Project Activity.
- Two alternate keys created; index jobs succeeded and both keys were confirmed Active.
- Separate administrative relationship-validation workflow created.
- Administrative workflow filters unlinked activities and matches business Project IDs.
- Exact-one-match validation and a zero/multiple exception diagnostic path are implemented.
- A filtered administrative workflow run completed at flow level with 99 loop iterations; inspected samples returned exactly one match.
- Agent-triggered workflow `GetProjectRiskSummary` created, reviewed, and published.
- `GetProjectRiskSummary` accepts a Text `projectId` input and retrieves Project and Project Activity rows using the business-ID text fields.
- The Project Activity query returned 10 records during an individual test using `PRJ-001`.
- The workflow Agent is configured to receive both Dataverse query result arrays and return its generated text as `riskSummary`.
- `GetProjectRiskSummary` was added to the ProjectOps Copilot Tools list, and invocation guidance was saved in the agent instructions.

## Current state

| Component | State |
|---|---|
| Dataverse Projects and Project Activity model | Configured in development environment |
| Alternate keys | Active, confirmed by owner |
| `ProjectOps - Bulk Activity Lookup Backfill` | Administrative validation flow; full lookup backfill not completed |
| `GetProjectRiskSummary` | Published |
| `GetProjectRiskSummary` input/output | `projectId` Text → `riskSummary` Text |
| ProjectOps Copilot tool registration | Added and saved |
| ProjectOps Copilot agent | Draft; not yet published in the latest observed editor state |
| End-to-end Preview test | Pending |

## Not completed / not claimed

- End-to-end invocation of `GetProjectRiskSummary` from ProjectOps Copilot Preview.
- Independent validation of the generated `riskSummary` against expected outputs.
- Behavior testing for unknown Project IDs, empty activity sets, missing fields, and Projects with more than 100 activities.
- Durable exception logging to a Dataverse exception table.
- Bulk update of all unlinked activity lookups.
- Full test coverage of zero, one, and multiple-match cases in the administrative workflow.
- Retrieval of RFIs, submittals, change orders, cost transactions, or a separate risk register through the current risk-summary workflow.
- Production security review, monitoring, support model, and ALM deployment pipeline.

## Next milestones

1. Review and publish the ProjectOps Copilot agent.
2. Run an end-to-end Preview test with an approved test Project business ID (for example, a synthetic record); verify the returned `riskSummary` contains source IDs and correctly distinguishes stored facts from calculated observations.
3. Test unknown IDs, no-activity projects, missing data, and the 100-activity limit; add pagination or an explicit limit response if required.
4. Validate generated summaries against manually reviewed expected results and add evaluation cases for stale statuses, low/zero float, overdue activities, and activities beyond the Project planned end date.
5. Keep the administrative lookup-validation work separate; reconcile all candidate records before any approved write pilot.
6. Add persistent exception logging and aggregate reconciliation counts to the administrative workflow if required.
7. Add explicit confirmation, authorization, idempotency, and audit logging for any future write actions.
8. Complete security roles, connection references, environment variables, deployment, monitoring, and support documentation.
9. Export and unpack the Power Platform solution only after checking it contains no credentials, tenant-specific identifiers, connection secrets, or restricted business data.
