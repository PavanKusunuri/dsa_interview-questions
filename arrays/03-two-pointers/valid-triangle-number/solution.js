function triangleNumber(nums) {
  nums.sort((a, b) => a - b);
  let total = 0;
  for (let k = nums.length - 1; k > 1; k--) {
    let left = 0;
    let right = k - 1;
    while (left < right) {
      if (nums[left] + nums[right] > nums[k]) total += right-- - left;
      else left++;
    }
  }
  return total;
}

module.exports = { triangleNumber };
