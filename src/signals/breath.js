// Breathing, from the up and down of the chest that the engine measures.

// Somebody who holds the breath for the last five seconds. She only says so when the engine was sure about your breathing
// in the last half minute, and compares with how much the chest moved then: somebody who shifts on the chair moves far
// more, and next to that every quiet breath looks like none.
export function holdsBreath({ chest, breaths = [], chestSeen = true }) {
  if (!chestSeen) return false;
  const end = chest.at(-1)?.[0],
    usual = Math.max(0, ...breaths.filter(([t]) => t > end - 30).map(([, much]) => much));
  return usual > 0 && heave(chest, 5) < usual * 0.25;
}
// How far the chest went up and down in the last seconds, without the few extreme moments.
export function heave(chest, seconds) {
  const end = chest.at(-1)?.[0],
    v = chest
      .filter(([t]) => t > end - seconds)
      .map((x) => x[1])
      .sort((a, b) => a - b);
  return v.length < seconds * 6 ? Infinity : v[Math.floor(v.length * 0.9)] - v[Math.floor(v.length * 0.1)];
}
