# Back up and recover a LiftAgain journal

**If a save is missing, keep the original tab open.** Leave site data and the original browser profile intact. Avoid starting sync, replacing files or logging the same workout again while you investigate. If you see someone else’s records, stop immediately. Do not inspect, export or share them. Follow the **[private reporting instructions](../SECURITY.md#private-reporting)**.

| What happened? | Start here |
| --- | --- |
| The workout is waiting to save or another tab changed it | **[Preserve the open draft](#preserve-an-open-draft)** |
| The journal looks empty or will not open | **[Check the original copy](#if-the-journal-is-locked)** |
| One workout was deleted or overwritten | **[Recover one workout](#recover-one-workout)** |
| You are changing devices or browsers | **[Back up both files](#back-up-both-files)**, then **[move to another device](#move-to-another-device)** |
| A file fails verification or the calendar is missing | **[Check the files](#if-a-file-is-rejected)** |

## Preserve an open draft

- **Workout waiting to save** or **Changes have not been saved to this device.** Keep the tab open. Check available device space and that the browser can store site data. Free space elsewhere if needed. Choose **Retry save**. After finishing, check that History contains one copy with the expected sets.
- **Another tab changed this journal.** Choose **Download my copy** in the tab with unsaved edits. Confirm the download exists before choosing **Use latest version**. Compare your saved copy with the latest journal before deciding what to recover.

## If the journal is locked

1. Check that you opened the original browser profile, site and app window. A home-screen installation can have separate storage. If another tab still has unsaved work, keep it open.
2. For **Journal locked**, reconnect, check that the browser allows site storage and choose **Reopen journal**. A signed-in journal needs a connection at this point. LiftAgain keeps an unverified copy locked to avoid starting a replacement.
3. If the journal opens, confirm the workouts belong to you. Check **History → Find workouts** by date and look for a paused session on **Overview**. A draft may still be waiting for **Finish workout → Save workout**.
4. If records remain unavailable, leave the original profile intact. Inspect any known good backup in a separate browser profile with no existing workouts. If the browser has discarded local data, unsynced edits absent from every backup may be unrecoverable.

## Back up both files

Open the sliders button for **Preferences** in a healthy journal. Download both files before changing browsers, installing a separate copy or clearing site data.

| In Preferences | What to keep |
| --- | --- |
| **Journal backup → Download backup** | A dated journal JSON file with workouts, unfinished sessions, custom programs, notes and journal settings. |
| **Planner backup → Download planner** | A separate planner JSON file with schedules, reminders, imported activities, favorites and the pinned program. |

Check that both downloads completed. Keep the pair together in private storage. Anyone with the files can read them. An exported spreadsheet or progress report cannot restore an entire journal.

## Move to another device

**Replacement overwrites the selected data on the destination.** Prefer an empty profile. If the destination has its own records, back them up separately first. Use the individual recovery option below if you only want to add or correct one entry.

1. Transfer the two saved files privately. Open **[LiftAgain](https://liftagain.app/)** in the destination browser or installed app.
2. Open **Preferences → Journal backup → Restore from file**. Choose the journal JSON. Check the backup date, **History entries**, **Unfinished** and **Notes**. Expand **Backup contents** to check dates, sets and custom programs.
3. If the preview matches, choose **Replace journal** and keep the tab open until **Journal restored** appears. Large restores can take several minutes. Unfinished workouts reopen paused.
4. Open **Preferences → Planner backup → Restore planner**. Choose the matching planner JSON and check the planned sessions, activities and favorites. If it lists missing workouts, cancel and check the custom programs in the journal first. Otherwise choose **Replace planner**.
5. Compare one recent workout’s weights and reps with the original. Check a note or paused workout if available, then check the next scheduled date and the pinned program. Reopen the destination and verify the records again. Keep the original and both files until the checks pass.

## Recover one workout

For an accidental deletion, use **History → Deleted → Restore workout** in the original browser. This list covers the most recent 50 deletions for up to 30 days or until journal replacement.

For a saved journal file, first **[back up the current copy](#back-up-both-files)**. Then follow these steps.

1. Open **Preferences → Journal backup → Restore from file**. Select the known good file and choose **Compare or recover individual items**.
2. Under **Recover one item**, choose **Whole workout**. Filter by name or date and select the correct **Backup entry**. You can also recover just the exercise results or a note when available.
3. Compare **On this device** with **From backup**. **Restore selected item** adds or replaces the selected item. If sync is on, the change can reach other devices. Verify the result in History.

If the host provides a signed-in journal and you previously synced changes, **Preferences → Cloud backups → Browse backups** may offer copies for up to 30 days. Select a date, open the workout and review its sets before choosing **Restore workout**. The planner remains local.

## If a file is rejected

- **Checksum mismatch or invalid backup.** Use an unmodified copy of the correct file. Journal and planner files have separate restore controls. Avoid editing the file or repeatedly importing the same rejected copy.
- **Planner data is damaged.** Use **Download recovery copy** and verify the file was saved. This preserves the damaged text for repair and cannot be imported directly. To use a verified planner backup, choose **Restore planner**, save the recovery copy when prompted and confirm **I saved the recovery copy** before replacing the planner.
- **Planned sessions refer to missing workouts.** Restore the matching custom programs from the journal first. Reminders for missing workouts remain paused.

[Troubleshooting](TROUBLESHOOTING.md) · [User guide](USING.md)
