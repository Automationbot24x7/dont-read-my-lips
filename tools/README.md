# Export a recording

You can run the game, the scripted checks and the included browser example without these steps. Recording is optional. Only use a show that you performed yourself and are comfortable processing. Review the [privacy notice](../PRIVACY.md) first.

Use the project root as the working directory. Install FFmpeg separately and make it available on the command path. After `npm ci`, run the following.

```sh
npm run build
node tools/launch.js --keep
```

Accept the recording notice only if you want it. Finish a show, dismiss the review and close the app. Replace `SHOW` below with the name of your timestamped directory under `_shows`.

## Check the face track

```sh
node tools/verify.mjs _shows/SHOW
```

This optional local check reads `tape.json`, `engine.ssm` and `points.bin`. It passes the stored packets through the SDK decoder and the same face listener as the live game. It compares the full set of coordinate pairs at the recorder's precision of 1/16 pixel. Every saved frame must have a matching sample, including repetitions. The output contains counts only. No key, network, FFmpeg or additional scanning credits are needed for the check.

This tests consistency between two local files. It cannot prove the identity of the performer, the source of a stream, frame order or a score. The browser export omits both raw files and cannot run this check. Keep the originals private.

## Audience version

```sh
node tools/tape.mjs _shows/SHOW _lab/audience ffmpeg "A recorded show with pitch-shifted voices."
node build.js --site --tape=_lab/audience
```

Choose an empty export directory. The converter pitch-shifts both voices and omits practice lines, rejected attempts and the raw sensor track. Review every clip, transcript and remaining measurement before sharing. The browser export can still be personal. The site build accepts only a reduced JSON file and its matching MP3s. The build replaces the generated `site/` directory.

## Film version

```sh
node tools/tape.mjs _shows/SHOW _lab/private-film ffmpeg "My recording" --film
npm run film -- --plan=tools/film/example.json --tape=_lab/private-film --out=_lab/show.mp4 --parts=1 --fine=1
```

This example expects a full show with a first and second line. It draws a short excerpt with the signal board. It needs a complete recording including `points.bin`. Do not publish the film input directory. A finished film can show a dot rendering of facial motion and recordings of your altered voice.

The renderer first creates the sound and cue sheet in a work folder, then captures the requested frames on a fixed clock. Use `--sound-only` for a dry run or `--stills=1,4,8` to inspect frames at specified seconds. More parts run more copies of the renderer. Use one on a busy laptop. The optional `capture` scene expects a sequence of game-window screenshots, named `frame-0000.jpg` and up, in the folder passed via `--capture`. Only use a capture of the game itself. Never include a webcam recording or the rest of the desktop.

All output and work files remain local until you choose to share them. Remove them when you are finished.
