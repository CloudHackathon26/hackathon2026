# Cloud Platform Side Quests

Thirteen independent Astro apps for a little infrastructure-themed fun:

- `/deployment-dice/`
- `/incident-generator/`
- `/devops-fortune-cookie/`
- `/cloud-cost-calculator/`
- `/emergency-deployment-button/`
- `/pipeline-excuse-generator/`
- `/on-call-bingo/`
- `/cloud-acronym-translator/`
- `/change-request-roulette/`
- `/alert-fatigue-meter/`
- `/pod-name-generator/`
- `/meeting-escape-generator/`
- `/status-page-simulator/`

Find links to all the apps on the home page.

Run locally with `npm install` and `npm run dev`. Build with `npm run build`.

## GitHub Pages

Push to the `main` branch and set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The included workflow builds and deploys the site with the repository name as its base path. For a user or organisation site named `<owner>.github.io`, change `BASE_PATH` in the workflow to `/`. The apps are standalone and have no links between them.

## Voting button

The voting button starts hidden. To show or hide it for everyone, open the repository's **Actions → Deploy to GitHub Pages → Run workflow**, select `main`, and choose `show` or `hide` for the voting setting. The workflow saves the setting to `public/voting.json` and deploys the updated site. The `unchanged` option deploys without changing it. The repository must allow GitHub Actions to write contents, and branch protection must permit the workflow's commit. If the update step fails, no new setting is deployed.

Open pages check the setting every 30 seconds and when revisited. GitHub Pages deployment and caching can delay changes, so allow time for the workflow to complete and the update to propagate. The setting controls visibility, not access to the form itself.
