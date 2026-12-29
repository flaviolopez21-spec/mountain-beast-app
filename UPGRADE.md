# TrainFor 2.0

## Before updating

Open the original app on the device and browser where you train. Open **••• → Export private backup**. Save the JSON somewhere private. Never put a personal backup or Apple Health export in your public repository.

## Use the app

- **Today** shows the current workout. Choose your readiness, then tap **Start workout**. Tap a weekday for a preview or a past log. During a workout, **Review log** opens an editable draft. Confirm minutes, effort, rounds and notes before saving.
- **Plan** lets you choose between VO₂ Max Rebuild and Cardio + Hiking. Both run for 12 weeks. Day 1 is your selected start date. Start on a Monday for the original Monday-to-Sunday schedule. The availability checkboxes record your preference without automatically moving sessions.
- **Log** edits the planned slot for the selected date. Use **Add extra session** for a second workout. Search history by date, session, route, status or notes.
- **Progress** plots the last 28 recorded dates. Time totals completed and reduced workouts for the selected program. Gaps between measurements are unrecorded days. Body metrics are shared across programs. A same-day manual check-in takes priority over an imported watch reading.
- **Coach** explains the next suggested step and links to the weekly review. Review your plan before applying a change. Weekly consistency is based on training records and is not a medical assessment.
- **•••** opens settings. Change the profile or start date, export sessions, restore a JSON backup or import the extracted Apple Health export.xml. Import reads selected fields in chunks and keeps summary counts, latest values and up to 365 recorded dates for VO₂ max and resting HR. It does not create workouts or sync automatically.

New installations open directly to Day 1. Measurements are optional. An expired block shows **Start new block**. This keeps sessions and measurements, archives the old block’s weekly notes, decisions and badge dates in backups, and starts fresh weekly targets. Starting a new block on an already logged date reuses that date’s planned slot.

## Update the existing GitHub Pages app

1. Unzip this release. In the existing mountain-beast-app repository, open the folder currently serving index.html. Keep the same GitHub Pages address.
2. Upload the contents together, including index.html, app.js, styles.css, sw.js, manifest.webmanifest, icon.svg, ridge.svg, icon-192.png, icon-512.png and apple-touch-icon.png. Keep them at the same level. The guide and checks folder are optional. No build or package installation is needed for the app.
3. After Pages deploys, open the existing app online and tap **Update now** if shown. Close and reopen it if necessary. Check **•••** for version 2.0.0. Verify history before removing a backup or uninstalling anything.
4. To try offline mode, open the site online once, wait for the service worker to activate, then reopen offline.

The app retains the original mountain-beast-v1 storage key. Browser data stays with the site and browser profile. A downloaded HTML file, another domain, or a separate Home Screen installation may have separate storage. Use **Restore backup** there to transfer your history. Restore replaces that copy’s data and clears active timers. Keep backups because clearing browser data can remove your logs.

## Verification

The included checks use synthetic data. For a local regression run, install Python Playwright and its Chromium browser, then run python3 checks/test.py from the extracted directory. The optional BROWSER environment variable can point to an installed Chromium executable. The tests serve the project on a temporary loopback port. No account or live data is needed.

