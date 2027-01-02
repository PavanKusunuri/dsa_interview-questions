function numberWays(hats) {
  const MOD = 1000000007;
  const n = hats.length;
  const likes = new Map();
  hats.forEach((owned, person) => {
    for (const hat of owned) {
      if (!likes.has(hat)) likes.set(hat, []);
      likes.get(hat).push(person);
    }
  });
  const ways = new Array(1 << n).fill(0);
  ways[0] = 1;
  for (const people of likes.values()) {
    for (let mask = (1 << n) - 1; mask >= 0; mask--) {
      if (!ways[mask]) continue;
      for (const p of people) {
        if (!((mask >> p) & 1)) ways[mask | (1 << p)] = (ways[mask | (1 << p)] + ways[mask]) % MOD;
      }
    }
  }
  return ways[(1 << n) - 1];
}

module.exports = { numberWays };
