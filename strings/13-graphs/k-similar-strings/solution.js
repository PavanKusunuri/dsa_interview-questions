function kSimilarity(s1, s2) {
  const seen = new Set([s1]);
  let level = [s1];
  for (let swaps = 0; level.length; swaps++) {
    const following = [];
    for (const state of level) {
      if (state === s2) return swaps;
      let i = 0;
      while (state[i] === s2[i]) i++;
      for (let j = i + 1; j < state.length; j++) {
        if (state[j] !== s2[i] || state[j] === s2[j]) continue;
        const chars = state.split('');
        [chars[i], chars[j]] = [chars[j], chars[i]];
        const next = chars.join('');
        if (seen.has(next)) continue;
        seen.add(next);
        following.push(next);
      }
    }
    level = following;
  }
  return -1;
}

module.exports = { kSimilarity };
