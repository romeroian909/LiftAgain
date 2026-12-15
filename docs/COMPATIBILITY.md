# Browser and device compatibility

These results describe **[LiftAgain v33](../CHANGELOG.md)**, released December 14, 2026. The tests used fictional records. The versions below identify the builds tested. Minimum browser versions remain undetermined.

## Test coverage

| Environment | What the test established |
| --- | --- |
| Windows, installed Chrome 159 and Edge 159 | Workout entry, draft recovery, offline restart, calendar export, file restore between browsers and keyboard-only completion passed. |
| Desktop Chromium, Firefox, WebKit and Edge | Five screen widths from 320 to 1,440 CSS pixels passed the layout checks. The suite also checked dark mode, larger text, a draft after reload and saved history. |
| Emulated iPhone 15 using WebKit 26.5 | Portrait and landscape interaction, touch input, an offline restart and backup transfer passed in the emulator. |
| Emulated Pixel 7 using Chromium 151 | The same emulated exercises passed, including transfer back to the WebKit profile. |
| iPhone with Safari | **Pending.** Browser, home-screen launch, recovery and VoiceOver still need physical testing. |
| Android phone with Chrome | **Pending.** Browser, installed launch, recovery and TalkBack still need physical testing. |

The **[device test record](../CHANGELOG.md#device-testing)** identifies the builds and measured results. Real phone keyboards, screen locking, network changes and calendar notification delivery remain unverified. See the **[phone checklist](../ROADMAP.md#phone-checks)** and **[accessibility guide](ACCESSIBILITY.md)**.

## Offline and recovery limits

To prepare for a gym with limited reception, enable **Preferences → Offline access** while online. Confirm readiness in the same browser or installed copy you plan to use. A browser-only journal can reopen offline after setup. A signed-in journal requires a connection to reopen. **[Troubleshoot offline access](TROUBLESHOOTING.md#offline-access)**.

In a **[Linux WebKit test](../CHANGELOG.md#recovery-limits)** with forced network resets on pooled connections, 19 of 24 trials passed. In the remaining cases the app kept the journal locked when the browser could not verify the original records. The other three interruption tests passed 24 of 24 trials each. These results do not establish how iPhone Safari behaves.

If the app cannot reopen your journal, preserve the original profile and **[follow the recovery steps](RECOVERY.md#if-the-journal-is-locked)**. Switching browsers or opening a new installed copy can start a separate journal. **[Keep both backup files](RECOVERY.md#back-up-both-files)** before moving.

## Open checks

[Physical devices and spoken feedback](../ROADMAP.md#phone-checks) · [WebKit recovery](../ROADMAP.md#offline-recovery) · [Pilot decision](../ROADMAP.md#next-decision)
