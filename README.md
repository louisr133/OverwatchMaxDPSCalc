# Overwatch Max DPS Calc

A static React dashboard for comparing theoretical Overwatch ultimate charge times using passive ultimate charge plus each hero's listed max non-ultimate DPS.

Live app:

```text
https://louisr133.github.io/OverwatchMaxDPSCalc/
```

Repository:

```text
https://github.com/louisr133/OverwatchMaxDPSCalc
```

## What This App Does

The dashboard estimates a lower-bound ultimate charge time for each hero using this simplified model:

```text
ultimate charge rate = passive charge per second + max non-ultimate DPS
time to ultimate = ultimate cost / ultimate charge rate
```

The current model assumes:

- Passive ultimate charge is `5 points/sec`.
- `1 damage = 1 ultimate charge point`.
- Max DPS is treated as continuous unless the note says otherwise.
- Ultimate abilities are excluded from DPS assumptions.
- Real match complications are not modeled.

This means the app is useful for comparing theoretical extremes, not for predicting realistic in-match ultimate timing.

## Important Limitations

The current DPS values are intentionally rough and often represent peak or idealized weapon output. Many of them do not fully account for:

- Reload downtime
- Ammo limits
- Accuracy
- Falloff
- Armor
- Overhealth
- Tank passive effects
- Cooldown availability
- Time spent swapping modes or charging shots
- Projectile travel time
- Multiple-target cleave assumptions
- Healing-based ultimate charge

A stronger version of this project would add separate columns for reload-inclusive sustained DPS, burst windows, realistic hit rates, and source links.

## Project Structure

```text
.github/workflows/deploy.yml  GitHub Actions Pages deployment workflow
assets/                       Built CSS/JS currently served by branch-based Pages
data/hero-dps-update-template.csv
                              CSV worksheet for updating or auditing hero data
dist/                         Local Vite production build output, ignored by Git
public/.nojekyll              Prevents GitHub Pages from running Jekyll
src/App.jsx                   React dashboard and current embedded hero data
src/index.css                 Tailwind/global CSS
src/main.jsx                  React app entrypoint
index.html                    Built root HTML currently served by GitHub Pages
package.json                  npm scripts and dependencies
vite.config.js                Vite config with GitHub Pages base path
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

For this repo's GitHub Pages base path, open:

```text
http://127.0.0.1:5173/OverwatchMaxDPSCalc/
```

## Build

```bash
npm run build
```

The production build is written to:

```text
dist/
```

## Current GitHub Pages Setup

The repo has a GitHub Actions workflow that builds the Vite app and deploys `dist/`.

The repo also currently includes a built `index.html` and `assets/` folder at the root because GitHub Pages was serving from the `main` branch during setup. That makes the live page work even if Pages is still configured in branch mode.

Recommended long-term setup:

1. Go to `Settings > Pages`.
2. Set the source to `GitHub Actions`.
3. Let `.github/workflows/deploy.yml` publish the app from `dist/`.
4. After confirming Actions deployment works, the committed root `assets/` build output can be removed if desired.

## Updating Hero Data

The app currently stores hero data directly in:

```text
src/App.jsx
```

Look for:

```js
const HERO_DATA = [
  ...
];
```

To update a hero:

1. Use `data/hero-dps-update-template.csv` as the audit/update worksheet.
2. Add or revise values such as reload-inclusive sustained DPS.
3. Update the matching hero object in `src/App.jsx`.
4. Recalculate derived values:
   - `maxChargeRate = passive + dps`
   - `maxSeconds = ultCost / maxChargeRate`
   - `maxTime = formatted maxSeconds`
   - `passiveSeconds = ultCost / passive`
   - `passiveTime = formatted passiveSeconds`
5. Run `npm run build`.
6. Commit and push the changes.

If the project is later refactored, the best improvement would be to load data from a JSON or CSV file instead of embedding it in the React component.

## Useful Commands

```bash
npm install
npm run dev
npm run build
git status
git add .
git commit -m "Update hero data"
git push
```

## Reddit Post Draft

See:

```text
reddit.md
```

That file contains a long-form post draft explaining the app, the assumptions, the live link, and ways the community can improve the data.
