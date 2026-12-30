// An active session has a deadline. An idle/paused session has a frozen balance.
// A tick consumes at most one deadline, even after a long sleep.
export const phases = ["Studio", "Pausa breve", "Pausa lunga"];
export const defaults = [25, 5, 15];
export const validDuration = (n) => Number.isInteger(n) && n >= 1 && n <= 120;
export function clockState(raw, time) {
  const old = raw || {},
    durations = defaults.map((n, i) =>
      validDuration(old.durations?.[i]) ? old.durations[i] : n,
    );
  const phase = [0, 1, 2].includes(old.phase)
    ? old.phase
    : Math.max(0, defaults.indexOf(old.minutes));
  const size = durations[phase] * 60000;
  const balance = old.ms ?? old.left * 1000;
  return {
    phase,
    durations,
    ms:
      Number.isFinite(balance) && balance > 0 ? Math.min(size, balance) : size,
    end:
      Number.isFinite(old.end) && old.end > 0
        ? Math.min(old.end, time + size)
        : 0,
    rounds:
      Number.isInteger(old.rounds) && old.rounds >= 0 ? old.rounds % 4 : 0,
  };
}
export function remaining(t, time) {
  return t.end ? Math.max(0, Math.min(t.ms, t.end - time)) : t.ms;
}
export function resetClock(t, phase = t.phase) {
  if (![0, 1, 2].includes(phase)) return;
  t.phase = phase;
  t.end = 0;
  t.ms = t.durations[phase] * 60000;
}
export function settle(t, time) {
  if (!t.end || time < t.end) return null;
  const result = { at: t.end, study: t.phase === 0 ? t.durations[0] : 0 };
  if (result.study) t.rounds = (t.rounds + 1) % 4;
  resetClock(t, result.study ? (t.rounds === 0 ? 2 : 1) : 0);
  return result;
}
export function pauseOrStart(t, time) {
  if (t.end) {
    t.ms = remaining(t, time);
    t.end = 0;
  } else t.end = time + t.ms;
}
