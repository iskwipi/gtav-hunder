# GTA V Enhanced Tracker

A personal 100% completion checklist for Grand Theft Auto V Enhanced (PC, 2025). Zero-build static site: plain HTML, CSS, and JavaScript with checklist data in plain JS files. No dependencies, no build step, no network requests after load.

## What it tracks

**Official 100% checklist** (the five in-game tracker categories):

| Category | Count | Notes |
|---|---|---|
| Story Missions | 66 | 65 per-save canonical missions + 1 ending slot; see "Mission count reconciliation" below |
| Strangers & Freaks | 20 | Franklin's required missions only (0.5% each) |
| Hobbies & Pastimes | 42 | 6 shooting-range categories, 12 flight school lessons, races, triathlons, 2 parachute groups, 4 singles |
| Random Events | 14 | any 14 of the 57+ events count |
| Miscellaneous | 173 weighted | 16 objectives; set-linked ones track partial progress (25/50 stunt jumps etc.) |

**Beyond 100%:** 12 collectible/challenge sets (363 units), the 77-achievement Enhanced PC set, gold-medal tracking (70 needed for Solid Gold, Baby!), and the assassination-investment money ladder with all 23 purchasable properties.

## Running it

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8763
# then open http://127.0.0.1:8763
```

A local server is preferred so localStorage persists under a stable origin. The site works offline after first load.

## Using the tracker

- **Plan first.** The Plan page (sidebar → Plan, or the dashboard banner on first visit) asks six decisions: the ending, the Jewel Store / Merryweather / Bureau Raid / Big Score approaches, and the goal scope (100% only vs everything). Recommended picks come from the sourced money-max strategy. Applying the plan filters every section to your route: the alternative heist setups and the two endings you did not pick disappear, and the official mission count adapts (66 for the recommended route, 65 with the Loud Jewel Store). The plan persists with your progress, travels inside JSON exports, and survives "Reset all progress" — clear it separately on the Plan page.
- **Checkboxes** mark items complete. For multi-part objectives (shooting range 6/6, stunt jumps 25/50), ticking the box completes the row's requirement; use the stepper for partial progress.
- **Medal buttons** (story and S&F rows) track gold medals separately from completion — gold state and completion state never mix.
- **Miscellaneous** rows linked to a collectible set update automatically from Collectibles. The "5 properties" row updates automatically from properties ticked in Money & Assets.
- **Filters**: character (F/M/T) and status (open/done) filters; the search box filters the current section only.
- **Progress** is saved to this browser's localStorage after every change. Use **Export JSON** to back up, **Import JSON** to restore, **Reset** to wipe.

## Data files

| File | Contents |
|---|---|
| `data/story.js` | 73 story rows: 70 flat wiki rows + 3 ending variants, with gold objectives, choice notes, IGN/wiki links |
| `data/snf.js` | 18 strands, 67 missions, 20 flagged required |
| `data/tracker.js` | hobbies (42 required of 61), random events (33 types + 3 Enhanced exclusives), 16 miscellaneous objectives |
| `data/collectibles.js` | 12 sets with unlock chains and guide links |
| `data/achievements.js` | all 77 Enhanced PC achievements (Steam schema), 6 flagged missable |
| `data/money.js` | 5 assassination stock plays, 3 story-driven stock moves (Vangelico, FlyUS, AuguryInsurance), 23 properties, money rules, BAWSAQ status |
| `data/resources.js` | Enhanced edition facts + 21 verified external links |

Every data file carries a `_meta.sources` array listing the pages each fact was extracted from (GTA wiki, IGN, PowerPyx, Rockstar Support, Steam, and others), all fetched on 2026-11-29. Update counts or tips by editing the data file and reloading; no build step.

## Researched verdicts baked into the data

- **BAWSAQ is permanently offline** (down since ~2014; Enhanced removed it from Social Club entirely). The money ladder is LCN-only: the Hotel, Multi Target, and Construction plays pay out; the Vice and Bus assassinations yield no stock profit on Enhanced PC.
- **Story missions move LCN stocks too**: Vangelico rebounds ~42.57% after Minor Turbulence (buy the post-Jewel Store dip), FlyUS rebounds ~100% after Meltdown (buy the post-Legal Trouble dip), and AuguryInsurance rises ~101.49% after The Third Way (invest all three protagonists before the finale).
- **The Big Score, Obvious approach** pays the maximum (~$41.66M vs ~$35.56M per protagonist) with Taliana Martinez + Karim Denz driving and cheap gunmen.
- **Heist crew from random events**: help the crooks in Getaway Driver to unlock Packie McReary (gunman); save the driver fast in Crash Rescue to unlock Taliana Martinez (driver).
- **Epsilon strand nets ~$2.1M** by betraying the cult at Unknowing the Truth; Maude's four bail bounties pay $40,000 if all are captured alive.
- **Cheats only temporarily disable achievements** (Rockstar Support: reload a save or restart to re-enable).
- **Enhanced-only content does not count toward 100%**: peyote plants, monkey mosaics, murder mystery, wildlife photography, stock car races are tracked under Beyond 100%.

## Mission count reconciliation

Rockstar's official figure is 69 story missions. The GTA wiki's flat list has 73 rows: 70 non-ending missions + 3 ending variants. Of the 70, one is the Blitz Play Intro briefing (no gameplay, excluded) and four are alternative heist-approach setups — one Jewel Store approach (Carbine Rifles), one Merryweather approach (Cargobob), and one Big Score approach (Stingers + Gauntlet for Subtle). A single save plays 65 canonical missions + one ending = 66. The site lists all 73 rows for completeness, marks alternatives with an "alternative approach" chip, and excludes briefing and alternative rows from the official checklist math. Ticking the rows you actually played is sufficient.

## Deployment (GitHub Pages)

```bash
gh repo create gtav-hunder --public --source=. --push
gh api repos/{owner}/gtav-hunder/pages -X POST -f "source[branch]=main" -f "source[path]=/"
```

Or enable Pages from the repo's Settings → Pages. The site needs no configuration — it is pure static files.

## Privacy

No analytics, no cookies, no external requests. Progress lives in localStorage under the site's origin; the JSON export is the portable copy.

Fan-made checklist. All game content and trademarks belong to Rockstar Games; guide text references belong to their publishers and are linked, not copied.
