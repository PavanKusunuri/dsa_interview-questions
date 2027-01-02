function countEffective(nums) {
  const MOD = 1000000007;
  const full = nums.reduce((a, b) => a | b);
  const size = 1 << full.toString(2).length;
  const inside = new Int32Array(size);
  for (const x of nums) inside[x]++;
  for (let step = 1; step < size; step *= 2) {
    for (let mask = 0; mask < size; mask++) if (mask & step) inside[mask] += inside[mask ^ step];
  }
  const power = [1];
  for (let i = 0; i < nums.length; i++) power.push((power[i] * 2) % MOD);
  let keeping = 0;
  for (let mask = 0; mask <= full; mask++) {
    if ((mask | full) !== full) continue;
    let odd = 0;
    for (let rest = full ^ mask; rest; rest &= rest - 1) odd ^= 1;
    keeping = (keeping + (odd ? MOD - power[inside[mask]] : power[inside[mask]])) % MOD;
  }
  return (power[nums.length] - keeping + MOD) % MOD;
}

module.exports = { countEffective };
