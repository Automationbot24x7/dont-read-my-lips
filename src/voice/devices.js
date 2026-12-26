// Which microphone and which loudspeaker is this? Their names tell, as soon as the microphone is allowed.
const WORN = /head ?(phone|set)|ear ?(phone|bud|pod|piece)|air ?pod|\bbuds?\b|hands-?free/i,
  WIRELESS = /bluetooth|hands-?free|air ?pod|\bbuds?\d*\b/i,
  BUILT_IN = /array|built-?in|internal|integrated|realtek|macbook/i;

// The name of what the sound comes out of.
export const speaker = (devices) => {
  const out = devices.filter((d) => d.kind === 'audiooutput');
  return (out.find((d) => d.deviceId === 'default') || out[0])?.label || '';
};
// Viv can only speak while you do if you hear her in your ears. Out of a loudspeaker she would talk into the microphone.
export const worn = (name) => WORN.test(name);
// Wireless headphones send the voice late and dull, and lips and voice are compared to the moment.
// So the microphone in the laptop is the better one, if there is one. One with a wire is fine.
export function better(devices, name) {
  if (!WIRELESS.test(name)) return null;
  const d = devices.find(
    (x) =>
      x.kind === 'audioinput' &&
      !/^(default|communications)$/.test(x.deviceId) &&
      !WIRELESS.test(x.label) &&
      BUILT_IN.test(x.label),
  );
  return d ? d.deviceId : null;
}
