// What the crowd heard: a small speech model that runs on this computer. The voice never leaves it.
import { env, pipeline } from '@huggingface/transformers';
env.allowLocalModels = false;
let asr = null,
  busy = Promise.resolve();
onmessage = ({ data }) => {
  busy = busy.then(async () => {
    try {
      if (data.load) {
        env.backends.onnx.wasm.wasmPaths = data.wasm;
        env.backends.onnx.wasm.numThreads = data.threads || 3;
        asr = await pipeline('automatic-speech-recognition', 'onnx-community/moonshine-tiny-ONNX', {
          dtype: 'q8',
          device: 'wasm',
          progress_callback: (p) => {
            if (p.status === 'progress' && /decoder/.test(p.file || '')) postMessage({ progress: p.progress });
          },
        });
        await asr(new Float32Array(16000));
        postMessage({ ready: true });
      }
      if (data.pcm) {
        // The library stops after 6 pieces of a word for every whole second. Short lines lose their end that way.
        const t = performance.now(),
          // Some short lines ("Popcorn. Plum pie.") made it stop before the first word. A line is only sent here when a
          // voice was heard, so "the end" is not allowed to be the first thing it writes.
          r = await asr(data.pcm, {
            max_new_tokens: 6 + Math.ceil((data.pcm.length / 16000) * 7),
            begin_suppress_tokens: [asr.model.generation_config?.eos_token_id ?? 2].flat(),
          });
        postMessage({ id: data.id, text: r.text, ms: performance.now() - t });
      }
    } catch (e) {
      postMessage({ id: data.id, error: String(e?.message || e) });
    }
  });
};
