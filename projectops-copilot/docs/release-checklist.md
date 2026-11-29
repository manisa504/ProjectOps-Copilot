# Public release and privacy checklist

This repository is a sanitized case study. Before publishing publicly, verify all of the following:

- [ ] Obtain required approval for publication of work-related designs and screenshots.
- [ ] Use synthetic or anonymized project and activity records.
- [ ] Remove names of employees, customers, suppliers, and internal business units.
- [ ] Remove tenant URLs, environment IDs, organization IDs, table row GUIDs, and internal connection details.
- [ ] Do not commit credentials, tokens, connection strings, environment files, or secrets.
- [ ] Do not upload a raw Power Platform solution export unless it has been inspected and explicitly cleared for public release.
- [ ] Inspect screenshots for browser tabs, tenant names, user profiles, notifications, and internal records.
- [ ] Ensure the README distinguishes demonstrated capabilities from planned work.
- [ ] Do not imply organizational endorsement or production deployment.

## Recommended public artifacts

- Sanitized architecture diagram.
- Synthetic data-model example.
- Sanitized flow screenshots.
- Demo script.
- Implementation status and roadmap.

## Exclude by default

- Raw Dataverse exports.
- Unredacted Power Platform solution ZIPs.
- Environment-specific GUIDs and URLs.
- Connection references with tenant-specific values.
- Real customer or project records.
- Credentials and tokens.
