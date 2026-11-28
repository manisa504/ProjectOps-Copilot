# Demo script (90–120 seconds)

## 0:00–0:15 — Problem

“Project delivery information lives at both project and activity level. ProjectOps Copilot is designed to make those records easier to interrogate while retaining Dataverse as the system of record.”

## 0:15–0:35 — Architecture

Show the ProjectOps Copilot agent and the Power Platform components. Explain the separation between the read-only agent-callable risk-summary workflow and the separate administrative relationship-validation workflow.

## 0:35–0:55 — Data model

Show the Projects and Project Activity tables. Explain the Project lookup relationship, business Project ID text field, Activity ID, and the alternate keys. Note that business identifiers are distinct from Dataverse row GUIDs.

## 0:55–1:20 — Agent-callable risk summary

Show the published `GetProjectRiskSummary` workflow:

- agent trigger accepts `projectId` as Text;
- Projects query retrieves the matching parent row;
- Project Activity query retrieves activities using the Project business-ID text field;
- the workflow Agent receives both result arrays and prepares a narrative;
- `Respond to the agent` returns the generated text through `riskSummary`.

The Project Activity query was individually tested with `PRJ-001` and returned 10 records. Be explicit that this is node-level evidence, not a completed end-to-end agent test.

## 1:20–1:50 — Administrative validation workflow

Show `ProjectOps - Bulk Activity Lookup Backfill` separately. Explain its manual trigger, lookup-null filter, business-ID matching, exact-one-match gate, and zero/multiple-match diagnostic branch. A prior run completed with 99 iterations; only inspected sample iterations were confirmed to have one match.

## 1:50–2:00 — Honest status

State that `GetProjectRiskSummary` is published and registered as a tool on the ProjectOps Copilot draft. The main agent still needs publication and end-to-end Preview testing. The administrative workflow has not completed a full lookup backfill. Production deployment and security approval are not claimed.

## Claims to avoid

- Do not claim the ProjectOps Copilot agent is published; the latest observed editor state is Draft.
- Do not claim the end-to-end Copilot → workflow → response path has been tested.
- Do not claim all 99 administrative validation candidates were matched uniquely.
- Do not claim all activity relationships were backfilled.
- Do not claim exceptions are persisted to Dataverse; current diagnostic Compose actions produce run-history output.
- Do not claim RFI, submittal, change-order, cost, or risk-register data is included in the current risk-summary query.
- Do not claim production deployment or completed production acceptance testing.
