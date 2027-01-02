function minOperations(nums) {
  const top = 2 * Math.max(...nums);
  let best = Array.from({ length: top + 1 }, (_, v) => (v >= nums[0] ? v - nums[0] : Infinity));
  for (const x of nums.slice(1)) {
    const following = new Array(top + 1).fill(Infinity);
    for (let previous = 1; previous <= top; previous++) {
      if (best[previous] === Infinity) continue;
      for (let v = previous; v <= top; v += previous) {
        if (v >= x) following[v] = Math.min(following[v], best[previous] + v - x);
      }
    }
    best = following;
  }
  return Math.min(...best);
}

module.exports = { minOperations };
