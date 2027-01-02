function minAbsDifference(nums, goal) {
  const sums = (values) => {
    let result = [0];
    for (const v of values) {
      // merge the list with its shifted copy, keeping it sorted and distinct
      const merged = [];
      let i = 0;
      let j = 0;
      while (i < result.length || j < result.length) {
        const a = i < result.length ? result[i] : Infinity;
        const b = j < result.length ? result[j] + v : Infinity;
        merged.push(Math.min(a, b));
        if (a <= b) i++;
        if (b <= a) j++;
      }
      result = merged;
    }
    return result;
  };
  const left = sums(nums.filter((_, i) => i % 2 === 0));
  const right = sums(nums.filter((_, i) => i % 2 === 1));
  let best = Infinity;
  let j = right.length - 1;
  for (const a of left) {
    while (j >= 0) {
      best = Math.min(best, Math.abs(a + right[j] - goal));
      if (a + right[j] <= goal) break;
      j--;
    }
    j = Math.max(j, 0);
  }
  return best;
}

module.exports = { minAbsDifference };
