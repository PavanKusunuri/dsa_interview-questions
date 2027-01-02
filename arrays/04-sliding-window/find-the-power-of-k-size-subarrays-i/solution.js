function resultsArray(nums, k) {
  const result = [];
  let run = 0;
  nums.forEach((x, i) => {
    run = i && x === nums[i - 1] + 1 ? run + 1 : 1;
    if (i >= k - 1) result.push(run >= k ? x : -1);
  });
  return result;
}

module.exports = { resultsArray };
