function minMaxWaitingTime(demand, fuel) {
  let states = new Map([['0,0,0', 0]]);
  let total = 0;
  for (const d of demand) {
    const following = new Map();
    for (const [key, worst] of states) {
      const [used, first, second] = key.split(',').map(Number);
      const busy = [first, second];
      const spent = [used, total - used];
      for (const side of [0, 1]) {
        if (fuel[side] - spent[side] < d) continue;
        const wait = busy[side];
        const after = [0, 0];
        after[1 - side] = Math.max(0, busy[1 - side] - wait);
        after[side] = d;
        const next = `${used + (side ? 0 : d)},${after}`;
        const value = Math.max(worst, wait);
        if (value < (following.get(next) ?? Infinity)) following.set(next, value);
      }
    }
    if (!following.size) break;
    states = following;
    total += d;
  }
  return total ? Math.min(...states.values()) : -1;
}

module.exports = { minMaxWaitingTime };
