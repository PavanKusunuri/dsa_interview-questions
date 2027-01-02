const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxGcdSum(nums, k) {
  const prefix = [0n];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + BigInt(x));
  let starts = new Map();
  let best = 0n;
  nums.forEach((x, i) => {
    const grown = new Map([[x, i]]);
    for (const [g, start] of starts) {
      const h = gcd(g, x);
      grown.set(h, Math.min(grown.get(h) ?? i, start));
    }
    starts = grown;
    for (const [g, start] of starts) {
      if (i - start + 1 < k) continue;
      const score = BigInt(g) * (prefix[i + 1] - prefix[start]);
      if (score > best) best = score;
    }
  });
  return Number(best);
}

module.exports = { maxGcdSum };
