# Suggested Reddit Title

I made a free Overwatch ultimate charge dashboard. It compares theoretical max-DPS ult charge times, and I would love help making the data more realistic.

# Post Draft

Hey everyone,

I made a small free web app that compares theoretical Overwatch ultimate charge times across heroes:

https://louisr133.github.io/OverwatchMaxDPSCalc/

The basic idea is simple: I wanted a dashboard where you could look across the roster and ask, "If this hero was outputting their listed max non-ultimate DPS perfectly, plus passive ultimate charge, how fast could they theoretically build ultimate?"

This is not meant to claim these are realistic match timings. It is more like a lower-bound comparison tool: a way to make the assumptions visible, compare heroes side by side, and give people a starting point for better data.

## What The App Currently Models

Right now, the app uses this simplified formula:

```text
ultimate charge rate = passive charge per second + max non-ultimate DPS
time to ultimate = ultimate cost / ultimate charge rate
```

The current assumptions are:

- Passive ultimate charge is modeled as 5 points per second.
- 1 damage is treated as 1 ultimate charge point.
- The DPS value is usually the hero's max non-ultimate DPS while firing or attacking.
- Ultimate abilities are excluded from the DPS numbers.
- The chart is trying to show theoretical maximum charge speed, not average match performance.

The dashboard lets you:

- Search heroes.
- Filter by role.
- Sort by fastest theoretical ultimate charge, max DPS, ultimate cost, passive-only timing, or hero name.
- Compare role averages.
- See a DPS vs ultimate cost scatter plot.
- Read the DPS basis/notes for each hero.

## The Big Caveat

The current DPS numbers are not perfect. In many cases they are idealized "while firing" values, which means several important things may not be fully included yet:

- Reload downtime
- Ammo capacity
- Accuracy
- Falloff
- Armor
- Overhealth
- Tank passive effects
- Cooldown uptime
- Time spent charging or swapping modes
- Projectile travel time
- Realistic target availability
- Healing-based ultimate charge
- Multiple-target cleave assumptions

So if you see a hero with an absurdly fast theoretical ult time, that does not mean the hero is getting ult that fast in a real game. It usually means the current input is a peak DPS value and still needs a more realistic sustained-DPS pass.

## What I Want Help Improving

The biggest improvement would be adding a second DPS column for reload-inclusive sustained DPS.

For example, instead of only asking:

```text
How much DPS does this hero do while actively firing?
```

A better version should also ask:

```text
How much DPS does this hero do over a full firing + reload cycle?
```

That would make the comparison much more useful, especially for heroes where reload time dramatically changes the picture.

Other useful improvements would be:

- Add source links for each DPS value.
- Add the patch or season where each value was verified.
- Separate burst DPS from sustained DPS.
- Separate damage ultimate charge from healing ultimate charge.
- Add support for "with reload" vs "without reload" chart modes.
- Add separate rows or toggles for conditional states, like Discord Orb, damage boost, burn effects, charge levels, turret damage, or form changes.
- Add a confidence rating based on how well sourced the data is.
- Move the hero data out of the React component and into a JSON or CSV data file.
- Add formulas/scripts so contributors can update raw values and regenerate the dashboard automatically.

## How To Contribute Or Clone It

The GitHub repo is here:

https://github.com/louisr133/OverwatchMaxDPSCalc

To run it locally:

```bash
git clone https://github.com/louisr133/OverwatchMaxDPSCalc.git
cd OverwatchMaxDPSCalc
npm install
npm run dev
```

Because the app is configured for GitHub Pages, the local URL may use the repo base path:

```text
http://127.0.0.1:5173/OverwatchMaxDPSCalc/
```

The current hero data lives in:

```text
src/App.jsx
```

Look for:

```js
const HERO_DATA = [
  ...
];
```

I also added a CSV worksheet here:

```text
data/hero-dps-update-template.csv
```

That file is meant to make updates easier. It includes the current hero rows and blank columns for things like:

- Reload-inclusive DPS
- Reload-inclusive ultimate charge time
- Source URL
- Patch or season verified
- Notes for future updates

If someone wanted to make the app more accurate, a good workflow would be:

1. Pick a hero.
2. Verify their current ultimate cost and weapon values.
3. Calculate max DPS without reload.
4. Calculate sustained DPS with reload.
5. Add source links.
6. Update the CSV.
7. Update the matching row in `src/App.jsx`.
8. Run the app locally and check the chart/table.
9. Open a pull request.

## Why I Made It

I like seeing game data laid out in a way that makes the assumptions visible. A lot of balance conversations mix together burst damage, sustained damage, uptime, accuracy, and ultimate charge as if they are one number. They are not.

This app is my attempt to separate one narrow question:

```text
Given a simplified theoretical max-DPS model, which heroes could charge ultimate fastest?
```

That question is limited, but it can still be interesting if the data is transparent.

## What I Am Not Claiming

I am not claiming:

- These are realistic in-game ultimate timings.
- Every DPS number is final.
- Every source value is perfectly current.
- This is a balance ranking.
- The fastest theoretical hero is automatically strongest.

This is more of a public worksheet with charts.

## Feedback I Would Love

If you know Overwatch numbers well, I would especially appreciate:

- Corrections to any incorrect DPS values.
- Better sustained DPS calculations.
- Patch/source links.
- Suggestions for how to handle reloads, cooldowns, and conditional damage states.
- Ideas for making the UI clearer.
- Suggestions for better ways to represent healing-based ultimate charge.

If people find it useful, I can keep improving it and make the data easier to update over time.

Again, here is the app:

https://louisr133.github.io/OverwatchMaxDPSCalc/

And here is the repo:

https://github.com/louisr133/OverwatchMaxDPSCalc
