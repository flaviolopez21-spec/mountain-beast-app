# TrainFor 2.1

## Before updating

Open the original app on the device and browser where you train. Open **••• → Export private backup**. Save the JSON somewhere private. Never put a personal backup or Apple Health export in your public repository.

## Use the app

- **Today** shows the current workout. Choose your readiness, then tap **Start workout**. Tap a weekday for a preview or a past log. During a workout, **Review log** opens an editable draft. Confirm minutes, effort, rounds and notes before saving.
- **Plan → Explore programs** lets you preview any week and expand a day to read its workout before starting. All eight programs run for 12 weeks. Switching back restores the original calendar and log for that program. The quick selector changes programs immediately. Day 1 is your selected start date. Start on a Monday for the original Monday-to-Sunday schedule. The availability checkboxes record your preference without automatically moving sessions.
- **Log** edits the planned slot for the selected date. Use **Add extra session** for a second workout. Search history by date, session, route, status or notes.
- **Progress** plots the last 28 recorded dates. Time totals completed and reduced workouts for the selected program. Gaps between measurements are unrecorded days. Body metrics are shared across programs. A same-day manual check-in takes priority over an imported watch reading.
- **Coach** explains the next suggested step and links to the weekly review. Review your plan before applying a change. Weekly consistency is based on training records and is not a medical assessment.
- **•••** opens settings. Change the profile or start date, export sessions, restore a JSON backup or import the extracted Apple Health export.xml. Import reads selected fields in chunks and keeps summary counts, latest values and up to 365 recorded dates for VO₂ max and resting HR. It does not create workouts or sync automatically.

New installations open directly to Day 1. Measurements are optional. An expired block shows **Start new block**. This keeps sessions and measurements, archives the old block’s weekly notes, decisions and badge dates in backups, and starts fresh weekly targets. Starting a new block on an already logged date reuses that date’s planned slot.

## The six new programs

| Program | Weekly schedule | What to track |
| --- | --- | --- |
| 5K Builder | Three run/walk days and one mobility day, with an optional measured 5K in week 12 | Distance and timed repeats |
| Strength Base | Two full-body sessions and two walks, building toward 5×5 on the main lifts | Sets, reps, weight and effort |
| Ruck Builder | Two walks, one strength day and one trail day. The first four weeks are unloaded. Added weight remains optional. | Pack weight, terrain and distance |
| Health + Longevity | Four walks and two strength days with supported balance work | Walking minutes and strength days |
| Conditioning | Two interval days on a bike, rower or walking route, plus strength and recovery | Rounds and effort on the same activity |
| Maintenance Mode | Two walks and two strength days with less volume every fourth week | Strength days and cardio minutes |

The schedules are app defaults. Adjust them to your current capacity. The timer is a guide, especially for lifting and the 5K route. Log actual work. The optional weekly adjustment can lighten one upcoming session. A red readiness check turns the day into rest.

General references for program design include the [NHS run/walk plan](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/), [American Heart Association strength guidance](https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/strength-and-resistance-training-exercise), [CDC activity guidelines](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html) and [Army load carriage guidance](https://safety.army.mil/Portals/0/Documents/MEDIA/KNOWLEDGE/Standard/August_2016.pdf#page=21). TrainFor uses its own weekly schedules, durations and pack limits.

## Update the existing GitHub Pages app

1. Unzip this release. In the existing mountain-beast-app repository, open the folder currently serving index.html. Keep the same GitHub Pages address.
2. Upload the contents together, including index.html, app.js, styles.css, sw.js, manifest.webmanifest, icon.svg, ridge.svg, icon-192.png, icon-512.png and apple-touch-icon.png. Keep them at the same level. The guide and checks folder are optional. No build or package installation is needed for the app.
3. After Pages deploys, open the existing app online and tap **Update now** if shown. Close and reopen it if necessary. Check **•••** for version 2.1.0. Verify history before removing a backup or uninstalling anything.
4. To try offline mode, open the site online once, wait for the service worker to activate, then reopen offline.

The app retains the original mountain-beast-v1 storage key. Browser data stays with the site and browser profile. A downloaded HTML file, another domain, or a separate Home Screen installation may have separate storage. Use **Restore backup** there to transfer your history. Restore replaces that copy’s data and clears active timers. Keep backups because clearing browser data can remove your logs.

## Verification

The included checks use synthetic data. For a local regression run, install Python Playwright and its Chromium browser, then run python3 checks/test.py from the extracted directory. The optional BROWSER environment variable can point to an installed Chromium executable. The tests serve the project on a temporary loopback port. No account or live data is needed.

