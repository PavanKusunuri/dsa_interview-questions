function sumEvenAfterQueries(nums, queries) {
  let total = nums.filter((x) => x % 2 === 0).reduce((a, b) => a + b, 0);
  return queries.map(([value, i]) => {
    if (nums[i] % 2 === 0) total -= nums[i];
    nums[i] += value;
    if (nums[i] % 2 === 0) total += nums[i];
    return total;
  });
}

module.exports = { sumEvenAfterQueries };
