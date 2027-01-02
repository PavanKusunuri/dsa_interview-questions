function countPairs(nums, low, high) {
  const below = (limit) => {
    // ordered pairs, including i === j, with XOR < limit
    let count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    let total = 0;
    while (limit) {
      if (limit & 1) for (const [x, c] of count) total += c * (count.get((limit - 1) ^ x) ?? 0);
      const halved = new Map();
      for (const [x, c] of count) halved.set(x >> 1, (halved.get(x >> 1) ?? 0) + c);
      count = halved;
      limit >>= 1;
    }
    return total;
  };
  return (below(high + 1) - below(low)) / 2;
}

module.exports = { countPairs };
