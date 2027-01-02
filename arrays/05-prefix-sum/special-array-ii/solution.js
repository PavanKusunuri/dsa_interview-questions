function isArraySpecial(nums, queries) {
  const bad = [0];
  for (let i = 1; i < nums.length; i++) bad.push(bad[i - 1] + ((nums[i] + nums[i - 1]) % 2 ? 0 : 1));
  return queries.map(([from, to]) => bad[from] === bad[to]);
}

module.exports = { isArraySpecial };
