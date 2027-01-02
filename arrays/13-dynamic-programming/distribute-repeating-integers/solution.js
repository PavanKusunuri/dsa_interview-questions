function canDistribute(nums, quantity) {
  const m = quantity.length;
  const full = (1 << m) - 1;
  const need = new Array(1 << m).fill(0);
  for (let mask = 1; mask <= full; mask++) {
    const low = mask & -mask;
    need[mask] = need[mask ^ low] + quantity[31 - Math.clz32(low)];
  }
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let served = new Set([0]);
  for (const have of [...count.values()].sort((a, b) => b - a)) {
    const following = new Set(served);
    for (const done of served) {
      const rest = full ^ done;
      for (let sub = rest; sub; sub = (sub - 1) & rest) if (need[sub] <= have) following.add(done | sub);
    }
    served = following;
    if (served.has(full)) return true;
  }
  return false;
}

module.exports = { canDistribute };
