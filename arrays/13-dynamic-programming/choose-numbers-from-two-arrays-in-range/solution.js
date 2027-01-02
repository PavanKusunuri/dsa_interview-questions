function countSubranges(nums1, nums2) {
  const MOD = 1000000007;
  let ways = new Map();
  let total = 0;
  nums1.forEach((a, i) => {
    const b = nums2[i];
    const grown = new Map();
    const add = (difference, count) => grown.set(difference, ((grown.get(difference) ?? 0) + count) % MOD);
    add(a, 1);
    add(-b, 1);
    for (const [difference, count] of ways) {
      add(difference + a, count);
      add(difference - b, count);
    }
    ways = grown;
    total = (total + (ways.get(0) ?? 0)) % MOD;
  });
  return total;
}

module.exports = { countSubranges };
