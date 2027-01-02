function gcdSort(nums) {
  const parent = Array.from({ length: nums.reduce((a, b) => Math.max(a, b), 0) + 1 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (const x of new Set(nums)) {
    let rest = x;
    for (let p = 2; p * p <= rest; p++) {
      if (rest % p) continue;
      parent[find(x)] = find(p);
      while (rest % p === 0) rest /= p;
    }
    if (rest > 1) parent[find(x)] = find(rest);
  }
  const sorted = [...nums].sort((a, b) => a - b);
  return nums.every((a, i) => find(a) === find(sorted[i]));
}

module.exports = { gcdSort };
