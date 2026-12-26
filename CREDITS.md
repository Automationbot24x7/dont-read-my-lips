# Cast, tools and licences

Don't Read My Lips was made for the [Presage SmartSpectra SDK Challenge, Round Two](https://dev.to/challenges/presage-2026-12-09). The theatre, characters, performance rules, dialogue, sound effects and score were built for this project. AI assistance was used for game development, testing and writing. The live performance was human. The announcer, Mrs Pike and the test voices are synthetic.

The [MIT licence](LICENSE) covers original game code. It does not relicense Presage software, third-party material, a voice or a person's data.

## What runs

* [SmartSpectra Node SDK](https://presagetech.com/docs/smartspectra-sdk/nodejs) 3.5.0 by Presage Technologies powers the live signal path. It is installed from npm under [Presage's terms](https://presagetech.com/legal/terms-of-service). No SDK binaries or API keys are committed.
* [Electron](https://github.com/electron/electron) hosts the desktop application and film tools. [esbuild](https://github.com/evanw/esbuild) bundles the JavaScript. Both are MIT licensed. npm installs these with their own notices.
* [Three.js](https://github.com/mrdoob/three.js) renders the stage and the figures. [MIT notice](assets/licenses/three.txt). [meshoptimizer](https://github.com/zeux/meshoptimizer) compresses and decodes the models. [MIT notice](assets/licenses/meshoptimizer.txt).
* [Transformers.js](https://github.com/huggingface/transformers.js) (Apache 2.0), [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT) and [Moonshine Tiny ONNX](https://huggingface.co/onnx-community/moonshine-tiny-ONNX) provide local speech recognition. The model is downloaded on demand. See the [original Moonshine project](https://github.com/moonshine-ai/moonshine) for model information.

## What you see and hear

* The [Blender Python API](https://docs.blender.org/api/current/) builds the three characters with [figures.py](tools/figures.py). [shrink.mjs](tools/shrink.mjs) packs them. [The stage](src/stage/) supplies lighting and material effects.
* The score and effects are synthesized by [sound.mjs](tools/sound.mjs). [crowd.py](tools/crowd.py) arranges and encodes audio. The recorded character prompts, caller, crowd voices and speech fixtures use [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M), an Apache 2.0 speech model. No voice model is needed at runtime.
* The hosted demo uses [FFmpeg](https://ffmpeg.org/) and local noise reduction with [RNNoise](https://github.com/xiph/rnnoise) via [Jitsi's WebAssembly build](https://github.com/jitsi/rnnoise-wasm) before pitch shifting. The soundtrack keeps the performer's timing and words. No remote voice service processed the performance.
* [Caprasimo](https://github.com/docrepair-fonts/caprasimo-fonts) and [Instrument Sans](https://github.com/Instrument/instrument-sans) are distributed under the SIL Open Font License. [Caprasimo notice](assets/licenses/caprasimo-OFL.txt) and [Instrument Sans notice](assets/licenses/instrumentsans-OFL.txt).

## Test materials

* [MediaPipe's canonical face mesh](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/data/canonical_face_model.obj) was adapted into [test coordinates](test/face.json) with extra iris points. [Apache 2.0 licence](assets/licenses/mediapipe-Apache-2.0.txt). The test player animates this geometry.
* [Leonardo da Vinci's Mona Lisa](https://commons.wikimedia.org/wiki/Category:Mona_Lisa) is a public-domain painting sourced from Wikimedia Commons. The optional engine check uses a crop with simulated colour changes. Its pulse is a test signal.
* The local [browser fixture](web/tape/) has simulated movement, scripted signals and computer voices. It is separate from the live recording used for the contest film and hosted game.
