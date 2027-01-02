function minInitialStrength(monsters, boosts) {
  const n = monsters.length;
  const change = new Array(n + 1).fill(0);
  for (const [l, r, v] of boosts) {
    change[l] += v;
    change[r + 1] -= v;
  }
  const bonus = [change[0]];
  for (let i = 1; i < n; i++) bonus.push(bonus[i - 1] + change[i]);
  const wins = (strength) =>
    monsters.every((monster, i) => {
      if (strength + bonus[i] < monster) return false;
      strength = Math.max(0, strength - monster);
      return true;
    });
  let low = 0;
  let high = monsters.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (wins(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minInitialStrength };
