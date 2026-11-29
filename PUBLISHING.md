# Publish the Copilot portfolio to GitHub

This folder holds three documentation-only case studies: ProjectOps Copilot, the Northstar dashboard and the GitLab IT Handbook agent. It does not include a Power Platform solution export or live tenant data. The raw screenshot archive and the Word export are excluded by `.gitignore`.

## 1. Create a dedicated repository

1. Sign in to GitHub as `manisa504`.
2. Choose **New repository**.
3. Repository name: `copilot-portfolio` (or keep `projectops-copilot`; update the remote URL below to match).
4. Description: `Copilot Studio portfolio: a project-operations agent, a manufacturing analytics app and an IT help desk agent.`
5. Choose **Private** until publication of the work-related design and screenshots/descriptions is approved. Change to **Public** only after approval.
6. Do not initialize the repository with a README, `.gitignore`, or license; this package already contains a README and `.gitignore`.
7. Create the repository.

## 2. Upload the package

### GitHub web UI

1. Open the new repository.
2. Choose **Add file → Upload files**.
3. Upload `README.md`, `PUBLISHING.md`, `.gitignore` and the `projectops-copilot/`, `dashboard/` and `agent/` folders. Do not upload `projectops-copilot/screenshots-raw/` or the `.docx` file; the web UI ignores `.gitignore`.
4. Commit with message: `docs: publish Copilot portfolio`.

### Git command line

From this folder:

```bash
git init
git add .
git status   # confirm screenshots-raw/ and the .docx are not listed
git commit -m "docs: publish Copilot portfolio"
git branch -M main
git remote add origin https://github.com/manisa504/copilot-portfolio.git
git push -u origin main
```

If Git asks for authentication, use GitHub's supported browser/device or credential-manager sign-in. Do not put a personal access token in the command, repository, or documentation.

## 3. Before making it public

- Obtain any required employer/client approval for publishing work-related architecture and implementation details.
- The curated screenshots in `projectops-copilot/docs/screenshots/` have the browser bar and dock cropped out, and the builder's name, connection email and avatar initials blurred. The "Manisha Shah's Environment" label is kept on purpose. Give them a last look before switching to Public.
- Keep tenant-specific screenshots, environment IDs, GUIDs, URLs, real project records, user names, and connection details out of the public repository.
- Do not upload the raw Power Platform solution ZIP unless it has been inspected and explicitly cleared for public release.
- Keep the README's status statements accurate: the 99-iteration run completed at flow level, but only inspected samples were confirmed to have one match. Full-population reconciliation and bulk backfill were not completed.

## 4. Suggested GitHub repository description

`Microsoft Copilot Studio portfolio: ProjectOps Copilot (Dataverse + Power Automate), Northstar Manufacturing Intelligence (App Builder) and a GitLab IT Handbook agent.`

## 5. Suggested topics

`copilot-studio`, `microsoft-copilot`, `power-platform`, `dataverse`, `power-automate`, `enterprise-ai`, `project-management`, `workflow-automation`

## 6. Publish as a GitHub Pages site

`README.md` is a single document covering all three projects, so it can serve as the site's home page.

1. Make the repository **Public** (GitHub Pages on a free account needs a public repository).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`, and choose **Save**.
4. After a minute the site is live at `https://manisa504.github.io/<repository-name>/`. GitHub Pages renders `README.md` as the home page, and the image paths in it resolve from the repository root.
