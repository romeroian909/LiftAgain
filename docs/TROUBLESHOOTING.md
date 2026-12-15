# Troubleshooting LiftAgain

**Missing records, unsaved edits or a locked journal?** Keep the original tab open, preserve browser data and start with **[journal recovery](RECOVERY.md)**. If someone else’s information appears, stop and follow **[private reporting](../SECURITY.md#private-reporting)**.

## Offline access

Use the sliders button to open **Preferences → Offline access** while connected. Check the message before leaving Wi-Fi.

| What you see | What to do |
| --- | --- |
| **Enable offline access** | Select it on your own device and wait until the app says it is ready. |
| **Ready to open offline in this browser** | Use the same browser profile when offline. |
| **Ready for offline logging in an open session** | Keep the signed-in session open. Reconnect before reopening the journal. |
| **Repair offline access** | Reconnect and choose the repair option before closing the tab. Wait for the ready message. |
| **This browser can’t save the app for offline use** | Keep the current tab open. **[Back up your files](RECOVERY.md#back-up-both-files)** before trying another browser. |

## Installation

If **Preferences → Install LiftAgain** has no **Install app** button, look for an install option in the browser menu. You can keep using LiftAgain in a regular tab. Installation and offline access are separate settings.

If the installed app opens empty, return to the original browser and verify your records. The installed copy may have separate storage. **[Transfer both backups](RECOVERY.md#move-to-another-device)** before training in the new copy.

## Storage warnings

When **Browser storage is almost full** appears, **[download both backup files](RECOVERY.md#back-up-both-files)** before freeing space. **Preferences → Device storage** shows an estimate where supported. **Request persistent storage** can ask the browser to retain local data when space runs low. Clearing site data can still remove it.

## Calendar reminders

The in-app reminder needs an open, visible journal. For alerts after closing it, save a future workout with a reminder, then choose **Add to your calendar → Download calendar file (.ics)**. Import the file in your calendar app and verify the date, local time and alert. Update or remove imported events separately when your plans change.

If the calendar only shows history, check **Preferences → Planner backup**. For a damaged planner, **[save the recovery copy](RECOVERY.md#if-a-file-is-rejected)** before replacing anything.

## CSV import

Open **Preferences → Import and export → Import CSV → Download example CSV**. Compare your file with the example before importing. This fictional row uses a built-in exercise.

| Column | Example value |
| --- | --- |
| Date | 2025-01-05 |
| Workout | Upper A |
| Exercise | Barbell Bench Press |
| Weight | 80 |
| Reps | 8 |
| Minutes | 30 |

- Use one row per set and dates in `YYYY-MM-DD` format. Match the workout and exercise names in your programs. Include the **Program** column when names overlap.
- **Weight** defaults to pounds. For kilograms, replace the column heading with **Weight (kg)**. Keep only one weight column.
- If you trained twice on the same day, use a different **Workout ID** for each session and repeat that ID on all its rows.
- Check the preview for skipped workouts. LiftAgain skips records that already match by ID or details. Add only the workouts you want, then check **History**.

For a complete LiftAgain backup, use **[Restore from file](RECOVERY.md#move-to-another-device)** instead of CSV import.

## Progress looks different from the log

Check the selected exercise and weight unit. A warm-up can appear in history without contributing to training volume or personal records. Volume uses external weight multiplied by reps. For bodyweight movements, only added weight contributes to that calculation.

For help with a repeatable interface issue, **[prepare a report with fictional steps](USING.md#get-help)**.
