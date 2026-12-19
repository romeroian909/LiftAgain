# How LiftAgain saves a workout

[Try the sample](https://liftagain.app/about#demo) · [Run the examples](examples/README.md) · [Test results](#what-the-tests-established) · [User guide](docs/USING.md)

A lifter taps **Log set** at 70 lb for 10 reps. The gym loses reception, the phone locks and the lifter comes back a minute later. What does **Saved** mean?

In LiftAgain, the browser has confirmed a local write. The lifter can start entering the next set while the write finishes. If the write fails, the app must keep the draft visible and avoid confirming the save. A local save alone says nothing about a second device.

## From a set to a strength chart

```mermaid
flowchart TD
    Form["Log set"] --> Queue["Validate and queue the draft"]
    Queue --> DB[("IndexedDB journal")]
    DB --> Receipt["Confirm the local save"]
    Finish["Finish workout"] --> Transaction["Check revision and save history with session state"]
    Transaction --> DB
    DB --> Chart["History and strength trends"]
    DB <--> Sync["Optional journal sync"]
    Planner["Calendar and reminders"] --> Local[("Separate browser storage")]
```

**One tab.** A queue orders successive writes so a slow save cannot finish after a newer one and overwrite it.

**Two tabs.** Suppose both tabs load revision 12. Tab A finishes a workout and commits revision 13. Tab B still has revision 12. The database checks the journal identity and revision inside the write transaction and rejects the stale change. A queue in one tab cannot catch this conflict by itself.

**One finish.** The history entry and the transition out of the active workout share a transaction. If the transaction fails, neither change takes effect. Retrying uses the same workout ID. The strength chart reads the saved history.

## Design trade-offs

| Decision | What the lifter gains | Cost or limit |
| --- | --- | --- |
| Save in the browser first | Log sets without waiting for a server | Clearing site data can erase unsynced records. [Back up both files](docs/RECOVERY.md#back-up-both-files) before switching devices. |
| Keep previous program versions | Editing a routine preserves the meaning of older exercise entries | Longer journals retain more program data. |
| Store the planner separately | Calendar changes can ship independently of journal sync | Moving devices requires restoring the journal first and the planner second. |
| Stop if the original journal cannot be verified | A temporary read failure cannot silently start a replacement journal during recovery | The user can remain locked out while the original records are unavailable. |

## Technology choices

- **JavaScript, HTML and CSS** handle set entry, history and responsive charts. The [sample workout](https://liftagain.app/about#demo) runs in memory on a separate page and resets on reload.
- **IndexedDB** stores the journal. A **service worker** caches the application for offline reopening after setup. A browser-only journal can reopen offline. A signed-in journal needs a connection to reopen.
- **A server worker** serves the application and handles optional sync where the host identifies a signed-in visitor. A background browser worker prepares snapshots and validates backup files.
- **Node.js and esbuild** build the app. **Playwright** exercises browser workflows. **GitHub Actions** runs automated checks on changes.

## What the tests established

These are recorded **v33** results using synthetic data. Each test answers a different question.

| Question | Method | Result |
| --- | --- | --- |
| Do saves stay consistent over time? | Run 180 one-set workouts over three hours. Compare local and test-server records, then reload. | All 19 checkpoints matched. The final reload preserved workout IDs, order, weights and reps. The run recorded zero page errors. |
| Can a network interruption hide the journal? | Interrupt connections during offline recovery in Linux WebKit, with connection reuse enabled and explicit connection resets. | 19 of 24 trials recovered the original journal. In the other five, the app blocked a blank replacement but could not verify the original records. |
| What works on small screens? | Exercise the workflow in emulated iPhone and Pixel layouts, including offline restart and backup transfer. | The emulated checks passed. Physical iPhone and Android testing, including VoiceOver and TalkBack, remains open. |

The five incomplete recoveries do not establish permanent data loss. They show why the app treats a failed lookup differently from a confirmed first visit. See the [release record](CHANGELOG.md), [device coverage](docs/COMPATIBILITY.md) and [recovery instructions](docs/RECOVERY.md).

## Reproduce a calculation

In the [demo](https://liftagain.app/about#demo), accept all three suggested sets. The 70 lb set contributes the most volume at 700 lb, while the 90 lb set is the heaviest. Together the three sets total **1,880 lb**.

Run the [standalone JavaScript examples](examples/lifting.mjs) with Node.js 22 or newer from the root of this repository.

```sh
node --test examples/lifting.test.mjs
```

The [tests](examples/lifting.test.mjs) cover the sample, empty history, added weight, ties and invalid entries. These small examples illustrate the calculations independently of the private application. They do not run the browser or endurance suites.
