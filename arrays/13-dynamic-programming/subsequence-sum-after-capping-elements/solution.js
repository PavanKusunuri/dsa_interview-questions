function subsequenceSumAfterCapping(nums, k) {
  const ordered = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  let reach = 1n;
  let used = 0;
  const result = [];
  for (let x = 1; x <= n; x++) {
    while (used < n && ordered[used] <= x) {
      reach = BigInt.asUintN(k + 1, reach | (reach << BigInt(ordered[used++])));
    }
    const bits = reach.toString(2);
    let found = false;
    for (let j = 0; j <= n - used && j * x <= k && !found; j++) found = bits[bits.length - 1 - (k - j * x)] === '1';
    result.push(found);
  }
  return result;
}

module.exports = { subsequenceSumAfterCapping };
