## Deploying to Cloudflare Pages via Google AI Studio and GitHub

### 1. Connect Google AI Studio to GitHub
- Open the Weather Intelligence project in Google AI Studio App Build.
- Select the GitHub integration.
- Connect your GitHub account.
- Create or select the repository: `weather-intelligence-l2`.
- Push the generated application directly from Google AI Studio to the GitHub `main` branch.

### 2. Connect GitHub to Cloudflare Pages
- Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
- Navigate to **Workers & Pages → Create application → Pages → Connect to Git**.
- Authorize GitHub access through the approved account.
- Select `poojamaheswaran/weather-intelligence-l2`.

### 3. Configure Build Settings
- **Framework preset:** React (Vite)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Environment variables:** None required.

### 4. Deploy and Verify
- Start the Cloudflare Pages deployment.
- Verify that dependency installation and the production build complete successfully.
- Open the deployed application and test city search, current weather, the 7-day forecast, charts, and planning recommendations.
- Future pushes to the connected GitHub branch trigger automatic deployments.

### Live Application

https://weather--intelligence-l2.pages.dev/

### GitHub Repository

https://github.com/poojamaheswaran/weather-intelligence-l2
