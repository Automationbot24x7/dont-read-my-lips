# Don't Read My Lips | Game terms and privacy

**The browser version needs no camera, microphone, account or key.** The desktop version is a performance game for adults who choose to use their own webcam, microphone and Presage key. You can decline and leave.

## Before you play

Only use the desktop app if you are at least 18. Keep other people out of view and earshot. Use your own data only. The app asks you to read the notice, tick the age and consent box and select **Allow camera and mic** for each show. Recording mode has its own button that also names recording. A computer's existing device permissions do not skip this step.

The lamp check uses the camera and microphone before a measurement session begins. Choose **Back** to stop during setup. During a performance use **Pause → Leave the stage** or close the window. An interval alone leaves the devices active. An active SDK session can still use credits during a pause. In a recovery interval the microphone may stay on while the camera is restarted.

## What stays with you

| Item | Use and retention | How to remove it |
| --- | --- | --- |
| Camera picture | The camera supplies frames to the local engine. The game shows a puppet and, on request, dots. The app does not record or upload camera pictures. | Frames are transient. Back, leaving or closing stops capture. |
| Voice, face points, expressions, readings and transcript | By default the game works in memory. It uses the mic to drive Viv, checks lip movement, animates the cast, chooses lines and makes a review. The separate SDK processing below also applies. | The game releases its session state on exit. Dismiss the results to remove the on-screen review. Close the app to end any remaining in-memory processing. |
| Preferences and scores | Electron's local user data contains `show.json`. It can store a speaker label and headphone preference, best score, completion status, estimated credits and, if requested, lip calibration and pitch settings. | Use **Settings → Wipe saved settings**. These files otherwise remain between launches. |
| Presage key | An entered key is held for the running app and saved as `presage-key` with Electron system encryption when available. On Windows this uses the operating system account. No shared key is shipped. | Wipe saved settings. Separately remove any `SMARTSPECTRA_API_KEY` or `PRESAGE_KEY_FILE` you configured. Revoke a key at Presage if needed. |
| Speech model | The app can fetch the speech model and configuration from Hugging Face and its file hosts at the title. The hosts receive normal network details such as IP address and file requests. The speech recognizer runs locally. No voice is sent to the model host. | The model can stay in Chromium's cache until evicted. With the app closed, remove its dedicated cache or application data if desired. Removing all app data also removes preferences. |
| Optional exports | **Save the front page** writes a PNG wherever you choose. Recordings are described below. The app does not automatically publish either one. | Delete files and any backups you made. Wiping settings leaves exports in place. |

On Windows the app uses Electron's per-user data directory under `%APPDATA%`, normally a folder named `Don't Read My Lips`. The in-game wipe targets this game's files. Do not remove a shared Electron profile.

## What SmartSpectra sends

The game uses the [Presage SmartSpectra Node SDK](https://presagetech.com/docs/smartspectra-sdk/nodejs). Its [SDK privacy policy, section B](https://presagetech.com/legal/privacy-policy#b) describes US processing and the following distinctions.

* **Local inputs.** Presage says the SDK does not collect camera pictures, video, audio, facial landmark positions or other face data. The game does not send it the microphone stream or the crowd transcript.
* **Authentication and operations.** The SDK communicates with Presage for authentication, model delivery and usage. This can include app credentials, attestation, hashed device IDs, SDK version, IP address, session and batch identifiers, timings and counts.
* **Automatic AI Insights.** When measurements are available, the SDK automatically sends derived measurements such as pulse and breathing rate, session information and a built-in prompt to Presage. Its policy also describes heart rate variability, which this game does not request. Presage passes measurements and prompt text to its AI provider as described in section B7. The game supplies no custom prompt, makes no on-demand AI request, does not display the returned analysis and never uses it to decide the game. This automatic SDK processing cannot currently be switched off. See [how automatic Insights work](https://presagetech.com/docs/smartspectra-sdk/llm-insights).
* **Optional diagnostics.** The constructor explicitly sets `enableTelemetry: false`. This turns off the [optional SDK telemetry](https://presagetech.com/docs/smartspectra-sdk/telemetry-and-privacy). Authentication, model delivery, usage and automatic Insights remain separate.

**Retention at Presage.** The SDK policy describes keeping Insights requests and responses during the developer account's lifetime and deleting them within 60 days of account closure. Account and authentication records have related limits. Usage records and logs can remain for up to 365 days, security and audit records up to seven years, and backups up to 90 days. Legal, billing and other stated exceptions apply. De-identified or aggregate information may persist. The AI provider's limited retention is described in the policy. For access or deletion requests contact [Presage support](mailto:support@presagetech.com). Local deletion cannot remove service-side records.

## If you explicitly choose to record

`--keep` saves a timestamped folder under `_shows/` or your chosen output path. The files can contain original microphone clips, SDK packets, timestamps, face coordinates, pose and expression data, pulse and breathing measurements, transcripts, scoring, settings and operating notes. A partial show can also leave files. `--keep --screen` additionally records the game window and game audio. Neither mode records the camera picture. The files remain until you delete them. Keep the folder private.

The film export is for use on the same computer and includes coordinates. Browser exports contain reduced puppet motion, lip readings, timing, script and verdicts, any included pulse values, and pitch-shifted voices. **Pitch changes and dots do not guarantee anonymity.** Listen, inspect every file and get permission before publishing. Once public, other people can copy a file.

## Browser audience and demo

The hosted replay serves a selected performance, with altered voices, from static files. No visitor measurement session runs. It uses browser local storage under `dont-read-my-lips` to remember the best audience score. Open the camera-off notice on the title and choose **Clear my score** or clear site data in the browser. The film page has no account, game analytics or tracking scripts. The host receives ordinary web requests and may log IP addresses under [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Downloads and browser caches are managed by the viewer.

## Game terms

These game terms govern the game. The author is responsible for it. Direct game questions, requests or removal concerns to the [author on DEV](https://dev.to/reconscribe). Do not include any measurements or credentials in a public issue.

This is entertainment only. Do not use it to diagnose or treat any condition, make medical decisions, monitor other people or process protected health information. Do not reverse engineer Presage technology. To the fullest extent permitted by law, all warranties and liability relating to Presage technology are disclaimed on Presage's behalf. Presage's [terms for its own services and SDK](https://presagetech.com/legal/terms-of-service) apply separately. The [licence for the original game code](LICENSE) grants no rights to proprietary Presage technology, trademarks or a performer's personal data.
