# Accessibility in LiftAgain

The sliders button in the header has the accessible name **Training preferences**. It opens **Preferences**. On narrow screens, **Home**, **Plans**, **Dates**, **Stats** and **Log** correspond to Overview, Programs, Calendar, Progress and History.

## Adjust the display

- Under **Appearance**, choose **Light**, **Dark** or **System** and turn on **Larger text** if needed. These display choices apply to the current browser.
- Turn on **Reduce motion** to limit animation. LiftAgain also respects the device’s reduced motion preference.
- To simplify Overview, uncheck **Show weekly overview** or move **Recent sessions** above or below the plan. **Hidden** removes that list from Overview. Saved workouts remain in History.

## Use a keyboard

| Goal | Keys or control |
| --- | --- |
| Reach the main content | Use **Tab** to reach **Skip to content**, then press **Enter**. |
| Move between controls | Use **Tab** to move forward and **Shift + Tab** to go back. |
| Enter a set | In the weight field, **Enter** moves to repetitions. **Up** and **Down** adjust the active number field. Check both values before activating **Log set**. |
| Correct a set | Select the completed set, correct the value and choose **Update set**. |
| Pick a date in Calendar | Focus a day. **Left** and **Right** move one day, **Up** and **Down** move one week, **Home** and **End** select Monday and Sunday, and **Page Up** and **Page Down** change months. |

The set entry dialog includes a status message such as “Set 1 saved, 70 lb for 10 reps.” If the message indicates a draft or a failed save, **[preserve the open tab](RECOVERY.md#preserve-an-open-draft)**. The rest countdown is silent.

## What was checked in v33

Windows Chrome and Edge completed a keyboard-only workout with forced colors and increased contrast, including correcting invalid input, pausing, finishing and returning focus from History. Windows UI Automation read control names and saved status text. The device suite also checked selected accessibility rules and horizontal overflow. These checks cover part of the experience.

Spoken output and real phone interaction still need verification with VoiceOver on iPhone and TalkBack on Android. **[Review the evidence](../CHANGELOG.md#device-testing)** or **[follow the phone checklist](../ROADMAP.md#phone-checks)**.

## Report a barrier

Describe the view, the action you expected, where focus moved, and any message you heard or could not reach. Include the device, browser and assistive technology. **[Use fictional workout details](USING.md#get-help)** so personal training records stay private.
