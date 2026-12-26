# Don't Read My Lips

**Make the puppet talk. Keep your own lips still.** A webcam, a microphone and a very observant woman with a bag of tomatoes.

[Watch the demo with captions](https://automationbot24x7.github.io/dont-read-my-lips/demo/) · [Play in your browser](https://automationbot24x7.github.io/dont-read-my-lips/) · [Jump to the live SDK code](src/signals/live.js) · [Privacy and terms](PRIVACY.md)

![Chip, Viv and Mrs Pike in a little theatre](web/cover.jpg)

You play Chip, a wooden ventriloquist. His puppet Viv borrows your voice. The audience listens to her, but Mrs Pike watches you through opera glasses. Give yourself away in the middle of a word and Viv goes limp. Three tomatoes bring out the hook. Survive ten lines and the next morning's paper prints the review.

## Which version should I try?

| | Desktop game | Browser game |
| --- | --- | --- |
| Your part | Perform as Chip and Viv | Catch the performer as Mrs Pike |
| Input | Your own webcam and microphone | Space, click or tap |
| SmartSpectra | Runs live in Electron | Plays back a recorded performance |
| Needs | Windows x64, WebGL, internet, your own key and credits, age 18+ | Recent WebGL browser in landscape, no key or permissions |

The **desktop app** is the live contest entry. The [film](https://automationbot24x7.github.io/dont-read-my-lips/demo/) includes an original desktop screen capture and a replay rendered from a real show. The [hosted audience game](https://automationbot24x7.github.io/dont-read-my-lips/) uses that show. For local testing the repository ships a **clearly labelled simulated player** with a computer voice. The original microphone recordings and face coordinates stay out of the repository.

## Run the live game

1. Use [Node.js](https://nodejs.org/) 22.12 or newer with npm. The tested platform is Windows 11 x64. Use a local drive with several GB free for dependencies, caches and Electron.
2. Sign in to the [Presage developer portal](https://physiology.presagetech.com) and get your own SmartSpectra API key. Check that you have scanning credit. No game account or shared test login is needed.
3. In a terminal run the following. You can also download the repository ZIP and run the last two commands in the extracted folder.

```sh
git clone --single-branch --branch main https://github.com/Automationbot24x7/dont-read-my-lips.git
cd dont-read-my-lips
npm ci
npm start
```

The single-branch download skips the film files on the separate website branch. Electron can download its binary on the first start. The first opening of the theatre also downloads a speech model for the crowd. The title can appear before the model finishes. If the speech model is unavailable, the visual lip test still works.

4. Click **Take the stage**. Paste the key in the password field or supply it with `SMARTSPECTRA_API_KEY` in your environment. An environment key overrides a saved key. Keep keys out of the source and out of command arguments.
5. Read the notice and expand **Game terms, storage and deletion**. Only continue if you are 18 or older, alone and comfortable with the camera, microphone and automatic measurement sharing. Tick the agreement and select **Allow camera and mic**. Back declines.
6. Face a soft light, keep your shoulders in view and pause heavy programs. If the meter stays dark, move a lamp in front of you. The camera check precedes the SDK session. Check the headphone setting if the game guesses wrong. Wired headphones give the quickest feedback. With speakers, Viv repeats successful lines after you to reduce feedback.

### A quick check for judges

* In the dressing room, turn your head and blink. Look for the wooden face to follow. A board shows the face as dots. Press **B** to toggle the board during the performance.
* Say the practice line normally, then try it with your teeth nearly together. Keep still and breathe normally while the game looks for a pulse. The show goes ahead without one.
* Wait for **Speak now**. Speak naturally on Chip's cards. On Viv's cards try the little replacement sounds above the red letters. Then deliberately move your lips while speaking a Viv line. Watch the meter, the recorded crossing on the chart and Mrs Pike's tomato. On a clean line, compare what the camera saw with what the crowd heard.
* Press **Esc** or **Pause** for the interval. **Leave the stage** stops the devices. Pausing alone keeps the camera and microphone active and can use credits. Closing the window also stops the show.

One show takes roughly four minutes including setup. The game estimates one credit per 30 seconds of SDK time, rounded up. A 185-second session was about seven credits. The portal is the authority on usage. Lighting, motion and hardware affect the readings. The performance is entertainment only.

## Where SmartSpectra changes the show

The [main process](main.js) binds Presage IPC to one isolated Electron window. The [preload](preload.js) connects it to the SDK renderer. After consent, [camera.js](src/signals/camera.js) checks brightness and cadence, prepares the stream and maps capture timestamps to the audio clock. [LiveBody](src/signals/live.js) calls `useMediaStream`, listens to `metrics`, decodes the SDK packets and feeds [Performer](src/signals/performer.js). The [show](src/show/show.js) reads those events while you speak.

| Live input | What changes |
| --- | --- |
| `face.landmarks` | Chip's pose, eyes, brows and jaw. Motion of the mouth and chin decides whether Viv gets interrupted. |
| `face.talking` | An independent witness on the verdict card. The game can hear a voice while the camera sees no talking. |
| `face.blinking` and eyelids | The figures blink. Viv can put the count into a line. |
| `face.expression` and mouth corners | Mrs Pike can call out a grin. Her [straight-face test](src/show/teeth.js) watches what happens when her teeth come out. |
| `cardio.pulseRate` and `arterialPressureTrace` | Viv's heart beats to the measured rate and the trace appears on the board. A fresh stable reading can change a punchline. Missing readings have their own lines. |
| `breathing.upperTrace` and `breathing.rate` | Chest movement can animate Chip. A reliable reading and sufficient framing can unlock a comment. Otherwise the character has an idle animation. |

### Why an open mouth can pass

[The meter](src/signals/lips.js) measures change in lip gap, height, width and chin position relative to face size. It learns resting movement and compensates for head turns during quiet moments. [Calibration](src/show/dressing.js) compares ordinary and still-lipped speech and sets a personal threshold with a noise floor. The threshold also varies a little with line difficulty.

A crossing needs sustained movement during voiced speech on Viv's turn. The detector accumulates about 160 ms above threshold and lets short spikes decay. A blink, a held open mouth or chewing in silence is insufficient. Word attribution is a guess from timing, pace and any partial transcript. It never decides the catch.

The second judge is local speech recognition. [The worker](src/voice/ears-worker.js) transcribes the spoken line. [The crowd](src/voice/ears.js) compares words with the script. A high reading on one test does not guarantee a good result on the other.

## Reproduce the checks

| Command | What it checks |
| --- | --- |
| `npm test` | Lip movement, words, letter timing, camera clock, lighting, devices, SDK decoding and export boundaries |
| `npm run test:light` | Consent, Back, glare and dark-room handling with generated streams |
| `npm run test:show` | A scripted ten-line show with two intentional slips |
| `npm run test:site` | A browser visitor using the simulated show, with device requests and external calls blocked |
| `npm run site` | Build the static audience game into `site/`. Serve that folder with any local HTTP server. |
| `npm run test:engine` | **Optional, uses live Presage credits.** See below. |

The first four checks need no Presage key, microphone or webcam. Downloads for dependencies or the speech model may still need internet. Automated windows are muted and kept off screen. Test screenshots are local in `_lab/`.

The optional engine test uses your own key from `SMARTSPECTRA_API_KEY` or `PRESAGE_KEY_FILE` and may use a few credits. It runs with an isolated profile, so the key saved by the desktop app is unavailable to the test. It feeds the SDK a public-domain painting with a **synthetic** 72 beats/minute brightness modulation. This fixture checks signal handling, never a person's health. A busy machine can fail it. It is separate from the real webcam performance in the demo.

On this Windows build the native runtime can abort as the process exits. After releasing devices, stopping the SDK and finishing pending writes, the app closes its own process explicitly. The [launcher](tools/launch.js) receives the result just before that final stop. An unexpected exit without that notification remains a failure.

## Recording and replay

Normal `npm start` does not save a performance. Read [what leaves the device and how to delete data](PRIVACY.md) first. To explicitly opt into a recording, run `npm start -- --keep`. The game shows a separate recording notice. The timestamped subfolder of `_shows/` is private. Delete it when finished.

For an offline check on your own recording, run [`node tools/verify.mjs _shows/SHOW`](tools/README.md#check-the-face-track) with its folder name. The [verifier](tools/verify.mjs) decodes the saved SDK packets and counts exact matches for the face points used by the replay. In the demo performance, all 4,394 saved frames matched. The SDK returned 4,396 face samples in total. The check ignores packet order and makes no claim about the two unused samples. `npm test` exercises the same comparison with invented inputs.

[The recorder](src/show/tape.js) separates motion and timing from the picture. [The audience game](src/show/matinee.js) checks your timing against the recorded crossings. An early accusation can count up to 0.4 seconds before the crossing, a late one for up to 1.7 seconds afterwards. False alarms fog the glasses. [The film renderer](tools/film/main.js) steps through the same game with a fixed clock and mixes the audio separately. [Export notes](tools/README.md) explain the two formats.

## Troubleshooting

* **No device or very dark meter**. Check the camera cover, Windows camera and microphone privacy settings and other apps using the devices. Back releases both. Avoid windows or lamps behind you.
* **Slow camera or interrupted SDK**. Plug in, pause heavy jobs and improve the light. The game can lower rendering detail and retry a line. Leave the stage if the session cannot recover.
* **No pulse**. Keep the head still, face evenly lit and shoulders in view. Play on if there is no stable result. The live lip test is independent.
* **No transcript**. Check access to the speech model host and let it load. The crowd can also mishear words on a noisy microphone.
* **Key or credit error**. Check the portal, use **Settings** to change a saved key and remove any obsolete environment override. Never post your key in an issue.

[Source and asset credits](CREDITS.md) · [MIT licence for original code](LICENSE) · [Game terms and privacy](PRIVACY.md) · [Presage challenge](https://dev.to/challenges/presage-2026-12-09)
