# Demo script (60–90 seconds)

## 0:00–0:10 — Problem
“Project operations information is represented at both project and activity level. ProjectOps Copilot is designed to make that structured information easier to query while keeping Dataverse as the system of record.”

## 0:10–0:25 — Solution architecture
Show the Copilot Studio agent and its Power Platform solution. Explain that Dataverse holds Projects and Project Activity, connected by a Project lookup.

## 0:25–0:40 — Data integrity
Show the two alternate keys and explain the distinction between business identifiers and Dataverse GUIDs. State that the alternate-key index jobs succeeded and both keys were confirmed Active.

## 0:40–1:05 — Validation workflow
Show the Power Automate flow:
- retrieve activities with an empty Project lookup;
- retrieve Projects;
- match using the business Project ID;
- count matches;
- accept only exactly-one matches for the unique-match branch;
- route zero or multiple matches to an exception diagnostic.

## 1:05–1:25 — Test evidence and honest status
Show a successful flow run with 99 loop iterations and one inspected sample iteration with match count = 1. Explain that full reconciliation and a full bulk write remain future milestones.

## Claims to avoid

- Do not claim all 99 records were matched.
- Do not claim all activity relationships were backfilled.
- Do not claim exception details are persisted to Dataverse; current Compose actions only produce run-history output.
- Do not claim a production deployment or completed production acceptance test.
