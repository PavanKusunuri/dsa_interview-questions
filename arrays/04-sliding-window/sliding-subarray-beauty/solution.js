function getSubarrayBeauty(nums, k, x) {
  const count = new Array(101).fill(0);
  const result = [];
  nums.forEach((v, i) => {
    count[v + 50]++;
    if (i >= k) count[nums[i - k] + 50]--;
    if (i < k - 1) return;
    let seen = 0;
    let beauty = 0;
    for (let value = -50; value < 0; value++) {
      seen += count[value + 50];
      if (seen >= x) {
        beauty = value;
        break;
      }
    }
    result.push(beauty);
  });
  return result;
}

module.exports = { getSubarrayBeauty };
