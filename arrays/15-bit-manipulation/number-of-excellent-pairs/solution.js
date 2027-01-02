function countExcellentPairs(nums, k) {
  const buckets = new Array(31).fill(0);
  for (const x of new Set(nums)) buckets[x.toString(2).replace(/0/g, '').length]++;
  let total = 0;
  for (let i = 0; i <= 30; i++) {
    for (let j = 0; j <= 30; j++) if (i + j >= k) total += buckets[i] * buckets[j];
  }
  return total;
}

module.exports = { countExcellentPairs };
