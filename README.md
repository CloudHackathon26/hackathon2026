# Cloud Platform Side Quests

Five independent Astro apps for a little infrastructure-themed fun:

- `/deployment-dice/`
- `/incident-generator/`
- `/devops-fortune-cookie/`
- `/cloud-cost-calculator/`
- `/emergency-deployment-button/`

Find links to all five apps at `/shh/`.

Run locally with `npm install` and `npm run dev`. Build with `npm run build`.

## GitHub Pages

Push to the `main` branch and set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The included workflow builds and deploys the site with the repository name as its base path. For a user or organisation site named `<owner>.github.io`, change `BASE_PATH` in the workflow to `/`. The apps are standalone and have no links between them.
