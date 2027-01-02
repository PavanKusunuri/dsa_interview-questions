function countSequences(nums, k) {
  const target = [2, 3, 5].map((p) => {
    let e = 0;
    while (k % p === 0) {
      k /= p;
      e++;
    }
    return e;
  });
  if (k > 1) return 0;
  const powers = [null, [0, 0, 0], [1, 0, 0], [0, 1, 0], [2, 0, 0], [0, 0, 1], [1, 1, 0]];
  let ways = new Map([['0,0,0', 1]]);
  for (const x of nums) {
    const grown = new Map();
    for (const [key, count] of ways) {
      const exps = key.split(',').map(Number);
      for (const s of [-1, 0, 1]) {
        const next = exps.map((e, d) => e + s * powers[x][d]).join(',');
        grown.set(next, (grown.get(next) ?? 0) + count);
      }
    }
    ways = grown;
  }
  return ways.get(target.join(',')) ?? 0;
}

module.exports = { countSequences };
