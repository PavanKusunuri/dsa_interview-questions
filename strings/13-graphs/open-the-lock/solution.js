function openLock(deadends, target) {
  const seen = new Set(deadends);
  if (seen.has('0000')) return -1;
  seen.add('0000');
  let level = ['0000'];
  for (let steps = 0; level.length; steps++) {
    const following = [];
    for (const state of level) {
      if (state === target) return steps;
      for (let i = 0; i < 4; i++) {
        for (const turn of [1, 9]) {
          const next = state.slice(0, i) + ((Number(state[i]) + turn) % 10) + state.slice(i + 1);
          if (seen.has(next)) continue;
          seen.add(next);
          following.push(next);
        }
      }
    }
    level = following;
  }
  return -1;
}

module.exports = { openLock };
