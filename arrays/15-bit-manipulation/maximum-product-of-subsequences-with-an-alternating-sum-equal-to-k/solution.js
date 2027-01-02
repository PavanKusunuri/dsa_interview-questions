function maxProduct(nums, k, limit) {
  const offset = nums.reduce((a, b) => a + b, 0);
  if (Math.abs(k) > offset) return -1;
  const over = limit + 1;
  let states = new Map();
  for (const x of nums) {
    const shift = BigInt(x);
    const grown = new Map(states);
    const add = (key, sums) => grown.set(key, (grown.get(key) ?? 0n) | sums);
    for (const [state, sums] of states) {
      const parity = state % 2;
      const product = Math.min(Math.floor(state / 2) * x, over);
      add(product * 2 + (1 - parity), parity ? sums >> shift : sums << shift);
    }
    add(Math.min(x, over) * 2 + 1, 1n << BigInt(offset + x));
    states = grown;
  }
  const target = BigInt(offset + k);
  let best = -1;
  for (const [state, sums] of states) {
    const product = Math.floor(state / 2);
    if (product <= limit && (sums >> target) & 1n) best = Math.max(best, product);
  }
  return best;
}

module.exports = { maxProduct };
