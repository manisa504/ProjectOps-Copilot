# Dataverse data model

## Tables

### Projects (parent)

Stores project-level records.

Observed identifier roles:

- `pops_projectid`: Dataverse primary GUID field observed in the Projects response.
- `pops_projectid1`: business Project ID field used by the workflows to identify a Project row.

The published `GetProjectRiskSummary` workflow filters Projects on `pops_projectid1` using the incoming `projectId` Text input and limits the result to one row.

### Project Activity (child)

Stores activity-level schedule and execution records.

Observed fields include:

- `pops_projectactivityid`: Dataverse primary GUID.
- `pops_activityid`: business Activity ID.
- `pops_projectid`: source Project business ID stored as text on the activity row.
- `Project`: lookup column to the Projects table.
- `_pops_project_value`: lookup value surfaced in Dataverse row output.
- Activity name, owner, phase, discipline, planned/actual dates, schedule status, and total float.

The published risk-summary workflow filters Project Activity on the text business-ID field `pops_projectid`, sorts by `pops_activityid asc`, and currently limits the query to 100 rows. It does not filter by the Project lookup column.

The exact deployed schema should always be inspected in the target environment before reusing these names in another solution. Logical names can differ between environments and solutions.

## Relationship

A Project lookup column exists on Project Activity and points to the Projects table. The intended cardinality is one Project to many Project Activity rows.

One demonstration association was verified in the Dataverse grid: a sample activity displayed its associated parent Project after a single-record relationship test. Subsequent data inspection found many activity rows where the business Project ID text field was populated but the Project lookup was blank. The text field and the lookup are separate pieces of data; populating one does not automatically populate the other.

## Alternate keys

Two alternate keys were configured:

| Table | Display name | Business identifier | Reported status |
|---|---|---|---|
| Projects | `AK_Project_ID` | Project business ID | Active |
| Project Activity | `AK_Activity_ID` | Activity business ID | Active |

The corresponding Dataverse system jobs for alternate-key index creation were observed as Succeeded, and the owner confirmed both key statuses were Active.

Alternate keys enforce uniqueness on their configured business identifiers. They do not populate lookup columns automatically.

## Data integrity considerations

- Validate that business IDs are populated before creating alternate keys.
- Check for duplicates before relying on uniqueness.
- Preserve the Dataverse GUID for relationship updates.
- Match on business identifiers only when their uniqueness is enforced and verified.
- Do not overwrite an existing Project lookup during a backfill without an explicit reconciliation rule.
- Treat missing and ambiguous matches as exceptions, not as candidates for a guessed association.
- The agent-callable risk-summary workflow currently uses the Project business-ID text fields; it is not evidence that the Project lookup relationship is fully populated.
