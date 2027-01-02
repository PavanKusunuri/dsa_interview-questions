function beautifulSubsets(nums, k) {
  const chains = new Map();
  for (const x of nums) {
    if (!chains.has(x % k)) chains.set(x % k, new Map());
    const chain = chains.get(x % k);
    chain.set(x, (chain.get(x) ?? 0) + 1);
  }
  let result = 1;
  for (const chain of chains.values()) {
    let without = 1;
    let withLast = 0;
    let previous = null;
    for (const [value, count] of [...chain].sort((a, b) => a[0] - b[0])) {
      const total = without + withLast;
      const allowed = previous === value - k ? without : total;
      [without, withLast, previous] = [total, allowed * (2 ** count - 1), value];
    }
    result *= without + withLast;
  }
  return result - 1;
}

module.exports = { beautifulSubsets };
