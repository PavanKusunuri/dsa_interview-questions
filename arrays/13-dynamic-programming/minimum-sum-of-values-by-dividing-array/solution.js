function minimumValueSum(nums, andValues) {
  const m = andValues.length;
  const key = (j, current) => `${j},${current}`;
  let states = new Map([[key(0, -1), [0, -1, 0]]]);
  for (const x of nums) {
    const after = new Map();
    const keep = (j, current, cost) => {
      const k = key(j, current);
      if (!after.has(k) || cost < after.get(k)[2]) after.set(k, [j, current, cost]);
    };
    for (const [j, current, cost] of states.values()) {
      if (j === m) continue;
      const value = current & x;
      const target = andValues[j];
      if ((value & target) !== target) continue;
      keep(j, value, cost);
      if (value === target) keep(j + 1, -1, cost + x);
    }
    states = after;
  }
  return states.get(key(m, -1))?.[2] ?? -1;
}

module.exports = { minimumValueSum };
