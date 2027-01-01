function maxPartitionsAfterOperations(s, k) {
  const size = (mask) => {
    let total = 0;
    for (; mask; mask &= mask - 1) total++;
    return total;
  };
  let states = new Map([[0, 1]]);
  for (const c of s) {
    const bit = 1 << (c.charCodeAt(0) - 97);
    const next = new Map();
    for (const [state, parts] of states) {
      const used = state % 2;
      const mask = (state - used) / 2;
      const offer = (letter, changed) => {
        const joined = mask | letter;
        const over = size(joined) > k;
        const key = (over ? letter : joined) * 2 + changed;
        const value = parts + (over ? 1 : 0);
        if (value > (next.get(key) ?? 0)) next.set(key, value);
      };
      offer(bit, used);
      if (!used) for (let i = 0; i < 26; i++) offer(1 << i, 1);
    }
    states = next;
  }
  return Math.max(...states.values());
}

module.exports = { maxPartitionsAfterOperations };
