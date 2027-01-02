function resultsArray(nums, k) {
  let broken = -1;
  const result = [];
  nums.forEach((x, i) => {
    if (i && x !== nums[i - 1] + 1) broken = i;
    if (i >= k - 1) result.push(broken <= i - k + 1 ? x : -1);
  });
  return result;
}

module.exports = { resultsArray };
