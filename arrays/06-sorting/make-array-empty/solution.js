function countOperationsToEmptyArray(nums) {
  const n = nums.length;
  const order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  let total = n;
  for (let done = 1; done < n; done++) if (order[done] < order[done - 1]) total += n - done;
  return total;
}

module.exports = { countOperationsToEmptyArray };
