function productExceptSelf(nums) {
  const answer = new Array(nums.length);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    answer[i] = left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] = answer[i] * right + 0; // + 0 turns -0 into 0
    right *= nums[i];
  }
  return answer;
}

module.exports = { productExceptSelf };
