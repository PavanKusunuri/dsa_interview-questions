function resultArray(nums) {
  const first = [nums[0]];
  const second = [nums[1]];
  for (const x of nums.slice(2)) (first.at(-1) > second.at(-1) ? first : second).push(x);
  return [...first, ...second];
}

module.exports = { resultArray };
