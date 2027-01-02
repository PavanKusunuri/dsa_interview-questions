function maxValue(nums, k) {
  const achievable = (values) => {
    const sets = Array.from({ length: k + 1 }, () => new Set());
    sets[0].add(0);
    return values.map((x) => {
      for (let j = k; j > 0; j--) for (const v of sets[j - 1]) sets[j].add(v | x);
      return [...sets[k]];
    });
  };
  const left = achievable(nums);
  const right = achievable([...nums].reverse()).reverse();
  let best = 0;
  for (let i = k - 1; i < nums.length - k; i++) {
    for (const a of left[i]) for (const b of right[i + 1]) best = Math.max(best, a ^ b);
  }
  return best;
}

module.exports = { maxValue };
