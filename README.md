<h1 align="center"><img src="docs/brand/banner.svg" width="100%" alt="LiftAgain"></h1>

<p align="center">
  <strong>See what you lifted last time while you log today’s sets.</strong><br>
  LiftAgain is a strength training journal that runs in your browser. No account required.
</p>

<p align="center">
  <strong><a href="https://liftagain.app/about#demo">Try three sample sets</a></strong> ·
  <a href="https://liftagain.app/">Open LiftAgain</a> ·
  <a href="docs/GALLERY.md">Screenshots</a> ·
  <a href="docs/USING.md">User guide</a>
</p>

<p align="center">
  <a href="ENGINEERING.md">Engineering case study</a> ·
  <a href="examples/README.md">JavaScript examples</a> ·
  <a href="ENGINEERING.md#what-the-tests-established">Test results</a>
</p>

## From one workout to the next

When you repeat an exercise, **Use set** fills in the weight and reps from your last workout. If you pressed 65 lb last week and want to try 70 lb today, adjust the weight and log the set. LiftAgain keeps the original record for comparison.

<p align="center">
  <a href="docs/screens/workout.png"><img src="docs/screens/workout.png" width="300" alt="Chest press log with the first set saved at 70 lb for 10 reps. The second set is ready, with last week’s second set beside the controls."></a>
  <a href="docs/screens/progress.png"><img src="docs/screens/progress.png" width="300" alt="Strength chart with seven chest press workouts and a personal best of 70 lb for 10 reps."></a>
</p>

The strength chart shows a **5 lb increase** in the heaviest set across the last two workouts. These examples use fictional training records.

[First workout](#your-first-workout) · [Features](#what-you-can-do) · [Dark mode](docs/GALLERY.md#train) · [Desktop layout](docs/GALLERY.md#desktop) · [Recovery](docs/RECOVERY.md)

## How LiftAgain works

A lifter can start entering the next set while the last one saves. The app confirms the save only after the local write succeeds. If two tabs edit the same journal, a revision check prevents the older copy from overwriting newer work.

| Explore the project | What you can check |
| --- | --- |
| [Architecture and trade-offs](ENGINEERING.md#from-a-set-to-a-strength-chart) | Follow a set from the JavaScript form through an IndexedDB transaction to the strength chart. |
| [Run five tests](examples/README.md) | Reproduce the demo’s 1,880 lb total and find the heaviest set with Node.js. No dependencies required. |
| [Browser testing](ENGINEERING.md#what-the-tests-established) | Review a three-hour run with 180 synthetic workouts, 19 matching checkpoints and a separate WebKit recovery issue. |

The examples run independently. The full application source is private.

## Your first workout

**[Try three sets of cable rows](https://liftagain.app/about#demo)** before saving anything. Change the weight and reps between sets or use the suggested numbers. Reloading resets the sample. It has no access to your journal.

<details>
<summary>Watch the three-set demo or read the steps</summary>

<p align="center">
  <img src="docs/screens/demo.gif" width="429" alt="Recording three sample sets of cable rows. The steps and result follow.">
</p>

Log **70 lb × 10**, **80 lb × 8** and **90 lb × 6**. The sample adds 700, 640 and 540 lb to show **1,880 lb total volume**. Use **Reset** to try different numbers.

</details>

1. **[Open the journal](https://liftagain.app/)**, choose a program and select **Start workout**.
2. Enter the weight lifted and the reps you completed. For bodyweight movements, enter only the added weight, or zero. Select **Log set**. You can select a saved set to correct it.
3. Select **Finish workout**, review your sets and choose **Save workout**.
4. Open **History** to check the session or **Progress → Strength trend** to follow a lift. On narrow screens these tabs are **Log** and **Stats**.

## What you can do

- **[Plan a routine](docs/USING.md#build-a-routine).** Choose a built-in program, start with a template or build a workout around your equipment.
- **[Train at your own pace](docs/USING.md#while-training).** Pair exercises, time your rest and return to a paused session without losing your place.
- **[Schedule workouts](docs/USING.md#plan-and-review-a-month).** Repeat sessions weekly for up to 12 weeks and export dates to your calendar.
- **[Measure progress](docs/USING.md#find-history-and-measure-progress).** Set goals, compare sessions and review records, weekly training volume and muscle groups.
- **[Take your records with you](docs/USING.md#exchange-reviewed-files).** Export a spreadsheet, send a program to a coach or bring in activity summaries from a watch file.

<details>
<summary>Full feature directory</summary>

| Area | Tools |
| --- | --- |
| Programs | 4-Day Cable + Machine, Upper / Lower Strength, Dumbbell Full Body, custom programs, templates, favorites and pinned routines |
| Exercise selection | Search by muscle or equipment, review recent movements, replace exercises in a new copy and reorder a session |
| Set details | Pounds or kilograms, warm-ups, working sets, drop sets, supersets, notes, perceived effort (RPE) and reps in reserve (RIR) |
| During a workout | Previous sets, repeat and undo, skip a set, rest countdown, pause and resume |
| History | Filter, compare, correct, backdate and recover recently deleted workouts |
| Progress | Personal records, estimated maximums, load and rep goals, progression rules, 7-, 14- and 28-day comparisons and milestone images |
| Calendar | Recurring sessions, local suggestions when enough history exists, calendar files, reminders while visible and a printable monthly review |
| File exchange | Program files, coach reports, CSV import, spreadsheet and JSON exports, TCX activity summaries |
| Preferences | Light and dark themes, larger text, reduced motion, offline access, storage checks and separate journal and planner backups |

</details>

## Installation, offline use and backups

Use LiftAgain in your browser or choose **Preferences → Install LiftAgain** when available. For offline training, select **Enable offline access** while connected and wait for confirmation.

**Your browser profile holds your journal.** Anyone using that profile can see a browser-only journal. Changing browsers or clearing site data can leave you with an empty journal. Only hosts that already identify a signed-in visitor can offer optional journal sync. Those journals need a connection to reopen. The planner always stays local.

Before switching devices, save **both files** from Preferences using **Download backup** and **Download planner**. Keep them private. Restore the journal first, then the planner.

**[Backup and recovery](docs/RECOVERY.md)** · **[Device compatibility](docs/COMPATIBILITY.md)** · **[Accessibility](docs/ACCESSIBILITY.md)**

## Help and common questions

**[Frequently asked questions](docs/FAQ.md)** · **[Troubleshooting](docs/TROUBLESHOOTING.md)** · **[User guide](docs/USING.md)**

If records are missing, keep the original tab and browser data intact. **[Follow the recovery steps](docs/RECOVERY.md)** before importing anything. Keep personal records out of GitHub issues. **[Reporting guidance](SECURITY.md)** explains what to record and which details to leave out.

## Project information

[Release notes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Device testing](docs/COMPATIBILITY.md)

**GitHub contact** · [@romeroian909](https://github.com/romeroian909) maintains LiftAgain. To suggest a correction to the guide or examples, [open a pull request](https://github.com/romeroian909/LiftAgain/compare) and mention @romeroian909. Pull requests are public. Use fictional data and keep private reports, screenshots of personal records and backups out of GitHub. [Read the reporting guidance](SECURITY.md).

**Ownership** · © 2026 LiftAgain. All rights reserved. This repository publishes the product guide and standalone examples. The application source remains private. No open-source license is granted here.
