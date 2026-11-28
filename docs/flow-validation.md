# Power Automate administrative relationship-validation workflow

## Flow

`ProjectOps - Bulk Activity Lookup Backfill`

## Purpose

Identify Project Activity records whose Project lookup is empty, resolve their candidate parent Project using a business identifier, and classify the match outcome before any bulk write is attempted.

This is a separate, manually triggered administrative validation workflow. It is not the agent-callable `GetProjectRiskSummary` reporting workflow. See [Agent-callable project risk summary](agent-callable-risk-summary.md) for the published reporting path.

## Trigger

Manual trigger for administrative execution.

## Actions

### 1. List Activities

Dataverse table: Project Activity.

Observed configuration:

- Select the activity primary key, activity business ID, source Project business ID, and Project lookup value.
- OData filter: `_pops_project_value eq null`.
- Row limit configured as 5,000.

### 2. List Projects

Dataverse table: Projects.

Observed columns:

- `pops_projectid`: Dataverse Project GUID.
- `pops_projectid1`: business Project ID.

### 3. Process Each Activity

Iterate over the activity rows returned by List Activities.

### 4. Match Project By ID

Filter the Projects collection by comparing each Project business ID with the current activity's source Project ID.

Conceptual expression:

```text
@equals(
  item()?['pops_projectid1'],
  items('Process_Each_Activity')?['pops_projectid']
)
```

### 5. Count Project Matches

```text
length(body('Match_Project_By_ID'))
```

### 6. Exact-one-match condition

The workflow tests whether the match count equals numeric `1`.

- **Yes:** build a validation record for the unique candidate.
- **No:** build an exception diagnostic for zero or multiple candidates.

The exception diagnostic classifies zero matches as “No matching project” and a non-zero non-unique result as “Multiple matching projects.”

## Observed execution evidence

A filtered run completed at flow level and the Apply to each container reported 99 iterations. Two inspected iterations returned a match count of exactly one and entered the unique-match branch. The run history showed no flow-level failure for that execution.

This does not establish that all 99 activities had exactly one match. Aggregate match counts were not fully reconciled.

## Limitations

- Current Compose actions create run-history diagnostic output; they do not persist exception records in Dataverse.
- Counter variables were initialized and further counter logic was being adjusted; final aggregate values were not verified.
- A full-population reconciliation was not completed.
- Bulk updating all activity lookups was not completed and is not claimed.
- A one-record relationship test was demonstrated separately; that is not evidence of a full backfill.
